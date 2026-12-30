(()=>{
const game=document.querySelector('#challenge');
game.innerHTML='<div><h3>One offcut. Four pieces.</h3><p>Fit all four patterns onto the fabric without overlap. Choose a piece, then tap the square where its orange corner should go. Keep the grain direction fixed.</p><div id="pieces"></div><div class="actions"><button>Undo</button><button>Reset</button><button>Hint</button></div><p role="status"></p></div><div id="board"></div>';
const tray=game.querySelector('#pieces'),board=game.querySelector('#board'),status=game.querySelector('[role=status]');
// Each shape is stored as offsets from its first occupied square.
const patterns=[[0,1,2,6,7,8,9],[0,1,2,7,8],[0,1,2,6,7],[0,1,2,5,6,7,8]];
// Layout: A A A B B B / A A A A B B / C C C D D D / C C D D D D
const order=[3,0,2,1],anchors=[0,3,12,15],colors=['#495839','#9e411d','#344e58','#64543e'];
let selected=3,placed=[],cells=[];
function button(parent,label,action){
 const el=document.createElement('button');el.setAttribute('aria-label',label);el.onclick=action;parent.append(el);return el
}
order.forEach(i=>{
 const item=button(tray,'Pattern '+(i+1),()=>{selected=i;draw()});
 for(const k of patterns[i]){
 const tile=document.createElement('span');
 tile.style.gridColumn=(k+1)%6+1;tile.style.gridRow=Math.floor((k+1)/6)+1;
 if(!k)tile.style.background='#ff7b43';item.append(tile)
 }
});
for(let j=0;j<24;j++)button(board,'Square '+(j+1),()=>{
 if(selected==null)return;
 const offsets=patterns[selected];
 if(offsets.some(k=>j+k>=24||cells[j+k]!=null||j%6+(k+1)%6-1<0||j%6+(k+1)%6-1>=6)){
 status.textContent='That piece overlaps or goes past the edge. Try another square.';return}
 placed.push([selected,j]);selected=order.find(i=>!placed.some(([id])=>id===i));draw()
});
function draw(){
 cells=Array(24).fill(null);
 for(const [i,j] of placed)for(const k of patterns[i])cells[j+k]=i;
 [...board.children].forEach((el,j)=>{
 const id=cells[j];el.style.background=id==null?'':colors[id];el.textContent=id==null?'·':String(id+1);
 el.style.color=id==null?'':'white';el.setAttribute('aria-label','Row '+(1+Math.floor(j/6))+', column '+(j%6+1)+(id==null?', empty':', pattern '+(id+1)))
 });
 [...tray.children].forEach((item,n)=>{item.disabled=cells.includes(order[n]);item.setAttribute('aria-pressed',order[n]===selected)});
 status.textContent=placed.length===4?'Perfect fit. All 24 squares used, no offcuts left.':placed.length+' of 4 placed. Pattern '+(selected+1)+' selected.'
}
const [undo,reset,hint]=game.querySelectorAll('.actions button');
undo.onclick=()=>{if(placed.length)selected=placed.pop()[0];draw()};
reset.onclick=()=>{placed=[];selected=3;draw()};
hint.onclick=()=>{if(selected!=null){const j=anchors[selected];status.textContent=placed.some(([i,k])=>k!==anchors[i])?'Undo the last move to return to the suggested layout.':'Try row '+(1+Math.floor(j/6))+', column '+(j%6+1)+'.'}};
draw()
})();
