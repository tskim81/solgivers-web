# -*- coding: utf-8 -*-
"""Export all 4 Core Business 3D icon models (AI, SI, DB, Key) into one lightweight GLB."""
import sys
sys.path.insert(0, r"C:\Users\pc\.gemini\antigravity\brain\d69da42a-afd0-42ca-9c42-f98413995f70\scratch\blender")
import bpy
from pathlib import Path

# Reuse builders by exec-ing only function defs or directly defining clean minimal export
import math
from mathutils import Vector

ASSETS_DIR = Path(r"C:\Antigravity\self_project_100\solgivers-web\assets")
bpy.ops.wm.read_factory_settings(use_empty=True)

def make_mat(name, base_color, metallic=0.85, roughness=0.22, coat=0.6, emission=None, emission_strength=0.0, alpha=1.0):
    mat = bpy.data.materials.new(name=name)
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
        if "Transmission Weight" in bsdf.inputs:
            bsdf.inputs["Transmission Weight"].default_value = 0.55
    return mat

pal = {
    "ti": make_mat("DarkTitanium", (0.14, 0.16, 0.20), metallic=0.94, roughness=0.22, coat=0.7),
    "silver": make_mat("SatinSilver", (0.78, 0.81, 0.87), metallic=0.92, roughness=0.20, coat=0.5),
    "indigo": make_mat("DeepIndigo", (0.28, 0.25, 0.85), metallic=0.65, roughness=0.14, coat=1.0,
                       emission=(0.35, 0.30, 0.95), emission_strength=0.65),
    "cyan": make_mat("IceAccent", (0.45, 0.55, 0.98), metallic=0.5, roughness=0.15, coat=1.0,
                     emission=(0.45, 0.55, 1.0), emission_strength=0.45),
    "glass": make_mat("FrostedGlass", (0.90, 0.92, 0.98), metallic=0.08, roughness=0.14, coat=1.0, alpha=0.55),
}

def add_bevel(obj, w=0.04, seg=2):
    b = obj.modifiers.new("Bevel", "BEVEL")
    b.width = w
    b.segments = seg
    bpy.ops.object.shade_smooth()

def new_root(name):
    g = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(g)
    return g

# 1) Model_AI
g_ai = new_root("Model_AI")
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.68)
o = bpy.context.active_object; bpy.ops.object.shade_smooth(); o.data.materials.append(pal["indigo"]); o.parent = g_ai
for idx, (rad, rx, ry, mat) in enumerate([(1.22, 65, 20, pal["ti"]), (1.48, -55, 35, pal["silver"]), (1.72, 20, -65, pal["cyan"])]):
    bpy.ops.mesh.primitive_torus_add(major_radius=rad, minor_radius=0.06 if idx == 0 else 0.036, major_segments=48, minor_segments=12,
                                     rotation=(math.radians(rx), math.radians(ry), 0))
    r = bpy.context.active_object; bpy.ops.object.shade_smooth(); r.data.materials.append(mat); r.parent = g_ai
for i in range(6):
    a = (i / 6.0) * math.pi * 2
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.14, location=(math.cos(a)*1.48, math.sin(a)*0.82, math.sin(a)*0.9))
    n = bpy.context.active_object; bpy.ops.object.shade_smooth(); n.data.materials.append(pal["silver"] if i % 2 == 0 else pal["indigo"]); n.parent = g_ai

# 2) Model_SI
g_si = new_root("Model_SI")
for loc, sc, mat in [
    ((-0.72, 0.22, -0.32), (0.85, 0.85, 1.55), pal["ti"]),
    ((0.15, -0.15, 0.05), (0.92, 0.92, 2.05), pal["ti"]),
    ((0.92, 0.2, -0.52), (0.78, 0.78, 1.15), pal["silver"]),
]:
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
    b = bpy.context.active_object; b.scale = sc; bpy.ops.object.transform_apply(scale=True)
    add_bevel(b, 0.06, 2); b.data.materials.append(mat); b.parent = g_si
bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.15, -0.62, 0.65))
bar = bpy.context.active_object; bar.scale = (0.7, 0.1, 0.16); bpy.ops.object.transform_apply(scale=True)
add_bevel(bar, 0.02, 2); bar.data.materials.append(pal["indigo"]); bar.parent = g_si

# 3) Model_DB
g_db = new_root("Model_DB")
for i, z in enumerate([-0.82, 0.0, 0.82]):
    bpy.ops.mesh.primitive_cylinder_add(vertices=36, radius=1.28, depth=0.46, location=(0, 0, z))
    c = bpy.context.active_object; add_bevel(c, 0.06, 2); c.data.materials.append(pal["ti"]); c.parent = g_db
    bpy.ops.mesh.primitive_torus_add(major_radius=1.32, minor_radius=0.04, major_segments=48, minor_segments=10, location=(0, 0, z + 0.12))
    r = bpy.context.active_object; bpy.ops.object.shade_smooth(); r.data.materials.append(pal["indigo"] if i == 1 else pal["silver"]); r.parent = g_db
bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=0.34, depth=2.3)
sp = bpy.context.active_object; bpy.ops.object.shade_smooth(); sp.data.materials.append(pal["glass"]); sp.parent = g_db

# 4) Model_Key
g_key = new_root("Model_Key")
for rx, ry, mat in [(0, 0, pal["ti"]), (60, 45, pal["silver"])]:
    bpy.ops.mesh.primitive_torus_add(major_radius=1.28, minor_radius=0.13, major_segments=6, minor_segments=12,
                                     rotation=(math.radians(rx), math.radians(ry), 0))
    h = bpy.context.active_object; bpy.ops.object.shade_smooth(); h.data.materials.append(mat); h.parent = g_key
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.68)
kc = bpy.context.active_object; add_bevel(kc, 0.04, 2); kc.data.materials.append(pal["indigo"]); kc.parent = g_key
bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=1.55, depth=0.22)
sh = bpy.context.active_object; add_bevel(sh, 0.03, 2); sh.data.materials.append(pal["glass"]); sh.parent = g_key

out = str(ASSETS_DIR / "solgivers-icons.glb")
bpy.ops.export_scene.gltf(filepath=out, export_format="GLB", export_apply=True, export_materials="EXPORT", export_yup=True)
print("ICONS_GLB_EXPORTED:", out)
