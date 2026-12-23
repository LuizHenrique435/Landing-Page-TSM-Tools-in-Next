// Estudo de forma. O perfil é ilustrativo e não representa uma especificação de fabricação.
export function millViewer(host,T,manufacturing=false){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,5,-5,.1,100)
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 const lightbox=document.createElement('canvas')
 lightbox.width=1024;lightbox.height=512
 const ctx=lightbox.getContext('2d'),g=ctx.createLinearGradient(0,0,0,512)
 ;['#bfdaff','#061428','#edfaff','#485675','#0d213d','#7a98ad','#fff'].forEach((v,i)=>g.addColorStop(i/6,v))
 ctx.fillStyle=g;ctx.fillRect(0,0,1024,512)
 for(const x of [50,302,548,801]){
  ctx.fillStyle='#020914';ctx.fillRect(x,60,112,380)
  ctx.fillStyle='white';ctx.fillRect(x+22,70,55,360);ctx.fillRect(x+89,70,8,360)
 }
 const env=new T.CanvasTexture(lightbox);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace
 scene.environment=env
 function metal(color,roughness=.22){
  return new T.MeshStandardMaterial({color,roughness,metalness:.9,side:T.DoubleSide,envMapIntensity:1.6})
 }
 const steel=metal(0xced9e8),polished=metal(0xf8fcff,.14),gold=metal(0xf5be62,.25),bronze=metal(0x795438,.35),blue=metal(0x168aca),block=metal(0x64849c,.46)
 const key=new T.DirectionalLight(0xfff4df,2.5);key.position.set(-4,7,3)
 const rim=new T.DirectionalLight(0xb7eaff,2.2);rim.position.set(4,-4,2)
 scene.add(key,rim,new T.HemisphereLight(0xffffff,0x83aedb,1.5))
 const pivot=new T.Group(),axis=new T.Group(),tool=new T.Group(),head=new T.Group(),stock=new T.Group()
 scene.add(pivot);pivot.add(axis,stock);axis.add(tool);tool.add(head)
 function mesh(group,geo,material){
  const m=new T.Mesh(geo,material);group.add(m);return m
 }
 function turn(profile,mat){
  mesh(tool,new T.LatheGeometry(profile.map(([y,r])=>new T.Vector2(r,y)),120),mat)
 }
 turn([[-.4,0],[-.4,.68],[-.2,.73],[.18,.73],[.34,.82],[4.42,.82],[4.52,.73],[4.52,0]],steel)
 turn([[.44,.821],[.53,.821]],blue)
 turn([[.58,.822],[.6,.822]],polished)
 // Sweep a relieved land, a sharp lip and a concave flute around the solid core.
 function rebuild(n){
  for(const m of [...head.children]){head.remove(m);m.geometry.dispose()}
  const step=2*Math.PI/n, profile=[[0,1],[.035,1],[.17,.94],[.25,.83],[.36,.65],[.48,.54],[.61,.5],[.74,.51],[.85,.59],[.94,.77],[1,1]]
  const positions=[],indices=[],geo=new T.BufferGeometry()
  for(let tooth=0;tooth<n;tooth++){
   for(let k=0;k<profile.length-1;k++){
    const start=indices.length
    for(let j=0;j<=100;j++){
     const y=-4.5+4.3*j/100
     const blend=Math.min(1,Math.max(0,(y+.92)/.72))
     for(const [a,r] of profile.slice(k,k+2)){
      const angle=step*(tooth+a)+(y+4.5)*.69
      const radius=r*(1-blend)+.73*blend
      positions.push(radius*Math.cos(angle),y,radius*Math.sin(angle))
     }
     if(j){
      const b=positions.length/3-4
      indices.push(b,b+2,b+1,b+1,b+2,b+3)
     }
    }
    geo.addGroup(start,indices.length-start,k===0?0:k<4?1:k===9?0:2)
   }
   const face=indices.length
   if(tooth===0)geo.userData.faceStart=positions.length/3
   for(let k=0;k<profile.length-1;k++){
    const base=positions.length/3
    positions.push(0,-4.38,0)
    for(const [a,r] of profile.slice(k,k+2)){
     const phi=step*(tooth+a)
     positions.push(r*Math.cos(phi),-4.5+.16*Math.sin(a*Math.PI),r*Math.sin(phi))
    }
    indices.push(base,base+1,base+2)
   }
   geo.addGroup(face,indices.length-face,1)
   if(tooth===0)geo.userData.stride=positions.length/3
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals()
  mesh(head,geo,[polished,gold,bronze])
 }
 rebuild(4)
 // Preserve the finished profile. Move vertices radially as the grinding front passes.
 const cutter=head.children[0],geometry=cutter.geometry
 const surface=geometry.attributes.position
 const finished=manufacturing?surface.array.slice():null
 const silver=new T.Color(0xd2dce4),shadow=new T.Color(0x667684)
 const coating=gold.color.clone(),channel=bronze.color.clone()
 let formed=-1
 function grind(stage,fraction){
  const depth=stage===0?0:stage>=3?2:stage-1+Math.min(1,fraction*1.25)
  if(depth!==formed){
   formed=depth
   for(let i=0;i<finished.length;i+=3){
    const x=finished[i],y=finished[i+1],z=finished[i+2],r=Math.hypot(x,z)
    const blank=1-.27*T.MathUtils.smoothstep(y,-.92,-.2)
    const flute=T.MathUtils.smoothstep(depth*1.21-(y+4.5)/4.3,0,.2)
    const edge=stage<2?0:T.MathUtils.smoothstep(fraction,0,.8)
    const rough=r+.07*Math.max(0,1-r)
    const radius=blank+(rough+(r-rough)*edge-blank)*flute
    const scale=r?radius/r:1
    const face=(i/3)%geometry.userData.stride>=geometry.userData.faceStart
    surface.setXYZ(i/3,x*scale,face?-4.5+(y+4.5)*edge:y,z*scale)
   }
   surface.needsUpdate=true
   geometry.computeVertexNormals()
   // On the unground cylinder the tooth seams must not catch the light.
   if(depth<1){
    const normals=geometry.attributes.normal
    for(let v=0;v<surface.count;v++){
     if(v%geometry.userData.stride>=geometry.userData.faceStart)continue
     const y=surface.getY(v)
     if(y>-.92||depth*1.21>(y+4.5)/4.3)continue
     normals.setXYZ(v,surface.getX(v),0,surface.getZ(v))
    }
   }
  }
  const coat=stage<3?0:stage===3?T.MathUtils.smoothstep(fraction,0,.85):1
  gold.color.copy(silver).lerp(coating,coat)
  bronze.color.copy(silver).lerp(shadow,Math.min(1,depth)).lerp(channel,coat)
 }
 function box(w,h,d,x,y,z,mat){
  const m=mesh(stock,new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);return m
 }
 box(8,1.05,4.4,0,-5.025,0,block)
 for(const sign of [-1,1])box(8,.55,1.2,0,-4.225,sign*1.6,steel)
 const uncut=box(1,.55,2,0,-4.225,0,steel)
 // The swept slot leaves a semicircular boundary at the leading end of the cutter.
 const nose=new T.Shape()
 nose.moveTo(0,-1)
 for(let j=0;j<=40;j++){
  const a=-Math.PI/2+j*Math.PI/40
  nose.lineTo(Math.cos(a),Math.sin(a))
 }
 nose.lineTo(1,1);nose.lineTo(1,-1);nose.closePath()
 const end=mesh(stock,new T.ExtrudeGeometry(nose,{depth:.55,bevelEnabled:false}),steel)
 end.rotation.x=-Math.PI/2;end.position.y=-4.5
 let mode=0,zoom=1,tilt=0,rotation=0,clock=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
 let visible=!manufacturing,dirty=true,drag,last=0,interpolate=false
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const presets=[[-.58,0,-.76,0,10.6],[-1.01,0,-.53,-3.28,4.45],[.57,-.36,0,-1.75,12.2]]
 let pose=[...presets[0]]
 const canvas=renderer.domElement
 host.appendChild(canvas)
 if(!manufacturing)canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,rotation,tilt];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
  if(!drag)return
  rotation=drag[2]+(e.clientX-drag[0])*.014
  tilt=Math.max(-.48,Math.min(.48,drag[3]+(e.clientY-drag[1])*.007));dirty=true
 }
 canvas.onlostpointercapture=()=>drag=null
 const visibility=new IntersectionObserver(([e])=>{visible=e.isIntersecting;dirty=true})
 visibility.observe(host)
 const size=new ResizeObserver(()=>{renderer.setSize(host.clientWidth,host.clientHeight);dirty=true})
 size.observe(host)
 let raf
 function frame(ms){
  raf=requestAnimationFrame(frame)
  const dt=Math.min(.05,(ms-last)/1000);last=ms
  if(!visible||(!dirty&&!playing&&!interpolate))return
  if(playing&&!drag&&!manufacturing){clock+=dt;rotation+=dt*(mode===2?8:.53)}
  const target=[...presets[mode]]
  if(manufacturing&&mode===0)target.splice(0,5,-.38,0,-1.08,0,9.9)
  target[4]/=zoom
  interpolate=false
  pose=pose.map((v,i)=>{
   if(reduced||Math.abs(target[i]-v)<.001)return target[i]
   interpolate=true
   return v+(target[i]-v)*(1-Math.exp(-dt*6))
  })
  const [x,y,z,focus,span]=pose
  pivot.rotation.set(x+tilt,y,z)
  const t=clock%7,progress=Math.min(1,t/5.6),cut=mode===2
  stock.visible=cut&&Math.abs(z)<.12
  const pos=cut?-3.95+6.95*progress:0
  const lift=cut?Math.min(1,Math.max(0,(t-5.6)*2)):0
  axis.position.set(pos,-focus+lift*1.6,0);stock.position.y=-focus
  end.position.x=pos
  uncut.visible=pos<3;uncut.scale.x=3-pos;uncut.position.x=(pos+5)/2
  tool.rotation.y=rotation
  const ratio=host.clientWidth/host.clientHeight
  camera.top=span*.5/Math.min(1,ratio);camera.bottom=-camera.top
  camera.right=camera.top*ratio;camera.left=-camera.right;camera.position.z=24
  camera.updateProjectionMatrix();renderer.render(scene,camera);dirty=false
 }
 raf=requestAnimationFrame(frame)
 return {
  dispose(){
   cancelAnimationFrame(raf)
   visibility.disconnect()
   size.disconnect()
   scene.traverse(node=>node.geometry?.dispose())
   for(const material of [steel,polished,gold,bronze,blue,block]) material.dispose()
   env.dispose()
   renderer.dispose()
   canvas.remove()
  },
  stage(i,fraction){
   playing=false
   rotation=i===4?fraction*56:(i+fraction)*2.6
   mode=i===4?2:i===2?1:0
   clock=i===4?fraction*7:0
   grind(i,fraction)
   dirty=true
  },
  scene(i){mode=i;zoom=1;tilt=rotation=0;clock=i===2&&!playing?3:0;dirty=true},
  count(n){rebuild(n);dirty=true},
  zoom(k){zoom=Math.min(2.3,Math.max(.75,zoom*k));dirty=true},
  toggle(){playing=!playing;return playing},
  get playing(){return playing}
 }
}
