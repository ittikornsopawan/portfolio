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
skin=material('Warm skin',(.69,.35,.22),.52)
black=material('Soft black hair',(.012,.011,.019),.36)
strand=material('Hair sheen',(.026,.024,.036),.38)
glass=material('Black acetate frames',(.018,.020,.03),.26)
iris=material('Dark eyes',(.036,.018,.014),.19)
lightmat=material('Eye glints',(.95,.92,.86),.2)
lip=material('Smile',(.37,.13,.10),.55)
jacket=material('Indigo zip hoodie',(.12,.095,.46),.72)
rib=material('Ribbed cuffs',(.095,.072,.34),.78)
stitch=material('Indigo stitching',(.22,.18,.56),.7)
shirt=material('Ivory tee',(.89,.87,.81),.8)
denim=material('Charcoal trousers',(.033,.037,.046),.8)
thread=material('Trouser stitching',(.095,.10,.12),.8)
shoe=material('Blue sneaker panels',(.10,.13,.40),.55)
rubber=material('Ivory rubber',(.81,.83,.86),.65)
metal=material('Zip metal',(.55,.52,.45),.3)
# Subtle fabric microstructure in Blender.
for m in [jacket,rib,denim,shirt]:
    nt=m.node_tree; p=nt.nodes.get('Principled BSDF')
    noise=nt.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=220
    bump=nt.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.16
    bump.inputs['Distance'].default_value=.012
    nt.links.new(noise.outputs['Fac'],bump.inputs['Height']);nt.links.new(bump.outputs['Normal'],p.inputs['Normal'])
def tube(n,points,radii,m):
    vs=[];fs=[];N=24
    for j,co in enumerate(points):
        p=Vector(co)
        t=(Vector(points[min(j+1,len(points)-1)])-Vector(points[max(j-1,0)])).normalized()
        u=t.cross(Vector((0,1,0)))
        if u.length<.01:u=t.cross(Vector((1,0,0)))
        u.normalize();v=t.cross(u).normalized()
        for i in range(N):
            a=2*pi*i/N;vs.append(tuple(p+radii[j]*(u*cos(a)+v*sin(a))))
    for j in range(len(points)-1):
        for i in range(N):
            a=j*N+i;c=j*N+(i+1)%N;fs.append((a,c,c+N,a+N))
    fs.extend([tuple(reversed(range(N))),tuple((len(points)-1)*N+i for i in range(N))])
    return mesh(n,vs,fs,m,2)
# Slim straight trousers and stitched hems
for side in [-1,1]:
    x=side*.30
    loft('Trouser leg',[(.32,x,0,.19,.19),(.38,x,0,.20,.20),
      (1.12,x,0,.21,.22),(1.90,side*.27,0,.24,.25),
      (2.38,side*.23,0,.25,.26)],denim,.8)
    loft('Turned hem',[(.31,x,0,.19,.19),(.33,x,0,.21,.21),
      (.43,x,0,.21,.21)],denim,.8)
    stroke('Outer trouser seam',[(side*.49,0,.42),(side*.49,0,1.15),
      (side*.49,0,1.85),(side*.45,0,2.30)],.009,thread)
orb('Trouser waist',(0,0,2.35),(.48,.29,.27),denim)
# Sneakers with layered sole, upper, heel, tongue and laces
for side in [-1,1]:
    x=side*.31
    loft('Rubber outsole',[(.025,x,-.14,.20,.38),(.055,x,-.14,.23,.40),
      (.15,x,-.14,.23,.40),(.17,x,-.14,.22,.39)],rubber,.62)
    loft('Sneaker blue upper',[(.15,x,-.14,.22,.38),(.21,x,-.14,.22,.38),
      (.32,x,-.09,.20,.31),(.40,x,.015,.17,.20)],shoe,.7)
    orb('White toe cap',(x,-.40,.215),(.205,.15,.10),rubber)
    orb('Tongue',(x,-.17,.34),(.135,.22,.055),shoe)
    for j in range(5):
        y=-.31+j*.057
        stroke('White laces',[(x-.12,y,.30+j*.018),(x,y-.022,.33+j*.018),
          (x+.12,y,.30+j*.018)],.018,rubber)
    stroke('Shoe side trim',[(x+side*.208,.10,.29),(x+side*.225,-.04,.21),
      (x+side*.215,-.23,.26)],.025,rubber)
# Hoodie torso and rib knit waistband
loft('Hoodie body',[(2.38,0,0,.49,.29),(2.47,0,0,.53,.31),
 (2.74,0,0,.50,.30),(3.20,0,0,.52,.32),(3.57,0,0,.61,.32),
 (3.75,0,0,.51,.28),(3.83,0,0,.29,.21)],jacket,.8)
loft('Ribbed waistband',[(2.32,0,0,.47,.28),(2.36,0,0,.51,.31),
 (2.49,0,0,.52,.31)],rib,.8)
for i in range(55):
    a=2*pi*i/55
    x=.505*math.copysign(abs(cos(a))**.8,cos(a))
    y=.305*math.copysign(abs(sin(a))**.8,sin(a))
    stroke('Waist rib',[(x,y,2.35),(x,y,2.47)],.008,stitch)
orb('White undershirt',(0,-.255,3.66),(.24,.065,.24),shirt)
orb('Hood back',(0,.19,3.76),(.44,.29,.26),jacket)
for side in [-1,1]:
    tube('Folded hood edge',[(side*.12,-.26,3.62),(side*.24,-.26,3.79),
      (side*.39,-.08,3.91),(side*.43,.15,3.80)],[.06,.10,.11,.08],jacket)
    stroke('Pocket seam',[(side*.11,-.315,2.82),(side*.38,-.28,2.82),
      (side*.42,-.27,2.53)],.013,stitch)
# Zip tape, teeth and pull
stroke('Zip tape',[(0,-.32,2.38),(0,-.33,2.85),(0,-.34,3.28),(0,-.31,3.58)],.022,rib)
for i in range(41):
    z=2.40+i*.028
    orb('Zipper tooth',((-.012 if i%2 else .012),-.345,z),(.019,.014,.012),metal)
orb('Zip pull',(0,-.36,3.52),(.032,.018,.069),metal)
# Crossed arms, continuous fabric sleeves
tube('Left sleeve', [(-.43,0,3.64),(-.64,-.04,3.52),(-.72,-.22,3.23),
 (-.56,-.43,3.13),(-.20,-.50,3.23),(.14,-.49,3.38)],
 [.18,.21,.21,.21,.18,.14],jacket)
tube('Right sleeve',[(.43,0,3.64),(.64,-.04,3.52),(.72,-.20,3.21),
 (.56,-.43,3.14),(.20,-.56,3.21),(-.18,-.56,3.36)],
 [.18,.21,.21,.21,.18,.14],jacket)
tube('Left cuff',[(.08,-.49,3.35),(.23,-.49,3.42)],[.15,.14],rib)
tube('Right cuff',[(-.11,-.56,3.33),(-.26,-.55,3.40)],[.15,.14],rib)
for side in [-1,1]:
    orb('Hand',(side*.32,-.49,3.44),(.15,.095,.10),skin)
    for j in range(4):
        orb('Finger',(side*(.36+j*.025),-.47+j*.018,3.48-j*.016),
          (.045,.052,.085),skin,(0,side*.5,0))
# Neck and sculpted elongated face
orb('Neck',(0,0,3.94),(.20,.20,.29),skin)
face=loft('Face',[(4.00,0,-.02,.12,.15),(4.05,0,-.02,.23,.23),
 (4.20,0,-.02,.32,.29),(4.44,0,0,.37,.32),(4.68,0,.01,.38,.33),
 (4.89,0,.02,.33,.28),(5.00,0,.02,.19,.19)],skin,.82)
# Sculpt a continuous facial surface. The profile photo guides the oval jaw,
# cheek volume, small nose and smile; the surface remains fully three dimensional.
b.ops.object.select_all(action='DESELECT')
face.select_set(True);b.context.view_layer.objects.active=face
sub=face.modifiers.get('Sculpt smoothing');sub.levels=4
b.ops.object.modifier_apply(modifier=sub.name)
def bump(x,z,cx,cz,wx,wz):
    return math.exp(-((x-cx)/wx)**2-((z-cz)/wz)**2)
for v in face.data.vertices:
    x,y,z=v.co
    if y<-.035:
        fade=min(1,(-y-.035)/.15)
        depth=.085*bump(x,z,0,4.39,.062,.15)
        depth+=.050*bump(x,z,0,4.34,.092,.052)
        depth+=.028*bump(x,z,0,4.12,.16,.065)
        depth+=.019*bump(x,z,0,4.24,.16,.065)
        for side in [-1,1]:
            depth+=.031*bump(x,z,side*.23,4.34,.11,.105)
            depth-=.018*bump(x,z,side*.15,4.49,.11,.065)
        v.co.y-=depth*fade
face.data.update()
face.select_set(False)
for side in [-1,1]:
    x=side*.15
    # Small inset dark eyes, following the proportions of the reference.
    orb('Eye',(x,-.314,4.49),(.046,.025,.047),iris)
    orb('Eye glint',(x-.012,-.337,4.505),(.009,.006,.010),lightmat)
    orb('Ear',(side*.36,0,4.40),(.078,.08,.13),skin)
    orb('Ear inner',(side*.414,-.048,4.40),(.026,.024,.067),lip)
def tapered_stroke(name,points,r,mat):
    stroke(name,points,r,mat)
    spline=b.context.object.data.splines[0] if b.context.object.type=='CURVE' else None
    # stroke creates a data object without changing the active object.
    obj=b.data.objects.get(name)
    if obj:
        bp=obj.data.splines[0].bezier_points
        bp[0].radius=.38;bp[-1].radius=.30
tapered_stroke('Raised brow',[(-.27,-.28,4.64),(-.16,-.32,4.69),(-.065,-.33,4.70)],.022,black)
tapered_stroke('Other brow',[(.065,-.33,4.69),(.16,-.32,4.70),(.27,-.28,4.65)],.021,black)
tapered_stroke('Smile',[(-.14,-.307,4.245),(-.055,-.335,4.222),
 (.04,-.335,4.22),(.14,-.304,4.25)],.012,lip)
# Rounded black glasses
for side in [-1,1]:
    pts=[]
    for i in range(33):
        a=2*pi*i/32
        sp=lambda v:math.copysign(abs(v)**.55,v)
        x=side*.155+.14*sp(cos(a))
        pts.append((x,-.378+abs(x)*.10,4.49+.105*sp(sin(a))))
    stroke('Black acetate rim',pts,.018,glass)
    stroke('Glasses temple',[(side*.29,-.35,4.52),(side*.37,-.15,4.52),
      (side*.39,.03,4.43)],.022,glass)
stroke('Glasses bridge',[(-.025,-.38,4.52),(0,-.398,4.54),(.025,-.38,4.52)],.016,glass)
# Black swept side-part hair, broad sculpted flowing locks
orb('Hair cap',(0,.055,4.82),(.385,.315,.24),black)
for side in [-1,1]:
    orb('Side hair',(side*.31,.055,4.68),(.095,.25,.23),black)
    orb('Sideburn',(side*.32,-.15,4.49),(.045,.065,.13),black)
def hair_wave():
    points=[(-.32,.08,4.80),(-.26,-.10,4.99),(-.10,-.23,5.06),
      (.12,-.26,4.99),(.30,-.22,4.91),(.36,-.14,4.87)]
    widths=[.045,.12,.16,.16,.10,.012]
    depths=[.04,.07,.08,.08,.06,.008]
    vs=[];fs=[];N=24
    for j,co in enumerate(points):
        p=Vector(co)
        t=(Vector(points[min(j+1,len(points)-1)])-Vector(points[max(0,j-1)])).normalized()
        u=t.cross(Vector((0,-1,.5))).normalized()
        v=t.cross(u).normalized()
        for i in range(N):
            a=2*pi*i/N
            vs.append(tuple(p+u*cos(a)*widths[j]+v*sin(a)*depths[j]))
    for j in range(len(points)-1):
        for i in range(N):
            a=j*N+i;c=j*N+(i+1)%N;fs.append((a,c,c+N,a+N))
    mesh('Swept hair wave',vs,fs,black,2)
hair_wave()
# Fine directional grooves follow the crown surface.
for i in range(17):
    y0=-.19+i*.025
    pts=[]
    for j in range(7):
        t=j/6
        x=-.28+.56*t
        y=y0+.035*sin(pi*t)
        q=1-(x/.385)**2-((y-.055)/.315)**2
        if q>.08:
            pts.append((x,y,4.82+.24*math.sqrt(q)+.002))
    if len(pts)>3:
        stroke('Crown strand',pts,.003,strand)
# Export
b.ops.object.select_all(action='DESELECT')
for o in list(b.context.scene.objects):
    if o.type=='CURVE':
        o.select_set(True);b.context.view_layer.objects.active=o
        b.ops.object.convert(target='MESH');o.select_set(False)
for o in b.context.scene.objects:
    if o.type=='MESH':o.select_set(True)
b.ops.export_scene.gltf(filepath=os.path.join(out,'aof-character.glb'),export_format='GLB',use_selection=True,export_apply=True)
b.ops.object.select_all(action='DESELECT')
scene=b.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=32;scene.cycles.use_denoising=True
scene.render.resolution_x=850;scene.render.resolution_y=1000;scene.render.resolution_percentage=100
scene.world.use_nodes=True
nt=scene.world.node_tree;bg=nt.nodes.get('Background')
bg.inputs[0].default_value=(.7,.8,1,1);bg.inputs[1].default_value=.35
ray=nt.nodes.new('ShaderNodeLightPath');back=nt.nodes.new('ShaderNodeBackground')
back.inputs[0].default_value=(.58,.77,1,1);back.inputs[1].default_value=1.7
mix=nt.nodes.new('ShaderNodeMixShader');nt.links.new(ray.outputs['Is Camera Ray'],mix.inputs[0])
nt.links.new(bg.outputs[0],mix.inputs[1]);nt.links.new(back.outputs[0],mix.inputs[2])
nt.links.new(mix.outputs[0],nt.nodes.get('World Output').inputs[0])
def area(n,loc,col,power,size):
    d=b.data.lights.new(n,'AREA');d.energy=power;d.color=col;d.shape='DISK';d.size=size
    o=b.data.objects.new(n,d);b.context.collection.objects.link(o);o.location=loc
    o.rotation_euler=(Vector((0,0,2.5))-o.location).to_track_quat('-Z','Y').to_euler()
area('Key',(2,-5,7),(1,.86,.75),850,5)
area('Fill',(-4,-3,4),(.72,.83,1),550,4)
area('Rim',(2,3,6),(1,.9,.8),800,4)
d=b.data.cameras.new('Character camera');cam=b.data.objects.new('Character camera',d)
b.context.collection.objects.link(cam);cam.location=(2,-10,5.2)
cam.rotation_euler=(Vector((0,0,2.55))-cam.location).to_track_quat('-Z','Y').to_euler()
d.type='ORTHO';d.ortho_scale=5.85;scene.camera=cam
scene.view_settings.view_transform='AgX'
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=os.path.join(out,'aof-character.blend'))
scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.join(out,'aof-character.png')
b.ops.render.render(write_still=True)
# Companion head-and-shoulders view, matching the reference presentation.
cam.location=(1.1,-7,4.9)
cam.rotation_euler=(Vector((0,0,4.25))-cam.location).to_track_quat('-Z','Y').to_euler()
d.ortho_scale=2.15
scene.render.resolution_x=1000
scene.render.resolution_y=1000
scene.render.filepath=os.path.join(out,'aof-character-closeup.png')
b.ops.render.render(write_still=True)
