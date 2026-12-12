const FX=[['shatter','Glass shatter','Click the pane and it breaks from that exact point.'],
['silk','Silk page','A sheet of silk in WebGL. Move across it to stir the wind.'],
['flashlight','Flashlight mode','A dark archive you read by torchlight.'],
['pour','Pour scroll','Scrolling tips the kettle and fills the glass.'],
['ripple','Pond ripple','Touch the water. Real wave simulation with refraction.'],
['trail','Photo trail','Your pointer leaves a stream of postcards.'],
['sunset','Sunset scroll','Scroll from afternoon into a starry night.'],
['follow','Follow text','A sentence that chases your cursor.'],
['book','Book flip','Turn the pages of a small 3D book.'],
['glass','Liquid glass','Drag lenses that bend light and melt together.']];
(()=>{const id=document.body.dataset.fx;if(!id)return;const i=FX.findIndex(f=>f[0]===id),n=FX.length;
const nav=document.createElement('nav');nav.className='nav';
nav.innerHTML=`<a href="${FX[(i+n-1)%n][0]}.html" aria-label="Previous effect">←</a><a href="index.html">All effects</a><b>${i+1}/10</b><a href="${FX[(i+1)%n][0]}.html" aria-label="Next effect">→</a>`;
document.body.appendChild(nav)})();
/* canvas sized to its box at device pixel ratio */
function fit(c,onResize,max=2){const g=()=>{const d=Math.min(devicePixelRatio||1,max),w=c.clientWidth,h=c.clientHeight;c.width=w*d;c.height=h*d;onResize&&onResize(w,h,d)};addEventListener('resize',g);g()}
/* procedural landscape "photo", no external images needed */
function scene(g,w,h,seed){let s=seed*9301+49297;const r=()=>(s=(s*9301+49297)%233280)/233280;
const hue=(seed*47+200)%360,sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,`hsl(${hue} 60% 22%)`);sky.addColorStop(.7,`hsl(${(hue+90)%360} 75% 62%)`);sky.addColorStop(1,`hsl(${(hue+130)%360} 85% 76%)`);
g.fillStyle=sky;g.fillRect(0,0,w,h);const sx=w*(.2+r()*.6),sy=h*(.28+r()*.2),R=Math.min(w,h)*.13;
g.fillStyle='#fff1c9';g.shadowColor='#ffd27a';g.shadowBlur=R;g.beginPath();g.arc(sx,sy,R,0,7);g.fill();g.shadowBlur=0;
for(let l=0;l<4;l++){g.fillStyle=`hsl(${(hue+l*12)%360} 45% ${36-l*8}%)`;g.beginPath();g.moveTo(0,h);let y=h*(.52+l*.12);for(let x=0;x<=w+w/9;x+=w/9)g.lineTo(x,y+(r()-.5)*h*.17);g.lineTo(w,h);g.fill()}}
