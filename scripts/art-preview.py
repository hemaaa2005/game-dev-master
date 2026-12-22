import bpy, sys, json, hashlib
from pathlib import Path
from mathutils import Vector
if not bpy.app.background: raise ValueError("Background only")
root=Path(sys.argv[sys.argv.index("--")+1]).resolve()
report=json.loads((root/"report.json").read_text())
if report["status"]!="passed": raise ValueError("Incomplete set")
out=root/"preview.png"
if out.exists(): raise FileExistsError(out)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine="CYCLES"
scene.cycles.samples=6
scene.cycles.use_denoising=True
scene.render.resolution_x=1080
scene.render.resolution_y=480
scene.render.resolution_percentage=100
scene.world=bpy.data.worlds.new("Studio")
scene.world.color=(.035,.05,.085)
box=report["levels"][0]["bounds"]
unit=max(box[i+3]-box[i] for i in range(3))
center=Vector([(box[i+3]+box[i])/2 for i in range(3)])
for row in report["levels"]:
    item=next(f for f in row["files"] if f["name"].endswith(".glb"))
    path=root/item["name"]
    if hashlib.sha256(path.read_bytes()).hexdigest()!=item["sha256"]: raise ValueError("Changed GLB")
    bpy.ops.import_scene.gltf(filepath=str(path))
    ob,=[o for o in bpy.context.selected_objects if o.type=="MESH"]
    ob.matrix_world.translation+=Vector(((row["level"]-1)*1.15,0,0))*unit-center
bpy.ops.object.camera_add(location=(0,-6*unit,3*unit))
cam=bpy.context.object
cam.rotation_euler=(-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO'
cam.data.ortho_scale=3.5*unit
scene.camera=cam
for pos,rgb,power in [((-3,-4,5),(1,.92,.84),700),((3,-2,2),(.56,.84,1),400),((0,2,3),(.68,.9,1),600)]:
    bpy.ops.object.light_add(type='AREA',location=Vector(pos)*unit)
    ob=bpy.context.object
    ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()
    ob.data.energy=power*unit**2
    ob.data.size=3*unit
    ob.data.color=rgb
scene.render.filepath=str(out)
bpy.ops.render.render(write_still=True)
