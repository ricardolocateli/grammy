// Previas de 30 segundos na tela de votar e na pagina inicial. Toca uma de cada vez.
import {PREVIEWS} from '../dados/previews.js';
import {esc,icon} from './ui.js';

const VOLUME=.7,FADE_SECONDS=.6,CARD='.nominee,.stage';
const audio=new Audio();
audio.preload='none';
let current=null,request=0,limit=0,finished;

const previewOf=nominee=>Object.hasOwn(PREVIEWS,nominee)?PREVIEWS[nominee]:null;

export function playButton(nominee,label){
  const preview=previewOf(nominee);
  return preview?`<button type="button" class="play" data-nominee="${esc(nominee)}" aria-pressed="false" aria-label="${esc(`${label}: ${preview.track}`)}">${icon('play')}${icon('pause')}</button>`:'';
}

// Nome da faixa, com as barrinhas que se mexem enquanto ela toca.
export const trackLine=nominee=>{
  const preview=previewOf(nominee);
  return preview?`<span class="now-playing"><i></i><i></i><i></i>${esc(preview.track)}</span>`:'';
};

// Com uma area, so para a musica que estiver tocando dentro dela.
export function stopPreview(area){
  if(area&&!area.contains(current))return;
  request++;
  audio.pause();
  if(!current)return;
  current.setAttribute('aria-pressed','false');
  current.style.removeProperty('--progress');
  current.closest(CARD)?.classList.remove('playing');
  current=null;
}

// Entra e sai suave: o volume acompanha o tempo da musica.
function followVolume(id){
  if(request!==id)return;
  const edge=Math.min(audio.currentTime,(limit||audio.duration||Infinity)-audio.currentTime);
  audio.volume=VOLUME*Math.min(1,Math.max(0,edge/FADE_SECONDS));
  requestAnimationFrame(()=>followVolume(id));
}

// seconds: toca so esse trecho. onEnd: chamado quando a musica termina sozinha.
// onBlocked: o navegador so libera o som depois do primeiro toque na pagina.
export async function playPreview(button,{seconds=0,onEnd,onError,onBlocked}={}){
  stopPreview();
  const id=request;
  current=button;
  limit=seconds;
  finished=onEnd;
  button.setAttribute('aria-pressed','true');
  button.closest(CARD)?.classList.add('playing');
  audio.src=previewOf(button.dataset.nominee).url;
  audio.volume=0;
  try{
    await audio.play();
    if(request===id)followVolume(id);
  }catch(error){
    // Trocar de musica antes de a anterior comecar tambem cai aqui: nesse caso nao ha erro a mostrar.
    if(request!==id)return;
    stopPreview();
    if(error.name==='NotAllowedError'&&onBlocked)return onBlocked();
    console.error(error);
    onError?.();
  }
}

function finish(){
  const done=finished;
  stopPreview();
  done?.();
}

export function setupPlayer(container,onError){
  container.addEventListener('click',e=>{
    const button=e.target.closest('.play');
    if(!button)return;
    if(current===button)stopPreview();
    else playPreview(button,{onError});
  });
}

audio.addEventListener('timeupdate',()=>{
  const end=limit||audio.duration;
  if(!current||!end)return;
  current.style.setProperty('--progress',Math.min(1,audio.currentTime/end));
  if(limit&&audio.currentTime>=limit)finish();
});
audio.addEventListener('ended',finish);
window.addEventListener('pagehide',()=>stopPreview());
