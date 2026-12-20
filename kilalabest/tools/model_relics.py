"""Rebuild the two small props in Blender with --background --factory-startup --python."""
from collections import defaultdict
from math import cos, pi, sin
from pathlib import Path

import bpy
from mathutils import Vector


OUTPUT = Path(__file__).resolve().parents[1] / "story" / "art"
TAU = 2 * pi
parts = defaultdict(lambda: ([], []))


def patch(name, points, faces):
    verts, indices = parts[name]
    first = len(verts)
    # Author in the Y-up camera coordinates used by the rig. glTF converts back.
    verts.extend((x, -z, y) for x, y, z in points)
    indices.extend(tuple(first + i for i in face) for face in faces)


def loft(name, rings):
    count = len(rings[0])
    faces = []
    for j in range(len(rings) - 1):
        for i in range(count):
            n = (i + 1) % count
            a = j * count
            faces.append((a + i, a + count + i, a + count + n, a + n))
    patch(name, [point for ring in rings for point in ring], faces)


def lathe(name, profile, facets=48):
    loft(name, [
        [(r * cos(TAU * i / facets), y, r * sin(TAU * i / facets)) for i in range(facets)]
        for y, r in profile
    ])


def wire(name, line, radius, sides=6):
    line = list(map(Vector, line))
    rings = []
    for i, p in enumerate(line):
        tangent = (line[min(len(line) - 1, i + 1)] - line[max(0, i - 1)]).normalized()
        ref = Vector((0, 1, 0)) if abs(tangent.y) < .8 else Vector((0, 0, 1))
        across = tangent.cross(ref).normalized()
        up = across.cross(tangent)
        rings.append([
            p + radius * (across * cos(TAU * k / sides) + up * sin(TAU * k / sides))
            for k in range(sides)
        ])
    loft(name, rings)


def rim(y, r, thick):
    lathe("Silver", [
        (y + thick * sin(TAU * i / 8), r + thick * cos(TAU * i / 8)) for i in range(9)
    ])


def spark(name, center, size):
    points = [(0, 0, .32), (0, 0, -.32)]
    faces = []
    for i in range(8):
        r = .19 if i % 2 else 1
        points.append((r * cos(i * pi / 4) * .74, r * sin(i * pi / 4), 0))
        a, b = 2 + i, 2 + (i + 1) % 8
        faces.extend([(0, a, b), (1, b, a)])
    patch(name, [Vector(center) + size * Vector(v) for v in points], faces)


def export(file):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for name, (verts, faces) in parts.items():
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(verts, [], faces)
        mesh.validate()
        mesh.update()
        obj = bpy.data.objects.new(name, mesh)
        bpy.context.collection.objects.link(obj)
        for face in mesh.polygons:
            face.use_smooth = name in {"Glass", "Silver", "Gold"}
    OUTPUT.mkdir(exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(OUTPUT / file), export_format="GLB", export_yup=True,
        export_materials="NONE", export_texcoords=False, export_normals=True,
        export_animations=False, export_cameras=False, export_lights=False,
    )
    print(file, sum(len(data[0]) for data in parts.values()), "vertices")
    parts.clear()


# The open rolled lip, rounded shoulders and silver leaves match the first-person flask.
lathe("Glass", [
    (.002, .001), (.002, .043), (.004, .054), (.011, .062), (.021, .065),
    (.041, .066), (.128, .066), (.142, .064), (.153, .059), (.161, .052),
    (.168, .040), (.172, .032), (.177, .029), (.189, .029), (.191, .035),
    (.194, .037), (.201, .037), (.205, .034), (.205, .027), (.203, .024),
    (.180, .024), (.174, .026), (.166, .035), (.155, .053), (.130, .061),
    (.025, .060), (.013, .050), (.013, .001),
])
for height, radius, gauge in [
    (.011, .062, .0017), (.015, .063, .0009), (.047, .066, .0012),
    (.172, .032, .0012), (.194, .037, .001), (.202, .036, .0013),
]:
    rim(height, radius, gauge)
for i in range(6):
    angle = TAU * i / 6
    for sign in (1, -1):
        stem = []
        for k in range(17):
            t = k / 16
            a = angle + sign * (.43 * t + .12 * sin(pi * t))
            stem.append((.066 * sin(a), .014 + .028 * t + .004 * sin(TAU * t), .066 * cos(a)))
        wire("Silver", stem, .00105)
        leaf = []
        for k in range(17):
            t = TAU * k / 16
            a = angle + sign * (.252 + .135 * cos(t))
            leaf.append((.066 * sin(a), .031 + .005 * sin(t) + .004 * cos(t), .066 * cos(a)))
        wire("Silver", leaf, .0008, 5)
    spark("Silver", (.0663 * sin(angle), .029, .0663 * cos(angle)), .012)
spark("Light", (0, .086, 0), .027)
export("flask.glb")

# A brilliant-cut stone with two staggered star facets and an openwork gold setting.
outline = [
    (0, .50), (-.20, .23), (-.28, .035), (-.232, -.14),
    (0, -.50), (.232, -.14), (.28, .035), (.20, .23),
]
rings = []
for size, depth, twist in [(.001, -.24, 0), (1, -.023, 0), (1, .023, 0), (.68, .122, .29), (.41, .176, 0)]:
    ring = []
    for i, (x, y) in enumerate(outline):
        nx, ny = outline[(i + 1) % len(outline)]
        ring.append((size * (x + twist * (nx - x)), size * (y + twist * (ny - y)), depth))
    rings.append(ring)
loft("Sapphire", rings)
patch("Sapphire", [(0, .03, .21)] + rings[-1], [(0, i + 1, 1 + (i + 1) % 8) for i in range(8)])
wire("Gold", [(x, y, .024) for x, y in outline + outline[:1]], .013, 8)
for sign in (1, -1):
    wire("Gold", [
        (sign * (.248 * sin(pi * t) + .137 * sin(pi * t) ** 3),
         .46 - .865 * t, .044 * cos(t * TAU)) for t in [k / 36 for k in range(37)]
    ], .0105, 8)
    spark("Gold", (sign * .384, .029, .01), .064)
spark("Gold", (0, .472, .027), .060)
spark("Gold", (0, -.46, .027), .043)
spark("Light", (0, .039, .218), .098)
export("keystone.glb")
