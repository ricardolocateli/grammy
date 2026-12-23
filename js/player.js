// Previas de 30 segundos na tela de votar e na pagina inicial. So toca quando a pessoa clica, uma de cada vez.
import {PREVIEWS} from '../dados/previews.js';
import {esc,icon} from './ui.js';

const VOLUME=.7,FADE_MS=500,CARD='.nominee,.stage';
const audio=new Audio();
audio.preload='none';
let current=null,request=0;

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

function fadeIn(button){
  const start=performance.now();
  const step=now=>{
    if(current!==button)return;
    const progress=Math.min(1,Math.max(0,(now-start)/FADE_MS));
    audio.volume=VOLUME*progress;
    if(progress<1)requestAnimationFrame(step);
  };
  audio.volume=0;
  requestAnimationFrame(step);
}

async function toggle(button,onError){
  const same=current===button;
  stopPreview();
  if(same)return;
  const id=request;
  current=button;
  button.setAttribute('aria-pressed','true');
  button.closest(CARD)?.classList.add('playing');
  audio.src=previewOf(button.dataset.nominee).url;
  try{
    await audio.play();
    if(request===id)fadeIn(button);
  }catch(error){
    // Trocar de musica antes de a anterior comecar tambem cai aqui: nesse caso nao ha erro a mostrar.
    if(request!==id)return;
    console.error(error);
    stopPreview();
    onError();
  }
}

export function setupPlayer(container,onError){
  container.addEventListener('click',e=>{
    const button=e.target.closest('.play');
    if(button)toggle(button,onError);
  });
}

audio.addEventListener('timeupdate',()=>{
  if(current&&audio.duration)current.style.setProperty('--progress',audio.currentTime/audio.duration);
});
audio.addEventListener('ended',()=>stopPreview());
window.addEventListener('pagehide',()=>stopPreview());
