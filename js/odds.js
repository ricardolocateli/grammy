// Aba Previsoes: soma as apostas de todos os participantes em cada categoria.
import {splitNominee} from '../dados/images.js';
import {esc,icon,photo,cover,playEnter,reducedMotion} from './ui.js';

// Conta quem apostou em cada indicado. Ignora votos em indicados que sairam da lista.
export function tally(category,players){
  const rows=category.nominees.map((nominee,order)=>({nominee,order,win:[],lose:[]}));
  const byNominee=new Map(rows.map(row=>[row.nominee,row]));
  for(const player of players){
    const pick=player.picks?.[category.id];
    byNominee.get(pick?.win)?.win.push(player.nickname);
    byNominee.get(pick?.lose)?.lose.push(player.nickname);
  }
  const total=rows.reduce((sum,row)=>sum+row.win.length,0);
  for(const row of rows)row.share=total?row.win.length/total:0;
  rows.sort((a,b)=>b.win.length-a.win.length||a.lose.length-b.lose.length||a.order-b.order);
  return {rows,total};
}

export function createOdds({menu,card,t,name,percent,categories,ownPick}){
  let selected=categories[0]?.id,players=[],items=new Map(),list,leader;
  const category=()=>categories.find(c=>c.id===selected);

  function buildMenu(){
    menu.innerHTML=categories.map(c=>`<button type="button" aria-pressed="${c.id===selected}" data-category="${esc(c.id)}">${esc(name(c))}</button>`).join('');
    for(const button of menu.children)button.addEventListener('click',()=>{if(selected!==button.dataset.category)select(button.dataset.category);});
  }

  function select(id){
    selected=id;
    for(const button of menu.children)button.setAttribute('aria-pressed',String(button.dataset.category===id));
    revealSelected();
    buildCard();
  }

  // Rola so o menu, nunca a pagina.
  function revealSelected(){
    const button=menu.querySelector('[aria-pressed=true]');
    if(button)menu.scrollTo({left:button.offsetLeft-(menu.clientWidth-button.offsetWidth)/2,top:button.offsetTop-(menu.clientHeight-button.offsetHeight)/2,behavior:reducedMotion()?'auto':'smooth'});
  }

  function buildRow(nominee,position){
    const {artist,work}=splitNominee(nominee),item=document.createElement('li');
    item.className='odds-item';
    item.style.setProperty('--i',position);
    item.innerHTML=`<button type="button" class="odds-row" aria-expanded="false" aria-controls="odds-detail-${position}"><span class="odds-rank"></span><span class="odds-art">${photo(nominee,250)}${work?cover(nominee,250,'odds-cover'):''}</span><span class="odds-who"><strong>${esc(artist)}</strong>${work?`<span>${esc(work)}</span>`:''}<span class="odds-own">${icon('star')}${esc(t('oddsYours'))}</span></span><span class="odds-share"></span><span class="odds-plus" aria-hidden="true"></span></button><div class="odds-detail" id="odds-detail-${position}"><div class="odds-detail-inner"><p>${icon('trophy')}<span class="odds-win"></span></p><p class="lose">${icon('thumbs-down')}<span class="odds-lose"></span></p></div></div><div class="odds-track"><div class="odds-fill"></div></div>`;
    const row=item.querySelector('.odds-row');
    row.addEventListener('click',()=>row.setAttribute('aria-expanded',String(item.classList.toggle('open'))));
    return item;
  }

  function buildCard(){
    const c=category();
    if(!c){card.textContent=t('notReady');return;}
    card.innerHTML=`<div class="odds-head"><div class="odds-head-art"></div><div class="odds-head-text"><h3>${esc(name(c))}</h3><p class="odds-total"></p></div></div><p class="odds-empty">${esc(t('oddsEmpty'))}</p><ol class="odds-list"></ol>`;
    list=card.querySelector('.odds-list');
    leader=undefined;
    items=new Map();
    tally(c,players).rows.forEach(({nominee},i)=>{
      const item=buildRow(nominee,i);
      items.set(nominee,item);
      list.append(item);
    });
    playEnter(card);
    refresh();
  }

  const people=(label,names)=>`${label}: ${names.length?names.join(', '):t('oddsNobody')}`;

  // Atualiza no lugar, para as linhas abertas e o foco sobreviverem a votos ao vivo.
  function refresh(){
    const c=category();
    if(!c||!list)return;
    const {rows,total}=tally(c,players),own=ownPick(c.id);
    card.querySelector('.odds-total').textContent=`${total} ${t(total===1?'oddsBet':'oddsBets')} · ${c.points} ${t('points')}`;
    card.querySelector('.odds-empty').hidden=total>0;
    if(leader!==rows[0].nominee){
      leader=rows[0].nominee;
      card.querySelector('.odds-head-art').innerHTML=photo(leader,1000);
    }
    rows.forEach((row,i)=>{
      const item=items.get(row.nominee),$=s=>item.querySelector(s);
      $('.odds-rank').textContent=total?i+1:'–';
      $('.odds-share').textContent=percent(row.share);
      $('.odds-fill').style.width=`${row.share*100}%`;
      $('.odds-own').hidden=row.nominee!==own;
      $('.odds-win').textContent=people(t('oddsWin'),row.win);
      $('.odds-lose').textContent=people(t('oddsLose'),row.lose);
      item.classList.toggle('leader',i===0&&total>0);
    });
    reorder(rows.map(row=>items.get(row.nominee)));
  }

  function reorder(order){
    if(order.every((item,i)=>list.children[i]===item))return;
    const before=new Map(order.map(item=>[item,item.getBoundingClientRect().top]));
    const focused=list.contains(document.activeElement)?document.activeElement:null;
    list.append(...order);
    focused?.focus({preventScroll:true});
    if(reducedMotion())return;
    for(const item of order){
      const delta=before.get(item)-item.getBoundingClientRect().top;
      if(delta)item.animate([{transform:`translateY(${delta}px)`},{transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'});
    }
  }

  return {
    render(){buildMenu();buildCard();},
    show(){playEnter(card);revealSelected();refresh();},
    select,
    refresh(next){players=next;refresh();}
  };
}
