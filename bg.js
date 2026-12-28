(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const c=document.getElementById('bg'),x=c.getContext('2d'),mouse={x:-999,y:-999};
let dots=[];
function size(){
  c.width=innerWidth;c.height=innerHeight;
  dots=Array.from({length:Math.min(80,innerWidth*innerHeight/18000|0)},()=>({x:Math.random()*c.width,y:Math.random()*c.height,a:Math.random()-.5,b:Math.random()-.5}));
}
function line(p,q,max,strength){
  const d=Math.hypot(p.x-q.x,p.y-q.y);
  if(d<max){x.strokeStyle=`rgba(156,207,184,${(1-d/max)*strength})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}
}
function paint(){
  x.clearRect(0,0,c.width,c.height);x.fillStyle='rgba(156,207,184,.35)';
  dots.forEach((p,i)=>{
    if(!still){p.x=(p.x+p.a*.4+c.width)%c.width;p.y=(p.y+p.b*.4+c.height)%c.height}
    x.fillRect(p.x-1,p.y-1,2,2);
    for(let j=i+1;j<dots.length;j++)line(p,dots[j],120,.14);
    line(p,mouse,180,.5);
  });
  if(!still)requestAnimationFrame(paint);
}
addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
document.addEventListener('mouseleave',()=>{mouse.x=mouse.y=-999});
addEventListener('resize',()=>{size();if(still)paint()});
size();paint();
})();
