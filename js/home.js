// Pagina inicial: capas em destaque e mosaico de categorias.
import {splitNominee,coverArt,artistPhoto} from '../dados/images.js';
import {esc,icon,cover,photo,slices,reducedMotion} from './ui.js';
import {playButton,trackLine,playPreview,stopPreview} from './player.js';
import {tally} from './odds.js';

const ROTATE_MS=6000,TRACK_SECONDS=10,MUSIC_KEY='grammy-musica';

export function createHome({stage,glow,grid,title,t,name,percent,categories,openCategory}){
  const featured=categories.find(c=>c.id==='album')||categories[0];
  let current=Math.max(0,(featured?.nominees.length??0)-1),players=[],touched=false;
  // music: a pessoa quer ouvir (quem pausa nao volta a ouvir sozinho). blocked: o navegador espera um toque na pagina.
  let music=localStorage.getItem(MUSIC_KEY)!=='off',blocked=false;
  const playing=()=>stage.classList.contains('playing');
  const visible=()=>!document.hidden&&!!stage.offsetParent;

  function showTrack(){
    const nominee=featured.nominees[current];
    stage.querySelector('.stage-track').innerHTML=music&&blocked?`<span>${esc(t('tapToListen'))}</span>`:trackLine(nominee);
  }

  function play(){
    const button=stage.querySelector('.sleeve .play');
    if(!button||!music||blocked||!visible())return;
    showTrack();
    playPreview(button,{
      seconds:TRACK_SECONDS,
      onEnd:advance,
      onBlocked:()=>{blocked=true;showTrack();},
      onError:()=>{stage.querySelector('.stage-track').innerHTML=`<span role="alert">${esc(t('previewBad'))}</span>`;}
    });
  }

  function advance(){
    show((current+1)%featured.nominees.length);
    play();
  }

  function setMusic(on){
    music=on;
    localStorage.setItem(MUSIC_KEY,on?'on':'off');
  }

  function show(i){
    stopPreview(stage);
    current=i;
    const nominee=featured.nominees[i],{artist,work}=splitNominee(nominee);
    stage.querySelector('.sleeve').innerHTML=`<span class="disc">${photo(nominee,250,'disc-label')}</span>${cover(nominee,1000,'sleeve-cover')}${playButton(nominee,t('listen'))}`;
    showTrack();
    stage.querySelector('.stage-work').textContent=work||artist;
    stage.querySelector('.stage-artist').textContent=work?artist:'';
    glow.style.backgroundImage=`url("${coverArt(nominee,250)||artistPhoto(nominee,250)}")`;
    stage.querySelectorAll('.stage-thumb').forEach((thumb,k)=>thumb.setAttribute('aria-pressed',String(k===i)));
    updateShare();
  }

  function updateShare(){
    const {rows,total}=tally(featured,players),row=rows.find(r=>r.nominee===featured.nominees[current]);
    stage.querySelector('.stage-share').textContent=total?`${percent(row.share)} ${t('ofBets')}`:'';
  }

  function render(){
    if(!featured)return;
    const wasPlaying=playing();
    stopPreview(stage);
    stage.innerHTML=`<div class="sleeve"></div><div class="stage-caption"><span class="stage-category">${icon('star')}${esc(name(featured))}</span><strong class="stage-work"></strong><span class="stage-artist"></span><span class="stage-share"></span><span class="stage-track"></span></div><div class="stage-thumbs">${featured.nominees.map(n=>`<button type="button" class="stage-thumb" aria-label="${esc(n)}">${cover(n,250)}</button>`).join('')}</div>`;
    stage.querySelectorAll('.stage-thumb').forEach((thumb,i)=>thumb.addEventListener('click',()=>{
      touched=true;
      show(i);
      play();
    }));
    show(current);
    if(wasPlaying)play();
    title.textContent=`${categories.length} ${t('categoriesTitle')}`;
    grid.innerHTML=categories.map(c=>`<button type="button" class="category-tile" data-category="${esc(c.id)}"><span class="slices">${slices(c.nominees)}</span><span class="tile-info"><strong>${esc(name(c))}</strong><span class="tile-points">${c.points} ${t('points')}</span><span class="tile-leader"></span></span></button>`).join('');
    grid.querySelectorAll('.category-tile').forEach(tile=>tile.addEventListener('click',()=>openCategory(tile.dataset.category)));
    updateLeaders();
  }

  function updateLeaders(){
    grid.querySelectorAll('.category-tile').forEach((tile,i)=>{
      const {rows,total}=tally(categories[i],players);
      tile.querySelector('.tile-leader').textContent=total?`${t('favorite')}: ${splitNominee(rows[0].nominee).artist}`:'';
    });
  }

  // Sem musica, a capa troca sozinha, menos quando a pessoa esta interagindo ou pediu menos movimento.
  setInterval(()=>{
    if(touched||playing()||reducedMotion()||!visible()||stage.matches(':hover,:focus-within'))return;
    advance();
  },ROTATE_MS);

  stage.addEventListener('click',e=>{
    if(!e.target.closest('.play'))return;
    setMusic(!playing());
    blocked=false;
    if(music)play();
    else stopPreview(stage);
  });
  // Som bloqueado ao abrir: comeca no primeiro toque ou tecla, em qualquer lugar da pagina inicial.
  for(const type of ['pointerup','click','keydown'])document.addEventListener(type,e=>{
    if(!blocked||!music||!visible()||e.target.closest?.('.play'))return;
    blocked=false;
    play();
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreview(stage);else if(!playing())play();});

  return {render,play,refresh(next){players=next;updateShare();updateLeaders();}};
}
