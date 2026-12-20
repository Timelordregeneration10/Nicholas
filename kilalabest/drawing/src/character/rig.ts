import {
  Bone, Euler, Matrix4, MeshStandardMaterial, Quaternion, Skeleton, SkinnedMesh, Vector3,
  type Group, type Object3D,
} from 'three'
import type { Ambience } from '../motion'
import { smooth, type Shot } from '../timeline'

const degrees = Math.PI / 180
const twistSteps = 8
const bendSpan = .057

function restPose(model: Object3D) {
  const bones = new Map<string, { joint: Bone; parentInverse: Quaternion; rest: Quaternion }>()
  model.updateMatrixWorld(true)
  model.traverse(joint => {
    if (joint instanceof Bone) {
      const parentInverse = joint.parent!.getWorldQuaternion(new Quaternion()).invert()
      bones.set(joint.name, { joint, parentInverse, rest: joint.getWorldQuaternion(new Quaternion()) })
    }
  })
  const euler = new Euler(0, 0, 0, 'ZXY')
  const q = new Quaternion()
  function bone(name: string) {
    const data = bones.get(name)
    if (!data) {
      throw new Error(`Rig is missing ${name}`)
    }
    return data
  }
  function rotate(name: string, x: number, y: number, z: number) {
    const { joint, rest, parentInverse } = bone(name)
    q.setFromEuler(euler.set(x * degrees, y * degrees, z * degrees))
    joint.quaternion.copy(parentInverse).multiply(q).multiply(rest)
  }
  return { bone, rotate }
}

type Arm = 'L' | 'R'
type Binding = Pick<Skeleton, 'bones' | 'boneInverses'>

// The GLB has a single joint between shoulder and hand. Add a midpoint
// for bending and distribute palm rotation along the forearm in bind space.
function forearmFrames(mesh: SkinnedMesh, binding: Binding, suffix: Arm) {
  const { bones, boneInverses } = binding
  const elbow = bones.findIndex(b => b.name === 'Elbow' + suffix)
  const upper = bones.findIndex(b => b.name === 'Arm' + suffix)
  const hand = bones.findIndex(b => b.name === 'Hand' + suffix)
  if (Math.min(elbow, upper, hand) < 0) {
    throw new Error('Missing arm joints for ' + suffix)
  }
  const twists = Array.from({ length: twistSteps }, (_, i) => 'Roll' + i)
  const frames = ['Bend', ...twists].map(name => {
    const frame = new Bone()
    frame.name = name + suffix
    bones[elbow].add(frame)
    boneInverses.push(boneInverses[elbow].clone())
    return frame
  })
  const [bend, ...roll] = frames.map((_, i) => bones.length + i)
  const last = roll[roll.length - 1]
  bones.push(...frames)
  const { position, skinIndex, skinWeight } = mesh.geometry.attributes
  const elbowY = bones[elbow].getWorldPosition(new Vector3()).y
  const wristY = bones[hand].getWorldPosition(new Vector3()).y
  // Keep the original hand blend on the last 56 mm and at the thumb seam.
  const wristBlend = elbowY - wristY - .056
  const stations = [upper, bend, elbow, ...roll]
  const spacing = (wristBlend - bendSpan) / twistSteps
  const distances = [-bendSpan, 0, bendSpan, ...roll.map((_, i) => bendSpan + spacing * (i + 1))]
  for (let i = 0; i < position.count; i++) {
    if (skinIndex.getX(i) !== elbow && skinIndex.getY(i) !== elbow) {
      continue
    }
    const distance = elbowY - position.getY(i)
    if (distance >= wristBlend) {
      skinIndex.setComponent(i, skinIndex.getX(i) === elbow ? 0 : 1, last)
      continue
    }
    const j = Math.max(1, distances.findIndex(d => d >= distance))
    const start = distances[j - 1]
    const weight = Math.max(0, (distance - start) / (distances[j] - start))
    skinIndex.setXYZW(i, stations[j - 1], stations[j], 0, 0)
    skinWeight.setXYZW(i, 1 - weight, weight, 0, 0)
  }
  return frames
}

function armSolver(suffix: Arm, { bone }: ReturnType<typeof restPose>, frames: Bone[]) {
  const arm = bone('Arm' + suffix)
  const elbow = bone('Elbow' + suffix)
  const hand = bone('Hand' + suffix)
  const deltoid = bone('Deltoid' + suffix)
  const restUpper = elbow.joint.getWorldPosition(new Vector3()).sub(arm.joint.getWorldPosition(new Vector3()))
  const restLower = hand.joint.getWorldPosition(new Vector3()).sub(elbow.joint.getWorldPosition(new Vector3()))
  const a = restUpper.length()
  const b = restLower.length()
  restUpper.normalize()
  restLower.normalize()

  function orient(link: typeof arm, delta: Quaternion) {
    link.joint.parent!.getWorldQuaternion(link.joint.quaternion).invert()
    link.joint.quaternion.multiply(delta).multiply(link.rest)
  }

  function reach(wrist: Vector3, palm: Quaternion) {
    const shoulder = arm.joint.getWorldPosition(new Vector3())
    const axis = wrist.clone().sub(shoulder)
    const d = Math.min(a + b - .0001, axis.length())
    axis.normalize()
    const pole = suffix === 'R' ? new Vector3(-.8, -1, -.17) : new Vector3(.11, -1, -.16)
    pole.projectOnPlane(axis).normalize()
    const projection = (d * d + a * a - b * b) / (2 * d)
    const height = Math.sqrt(Math.max(0, a * a - projection * projection))
    const upper = pole.multiplyScalar(height).addScaledVector(axis, projection)
    const lower = axis.multiplyScalar(d).sub(upper).normalize()
    const swing = new Quaternion().setFromUnitVectors(restUpper, upper.normalize())
    orient(arm, swing)
    orient(deltoid, new Quaternion().slerp(swing, .5))
    const bend = new Quaternion()
      .setFromUnitVectors(restLower.clone().applyQuaternion(swing), lower).multiply(swing)
    const roll = new Quaternion()
      .setFromUnitVectors(restLower.clone().applyQuaternion(palm), lower).multiply(palm)
    orient(elbow, bend)
    const inverse = elbow.joint.getWorldQuaternion(new Quaternion()).invert()
    for (const [i, frame] of frames.entries()) {
      const delta = i === 0 ? swing.clone().slerp(bend, .5) : bend.clone().slerp(roll, i / twistSteps)
      frame.quaternion.copy(inverse).multiply(delta).multiply(elbow.rest)
    }
    // Move the centre ring into the bend, rounding the outside of the elbow.
    frames[0].position.copy(lower).sub(upper).multiplyScalar(.013).applyQuaternion(inverse)
    orient(hand, palm)
  }
  return reach
}

// Index through little finger. The last two terms compensate for the
// changing distance to the rotating board as the hand closes around it.
const gripJoints = [
  { spread: -8, base: 39, tip: 57.45, lift: 2.4, reach: 1.24 },
  { spread: -.6, base: 44, tip: 54.17, lift: 9.3, reach: 1.34 },
  { spread: 0, base: 46, tip: 47.85, lift: 15.7, reach: 2.45 },
  { spread: 2, base: 42, tip: 42.8, lift: 28.2, reach: 5.25 },
]

function openHand(rotate: ReturnType<typeof restPose>['rotate'], gesture: number, time: number) {
  const open = .52 + gesture * .42
  for (let k = 0; k < 4; k++) {
    const curl = 24 + k * 3 - 23 * open + 2.7 * gesture * Math.sin(2.2 * time - k * .62)
    rotate('Finger' + k + 'L', (k - 1.5) * (1.8 + open * 2.3), 0, -curl)
    rotate('Tip' + k + 'L', 0, 0, -(31 + k * 2 - 28 * open))
  }
  rotate('ThumbL', -4 - 9 * open, 0, -6)
}

export function createRig(model: Group) {
  const skeleton = restPose(model)
  const { rotate } = skeleton
  const skin = model.getObjectsByProperty('isSkinnedMesh', true).find(mesh =>
    mesh instanceof SkinnedMesh && mesh.material instanceof MeshStandardMaterial && mesh.material.name === 'Skin')
  if (!(skin instanceof SkinnedMesh)) {
    throw new Error('Missing body mesh')
  }
  // Extend only the body's binding. Fingers and costume use the original joints.
  const binding = { bones: [...skin.skeleton.bones], boneInverses: [...skin.skeleton.boneInverses] }
  const right = armSolver('R', skeleton, forearmFrames(skin, binding, 'R'))
  const left = armSolver('L', skeleton, forearmFrames(skin, binding, 'L'))
  skin.bind(new Skeleton(binding.bones, binding.boneInverses), skin.bindMatrix)
  const palmUp = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(
    new Vector3(0, -1, 0), new Vector3(0, 0, -1), new Vector3(1, 0, 0),
  ))

  function pose(s: Shot, book: Group, motion: Ambience) {
    const { seconds, breath, breeze, sway, glance, pulse } = motion
    const { gesture, narrow, t } = s
    const look = smooth(.759, .88, t)
    const wind = .58 * Math.sin(t * 25) + .72 * breeze
    rotate('Spine', -.58 * breath, -6 + .85 * sway, 2 + .56 * sway)
    rotate('Chest', -.6 * breath, 3, -1)
    rotate('ClavicleL', 0, 0, 1.65 * breath)
    rotate('ClavicleR', 0, 0, -1.65 * breath)
    rotate('Head', 17 - 19 * look + .9 * breath, -10 + 19 * look - 4 * s.magic + 4 * glance,
      -5 + 10 * look + 1.35 * sway)
    rotate('Fringe', -2, 1, 2 * wind)
    rotate('Crown', -3 + 4 * pulse, 2, wind * 9)
    rotate('Nape', 2.5 * wind, 0, 1.8 * breeze)
    for (const [i, suffix] of ['R', 'L'].entries()) {
      const flutter = Math.sin(2.26 * seconds - i * .72)
      rotate('Lock' + suffix, wind * 5, 1.8 * flutter, (i ? 1 : -1) * (3 + wind * 3) + 1.9 * flutter)
      rotate('Tuft' + suffix, 0, 0, wind * 4)
    }
    // The wrist hugs the binding. Fingers track the moving front board,
    // while the opposing thumb stays behind the back board.
    const angle = Math.min(1.81, Math.PI * (1 - s.close))
    const wrap = .56 - .54 * angle
    const hold = new Quaternion().setFromEuler(new Euler(-Math.PI / 2, wrap, -.195, 'ZYX'))
    const knuckle = new Vector3(-.023, .017, .0135 - .014 * Math.sin(angle))
    const grip = knuckle.sub(new Vector3(-.001, -.071, .006).applyQuaternion(hold))
    right(book.localToWorld(grip), book.quaternion.clone().multiply(hold))
    for (const [k, joint] of gripJoints.entries()) {
      const curl = joint.base - (angle + wrap) / degrees
      const tip = joint.tip + joint.lift * Math.sin(angle) + joint.reach * angle * angle
      rotate('Finger' + k + 'R', joint.spread, 0, curl)
      rotate('Tip' + k + 'R', 0, 0, tip)
    }
    rotate('ThumbR', -8, -4, 45 - 1.85 * Math.sin(3.25 * angle) + 7.15 * angle ** 3)

    const destination = new Vector3(.427 - .155 * narrow, 1.17 + .046 * narrow, .19 + .042 * narrow)
    const wrist = new Vector3(.21, .899, .154).lerp(destination, gesture)
    wrist.y -= .052 * Math.sin(gesture * Math.PI)
    wrist.z += .076 * Math.sin(gesture * Math.PI)
    const out = new Quaternion().setFromEuler(new Euler(-.21 - narrow * .18, .97 - .47 * narrow, .1, 'YXZ'))
    const relaxed = new Quaternion().setFromEuler(new Euler(-.4, .28, .07, 'YXZ'))
    const palm = relaxed.slerp(out.multiply(palmUp), smooth(0, .92, gesture))
    // Keep the link at the choreographed position while the visible source
    // of the light follows the small movements of the lifted palm.
    const source = new Vector3(-.022, -.09, .006)
    const anchor = source.clone().applyQuaternion(palm).add(wrist)
    wrist.y += .005 * breath + gesture * .003 * pulse
    wrist.x += .003 * sway
    palm.premultiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), .043 * breeze * gesture))
    left(wrist, palm)
    openHand(rotate, gesture, seconds)
    source.applyQuaternion(palm).add(wrist)
    return { anchor, source, look }
  }

  return pose
}
