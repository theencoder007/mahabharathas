const visited = localStorage.getItem("visited");

if (visited) {
  document.getElementById("welcome").style.display="none";
  document.getElementById("hub").style.display="block";
}

function startSequence(){
  localStorage.setItem("visited","yes");
  document.getElementById("welcome").style.display="none";
  document.getElementById("mantra").style.display="flex";
  setTimeout(()=>{
    document.getElementById("mantra").style.display="none";
    document.getElementById("hub").style.display="block";
  },3000);
}

function openRead(){
  document.getElementById("readMenu").style.display="block";
}

function closeRead(){
  document.getElementById("readMenu").style.display="none";
}

function goMahabharata(){
  window.location.href="mahabharata.html";
}

/* STARFIELD */
const c=document.getElementById("stars"),ctx=c.getContext("2d");
function resize(){c.width=innerWidth;c.height=innerHeight}
resize();onresize=resize;
let stars=[...Array(250)].map(()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*1.5}));
function animate(){
  ctx.clearRect(0,0,c.width,c.height);
  ctx.fillStyle="white";
  stars.forEach(s=>{
    ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();
    s.y+=0.1;if(s.y>c.height)s.y=0;
  });
  requestAnimationFrame(animate);
}
animate();
