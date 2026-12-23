// Pecas visuais usadas em todas as telas. Todo texto externo passa por esc().
import {splitNominee,mainArtist,initials,artistPhoto,coverArt} from '../dados/images.js';

export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const icon=name=>`<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
export const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export const hue=text=>[...text].reduce((sum,char)=>(sum*31+char.codePointAt(0))%360,7);

function art(nominee,src,className){
  const artist=mainArtist(nominee);
  return `<span class="art ${className}" style="--hue:${hue(artist)}"><span class="art-initials" aria-hidden="true">${esc(initials(artist))}</span>${src?`<img src="${esc(src)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`:''}</span>`;
}
export const photo=(nominee,size=500,className='')=>art(nominee,artistPhoto(nominee,size),className);
// Categorias de artista nao tem capa: usa a foto.
export const cover=(nominee,size=250,className='')=>art(nominee,coverArt(nominee,size)||artistPhoto(nominee,size),className);

export const slices=nominees=>nominees.map(n=>`<span class="slice">${photo(n,500)}</span>`).join('');

export function pickLine(kind,label,nominee){
  if(!nominee)return `<div class="pick ${kind} empty"><span class="pick-label">${icon(kind==='win'?'trophy':'thumbs-down')}${esc(label)}</span><span>—</span></div>`;
  const {artist,work}=splitNominee(nominee);
  return `<div class="pick ${kind}">${cover(nominee,250)}<div><span class="pick-label">${icon(kind==='win'?'trophy':'thumbs-down')}${esc(label)}</span><strong>${esc(work||artist)}</strong>${work?`<span class="pick-artist">${esc(artist)}</span>`:''}</div></div>`;
}

// person: {nickname, name, photo}. Sem foto, mostra as iniciais.
export function avatar({nickname,name,photo},className=''){
  const words=(name||'').split(' ').filter(Boolean);
  const letters=words.length>1?words.slice(0,2).map(word=>[...word][0]).join(''):[...(name||nickname)].slice(0,2).join('');
  return `<span class="player-avatar ${className}" style="--hue:${hue(nickname)}" aria-hidden="true">${esc(letters.toUpperCase())}${photo?`<img src="${esc(photo)}" alt="">`:''}</span>`;
}

// Reinicia a animacao de entrada so quando o conteudo muda de verdade, nao a cada atualizacao ao vivo.
export function playEnter(node,key){
  if(key!==undefined&&node.dataset.enterKey===key)return;
  if(key!==undefined)node.dataset.enterKey=key;
  node.classList.remove('enter');
  void node.offsetWidth;
  node.classList.add('enter');
}

// Imagem que nao carregar some e deixa as iniciais a mostra.
document.addEventListener('error',e=>{if(e.target.matches?.('.art img,.player-avatar img'))e.target.remove();},true);
