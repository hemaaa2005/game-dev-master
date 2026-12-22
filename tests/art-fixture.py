import bpy, math
bpy.ops.wm.read_factory_settings(use_empty=True)
parts=[]
def material(name,rgb,metal):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    bs=m.node_tree.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value=(*rgb,1)
    bs.inputs["Metallic"].default_value=metal
    bs.inputs["Roughness"].default_value=.34
    m.diffuse_color=(*rgb,1)
    return m
steel=material("Graphite",(.035,.07,.09),.7)
body=material("Ocean",(.015,.32,.38),.5)
mark=material("Signal",(1,.37,.04),.2)
def ring(radius,z,h,mat,x=0,y=0,n=64):
    bpy.ops.mesh.primitive_cylinder_add(vertices=n,radius=radius,depth=h,location=(x,y,z))
    ob=bpy.context.object
    ob.data.materials.append(mat)
    parts.append(ob)
ring(.42,.6,1.06,body)
for z in (.06,.38,.82,1.14):
    ring(.449,z,.095,steel)
    ring(.471,z,.026,mark)
ring(.37,1.2,.04,body)
ring(.19,1.24,.055,steel)
ring(.14,1.28,.04,mark)
for i in range(8):
    a=i*math.pi/4
    ring(.033,1.236,.045,steel,.30*math.cos(a),.30*math.sin(a),12)
for ob in parts: ob.select_set(True)
bpy.context.view_layer.objects.active=parts[0]
bpy.ops.object.join()
bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
bpy.context.object.name="Coolant"
