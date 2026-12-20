"""Rebuild the lake anchor and one chain link in Blender (metres, Y up)."""
from collections import defaultdict
from math import cos, pi, sin, tau
from pathlib import Path
from random import Random

import bmesh
import bpy
from mathutils import Vector, noise


OUTPUT = Path(__file__).resolve().parents[1] / "showreel" / "src" / "art" / "anchor.glb"
parts = defaultdict(lambda: ([], []))
rng = Random(417)


def patch(part, points, sides):
    vertices, faces = parts[part]
    start = len(vertices)
    # Forging marks are continuous across joints, including the eye.
    for x, y, z in points:
        wear = noise.noise_vector(Vector((x, y, z)) * 3.2) * .029
        vertices.append((x + wear.x, -z - wear.z, y + wear.y))
    faces.extend(tuple(start + i for i in side) for side in sides)


def sweep(part, rings, closed=False):
    count = len(rings[0])
    last = (len(rings) - 1) * count
    sides = []
    for j in range(len(rings) if closed else len(rings) - 1):
        top = ((j + 1) % len(rings)) * count
        bottom = j * count
        for i in range(count):
            k = (i + 1) % count
            sides.append((bottom + i, bottom + k, top + k, top + i))
    if not closed:
        sides.extend([tuple(reversed(range(count))), tuple(range(last, last + count))])
    patch(part, [p for ring in rings for p in ring], sides)


def forged_plate(part, outline, thickness, depth=0.):
    sweep(part, [
        [(x, y, depth + sign * thickness * .5) for x, y in outline]
        for sign in [-1, 1]
    ])


def lathe(part, center, direction, profile, sides=24):
    axis = Vector(direction).normalized()
    normal = Vector((0, 0, 1)) if abs(axis.z) < .8 else Vector((1, 0, 0))
    across = axis.cross(normal)
    sweep(part, [
        [Vector(center) + distance * axis + radius * (
            cos(tau * i / sides) * normal + sin(tau * i / sides) * across
        ) for i in range(sides)]
        for distance, radius in profile
    ])


def loop(part, height, radius, stock, straight):
    # A capsule-shaped centre line. Include each tangent point just once.
    line = []
    for sign in [1, -1]:
        for i in range(21 if straight else 20):
            angle = pi * (i / 20 + (0 if sign == 1 else 1))
            line.append((cos(angle), sin(angle), height + sign * straight))
    sweep(part, [
        [((radius + stock * cos(tau * i / 16)) * x,
          (radius + stock * cos(tau * i / 16)) * y + base,
          stock * sin(tau * i / 16)) for i in range(16)]
        for x, y, base in line
    ], closed=True)


def encrustation(x, y, z):
    # Small, broken colonies on sheltered facets. Recessed mouths catch
    # shadow even at grazing angles. All shading comes from the same iron.
    for i in range(rng.randint(4, 8)):
        radius = rng.uniform(.022, .049)
        angle = i * 2.4
        offset = i ** .5 * .068
        center = (x + offset * cos(angle), y + offset * sin(angle), z)
        lathe("Scale", center, (rng.uniform(-.24, .24), rng.uniform(-.2, .2), 1), [
            (-.035, 1.1 * radius), (.28 * radius, radius), (.85 * radius, .58 * radius),
            (.88 * radius, .35 * radius), (.35 * radius, .17 * radius),
        ], 7)


def export():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for part, (points, faces) in parts.items():
        mesh = bpy.data.meshes.new(part)
        mesh.from_pydata(points, [], faces)
        mesh.validate()
        mesh.update()
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
        bm.to_mesh(mesh)
        bm.free()
        obj = bpy.data.objects.new(part, mesh)
        bpy.context.collection.objects.link(obj)
        if part == "Scale":
            continue
        for face in mesh.polygons:
            face.use_smooth = True
        bevel = obj.modifiers.new("Cast edge", "BEVEL")
        bevel.width = .032 if part == "Iron" else .016
        bevel.angle_limit = .55
        bevel.segments = 3 if part == "Iron" else 2
        bevel.use_clamp_overlap = False
        weighted = obj.modifiers.new("Forged faces", "WEIGHTED_NORMAL")
        weighted.keep_sharp = True
    bpy.ops.export_scene.gltf(
        filepath=str(OUTPUT), export_format="GLB", export_yup=True, export_apply=True,
        export_materials="NONE", export_texcoords=False, export_normals=True,
        export_animations=False, export_lights=False,
    )


# Large open links, forged from round bar. The bottom link passes through
# the canted eye, with the rest instanced at alternating angles in Three.js.
loop("Cable", 0, 1.405, .42, .64)
loop("Iron", 5.91, .704, .214, 0)
eye = parts["Iron"][0]
for i, (x, y, z) in enumerate(eye):
    tilt = -.495
    eye[i] = (x * cos(tilt) - y * sin(tilt), x * sin(tilt) + y * cos(tilt), z)

# Fork and stock pin. The shank widens towards the crown.
lathe("Iron", (0, 0, 0), (0, 1, 0), [
    (4.63, .29), (5.01, .286), (5.08, .361), (5.24, .356), (5.31, .31),
], 12)
forged_plate("Iron", [
    (-.42, .35), (-.322, 1.64), (-.286, 3.57), (-.403, 4.51),
    (-.26, 4.94), (.26, 4.94), (.419, 4.56), (.288, 3.64),
    (.302, 2.1), (.263, 2.02), (.315, 1.79), (.414, .35),
], .593)
lathe("Iron", (0, 4.54, 0), (1, -.016, 0), [
    (-2.204, .083), (-2.17, .208), (-2.05, .271), (-1.86, .254),
    (-1.77, .211), (-1.15, .225), (0, .326), (1.23, .219),
    (1.82, .204), (1.914, .253), (2.07, .246), (2.13, .145),
], 14)
for sign in [-1, 1]:
    # Unequal repairs at the shoulder, with a locking pin on just one side.
    lathe("Iron", (0, 4.54, 0), (sign, -sign * .016, 0), [
        (.411, .29), (.443, .35), (.656, .338), (.702, .284),
    ], 12)
    arm = []
    for i in range(23):
        angle = 1.135 * i / 22
        width = .412 - .169 * i / 22
        arm.append([
            (sign * (2.32 + width * a) * sin(angle),
             2.73 - (2.32 + width * a) * cos(angle), width * b)
            for a, b in [(-1, -.6), (-.65, -.85), (.68, -.85), (1, -.48),
                         (1, .48), (.68, .85), (-.65, .85), (-1, .6)]
        ])
    sweep("Iron", arm)
    # Each palm has a different chipped bill and a blunt trailing edge.
    bill = [(2.29, 2.685), (2.417, 2.633), (2.544, 2.838)] if sign < 0 else [
        (2.27, 2.588), (2.459, 2.69), (2.533, 2.857), (2.653, 2.925),
    ]
    outline = [(1.653, 1.419), (1.878, 1.759), (1.341, 1.855),
               (1.84, 2.198)] + bill + [
        (2.672, 2.246), (2.605, 2.143), (2.747, 2.065),
        (2.894, 1.514), (2.421, 1.698), (2.097, 1.124),
    ]
    forged_plate("Iron", [(sign * x, y) for x, y in outline], .513)
    lathe("Iron", (sign * 2.099, 1.74, .235), (0, 0, 1),
          [(-.06, .119), (.046, .116), (.086, .085)], 8)
    encrustation(sign * 1.19, .84, .27)
    encrustation(sign * 2.45, 2.082, .247)

lathe("Iron", (-.558, 4.55, 0), (0, 1, .12), [(-.41, .066), (.41, .067)], 8)
for y, radius in [(.501, .524), (4.54, .449)]:
    lathe("Iron", (0, y, 0), (0, 0, 1), [
        (-.375, radius * .79), (-.29, radius), (.321, radius), (.42, .79 * radius),
    ], 10)
    lathe("Iron", (0, y, 0), (0, 0, 1),
          [(.379, .179), (.474, .181), (.521, .131)], 8)
for site in [(-.156, 1.185, .3), (.138, 3.661, .296), (-.114, 3.825, .299),
             (-.185, .329, .418), (-.98, 4.56, .234), (1.67, 4.496, .201)]:
    encrustation(*site)

export()
