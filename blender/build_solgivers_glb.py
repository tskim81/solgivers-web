# -*- coding: utf-8 -*-
"""
Blender Python (bpy) script to model the official SOLGIVERS hexagonal sculpture
with beveled architectural titanium beams, deep indigo sapphire diagonal core,
frosted crystal inner prism, and satin silver orbital ring -> export as .glb
"""
import math
import bpy
from mathutils import Vector

OUT_GLB = r"C:\Antigravity\self_project_100\solgivers-web\assets\solgivers-logo.glb"

# 1) Clear default scene
bpy.ops.wm.read_factory_settings(use_empty=True)

scene = bpy.context.scene
collection = scene.collection


def make_pbr_material(name, base_color, metallic=0.0, roughness=0.3, coat=0.0,
                      emission=None, emission_strength=0.0, alpha=1.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if "Coat Roughness" in bsdf.inputs:
        bsdf.inputs["Coat Roughness"].default_value = 0.08
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
        if "Transmission Weight" in bsdf.inputs:
            bsdf.inputs["Transmission Weight"].default_value = 0.55
        if hasattr(mat, "blend_method"):
            mat.blend_method = "BLEND"
    return mat


mat_titanium = make_pbr_material(
    "ObsidianTitanium",
    base_color=(0.11, 0.12, 0.15),
    metallic=0.94,
    roughness=0.22,
    coat=0.65,
)

mat_indigo = make_pbr_material(
    "DeepIndigoSapphire",
    base_color=(0.24, 0.21, 0.78),
    metallic=0.68,
    roughness=0.14,
    coat=1.0,
    emission=(0.28, 0.24, 0.85),
    emission_strength=0.45,
)

mat_silver = make_pbr_material(
    "SatinSilver",
    base_color=(0.76, 0.79, 0.84),
    metallic=0.92,
    roughness=0.24,
    coat=0.4,
)

mat_crystal = make_pbr_material(
    "FrostedCrystal",
    base_color=(0.93, 0.94, 0.98),
    metallic=0.05,
    roughness=0.14,
    coat=1.0,
    alpha=0.52,
)


def add_beveled_beam(name, p1, p2, width, depth, mat, bevel_width=0.024):
    v1 = Vector(p1)
    v2 = Vector(p2)
    diff = v2 - v1
    length = diff.length
    mid = (v1 + v2) * 0.5

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=mid)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (width, depth, length + width * 0.45)

    # Align local Z axis to beam direction
    quat = diff.normalized().to_track_quat("Z", "Y")
    obj.rotation_euler = quat.to_euler()
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

    bev = obj.modifiers.new(name="Bevel", type="BEVEL")
    bev.width = bevel_width
    bev.segments = 3
    bev.limit_method = "NONE"

    bpy.ops.object.shade_smooth()
    obj.data.materials.append(mat)
    return obj


# Exact Official SolGivers Hexagon Geometry (lying in XY plane, Z is depth)
R = 1.95
dx = R * math.cos(math.pi / 6.0)
dy = R * math.sin(math.pi / 6.0)
gap = 0.25

z_front = 0.24
z_back = -0.28

top_v = (0.0, R, z_front)
bot_v = (0.0, -R, z_front)
lt_v = (-dx, dy, z_front)
rt_v = (dx, dy, z_front)
lb_v = (-dx, -dy, z_front)
rb_v = (dx, -dy, z_front)

# 2) Front official beveled titanium hexagon frame (exact detached left & right verticals!)
beam_w = 0.145
beam_d = 0.18
add_beveled_beam("TopLeftChevron", lt_v, top_v, beam_w, beam_d, mat_titanium)
add_beveled_beam("TopRightChevron", top_v, rt_v, beam_w, beam_d, mat_titanium)
add_beveled_beam("BotLeftChevron", lb_v, bot_v, beam_w, beam_d, mat_titanium)
add_beveled_beam("BotRightChevron", bot_v, rb_v, beam_w, beam_d, mat_titanium)

# Detached left & right vertical strokes with intentional top/bottom gaps
add_beveled_beam("LeftDetachedBar", (-dx, dy - gap, z_front), (-dx, -dy + gap, z_front), beam_w, beam_d, mat_titanium)
add_beveled_beam("RightDetachedBar", (dx, dy - gap, z_front), (dx, -dy + gap, z_front), beam_w, beam_d, mat_titanium)

# Center vertical beam
add_beveled_beam("CenterVerticalBar", top_v, bot_v, beam_w, beam_d, mat_titanium)

# Signature Deep Indigo Sapphire diagonal beam (top-left -> bottom-right, slightly recessed for layered depth)
add_beveled_beam(
    "DiagonalIndigoBeam",
    (-dx, dy, z_front - 0.05),
    (dx, -dy, z_front - 0.05),
    beam_w * 1.05,
    beam_d * 0.92,
    mat_indigo,
    bevel_width=0.028,
)

# 3) Back architectural satin-silver depth frame
b_top = (0.0, R * 0.96, z_back)
b_bot = (0.0, -R * 0.96, z_back)
b_lt = (-dx * 0.96, dy * 0.96, z_back)
b_rt = (dx * 0.96, dy * 0.96, z_back)
b_lb = (-dx * 0.96, -dy * 0.96, z_back)
b_rb = (dx * 0.96, -dy * 0.96, z_back)

sw = 0.042
add_beveled_beam("BackTL", b_lt, b_top, sw, sw, mat_silver, bevel_width=0.008)
add_beveled_beam("BackTR", b_top, b_rt, sw, sw, mat_silver, bevel_width=0.008)
add_beveled_beam("BackBL", b_lb, b_bot, sw, sw, mat_silver, bevel_width=0.008)
add_beveled_beam("BackBR", b_bot, b_rb, sw, sw, mat_silver, bevel_width=0.008)
add_beveled_beam("BackL", b_lt, b_lb, sw, sw, mat_silver, bevel_width=0.008)
add_beveled_beam("BackR", b_rt, b_rb, sw, sw, mat_silver, bevel_width=0.008)

# Depth struts linking front & back
for fp, bp, nm in [
    (top_v, b_top, "StrutTop"),
    (bot_v, b_bot, "StrutBot"),
    (lt_v, b_lt, "StrutLT"),
    (rb_v, b_rb, "StrutRB"),
]:
    add_beveled_beam(nm, fp, bp, 0.032, 0.032, mat_silver, bevel_width=0.006)

# 4) Inner Frosted Crystal Hexagonal Prism Core (beveled edges)
bpy.ops.mesh.primitive_cylinder_add(
    vertices=6,
    radius=R * 0.66,
    depth=0.42,
    location=(0.0, 0.0, -0.02),
    rotation=(0.0, 0.0, math.pi / 6.0),
)
prism = bpy.context.active_object
prism.name = "InnerCrystalCore"
p_bev = prism.modifiers.new(name="Bevel", type="BEVEL")
p_bev.width = 0.055
p_bev.segments = 3
bpy.ops.object.shade_smooth()
prism.data.materials.append(mat_crystal)

# 5) Sleek Satin Silver Precision Orbital Ring
bpy.ops.mesh.primitive_torus_add(
    major_radius=2.48,
    minor_radius=0.016,
    major_segments=96,
    minor_segments=16,
    location=(0.0, 0.0, 0.0),
    rotation=(math.radians(66), math.radians(18), 0.0),
)
ring = bpy.context.active_object
ring.name = "PrecisionOrbitalRing"
bpy.ops.object.shade_smooth()
ring.data.materials.append(mat_silver)

# 6) Export as binary glTF (.glb) with modifiers applied
bpy.ops.export_scene.gltf(
    filepath=OUT_GLB,
    export_format="GLB",
    export_apply=True,
    export_materials="EXPORT",
    export_yup=True,
)
print("BLENDER_GLB_EXPORTED:", OUT_GLB)
