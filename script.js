{
// Thousands of rides, read from the charts in the Cyclistic-Case-Study repo (totals are within 1% of the dataset).
const member=[36,22,13,8,10,36,108,197,244,165,150,177,200,200,203,249,332,388,307,219,152,118,88,57];
const casual=[38,24,15,8,6,12,31,54,72,71,88,111,132,138,144,161,183,200,172,128,92,78,68,50];
const week=[['Mon',494,234],['Tue',576,245],['Wed',586,248],['Thu',589,270],['Fri',531,311],['Sat',472,410],['Sun',408,335]];
const $=id=>document.getElementById(id),clock=$('clock'),hour=$('hour');
const name=h=>`${h%12||12} ${h<12?'am':'pm'}`;
const R=132,len=v=>v/388*150;
const at=(deg,r)=>{const a=(deg-90)*Math.PI/180;return[300+r*Math.cos(a),300+r*Math.sin(a)].map(n=>n.toFixed(1))};
const spoke=(deg,v,c,h)=>{const[a,b]=at(deg,R+6),[x,y]=at(deg,R+6+len(v));return`<line pathLength="1" x1="${a}" y1="${b}" x2="${x}" y2="${y}" stroke="${c}" style="animation-delay:${h*22}ms"/>`};
let s=`<circle cx="300" cy="300" r="${R}" fill="#d8141c"/>`;
member.forEach((m,h)=>s+=`<g>${spoke(h*15-3.3,m,'#f3ece6',h)}${spoke(h*15+3.3,casual[h],'#ff4a45',h)}</g>`);
for(const h of[0,6,12,18]){const[x,y]=at(h*15,R+len(member[h])+(h%12?38:26));s+=`<text class="h" x="${x}" y="${+y+6}">${name(h)}</text>`}
clock.innerHTML=s+'<text class="t" x="300" y="292"></text><text class="n" x="300" y="328"></text><text class="n" x="300" y="354"></text>';
const spokes=clock.querySelectorAll('g'),[big,l1,l2]=clock.querySelectorAll('.t,.n');
const show=h=>{hour.value=h;hour.setAttribute('aria-valuetext',`${name(h)}: about ${member[h]},000 member rides and ${casual[h]},000 casual rides`);
  spokes.forEach((g,i)=>g.classList.toggle('on',i===h));big.textContent=name(h);l1.textContent=`${member[h]}k members`;l2.textContent=`${casual[h]}k casual`};
const pick=e=>{const b=clock.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;
  if(Math.hypot(x,y)>b.width*.1)show(Math.round((Math.atan2(y,x)*180/Math.PI+450)%360/15)%24)};
clock.addEventListener('pointermove',pick);clock.addEventListener('pointerdown',pick);
hour.addEventListener('input',()=>show(+hour.value));show(17);

$('week').innerHTML=week.map(([d,m,c])=>`<div class="${d.toLowerCase()}"><i style="--v:${m}"><span>${m}</span></i><i class="c" style="--v:${c}"><span>${c}</span></i><b>${d}</b></div>`).join('');
$('icons').innerHTML=['prism','goldLine','neonSolid','prismEmber','amoledSolid','goldSolid','prismWhite','neonLine','prismBlack','amoledLine'].map(n=>`<img src="assets/aurum-${n}.webp" width="96" height="96" alt="">`).join('');
$('copy').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('oni.moses01@gmail.com');b.textContent='Copied'}catch{b.textContent='Select the address to copy'}setTimeout(()=>b.textContent='Copy email',2000)});
}
