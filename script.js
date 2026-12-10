'use strict';
const $ = id => document.getElementById(id);
const key = 'grammy2027-demo-v3';
const oldKey = 'grammy2027-demo-v2';
const defaults = {
  "deadline": "",
  "categories": [
    {
      "id": "song",
      "pt": "Canção do Ano",
      "en": "Song of the Year",
      "points": 25,
      "nominees": [
        "\"Berghain\" - ROSALÍA, Björk, Yves Tumor",
        "\"Choosin' Texas\" - Ella Langley",
        "\"the cure\" - Olivia Rodrigo",
        "\"hate that i made you love me\" - Ariana Grande",
        "\"I Knew It, I Knew You (from Toy Story 5)\" - Taylor Swift",
        "\"Man I Need\" - Olivia Dean",
        "\"Risk it All\" - Bruno Mars",
        "\"WHERE IS MY HUSBAND!\" - RAYE"
      ],
      "winner": ""
    },
    {
      "id": "album",
      "pt": "Álbum do Ano",
      "en": "Album of the Year",
      "points": 30,
      "nominees": [
        "\"Lost Weekend\" - Phoebe Bridgers",
        "\"The Art of Loving\" - Olivia Dean",
        "\"Dandelion\" - Ella Langley",
        "\"The Romantic\" - Bruno Mars",
        "\"THIS MUSIC MAY CONTAIN HOPE.\" - RAYE",
        "\"you seem pretty sad for a girl so in love\" - Olivia Rodrigo",
        "\"LUX (Complete Works)\" - ROSALÍA",
        "\"The Life of a Showgirl\" - Taylor Swift"
      ],
      "winner": ""
    },
    {
      "id": "record",
      "pt": "Gravação do Ano",
      "en": "Record of the Year",
      "points": 25,
      "nominees": [
        "\"Man I Need\" - Olivia Dean",
        "\"Choosin' Texas\" - Ella Langley",
        "\"I Just Might\" - Bruno Mars",
        "\"WHERE IS MY HUSBAND!\" - RAYE",
        "\"the cure\" - Olivia Rodrigo",
        "\"Berghain\" - ROSALÍA, Björk, Yves Tumor",
        "\"The Fate of Ophelia\" - Taylor Swift",
        "\"Dracula\" - Tame Impala With JENNIE"
      ],
      "winner": ""
    },
    {
      "id": "new",
      "pt": "Melhor Artista Revelação",
      "en": "Best New Artist",
      "points": 20,
      "nominees": [
        "Angine de Poitrine",
        "Geese",
        "Ella Langley",
        "Slayyyter",
        "Sienna Spiro",
        "Don Toliver",
        "Remi Wolf",
        "The Womack Sisters"
      ],
      "winner": ""
    },
    {
      "id": "popsolo",
      "pt": "Melhor Performance Pop Solo",
      "en": "Best Pop Solo Performance",
      "points": 15,
      "nominees": [
        "\"Man I Need\" - Olivia Dean",
        "\"Risk It All\" - Bruno Mars",
        "\"WHERE IS MY HUSBAND!\" - RAYE",
        "\"the cure\" - Olivia Rodrigo",
        "\"Sauvignon Blanc\" - ROSALÍA"
      ],
      "winner": ""
    },
    {
      "id": "popduo",
      "pt": "Melhor Performance Pop de Duo ou Grupo",
      "en": "Best Pop Duo/Group Performance",
      "points": 15,
      "nominees": [
        "\"Runway\" - Lady Gaga, Doechii",
        "\"Bring Your Love\" - Madonna, Sabrina Carpenter",
        "\"Click Clack Symphony.\" - RAYE Featuring Hans Zimmer",
        "\"The Life of a Showgirl\" - Taylor Swift, Sabrina Carpenter",
        "\"Dracula\" - Tame Impala With JENNIE"
      ],
      "winner": ""
    },
    {
      "id": "pop",
      "pt": "Melhor Álbum Vocal de Pop",
      "en": "Best Pop Vocal Album",
      "points": 15,
      "nominees": [
        "\"The Art of Loving\" - Olivia Dean",
        "\"petal\" - Ariana Grande",
        "\"The Romantic\" - Bruno Mars",
        "\"THIS MUSIC MAY CONTAIN HOPE.\" - RAYE",
        "\"you seem pretty sad for a girl so in love\" - Olivia Rodrigo"
      ],
      "winner": ""
    },
    {
      "id": "latinsong",
      "pt": "Melhor Canção Latina",
      "en": "Best Latin Song",
      "points": 10,
      "nominees": [
        "\"Ahí\" - Karol G, Drake",
        "\"¿Cómo se ama?\" - Jorge Drexler",
        "\"Hasta Jesús Tuvo un Mal Día\" - CA7RIEL & Paco Amoroso, Sting",
        "\"La Perla\" - ROSALÍA, Yahritza Y Su Esencia",
        "\"Niño\" - Milo J"
      ],
      "winner": ""
    },
    {
      "id": "latinpop",
      "pt": "Melhor Álbum de Pop Latino",
      "en": "Best Latin Pop Album",
      "points": 10,
      "nominees": [
        "\"NO ME ARREPIENTO DE SENTIR TANTO\" - Karol G",
        "\"Femme Fatale\" - Mon Laferte",
        "\"Muda\" - Carín León",
        "\"¿Dónde Es El After?\" - Rawayana",
        "\"Bendito Verano\" - Elena Rose"
      ],
      "winner": ""
    },
    {
      "id": "globalperf",
      "pt": "Melhor Performance de Música Global",
      "en": "Best Global Music Performance",
      "points": 10,
      "nominees": [
        "\"Varuvaaiy\" - Devan Ekambaram Featuring Susha",
        "\"Una Flor En Cada Estrella\" - KerreKe, Mireya, Alex E. Chávez",
        "\"Bando [Orchestral]\" - Angélique Kidjo Featuring Pharrell Williams & Quavo",
        "\"Porcelana\" - ROSALÍA, Dougie F",
        "\"Dai Dai\" - Shakira, Burna Boy"
      ],
      "winner": ""
    },
    {
      "id": "visualsong",
      "pt": "Melhor Canção para Mídia Visual",
      "en": "Best Song Written for Visual Media",
      "points": 10,
      "nominees": [
        "\"House\" (de \"O Morro dos Ventos Uivantes\") - Charli xcx Featuring John Cale",
        "\"I Knew It, I Knew You\" (de \"Toy Story 5\") - Taylor Swift",
        "\"Need Someone\" (de \"The Pitt\") - Andrew Bird, Gavin Brivik",
        "\"No Place Like Home\" (de \"Wicked: Parte 2\") - Cynthia Erivo",
        "\"Runway\" (de \"O Diabo Veste Prada 2\") - Lady Gaga, Doechii"
      ],
      "winner": ""
    },
    {
      "id": "video",
      "pt": "Melhor Videoclipe",
      "en": "Best Music Video",
      "points": 10,
      "nominees": [
        "\"Lost Boys\" - Phoebe Bridgers",
        "\"Storm\" - Gemer8ion, Yung Lean",
        "\"Hate That I Made You Love Me\" - Ariana Grande",
        "\"Click Clack Symphony\" - RAYE Featuring Hans Zimmer",
        "\"Berghain\" - ROSALÍA Featuring Björk & Yves Tumor"
      ],
      "winner": ""
    },
    {
      "id": "globalalbum",
      "pt": "Melhor Álbum de Música Global",
      "en": "Best Global Music Album",
      "points": 10,
      "nominees": [
        "\"Equilibrivm\" - Anitta",
        "\"Oriadé\" - Davido",
        "\"Hope!!\" - Angélique Kidjo",
        "\"Starrgirl\" - Ayra Starr",
        "\"Love Is a Kingdom\" - Tems"
      ],
      "winner": ""
    },
    {
      "id": "altalbum",
      "pt": "Melhor Álbum de Música Alternativa",
      "en": "Best Alternative Music Album",
      "points": 10,
      "nominees": [
        "\"I Must Be Dreaming\" - Alabama Shakes",
        "\"Lost Weekend\" - Phoebe Bridgers",
        "\"Music, Fashion, Film\" - Charli XCX",
        "\"Getting Killed\" - Geese",
        "\"The Mountain\" - Gorillaz"
      ],
      "winner": ""
    },
    {
      "id": "altperf",
      "pt": "Melhor Performance de Música Alternativa",
      "en": "Best Alternative Music Performance",
      "points": 10,
      "nominees": [
        "\"Fabienk\" - Angine de Poitrine",
        "\"Kill Me\" - Phoebe Bridgers",
        "\"Au Pays du Cocaine\" - Geese",
        "\"Reliquia\" - Rosalía",
        "\"Showbiz\" - Hayley Williams"
      ],
      "winner": ""
    },
    {
      "id": "remix",
      "pt": "Melhor Gravação Remix",
      "en": "Best Remixed Recording",
      "points": 10,
      "nominees": [
        "\"Beto's Horns (Fred Remix)\" - Fred Again.., Tom Norris, CA7RIEL & Paco Amoroso",
        "\"I Just Might (Austin Millz Remix)\" - Bruno Mars, Austin Millz",
        "\"Love Sensation\" - Madonna & Kylie Minogue",
        "\"Opalite (Chris Lake Remix)\" - Taylor Swift",
        "\"A Question of Trust – Boys Noize Remix\" - Nine Inch Nails, Boys Noize"
      ],
      "winner": ""
    },
    {
      "id": "dancealbum",
      "pt": "Melhor Álbum de Dance/Eletrônica",
      "en": "Best Dance/Electronic Album",
      "points": 10,
      "nominees": [
        "\"Confessions II\" - Madonna",
        "\"Sexistential\" - Robyn",
        "\"Soma\" - Skrillex",
        "\"Wor$t Girl in America\" - Slayyyter",
        "\"Deadbeat\" - Tame Impala"
      ],
      "winner": ""
    },
    {
      "id": "dancepop",
      "pt": "Melhor Gravação de Dance Pop",
      "en": "Best Dance Pop Recording",
      "points": 10,
      "nominees": [
        "\"Blue Moon\" - Zara Larsson",
        "\"Dance...\" - Slayyyter",
        "\"Danceteria\" - Madonna",
        "\"Too Easy\" - Tinashe",
        "\"Life Boat.\" - Raye"
      ],
      "winner": ""
    },
    {
      "id": "dancerecord",
      "pt": "Melhor Gravação de Dance/Eletrônica",
      "en": "Best Dance/Electronic Recording",
      "points": 10,
      "nominees": [
        "\"Lights Burn Dimmer\" - Fred again.., Jamie T",
        "\"My Old Ways\" - Tame Impala",
        "\"I Feel So Free\" - Madonna",
        "\"Melatonin\" - Tinashe",
        "\"Crank\" - Slayyyter",
        "\"Music\" - Underscores"
      ],
      "winner": ""
    }
  ],
  "players": {}
};
const clone = value => JSON.parse(JSON.stringify(value));
let state;
try { const stored=JSON.parse(localStorage.getItem(key)||localStorage.getItem(oldKey));state=stored&&Array.isArray(stored.categories)&&stored.players&&typeof stored.players==='object'?{...clone(defaults),players:stored.players,deadline:stored.deadline||''}:clone(defaults); } catch {state=clone(defaults);}
let lang='pt';
const translations={
pt:{playersStat:'PARTICIPANTES',categoriesStat:'CATEGORIAS',pointsStat:'PONTOS POSSÍVEIS',avatarLabel:'Seu avatar',colorLabel:'Sua cor',specialTip:'🔥 Escolha uma categoria para valer o dobro dos pontos!',voteTitle:'Termômetro dos palpites 📊',exportData:'Exportar backup JSON',bonus:'Vale o dobro',enrolled:'participantes',ptExtra:'',navHome:'Início',navPredictions:'Palpites',navRanking:'Ranking',navAdmin:'Admin',eyebrow:'O BOLÃO MUSICAL DO ANO ✦',heroSub:'Seus favoritos. Seus palpites. Seu momento de brilhar.',cta:'FAZER MEUS PALPITES ↗',viewRanking:'VER RANKING',demoNote:'Versão de demonstração: dados salvos apenas neste navegador.',stepOne:'01 / ESCOLHA SEUS FAVORITOS',predTitle:'Seus palpites 🎧',nickLabel:'Seu apelido',load:'CARREGAR',nickHelp:'Use sempre o mesmo apelido neste navegador para editar seus palpites.',save:'SALVAR PALPITES ✦',stepTwo:'02 / A DISPUTA',rankingTitle:'Hall da fama 🏆',rankingHelp:'Confira a pontuação e os palpites públicos dos participantes.',stepThree:'03 / BASTIDORES',adminTitle:'Painel admin ⚙️',adminWarning:'Protótipo local: este painel não tem autenticação e não deve ser usado como administração segura em produção.',deadline:'Prazo para palpites',addCategory:'+ CATEGORIA',saveSettings:'SALVAR CONFIGURAÇÕES',footer:'Feito para brincar com os amigos.',points:'pontos',closed:'Palpites encerrados',open:'Palpites abertos',empty:'Nenhum participante ainda. Seja o primeiro!',view:'Ver palpites',noPicks:'Sem palpites',nameRequired:'Digite seu apelido.',saved:'Palpites salvos neste navegador!',loaded:'Palpites carregados.',notFound:'Nenhum palpite salvo para esse apelido.',expired:'O prazo para palpites terminou.',select:'Escolha ao menos um indicado.',settingsSaved:'Configurações salvas neste navegador!',invalid:'Revise os nomes, indicados, pontuações e prazo.',category:'Categoria',namePt:'Nome (PT)',nameEn:'Name (EN)',nominees:'Indicados (um por linha)',winner:'Vencedor',none:'Ainda não definido',remove:'Remover categoria',confirmRemove:'Remover esta categoria?',newCategory:'Nova categoria',noDeadline:'Sem prazo definido',yourPicks:'Palpites de',correct:'acertos'},
en:{playersStat:'PLAYERS',categoriesStat:'CATEGORIES',pointsStat:'AVAILABLE POINTS',avatarLabel:'Your avatar',colorLabel:'Your color',specialTip:'🔥 Pick one category to earn double points!',voteTitle:'Prediction trends 📊',exportData:'Export JSON backup',bonus:'Double points',enrolled:'players',navHome:'Home',navPredictions:'Predictions',navRanking:'Leaderboard',navAdmin:'Admin',eyebrow:'THE MUSIC PREDICTION GAME ✦',heroSub:'Your favorites. Your predictions. Your time to shine.',cta:'MAKE YOUR PICKS ↗',viewRanking:'VIEW LEADERBOARD',demoNote:'Demo version: data is saved only in this browser.',stepOne:'01 / PICK YOUR FAVORITES',predTitle:'Your predictions 🎧',nickLabel:'Your nickname',load:'LOAD',nickHelp:'Use the same nickname in this browser to edit your predictions.',save:'SAVE PREDICTIONS ✦',stepTwo:'02 / THE COMPETITION',rankingTitle:'Hall of fame 🏆',rankingHelp:'See scores and public predictions from participants.',stepThree:'03 / BACKSTAGE',adminTitle:'Admin panel ⚙️',adminWarning:'Local prototype: this panel has no authentication and is not safe for production administration.',deadline:'Prediction deadline',addCategory:'+ CATEGORY',saveSettings:'SAVE SETTINGS',footer:'Made for fun with friends.',points:'points',closed:'Predictions closed',open:'Predictions open',empty:'No players yet. Be the first!',view:'View picks',noPicks:'No picks',nameRequired:'Enter your nickname.',saved:'Predictions saved in this browser!',loaded:'Predictions loaded.',notFound:'No saved predictions for this nickname.',expired:'The prediction deadline has passed.',select:'Choose at least one nominee.',settingsSaved:'Settings saved in this browser!',invalid:'Check names, nominees, points and deadline.',category:'Category',namePt:'Name (PT)',nameEn:'Name (EN)',nominees:'Nominees (one per line)',winner:'Winner',none:'Not selected',remove:'Remove category',confirmRemove:'Remove this category?',newCategory:'New category',noDeadline:'No deadline set',yourPicks:'Predictions by',correct:'correct'}};
const t=k=>translations[lang][k]||k;
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const persist=()=>{try{localStorage.setItem(key,JSON.stringify(state));return true;}catch{return false;}};
const closed=()=>Boolean(state.deadline)&&Date.now()>=new Date(state.deadline).getTime();
const categoryName=c=>c[lang]||c.pt;
const getPlayer=nick=>state.players[nick.toLocaleLowerCase()]||null;
function renderCards(picks={}){
 $('categoryCards').innerHTML=state.categories.map(c=>`<article class="card"><div class="card-head"><h3>${escapeHtml(categoryName(c))}</h3><span class="points">${c.points} ${t('points')}</span></div>${c.nominees.map((n,i)=>`<label class="choice"><input type="radio" name="pick-${escapeHtml(c.id)}" value="${i}" ${picks[c.id]===n?'checked':''} ${closed()?'disabled':''}><span>${escapeHtml(n)}</span></label>`).join('')}<label class="bonus-pick"><input type="radio" name="bonus" value="${escapeHtml(c.id)}" ${picks.__bonus===c.id?'checked':''} ${closed()?'disabled':''}>🔥 ${t('bonus')}</label></article>`).join('');
 $('saveBtn').disabled=closed()||!window.authUser;$('deadlineLabel').textContent=state.deadline?`${closed()?t('closed'):t('open')} · ${new Date(state.deadline).toLocaleString(lang==='pt'?'pt-BR':'en-US')}`:t('noDeadline');
}
function selectedPicks(){const picks={};const bonus=document.querySelector('input[name="bonus"]:checked');if(bonus)picks.__bonus=bonus.value;for(const c of state.categories){const input=document.querySelector(`input[name="pick-${c.id}"]:checked`);if(input)picks[c.id]=c.nominees[Number(input.value)];}return picks;}
function loadPicks(){const nick=window.authUser?.username||'';if(!nick){$('predictionStatus').textContent=t('nameRequired');return;}const player=getPlayer(nick);renderCards(player?.picks||{});$('avatar').value=player?.avatar||'🎧';$('color').value=player?.color||'#c5ff49';$('predictionStatus').textContent=player?t('loaded'):t('notFound');}
function savePicks(){if(!window.authUser){$('predictionStatus').textContent=t('loginToVote');location.hash='#account';return;}const nick=window.authUser.username;if(!nick){$('predictionStatus').textContent=t('nameRequired');return;}if(closed()){$('predictionStatus').textContent=t('expired');return;}const picks=selectedPicks();if(!Object.keys(picks).length){$('predictionStatus').textContent=t('select');return;}state.players[nick.toLocaleLowerCase()]={nick,picks,avatar:$('avatar').value,color:$('color').value};$('predictionStatus').textContent=persist()?t('saved'):t('invalid');renderRanking();}
function renderRanking(){
 const players=Object.values(state.players).map(p=>{let score=0,hits=0;for(const c of state.categories){if(c.winner&&p.picks[c.id]===c.winner){score+=c.points*(p.picks.__bonus===c.id?2:1);hits++;}}return {...p,score,hits};}).sort((a,b)=>b.score-a.score||b.hits-a.hits||a.nick.localeCompare(b.nick));
 const q=$('rankingSearch').value.trim().toLocaleLowerCase();const filtered=players.filter(p=>p.nick.toLocaleLowerCase().includes(q));$('rankingCount').textContent=`${filtered.length} / ${players.length}`;
 $('rankingList').innerHTML=filtered.length?filtered.map(p=>{const i=players.indexOf(p);return `<div class="rank-row"><div class="rank-name"><span class="rank-avatar" style="border:2px solid ${/^#[0-9a-f]{6}$/i.test(p.color)?p.color:'#c5ff49'}">${escapeHtml(p.avatar||'🎧')}</span><strong>${i===0?'🥇':i===1?'🥈':i===2?'🥉':'🎵'} ${escapeHtml(p.nick)}</strong></div><span class="rank-meta">${p.score} ${t('points')} · ${p.hits} ${t('correct')}</span><button type="button" data-player="${escapeHtml(p.nick.toLocaleLowerCase())}">${t('view')}</button></div>`;}).join(''):`<p class="muted">${t('empty')}</p>`;
 $('rankingList').querySelectorAll('[data-player]').forEach(b=>b.addEventListener('click',()=>{const p=state.players[b.dataset.player];$('publicPicks').innerHTML=`<h3>${t('yourPicks')} ${escapeHtml(p.nick)}</h3><ul>${state.categories.map(c=>`<li><strong>${escapeHtml(categoryName(c))}:</strong> ${escapeHtml(p.picks[c.id]||t('noPicks'))} ${p.picks.__bonus===c.id?'🔥 ×2':''}</li>`).join('')}</ul>`;}));
 $('heroPlayers').textContent=players.length;$('heroCategories').textContent=state.categories.length;$('heroPoints').textContent=state.categories.reduce((sum,c)=>sum+c.points,0)+(state.categories.length?Math.max(...state.categories.map(c=>c.points)):0);
 $('voteStats').innerHTML=state.categories.map(c=>{const votes=c.nominees.map(n=>({n,count:players.filter(p=>p.picks[c.id]===n).length}));const total=votes.reduce((sum,v)=>sum+v.count,0);return `<div class="vote-category"><h4>${escapeHtml(categoryName(c))}</h4>${votes.map(v=>{const pct=total?Math.round(v.count/total*100):0;return `<div class="vote-item"><div class="vote-label"><span>${escapeHtml(v.n)}</span><span>${pct}% (${v.count})</span></div><div class="vote-bar"><div class="vote-fill" style="width:${pct}%"></div></div></div>`;}).join('')}</div>`;}).join('');
}

function renderAdmin(){ $('deadline').value=state.deadline||'';$('adminCategories').innerHTML=state.categories.map(c=>`<div class="admin-category" data-id="${escapeHtml(c.id)}"><div class="admin-grid"><label>${t('namePt')}<input class="pt" value="${escapeHtml(c.pt)}"></label><label>${t('points')}<input class="pointsInput" type="number" min="0" max="10000" step="1" value="${c.points}"></label><label>${t('nameEn')}<input class="en" value="${escapeHtml(c.en)}"></label></div><label>${t('nominees')}<textarea class="nomineesInput" rows="4" style="width:100%;background:#160f1f;color:white;border:1px solid #ffffff40;border-radius:7px;padding:12px">${escapeHtml(c.nominees.join('\n'))}</textarea></label><label>${t('winner')}<select class="winnerInput"><option value="">${t('none')}</option>${c.nominees.map(n=>`<option value="${escapeHtml(n)}" ${c.winner===n?'selected':''}>${escapeHtml(n)}</option>`).join('')}</select></label><button type="button" class="tiny-btn removeBtn">${t('remove')}</button></div>`).join('');
 $('adminCategories').querySelectorAll('.removeBtn').forEach(b=>b.addEventListener('click',()=>{if(confirm(t('confirmRemove'))){const id=b.closest('[data-id]').dataset.id;state.categories=state.categories.filter(c=>c.id!==id);renderAdmin();}}));
}
function saveAdmin(){if(window.authUser?.role!=='admin')return;const deadline=$('deadline').value;if(deadline&&!Number.isFinite(new Date(deadline).getTime())){$('adminStatus').textContent=t('invalid');return;}const updated=[];for(const el of $('adminCategories').querySelectorAll('[data-id]')){const old=state.categories.find(c=>c.id===el.dataset.id);const pt=el.querySelector('.pt').value.trim(),en=el.querySelector('.en').value.trim(),points=Number(el.querySelector('.pointsInput').value),nominees=[...new Set(el.querySelector('.nomineesInput').value.split('\n').map(s=>s.trim()).filter(Boolean))],winner=el.querySelector('.winnerInput').value;if(!pt||!en||!Number.isInteger(points)||points<0||points>10000||nominees.length<1||nominees.length>100||nominees.some(n=>n.length>120)){$('adminStatus').textContent=t('invalid');return;}updated.push({...old,pt,en,points,nominees,winner:nominees.includes(winner)?winner:''});}
state.deadline=deadline;state.categories=updated;$('adminStatus').textContent=persist()?t('settingsSaved'):t('invalid');renderAll();}
function renderAll(){document.documentElement.lang=lang==='pt'?'pt-BR':'en';document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));$('langBtn').textContent=lang==='pt'?'🇺🇸 EN':'🇧🇷 PT';renderCards(getPlayer(window.authUser?.username||'')?.picks||{});renderRanking();renderAdmin();}
$('rankingSearch').addEventListener('input',renderRanking);$('exportBtn').addEventListener('click',()=>{if(window.authUser?.role!=='admin')return;const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='grammy-2027-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});$('langBtn').addEventListener('click',()=>{lang=lang==='pt'?'en':'pt';renderAll();});$('loadBtn').addEventListener('click',loadPicks);$('saveBtn').addEventListener('click',savePicks);$('adminSaveBtn').addEventListener('click',saveAdmin);$('addCategoryBtn').addEventListener('click',()=>{if(window.authUser?.role!=='admin')return;state.categories.push({id:'custom-'+Date.now()+'-'+Math.random().toString(36).slice(2,6),pt:t('newCategory'),en:'New category',points:10,nominees:['Indicado A','Indicado B'],winner:''});renderAdmin();});renderAll();
