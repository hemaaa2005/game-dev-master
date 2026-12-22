"""Static, single mesh only. Run in a disposable Blender background session."""
import bpy, sys, json, math, hashlib, runpy
from pathlib import Path
from mathutils import Vector

def info(ob):
    mesh=ob.data
    mesh.calc_loop_triangles()
    uv=mesh.uv_layers.active
    if not uv or not mesh.loop_triangles:
        raise ValueError("Missing UV or triangles")
    for tri in mesh.loop_triangles:
        a,b,c=[uv.data[i].uv for i in tri.loops]
        if tri.area<1e-12 or not math.isfinite(tri.area) or not abs((b-a).cross(c-a))>1e-12:
            raise ValueError("Invalid geometry or collapsed UV")
    coords=[ob.matrix_world @ Vector(v) for v in ob.bound_box]
    bounds=[fn(p[i] for p in coords) for fn in (min,max) for i in range(3)]
    mats={p.material_index for p in mesh.polygons}
    if any(i>=len(mesh.materials) or not mesh.materials[i] for i in mats):
        raise ValueError("Unassigned material")
    return dict(triangles=len(mesh.loop_triangles),bounds=bounds,materials=len(mats))

def main():
    if not bpy.app.background: raise ValueError("Run in background only")
    args=sys.argv[sys.argv.index("--")+1:]
    dest=Path(args[0]).resolve()
    budget=int(args[1])
    if budget<=0 or len(args)!=2: raise ValueError("Expected new directory and positive triangle limit")
    if dest.exists(): raise FileExistsError(dest)
    src,=bpy.context.selected_objects
    if src.type!='MESH' or src.parent or src.animation_data or src.data.shape_keys or src.find_armature() or src.constraints:
        raise ValueError("Select one static unparented mesh")
    if any(src.modifiers): raise ValueError("Apply reviewed modifiers on a copy first")
    if max(abs(src.matrix_world[i][j]-int(i==j)) for i in range(4) for j in range(4))>1e-5:
        raise ValueError("Expected applied transforms and pivot at world origin")
    if abs(bpy.context.scene.unit_settings.scale_length-1)>1e-6: raise ValueError("Use meter scale")
    base=info(src)
    if base["triangles"]>budget: raise ValueError("LOD0 over budget")
    dest.mkdir()
    report=dict(source=src.name,blender=bpy.app.version_string,budget=budget,status="pending",levels=[])
    manifest=dest/"report.json"
    def save(): manifest.write_text(json.dumps(report,indent=2),encoding="utf8")
    save()
    previous=budget+1
    for i,ratio in enumerate((1,.55,.25)):
        bpy.ops.object.select_all(action='DESELECT')
        ob=src.copy()
        ob.data=src.data.copy()
        bpy.context.collection.objects.link(ob)
        ob.name="Prop_LOD"+str(i)
        ob.select_set(True)
        bpy.context.view_layer.objects.active=ob
        if i:
            mod=ob.modifiers.new("Reduction","DECIMATE")
            mod.ratio=ratio
            mod.use_collapse_triangulate=True
            bpy.ops.object.modifier_apply(modifier=mod.name)
        bpy.context.view_layer.update()
        row=info(ob)
        if row["triangles"]>=previous: raise ValueError("No LOD reduction")
        previous=row["triangles"]
        compare(base,row,.02,False)
        row.update(level=i,files=[])
        report["levels"].append(row)
        for fmt in ("glb","fbx"):
            path=dest/("Prop_LOD%d.%s"%(i,fmt))
            opts=dict(filepath=str(path),use_selection=True)
            if fmt=="glb":
                result=bpy.ops.export_scene.gltf(export_format="GLB",export_animations=False,**opts)
            else:
                result=bpy.ops.export_scene.fbx(bake_anim=False,add_leaf_bones=False,axis_forward="-Z",axis_up="Y",**opts)
            if 'FINISHED' not in result or not path.stat().st_size: raise RuntimeError(path)
            row["files"].append(dict(name=path.name,bytes=path.stat().st_size,sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
        save()
    for row in report["levels"]:
        for entry in row["files"]:
            bpy.ops.wm.read_factory_settings(use_empty=True)
            path=dest/entry["name"]
            importer=bpy.ops.import_scene.gltf if path.suffix==".glb" else bpy.ops.import_scene.fbx
            importer(filepath=str(path))
            obj,=[o for o in bpy.context.scene.objects if o.type=='MESH']
            actual=info(obj)
            compare(row,actual,.0001,True)
            entry["roundtrip"]=actual
            save()
    report["status"]="passed"
    save()
    print("GDM_PASS", [r["triangles"] for r in report["levels"]])

def compare(ref,row,tolerance,exact):
    if row["materials"]!=ref["materials"] or (exact and row["triangles"]!=ref["triangles"]):
        raise ValueError("Material count or triangles changed")
    for i,(a,b) in enumerate(zip(ref["bounds"],row["bounds"])):
        axis=i%3
        size=ref["bounds"][axis+3]-ref["bounds"][axis]
        if abs(a-b)>max(1e-5,size*tolerance): raise ValueError("Bounds changed")

if __name__=="__main__": main()
