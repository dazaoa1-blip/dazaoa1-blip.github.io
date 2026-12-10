
(() => {
const configs={0:[['S','H'],['H','A']],90:[['S','H'],['A','B']],180:[['S','H'],['B','G']],270:[['S','H']]};
const pts={S:[42,165],H:[140,165],A:[245,120],B:[345,75],G:[455,35]};
const labels={S:'起点',H:'过道',A:'控制点',B:'控制点',G:'终点'};
const all=[['S','H'],['H','A'],['A','B'],['B','G']];
for(const el of document.querySelectorAll('[data-greybox]')){
let p='S',q=0,n=0;
function draw(){
 const edges=configs[q],adj=edges.filter(e=>e.includes(p)).map(e=>e.find(v=>v!==p));
 el.querySelector('.paths').innerHTML=all.map(e=>`<line class="path ${edges.some(x=>x.join()==e.join())?'active':''}" x1="${pts[e[0]][0]}" y1="${pts[e[0]][1]}" x2="${pts[e[1]][0]}" y2="${pts[e[1]][1]}"/>`).join('');
 el.querySelector('.nodes').innerHTML=Object.entries(pts).map(([key,[x,y]])=>`<circle class="${p===key?'current':''}" cx="${x}" cy="${y}" r="20"/><text class="${p===key?'current-label':''}" x="${x}" y="${y+6}">${key}</text><text x="${x}" y="${y+43}" style="font-size:12px">${labels[key]}</text>`).join('');
 el.querySelector('.grey-status').textContent=`当前位置 ${p} / 朝向 ${q}° / ${n} 次操作${p==='G'?' · 已抵达终点':''}`;
 const moves=el.querySelector('.grey-moves');moves.replaceChildren();
 for(const to of adj){const b=document.createElement('button');b.textContent='走到 '+to;b.addEventListener('click',()=>{p=to;n++;draw()});moves.append(b)}
 el.querySelectorAll('[data-turn]').forEach(b=>b.disabled=!['A','B'].includes(p));
}
el.querySelectorAll('[data-turn]').forEach(b=>b.addEventListener('click',()=>{if(!['A','B'].includes(p))return;q=(q+Number(b.dataset.turn)*90+360)%360;n++;draw()}));
el.querySelector('[data-reset]').addEventListener('click',()=>{p='S';q=0;n=0;draw()});draw();
}
})();
