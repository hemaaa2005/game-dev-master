import bpy, json, sys
from pathlib import Path

def inspect():
    if bpy.context.mode != "OBJECT":
        raise ValueError("Use Object Mode")
    rows = []
    for obj in bpy.context.selected_objects:
        if obj.type != "MESH":
            continue
        ev = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
        mesh = ev.to_mesh()
        try:
            mesh.calc_loop_triangles()
            issues = []
            if any(abs(x-1)>1e-4 for x in obj.scale):
                issues.append("local scale")
            if obj.matrix_basis.to_quaternion().angle > 1e-4:
                issues.append("local rotation")
            if ev.matrix_world.determinant() <= 0:
                issues.append("mirrored or singular")
            if not mesh.uv_layers.active:
                issues.append("missing UV")
            if not mesh.polygons or any(p.area<1e-12 or p.normal.length<0.99 for p in mesh.polygons):
                issues.append("empty or degenerate faces")
            rows.append(dict(name=obj.name, triangles=len(mesh.loop_triangles),
                             dimensions=list(ev.dimensions), issues=issues))
        finally:
            ev.to_mesh_clear()
    if not rows:
        raise ValueError("Select a visible mesh")
    print(json.dumps(dict(meshes=rows, triangles=sum(r["triangles"] for r in rows))))
    return rows

def export(kind):
    rows = inspect()
    args = sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else []
    if len(args)!=1:
        raise ValueError("Supply one new output path after --")
    path = Path(args[0]).resolve()
    if path.suffix.lower() != "."+kind or path.exists() or not path.parent.is_dir():
        raise ValueError("Check extension, directory and overwrite risk")
    if any("empty or degenerate faces" in r["issues"] for r in rows):
        raise ValueError("Repair geometry first")
    opts = dict(filepath=str(path), use_selection=True, check_existing=True)
    if kind=="glb":
        result=bpy.ops.export_scene.gltf(export_format="GLB", **opts)
    else:
        result=bpy.ops.export_scene.fbx(axis_forward="-Z", axis_up="Y", add_leaf_bones=False,
            object_types={"MESH","ARMATURE","EMPTY"}, bake_anim=False, **opts)
    if "FINISHED" not in result or not path.is_file() or not path.stat().st_size:
        raise RuntimeError("Export failed")

if __name__=="__main__":
    inspect()
