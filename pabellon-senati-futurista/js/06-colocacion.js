/* placement */
const pick=[new THREE.Mesh(new THREE.PlaneGeometry(240,240),new THREE.MeshBasicMaterial({visible:false})),new THREE.Mesh(new THREE.PlaneGeometry(L,2*D),new THREE.MeshBasicMaterial({visible:false}))];
pick[0].rotation.x=-Math.PI/2;pick[0].position.set(24,0,0);g[0].add(pick[0]);pick[0].position.set(24,0,0);
pick[1].rotation.x=-Math.PI/2;pick[1].position.set(33,.02,0);g[1].add(pick[1]);
let tool=null;const ray=new THREE.Raycaster(),mv=new THREE.Vector2();
function place(ev){mv.set(ev.clientX/innerWidth*2-1,-(ev.clientY/innerHeight)*2+1);ray.setFromCamera(mv,camera);scene.updateMatrixWorld(true);
 const c=[pick[0]];if(g[1].visible)c.push(pick[1]);const h=ray.intersectObjects(c).find(hit=>hit.object===pick[0]||onUpperFloor(hit.point.x,hit.point.z));if(!h)return;
 const f=h.object===pick[1]?1:0,l=g[f].worldToLocal(h.point.clone());
 const npc=put(f,tool,l.x,l.z,Math.random()*6.28,document.getElementById('sit').checked);
 startNpcActivity(npc,f);
}
document.getElementById('tools').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;tool=tool===t?null:t;[...document.querySelectorAll('#tools button')].forEach(x=>x.classList.toggle('on',x.dataset.t===tool))};
document.getElementById('pop').onclick=populate;document.getElementById('clr').onclick=clearAll;


const npcActivities={
 alumno:{speed:1.45,range:4,pause:.45},
 profesor:{speed:.85,range:2.1,pause:2.2},
 persona:{speed:1.05,range:3,pause:.9},
 limpieza:{speed:.65,range:2.7,pause:1.55}
};
const upperSlabs=lists[1].slab.filter(slab=>slab[1]+slab[4]/2>=-.001);
function onUpperFloor(x,z){
 return upperSlabs.some(([cx,,cz,width,,depth])=>
  Math.abs(x-cx)<=width/2&&Math.abs(z-cz)<=depth/2);
}
function npcCanWalk(x,z,f){
 const onFloor=f===0
  ? Math.abs(x-pick[0].position.x)<119.7&&Math.abs(z)<119.7
  : onUpperFloor(x-.15,z)&&onUpperFloor(x+.15,z)&&onUpperFloor(x,z-.15)&&onUpperFloor(x,z+.15);
 return onFloor&&!blocked(x,z,f);
}

function startNpcActivity(p,f){
 const activity=npcActivities[p.userData.type],{x,z}=p.position;
 let dx=0,dz=0,min=0,max=0;
 if(!p.userData.seated&&npcCanWalk(x,z,f)){
  const heading=p.rotation.y;
  for(const angle of [0,Math.PI/4,Math.PI/2,3*Math.PI/4]){
   const ax=Math.sin(heading+angle),az=Math.cos(heading+angle);
   const reach=sign=>{
    let distance=0;
    for(let step=.15;step<=activity.range;step+=.15){
     if(!npcCanWalk(x+sign*step*ax,z+sign*step*az,f))break;
     distance=step;
    }
    return distance;
   };
   const a=reach(-1),b=reach(1);
   if(a+b>max-min){dx=ax;dz=az;min=-a;max=b}
  }
 }
 const direction=max>=-min?1:-1;
 walkers.push({p,activity,x,z,dx,dz,min,max,direction,offset:0,phase:0,pause:0,swing:0});
}

function stepNpc(w,dt){
 const {p,activity}=w,{legs,arms,seated,type}=p.userData;
 const moving=!seated&&w.max-w.min>.45&&w.pause<=0;
 w.phase+=dt*(moving?3+activity.speed*3:3);
 if(moving){
  const end=w.direction>0?w.max:w.min;
  const remaining=Math.abs(end-w.offset);
  const distance=Math.min(remaining,activity.speed*dt);
  w.offset+=distance*w.direction;
  p.position.x=w.x+w.offset*w.dx;
  p.position.z=w.z+w.offset*w.dz;
  const yaw=Math.atan2(w.dx*w.direction,w.dz*w.direction);
  p.rotation.y+=Math.atan2(Math.sin(yaw-p.rotation.y),Math.cos(yaw-p.rotation.y))*(1-Math.exp(-16*dt));
  if(distance===remaining){
   w.direction*=-1;
   w.pause=activity.pause;
  }
 }else w.pause-=dt;

 w.swing+=((moving?1:0)-w.swing)*(1-Math.exp(-9*dt));
 const stride=Math.sin(w.phase)*.52*w.swing,gesture=1-w.swing;
 const beat=Math.sin(w.phase),slow=Math.sin(w.phase*.52);
 if(!seated){legs[0].rotation.x=stride;legs[1].rotation.x=-stride}
 let left=seated?-.8:0,right=left,sweep=0;
 if(type==='profesor'){
  left-=.28+.15*slow;
  right-=.8+.36*beat;
 }else if(type==='limpieza'){
  left-=.45+.19*beat;
  right-=.67+.25*beat;
  sweep=.25*slow;
 }else{
  left-=.08+.07*beat;
  right-=.12-.09*slow;
 }
 arms[0].rotation.x=-stride*.72+left*gesture;
 arms[1].rotation.x=stride*.72+right*gesture;
 arms[0].rotation.z=sweep*gesture;
 arms[1].rotation.z=sweep*gesture;
}
