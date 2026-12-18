"""Blender: blender --background --python blender_import.py -- sample.json studio.blend
Use a fresh Blender process. Builds a separate scene with the stock and raised profiles.
"""
import bpy, json, math, sys
from pathlib import Path
from mathutils import Vector
src, dest = sys.argv[sys.argv.index('--')+1:]
if Path(dest).exists():
    raise FileExistsError(dest)
m=json.loads(Path(src).read_text(encoding='utf-8-sig'))
scene=bpy.data.scenes.new("Plate Studio")
bpy.context.window.scene=scene
scene.unit_settings.system='METRIC'
scene.unit_settings.length_unit='MILLIMETERS'
L,W,T=[m[k]/1000 for k in ('length','width','thickness')]
world=bpy.data.worlds.new("Graphite")
world.color=(.013,.019,.015)
scene.world=world
def material(name,color,metal):
    mat=bpy.data.materials.new(name)
    mat.use_nodes=True
    shader=mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=(*color,1)
    shader.inputs['Metallic'].default_value=metal
    shader.inputs['Roughness'].default_value=.34
    return mat
steel=material("Steel",(.41,.46,.48),1)
accent=material("Selected",(.03,.44,.23),.55)
def profile(name,loops,z,mat):
    data=bpy.data.curves.new(name,'CURVE')
    data.dimensions='2D'
    data.fill_mode='BOTH'
    data.extrude=T/2
    for loop in loops:
        spline=data.splines.new('POLY')
        spline.points.add(len(loop)-1)
        for pt,(x,y) in zip(spline.points,loop):
            pt.co=(x/1000-L/2,W/2-y/1000,0,1)
        spline.use_cyclic_u=True
    obj=bpy.data.objects.new(name,data)
    scene.collection.objects.link(obj)
    obj.location.z=z
    data.materials.append(mat)
    return obj
profile(m['id'],[[(0,0),(L*1000,0),(L*1000,W*1000),(0,W*1000)]],0,steel)
for i,p in enumerate(m['parts']):
    x,y=p['x'],p['y']
    loops=[[(x+a,y+b) for a,b in p['points']]]
    for a,b,r in p['holes']:
        loops.append([(x+a+r*math.cos(j*math.pi/64),y+b-r*math.sin(j*math.pi/64)) for j in range(128)])
    obj=profile(p['id'],loops,T+.002,accent if i==2 else steel)
    obj.keyframe_insert(data_path='location',frame=120)
    obj.location.z+=.4
    obj.keyframe_insert(data_path='location',frame=1)
def point(obj,xyz):
    scene.collection.objects.link(obj)
    obj.location=xyz
    obj.rotation_euler=(-Vector(xyz)).to_track_quat('-Z','Y').to_euler()
D=max(L,W)
cam=bpy.data.objects.new("Hero",bpy.data.cameras.new("Hero"))
point(cam,(.42*D,-D,.95*D))
cam.data.type='ORTHO'
cam.data.ortho_scale=2.25*D
scene.camera=cam
for i,pos in enumerate([(-.5,1,1),(.8,-.3,.6),(-1,-1,.4)]):
    lamp=bpy.data.lights.new(str(i),'AREA')
    lamp.shape='RECTANGLE'
    lamp.size=D
    lamp.size_y=D*.35
    lamp.energy=D*D*[65,28,10][i]
    point(bpy.data.objects.new(str(i),lamp),tuple(k*D for k in pos))
scene.render.resolution_x=1920
scene.render.resolution_y=1080
scene.render.resolution_percentage=100
scene.render.fps=30
scene.frame_end=120
scene.frame_set(120)
bpy.ops.wm.save_as_mainfile(filepath=str(Path(dest).resolve()))
