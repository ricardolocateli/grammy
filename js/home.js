// Pagina inicial: capas em destaque e mosaico de categorias.
import {splitNominee,coverArt,artistPhoto} from '../dados/images.js';
import {esc,icon,cover,photo,slices,reducedMotion} from './ui.js';
import {playButton,trackLine,setupPlayer,stopPreview} from './player.js';
import {tally} from './odds.js';

const ROTATE_MS=6000;

export function createHome({stage,glow,grid,title,t,name,percent,categories,openCategory}){
  const featured=categories.find(c=>c.id==='album')||categories[0];
  let current=Math.max(0,(featured?.nominees.length??0)-1),players=[],touched=false;

  function show(i){
    stopPreview(stage);
    current=i;
    const nominee=featured.nominees[i],{artist,work}=splitNominee(nominee);
    stage.querySelector('.sleeve').innerHTML=`<span class="disc">${photo(nominee,250,'disc-label')}</span>${cover(nominee,1000,'sleeve-cover')}${playButton(nominee,t('listen'))}`;
    stage.querySelector('.stage-track').innerHTML=trackLine(nominee);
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
    stopPreview(stage);
    stage.innerHTML=`<div class="sleeve"></div><div class="stage-caption"><span class="stage-category">${icon('star')}${esc(name(featured))}</span><strong class="stage-work"></strong><span class="stage-artist"></span><span class="stage-share"></span><span class="stage-track"></span></div><div class="stage-thumbs">${featured.nominees.map(n=>`<button type="button" class="stage-thumb" aria-label="${esc(n)}">${cover(n,250)}</button>`).join('')}</div>`;
    stage.querySelectorAll('.stage-thumb').forEach((thumb,i)=>thumb.addEventListener('click',()=>{
      const wasPlaying=stage.classList.contains('playing');
      touched=true;
      show(i);
      if(wasPlaying)stage.querySelector('.play')?.click(); // Segue ouvindo, agora o album escolhido.
    }));
    show(current);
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

  // Troca a capa sozinha, menos quando a pessoa esta interagindo, ouvindo a musica ou pediu menos movimento.
  setInterval(()=>{
    if(touched||stage.classList.contains('playing')||document.hidden||reducedMotion()||!stage.offsetParent||stage.matches(':hover,:focus-within'))return;
    show((current+1)%featured.nominees.length);
  },ROTATE_MS);

  setupPlayer(stage,()=>{stage.querySelector('.stage-track').innerHTML=`<span role="alert">${esc(t('previewBad'))}</span>`;});

  return {render,refresh(next){players=next;updateShare();updateLeaders();}};
}
