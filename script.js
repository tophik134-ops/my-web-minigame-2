// Игра на реакцию
let startTime;
function startReaction(){
  const btn=document.getElementById('reactionBtn');
  const info=document.getElementById('reactionInfo');
  btn.classList.add('hidden');
  info.textContent="Жди сигнал...";
  setTimeout(()=>{
    btn.classList.remove('hidden');
    startTime=Date.now();
  },Math.random()*4000+1000);
  btn.onclick=()=>{
    const time=Date.now()-startTime;
    info.textContent="Твоя реакция: "+time+" мс";
    btn.classList.add('hidden');
  }
}

// Крестики-нолики
const board=document.getElementById('board');
let current='X';
let cells=[];

function createBoard(){
  board.innerHTML='';
  cells=[];
  for(let i=0;i<9;i++){
    const c=document.createElement('div');
    c.className='cell';
    c.onclick=()=>move(i);
    board.appendChild(c);
    cells.push(c);
  }
}
function move(i){
  if(cells[i].textContent) return;
  cells[i].textContent=current;
  if(checkWin()) document.getElementById('tttInfo').textContent=current+" победил";
  current=current==='X'?'O':'X';
}
function checkWin(){
  const w=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  return w.some(a=>a.every(i=>cells[i].textContent===current));
}
function resetTTT(){
  current='X';
  document.getElementById('tttInfo').textContent='';
  createBoard();
}
createBoard();
