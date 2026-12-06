const cv=document.getElementById('bg'),c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,mx=-1,my=-1;const fine=matchMedia('(pointer:fine)').matches;
function sz(){W=cv.width=innerWidth;H=cv.height=innerHeight}
function gear(x,y,r,t,a){const ro=r,ri=r*.84,w=Math.PI/t;c.beginPath();
 for(let i=0;i<t;i++){const b=a+i*2*w;c.lineTo(x+ri*Math.cos(b-w/2),y+ri*Math.sin(b-w/2));c.lineTo(x+ro*Math.cos(b-w/4),y+ro*Math.sin(b-w/4));c.lineTo(x+ro*Math.cos(b+w/4),y+ro*Math.sin(b+w/4));c.lineTo(x+ri*Math.cos(b+w/2),y+ri*Math.sin(b+w/2));c.arc(x,y,ri,b+w/2,b+1.5*w)}
 c.closePath();c.stroke();c.beginPath();c.arc(x,y,r*.22,0,7);c.stroke();c.beginPath();c.arc(x,y,r*.6,0,7);c.setLineDash([2,6]);c.stroke();c.setLineDash([])}
function plane(x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.lineWidth=1.2/s;
 c.beginPath();c.moveTo(-.5,0);c.lineTo(-.36,.045);c.lineTo(-.08,.055);c.lineTo(.16,.52);c.lineTo(.30,.52);c.lineTo(.20,.055);c.lineTo(.46,.05);c.lineTo(.52,.20);c.lineTo(.60,.20);c.lineTo(.56,.045);c.lineTo(.64,.03);c.lineTo(.72,0);c.lineTo(.64,-.03);c.lineTo(.56,-.045);c.lineTo(.60,-.20);c.lineTo(.52,-.20);c.lineTo(.46,-.05);c.lineTo(.20,-.055);c.lineTo(.30,-.52);c.lineTo(.16,-.52);c.lineTo(-.08,-.055);c.lineTo(-.36,-.045);c.closePath();c.stroke();
 c.strokeStyle='rgba(255,90,43,.4)';c.setLineDash([3/s,3/s]);c.beginPath();c.moveTo(-.5,0);c.lineTo(.72,0);c.stroke();c.setLineDash([]);c.restore()}
function cloud(x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.lineWidth=1/s;
 c.beginPath();c.arc(-.22,0,.22,Math.PI,Math.PI*2);c.stroke();
 c.beginPath();c.arc(.03,-.05,.27,Math.PI,Math.PI*2);c.stroke();
 c.beginPath();c.arc(.28,0,.19,Math.PI,Math.PI*2);c.stroke();
 c.beginPath();c.moveTo(-.44,0);c.lineTo(.47,0);c.stroke();c.restore()}
function asi(cx,cy,r,t){c.strokeStyle='rgba(236,231,217,.30)';c.lineWidth=1.4;c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();
 for(let i=0;i<36;i++){const a=i/36*6.283,r1=r*.92,r2=(i%6===0?r*.70:r*.82);c.beginPath();c.moveTo(cx+r1*Math.cos(a),cy+r1*Math.sin(a));c.lineTo(cx+r2*Math.cos(a),cy+r2*Math.sin(a));c.stroke()}
 const ang=-2.4+2*((Math.sin(t*.0004)+1)/2);c.strokeStyle='rgba(255,90,43,.8)';c.lineWidth=1.6;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+r*.72*Math.cos(ang),cy+r*.72*Math.sin(ang));c.stroke();
 c.fillStyle='rgba(236,231,217,.5)';c.font='10px IBM Plex Mono';c.fillText('IAS',cx-10,cy+r*.5);c.fillStyle='rgba(236,231,217,.4)';c.font='9px IBM Plex Mono';c.fillText('KNOTS',cx-17,cy+r*.68)}
function frame(t){c.clearRect(0,0,W,H);
 c.strokeStyle='rgba(236,231,217,.07)';c.lineWidth=1;c.beginPath();for(let x=0;x<W;x+=32){c.moveTo(x,0);c.lineTo(x,H)}for(let y=0;y<H;y+=32){c.moveTo(0,y);c.lineTo(W,y)}c.stroke();
 const s=Math.min(W,H),cw1=W+200,cw2=W+300,cw3=W+260;
 c.strokeStyle='rgba(236,231,217,.10)';cloud(((t*.008+180)%cw1)-100,H*.22,s*.16);cloud(((t*.006+320)%cw2)-150,H*.56,s*.12);cloud(((t*.009+240)%cw3)-130,H*.74,s*.10);
 c.strokeStyle='rgba(236,231,217,.09)';c.setLineDash([3,8]);c.lineWidth=1;
 for(let w=0;w<2;w++){const yy=H*(.40+.16*w);c.beginPath();for(let x=-20;x<W+20;x+=10){const ph=x*.012+t*.0015*(w+1),yy2=yy+Math.sin(ph)*14;x===-20?c.moveTo(x,yy2):c.lineTo(x,yy2)}c.stroke()}
 c.setLineDash([]);
 const r1=s*(W<700?.2:.24),t1=20,t2=12,r2=r1*.6,x1=W*(W<700?.72:.8),y1=H*.34,a1=(still?0:t*.0004)+scrollY*.002;
 const d=.92*(r1+r2),a2=Math.PI+Math.PI/t2-a1*t1/t2;
 c.strokeStyle='rgba(236,231,217,.34)';c.lineWidth=1.4;gear(x1,y1,r1,t1,a1);gear(x1+d,y1,r2,t2,a2);
 const r3=r1*.55,t3=14,t4=10,r4=r1*.36,x2=W*(W<700?.14:.16),y2=H*.78,a3=(still?0:t*.0003)-scrollY*.0015;
 const d2=.92*(r3+r4),a4=Math.PI+Math.PI/t4-a3*t3/t4;
 c.strokeStyle='rgba(236,231,217,.27)';gear(x2,y2,r3,t3,a3);gear(x2+d2,y2,r4,t4,a4);
 c.strokeStyle='rgba(255,90,43,.55)';c.setLineDash([14,4,2,4]);c.beginPath();c.moveTo(x1-r1*1.2,y1);c.lineTo(x1+d+r2*1.2,y1);c.moveTo(x1,y1-r1*1.2);c.lineTo(x1,y1+r1*1.2);c.stroke();c.setLineDash([]);
 c.fillStyle='rgba(236,231,217,.55)';c.font='11px IBM Plex Mono';c.fillText('Z=20',x1-14,y1+r1*1.3);c.fillText('Z=12',x1+d-14,y1+r2*1.5);
 const ps=s*(W<700?.06:.09),py=H*.16,pw=W+ps*4,pxx=(W+ps*2)-((t*.04+W*.6)%pw);
 c.strokeStyle='rgba(236,231,217,.18)';c.setLineDash([1,6]);c.lineWidth=1;c.beginPath();c.moveTo(pxx+ps*.72,py);c.lineTo(pxx+ps*.72+ps*2.6,py);c.stroke();c.setLineDash([]);
 c.strokeStyle='rgba(236,231,217,.22)';plane(pxx,py,ps);
 asi(W*.88,H*.80,s*.09,t);
 if(fine&&mx>=0){c.strokeStyle='rgba(255,90,43,.5)';c.setLineDash([4,4]);c.beginPath();c.moveTo(mx,0);c.lineTo(mx,H);c.moveTo(0,my);c.lineTo(W,my);c.stroke();c.setLineDash([]);c.fillStyle='#ff5a2b';c.fillText(`X ${mx|0}  Y ${my|0}`,mx+8,my-8)}
 if(!still)requestAnimationFrame(frame)}
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;if(still)frame(0)});addEventListener('resize',()=>{sz();if(still)frame(0)});addEventListener('scroll',()=>{if(still)frame(0)});
sz();requestAnimationFrame(frame);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.r').forEach(e=>io.observe(e));
document.getElementById('y').textContent=new Date().getFullYear();
