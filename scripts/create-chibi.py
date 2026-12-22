import bpy as b, math, os
from mathutils import Vector
from math import sin, cos, pi
out=os.path.abspath('public/presentation')
b.ops.object.select_all(action='SELECT')
b.ops.object.delete(use_global=False)
def material(name,c,rough=.45,glow=0):
    m=b.data.materials.new(name); m.diffuse_color=(*c,1); m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*c,1)
    p.inputs['Roughness'].default_value=rough
    p.inputs['Emission Color'].default_value=(*c,1)
    p.inputs['Emission Strength'].default_value=glow
    return m
skin=material('Peach skin',(.72,.39,.26),.55)
blush=material('Warm cheeks',(.72,.25,.24))
hair=material('Indigo black hair',(.022,.015,.051),.27)
shine=material('Indigo hair highlights',(.068,.045,.14),.29)
ink=material('Lashes',(.025,.009,.035))
white=material('Warm white',(.92,.91,.98),.32)
iris=material('Amethyst iris',(.17,.052,.34),.25)
irislight=material('Iris light',(.46,.15,.7),.25,.12)
hood=material('Violet tech fleece',(.22,.025,.56),.62)
edge=material('Lavender piping',(.57,.14,1),.38,.12)
denim=material('Graphite denim',(.022,.025,.045),.75)
seam=material('Denim stitching',(.11,.12,.19))
rubber=material('Sneaker rubber',(.68,.72,.82),.6)
cyan=material('Cyan embroidery',(.025,.66,1),.35,.5)
def smooth(o,m):
    o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=True
    return o
def orb(n,loc,scale,m,rot=None):
    b.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=24,location=loc)
    o=b.context.object;o.name=n;o.scale=scale
    if rot:o.rotation_euler=rot
    return smooth(o,m)
def mesh(n,vs,fs,m,sub=0):
    d=b.data.meshes.new(n);d.from_pydata(vs,[],fs);d.update()
    o=b.data.objects.new(n,d);b.context.collection.objects.link(o);smooth(o,m)
    if sub:
        mod=o.modifiers.new('Sculpt smoothing','SUBSURF');mod.levels=sub
    return o
def loft(n,rows,m,exponent=1):
    # rows are (z, x center, y center, width, depth)
    vs=[];fs=[];N=48
    def sp(v):return math.copysign(abs(v)**exponent,v)
    for z,x,y,w,d in rows:
        for i in range(N):
            a=2*pi*i/N;vs.append((x+w*sp(cos(a)),y+d*sp(sin(a)),z))
    for j in range(len(rows)-1):
        for i in range(N):
            a=j*N+i;c=j*N+(i+1)%N;fs.append((a,c,c+N,a+N))
    fs.extend([tuple(reversed(range(N))),tuple((len(rows)-1)*N+i for i in range(N))])
    return mesh(n,vs,fs,m,2)
def stroke(n,pts,r,m):
    d=b.data.curves.new(n,'CURVE');d.dimensions='3D';d.resolution_u=24;d.bevel_depth=r;d.bevel_resolution=4
    s=d.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for p,co in zip(s.bezier_points,pts):
        p.co=co;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
    o=b.data.objects.new(n,d);b.context.collection.objects.link(o);d.materials.append(m)
# Face with a tapered jaw and a broad, gently flattened forehead.
loft('Face',[(2.38,0,-.035,.10,.15),(2.42,0,-.04,.22,.23),
 (2.53,0,-.035,.35,.29),(2.72,0,-.02,.415,.33),
 (2.93,0,0,.42,.33),(3.10,0,.01,.35,.28),(3.17,0,.01,.17,.17)],skin,.82)
orb('Neck',(0,0,2.35),(.15,.15,.20),skin)
for s in [-1,1]:
    orb('Ear',(s*.405,0,2.70),(.085,.095,.14),skin)
    orb('Ear detail',(s*.449,-.063,2.70),(.037,.033,.075),blush)
    # Almond eye surfaces and layered irises.
    x=s*.18
    orb('Eye white',(x,-.309,2.77),(.145,.055,.100),white,(0,s*.10,s*.10))
    orb('Iris',(x,-.360,2.765),(.067,.026,.092),iris)
    orb('Iris lower glow',(x,-.38,2.72),(.053,.012,.044),irislight)
    orb('Pupil',(x,-.388,2.78),(.037,.016,.068),ink)
    orb('Catchlight',(x-.022,-.406,2.825),(.025,.010,.030),white)
    orb('Catchlight small',(x+.036,-.399,2.744),(.012,.008,.015),white)
    stroke('Upper lash',[(s*.045,-.343,2.79),(s*.13,-.366,2.876),
        (s*.25,-.351,2.86),(s*.326,-.305,2.81)],.014,ink)
    stroke('Outer lash',[(s*.28,-.33,2.85),(s*.35,-.30,2.88)],.015,ink)
    stroke('Lower lid',[(s*.08,-.335,2.687),(s*.19,-.35,2.665),(s*.29,-.31,2.70)],.009,blush)
    stroke('Eyebrow',[(s*.07,-.33,2.96),(s*.19,-.34,3.00),(s*.30,-.29,2.98)],.025,hair)
    orb('Cheek',(s*.26,-.291,2.61),(.065,.006,.020),blush)
orb('Nose',(0,-.35,2.65),(.040,.052,.050),skin)
stroke('Smile',[(-.095,-.296,2.53),(0,-.32,2.505),(.095,-.296,2.54)],.012,blush)
# Hair cap and individually tapered sculpted locks.
orb('Hair crown',(0,.055,3.055),(.443,.355,.26),hair)
def lock(n,points,widths,depths,m):
    vs=[];fs=[];N=16
    for j,p in enumerate(points):
        for i in range(N):
            a=2*pi*i/N
            vs.append((p[0]+widths[j]*cos(a),p[1]+depths[j]*sin(a),p[2]))
    for j in range(len(points)-1):
        for i in range(N):
            a=j*N+i;c=j*N+(i+1)%N;fs.append((a,c,c+N,a+N))
    return mesh(n,vs,fs,m,2)
for i in range(8):
    x=-.39+i*.105
    tip=2.99+.065*sin(i*.77)
    pts=[(x*.63+.12,-.07,3.29),(x*.87+.075,-.23,3.23),
         (x+.015,-.335,3.12),(x-.06,-.35,tip+.045),(x-.095,-.32,tip)]
    lock('Swept fringe',pts,[.025,.088,.083,.045,.002],[.02,.055,.046,.026,.002],hair)
    stroke('Hair sheen',[(x+.055,-.25,3.22),(x+.015,-.371,3.13),(x-.035,-.374,3.065)],.004,shine)
for s in [-1,1]:
    for i in range(4):
        y=-.17+i*.13
        lock('Layered side hair',[(s*.32,y,3.20),(s*.42,y,3.06),
          (s*.43,y,2.90),(s*.38,y,2.75-i*.02)],
          [.06,.075,.06,.005],[.07,.10,.09,.005],hair)
# Hoodie shaped around shoulders, waist and hem.
loft('Hoodie body',[(1.28,0,0,.36,.24),(1.32,0,0,.40,.26),
 (1.48,0,0,.39,.265),(1.82,0,0,.42,.27),(2.10,0,0,.45,.255),
 (2.23,0,0,.33,.21),(2.27,0,0,.20,.17)],hood,.85)
orb('Hood folded back',(0,.19,2.22),(.36,.23,.25),hood)
orb('Collar',(0,-.01,2.24),(.27,.20,.12),edge)
loft('Ribbed hem',[(1.26,0,0,.37,.245),(1.29,0,0,.40,.265),(1.36,0,0,.39,.26)],hood,.82)
for s in [-1,1]:
    stroke('Drawcord',[(s*.12,-.19,2.25),(s*.13,-.275,2.04),(s*.14,-.28,1.85)],.015,white)
    orb('Cord aglet',(s*.14,-.28,1.84),(.023,.023,.055),edge)
    stroke('Pocket opening',[(s*.28,-.228,1.63),(s*.22,-.255,1.53),(s*.20,-.26,1.44)],.014,edge)
stroke('Pocket bottom',[(-.20,-.26,1.44),(0,-.275,1.42),(.20,-.26,1.44)],.012,edge)
stroke('Embroidered A',[(-.28,-.253,1.94),(-.23,-.269,2.06),(-.18,-.266,1.94)],.013,cyan)
stroke('Embroidered bar',[(-.26,-.266,1.98),(-.20,-.269,1.98)],.009,cyan)
for s in [-1,1]:
    # Continuous sleeves and denim legs.
    y=s*.20
    loft('Sleeve',[(1.48,s*.53,y,.105,.11),(1.55,s*.55,y,.13,.14),
      (1.79,s*.53,y*.6,.15,.16),(2.06,s*.39,0,.17,.18),
      (2.15,s*.34,0,.12,.14)],hood)
    orb('Cuff',(s*.53,y,1.49),(.11,.115,.095),edge)
    orb('Hand',(s*.53,y,1.35),(.095,.10,.15),skin)
    orb('Thumb',(s*.46,y-.065,1.37),(.046,.053,.09),skin)
    for j in range(3):
        orb('Finger',(s*(.49+j*.038),y-.022,1.265+abs(j-1)*.012),(.027,.048,.075),skin)
orb('Trouser waist',(0,0,1.25),(.34,.23,.20),denim)
for s in [-1,1]:
    y=-s*.26
    loft('Denim leg',[(.25,s*.19,y,.115,.12),(.32,s*.19,y,.12,.13),
     (.66,s*.18,y*.6,.145,.15),(.94,s*.17,y*.22,.17,.18),
     (1.25,s*.16,0,.17,.19)],denim,.88)
    stroke('Outer seam',[(s*.32,0,1.20),(s*.33,y*.6,.67),(s*.30,y,.30)],.009,seam)
    # Layered low-top sneakers with outsole, collar, tongue and laces.
    x=s*.19
    loft('Outsole',[(.045,x,y-.10,.14,.28),(.065,x,y-.10,.17,.32),
      (.13,x,y-.10,.17,.32),(.15,x,y-.10,.16,.30)],rubber,.60)
    loft('Leather upper',[(.14,x,y-.10,.16,.30),(.19,x,y-.10,.16,.29),
      (.26,x,y-.055,.14,.23),(.32,x,y+.015,.12,.15)],white,.68)
    orb('Sneaker tongue',(x,y-.12,.28),(.10,.17,.048),white)
    for j in range(4):
        yy=y-.23+j*.057
        stroke('Lace',[(x-.085,yy,.265+j*.009),(x,yy-.015,.285+j*.009),
                        (x+.085,yy,.265+j*.009)],.012,rubber)
    stroke('Side panel',[(x+s*.153,y+.10,.23),(x+s*.165,y-.03,.18),
      (x+s*.155,y-.19,.23)],.015,rubber)
# Convert curves and modifiers for consistent web export.
b.ops.object.select_all(action='DESELECT')
for o in list(b.context.scene.objects):
    if o.type=='CURVE':
        o.select_set(True);b.context.view_layer.objects.active=o
        b.ops.object.convert(target='MESH');o.select_set(False)
for o in b.context.scene.objects:
    if o.type=='MESH':o.select_set(True)
b.ops.export_scene.gltf(filepath=os.path.join(out,'aof-chibi.glb'),export_format='GLB',use_selection=True,export_apply=True)
b.ops.object.select_all(action='DESELECT')
scene=b.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=32;scene.cycles.use_denoising=True
scene.render.resolution_x=800;scene.render.resolution_y=1000;scene.render.resolution_percentage=100
scene.render.film_transparent=True
scene.world.color=(.16,.16,.16)
def light(n,pos,col,power,size):
    d=b.data.lights.new(n,'AREA');d.energy=power;d.color=col;d.shape='DISK';d.size=size
    o=b.data.objects.new(n,d);b.context.collection.objects.link(o);o.location=pos
    o.rotation_euler=(Vector((0,0,1.7))-o.location).to_track_quat('-Z','Y').to_euler()
light('Soft key',(1,-4,5),(1,.84,.73),480,4)
light('Violet rim',(-3,1,3),(.55,.08,1),500,3)
light('Cyan rim',(3,1,3),(.03,.65,1),420,3)
d=b.data.cameras.new('Portrait');cam=b.data.objects.new('Portrait',d)
b.context.collection.objects.link(cam);cam.location=(2,-8,3.3)
cam.rotation_euler=(Vector((0,0,1.65))-cam.location).to_track_quat('-Z','Y').to_euler()
d.type='ORTHO';d.ortho_scale=3.85;scene.camera=cam
scene.view_settings.view_transform='AgX'
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=os.path.join(out,'aof-chibi.blend'))
scene.render.image_settings.file_format='PNG'
scene.render.filepath=os.path.join(out,'aof-chibi.png')
b.ops.render.render(write_still=True)
