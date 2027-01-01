# -*- coding: utf-8 -*-
"""
Blender 5.3.1 Python (bpy) master asset generator for SOLGIVERS website:
1) Exports interactive .glb models:
   - assets/solgivers-solutions.glb  (3 named root groups: Model_AI, Model_DB, Model_Key)
   - assets/solgivers-connect.glb    (Sleek metallic/indigo connect sculpture for Contact section)
2) Renders 4 transparent-background studio 3D icons (512x512 PNG) for Core Business rows:
   - assets/icon-ai.png
   - assets/icon-si.png
   - assets/icon-db.png
   - assets/icon-key.png
"""
import math
from pathlib import Path
import bpy
from mathutils import Vector

ASSETS_DIR = Path(r"C:\Antigravity\self_project_100\solgivers-web\assets")
ASSETS_DIR.mkdir(parents=True, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, base_color, metallic=0.85, roughness=0.22, coat=0.6,
             emission=None, emission_strength=0.0, alpha=1.0):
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


def make_palette():
    return {
        "ti": make_mat("DarkTitanium", (0.14, 0.16, 0.20), metallic=0.94, roughness=0.22, coat=0.7),
        "silver": make_mat("SatinSilver", (0.78, 0.81, 0.87), metallic=0.92, roughness=0.20, coat=0.5),
        "indigo": make_mat("DeepIndigo", (0.28, 0.25, 0.85), metallic=0.65, roughness=0.14, coat=1.0,
                           emission=(0.35, 0.30, 0.95), emission_strength=0.65),
        "cyan": make_mat("IceAccent", (0.45, 0.55, 0.98), metallic=0.5, roughness=0.15, coat=1.0,
                         emission=(0.45, 0.55, 1.0), emission_strength=0.45),
        "glass": make_mat("FrostedGlass", (0.90, 0.92, 0.98), metallic=0.08, roughness=0.14, coat=1.0, alpha=0.55),
    }


def add_bevel(obj, w=0.04, seg=3):
    b = obj.modifiers.new("Bevel", "BEVEL")
    b.width = w
    b.segments = seg
    bpy.ops.object.shade_smooth()


def build_ai_model(parent, pal):
    # Outer beveled wireframe-like cube frame (2 nested rotated cubes + glowing AI core + orbiting spheres)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.68, location=(0, 0, 0))
    core = bpy.context.active_object
    core.name = "AI_Core"
    bpy.ops.object.shade_smooth()
    core.data.materials.append(pal["indigo"])
    core.parent = parent

    for idx, (rad, rx, ry, mat) in enumerate([
        (1.22, 65, 20, pal["ti"]),
        (1.48, -55, 35, pal["silver"]),
        (1.72, 20, -65, pal["cyan"]),
    ]):
        bpy.ops.mesh.primitive_torus_add(
            major_radius=rad, minor_radius=0.055 if idx == 0 else 0.032,
            major_segments=64, minor_segments=16,
            rotation=(math.radians(rx), math.radians(ry), 0),
        )
        r = bpy.context.active_object
        r.name = f"AI_Ring_{idx}"
        bpy.ops.object.shade_smooth()
        r.data.materials.append(mat)
        r.parent = parent

    # 6 satellite AI agent nodes
    for i in range(6):
        a = (i / 6.0) * math.pi * 2
        x = math.cos(a) * 1.48
        y = math.sin(a) * 1.48 * 0.55
        z = math.sin(a) * 0.9
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.13, location=(x, y, z))
        n = bpy.context.active_object
        n.name = f"AI_Node_{i}"
        bpy.ops.object.shade_smooth()
        n.data.materials.append(pal["silver"] if i % 2 == 0 else pal["indigo"])
        n.parent = parent


def build_db_model(parent, pal):
    # 3 stacked precision-beveled titanium database platters + glowing indigo data rings
    for i, z in enumerate([-0.82, 0.0, 0.82]):
        bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=1.28, depth=0.46, location=(0, 0, z))
        cyl = bpy.context.active_object
        cyl.name = f"DB_Platter_{i}"
        add_bevel(cyl, w=0.06, seg=3)
        cyl.data.materials.append(pal["ti"])
        cyl.parent = parent

        bpy.ops.mesh.primitive_torus_add(major_radius=1.32, minor_radius=0.035, major_segments=64, minor_segments=12,
                                         location=(0, 0, z + 0.12))
        ring = bpy.context.active_object
        ring.name = f"DB_Ring_{i}"
        bpy.ops.object.shade_smooth()
        ring.data.materials.append(pal["indigo"] if i == 1 else pal["silver"])
        ring.parent = parent

    # Central vertical data spine
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.34, depth=2.3, location=(0, 0, 0))
    spine = bpy.context.active_object
    spine.name = "DB_Spine"
    bpy.ops.object.shade_smooth()
    spine.data.materials.append(pal["glass"])
    spine.parent = parent


def build_key_model(parent, pal):
    # Dual interlocking beveled hexagonal rings + glowing indigo encryption key core
    for idx, (rot_x, rot_y, mat) in enumerate([
        (0, 0, pal["ti"]),
        (60, 45, pal["silver"]),
    ]):
        bpy.ops.mesh.primitive_torus_add(
            major_radius=1.28, minor_radius=0.12, major_segments=6, minor_segments=16,
            rotation=(math.radians(rot_x), math.radians(rot_y), 0),
        )
        h = bpy.context.active_object
        h.name = f"Key_HexRing_{idx}"
        bpy.ops.object.shade_smooth()
        h.data.materials.append(mat)
        h.parent = parent

    # Central octahedron/crystal encryption core
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.66, location=(0, 0, 0))
    c = bpy.context.active_object
    c.name = "Key_Crystal"
    add_bevel(c, w=0.04, seg=2)
    c.data.materials.append(pal["indigo"])
    c.parent = parent

    # Outer protective frosted hex shield
    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=1.55, depth=0.22, location=(0, 0, 0))
    sh = bpy.context.active_object
    sh.name = "Key_Shield"
    add_bevel(sh, w=0.03, seg=2)
    sh.data.materials.append(pal["glass"])
    sh.parent = parent


def build_si_model(parent, pal):
    # 3 stepped architectural enterprise server blocks + connecting silver bridge
    specs = [
        ((-0.75, 0.25, -0.35), (0.85, 0.85, 1.55), pal["ti"]),
        ((0.15, -0.15, 0.05), (0.92, 0.92, 2.05), pal["ti"]),
        ((0.95, 0.2, -0.55), (0.78, 0.78, 1.15), pal["silver"]),
    ]
    for idx, (loc, sc, mat) in enumerate(specs):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
        b = bpy.context.active_object
        b.name = f"SI_Tower_{idx}"
        b.scale = sc
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(b, w=0.06, seg=3)
        b.data.materials.append(mat)
        b.parent = parent

    # Indigo horizontal status accent bar
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.15, -0.62, 0.65))
    bar = bpy.context.active_object
    bar.name = "SI_AccentBar"
    bar.scale = (0.7, 0.08, 0.14)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(bar, w=0.02, seg=2)
    bar.data.materials.append(pal["indigo"])
    bar.parent = parent


def build_connect_model(parent, pal):
    # Sleek interlocking Möbius-like dual rings + precision indigo signal sphere (Contact / Connect)
    bpy.ops.mesh.primitive_torus_add(
        major_radius=1.18, minor_radius=0.14, major_segments=64, minor_segments=20,
        location=(-0.38, 0, 0), rotation=(math.radians(32), math.radians(24), 0)
    )
    r1 = bpy.context.active_object
    r1.name = "Connect_Ring1"
    bpy.ops.object.shade_smooth()
    r1.data.materials.append(pal["ti"])
    r1.parent = parent

    bpy.ops.mesh.primitive_torus_add(
        major_radius=1.18, minor_radius=0.14, major_segments=64, minor_segments=20,
        location=(0.38, 0, 0), rotation=(math.radians(-38), math.radians(-22), math.radians(55))
    )
    r2 = bpy.context.active_object
    r2.name = "Connect_Ring2"
    bpy.ops.object.shade_smooth()
    r2.data.materials.append(pal["silver"])
    r2.parent = parent

    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.38, location=(0, 0, 0))
    sp = bpy.context.active_object
    sp.name = "Connect_Core"
    bpy.ops.object.shade_smooth()
    sp.data.materials.append(pal["indigo"])
    sp.parent = parent


# =========================================================================
# 1) Export assets/solgivers-solutions.glb (AI + DB + Key in one clean GLB)
# =========================================================================
clear_scene()
pal = make_palette()

g_ai = bpy.data.objects.new("Model_AI", None)
bpy.context.scene.collection.objects.link(g_ai)
build_ai_model(g_ai, pal)

g_db = bpy.data.objects.new("Model_DB", None)
bpy.context.scene.collection.objects.link(g_db)
build_db_model(g_db, pal)

g_key = bpy.data.objects.new("Model_Key", None)
bpy.context.scene.collection.objects.link(g_key)
build_key_model(g_key, pal)

sol_glb = str(ASSETS_DIR / "solgivers-solutions.glb")
bpy.ops.export_scene.gltf(filepath=sol_glb, export_format="GLB", export_apply=True, export_materials="EXPORT", export_yup=True)
print("EXPORTED:", sol_glb)

# =========================================================================
# 2) Export assets/solgivers-connect.glb (Contact section 3D sculpture)
# =========================================================================
clear_scene()
pal = make_palette()
g_conn = bpy.data.objects.new("Model_Connect", None)
bpy.context.scene.collection.objects.link(g_conn)
build_connect_model(g_conn, pal)

conn_glb = str(ASSETS_DIR / "solgivers-connect.glb")
bpy.ops.export_scene.gltf(filepath=conn_glb, export_format="GLB", export_apply=True, export_materials="EXPORT", export_yup=True)
print("EXPORTED:", conn_glb)

# =========================================================================
# 3) Render 4 Transparent Studio 3D Icons (512x512 PNG) for Core Business
# =========================================================================
def render_icon(filename, builder_fn, cam_loc=(3.4, -3.8, 2.6)):
    clear_scene()
    scene = bpy.context.scene
    # Use EEVEE Next for fast, crisp studio PBR rendering with alpha transparency
    for eng in ("BLENDER_EEVEE_NEXT", "BLENDER_EEVEE", "CYCLES"):
        try:
            scene.render.engine = eng
            break
        except Exception:
            continue
    scene.render.film_transparent = True
    scene.render.resolution_x = 512
    scene.render.resolution_y = 512
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"

    # Soft studio world light
    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = (0.96, 0.95, 0.93, 1.0)
        bg.inputs[1].default_value = 0.85

    pal = make_palette()
    root = bpy.data.objects.new("IconRoot", None)
    scene.collection.objects.link(root)
    builder_fn(root, pal)

    # Studio 3-point lights
    for nm, loc, energy, col in [
        ("KeyLight", (4.5, -4.0, 5.5), 420, (1.0, 0.99, 0.96)),
        ("FillLight", (-4.5, -2.5, 2.5), 220, (0.85, 0.90, 1.0)),
        ("RimLight", (0.5, 4.5, 3.8), 320, (0.45, 0.42, 1.0)),
    ]:
        ldata = bpy.data.lights.new(nm, type="AREA")
        ldata.energy = energy
        ldata.size = 3.5
        ldata.color = col
        lobj = bpy.data.objects.new(nm, ldata)
        lobj.location = loc
        direction = Vector((0, 0, 0)) - Vector(loc)
        lobj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        scene.collection.objects.link(lobj)

    # Camera
    cdata = bpy.data.cameras.new("Cam")
    cdata.lens = 58
    cobj = bpy.data.objects.new("Cam", cdata)
    cobj.location = cam_loc
    direction = Vector((0, 0, 0)) - Vector(cam_loc)
    cobj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(cobj)
    scene.camera = cobj

    out_path = str(ASSETS_DIR / filename)
    scene.render.filepath = out_path
    bpy.ops.render.render(write_still=True)
    print("RENDERED ICON:", out_path)


render_icon("icon-ai.png", build_ai_model, cam_loc=(3.4, -3.7, 2.2))
render_icon("icon-si.png", build_si_model, cam_loc=(3.5, -3.8, 2.5))
render_icon("icon-db.png", build_db_model, cam_loc=(3.2, -3.6, 2.4))
render_icon("icon-key.png", build_key_model, cam_loc=(3.3, -3.6, 2.3))
print("ALL_BLENDER_ASSETS_DONE")
