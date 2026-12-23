import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,signInAnonymously,onAuthStateChanged,EmailAuthProvider,linkWithCredential,signInWithEmailAndPassword,sendPasswordResetEmail,signOut} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,doc,getDoc,setDoc,runTransaction,onSnapshot,collection,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import {firebaseConfig} from './firebase-config.js';
import {DEFAULT_CATEGORIES} from '../dados/defaults.js';
import {splitNominee} from '../dados/images.js';
import {esc,icon,photo,cover,slices,pickLine,avatar,playEnter} from './ui.js';
import {cleanPerson,readPhoto} from './profile.js';
import {playButton,trackLine,setupPlayer,stopPreview} from './player.js';
import {createHome} from './home.js';
import {createOdds} from './odds.js';

const $=id=>document.getElementById(id);
const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);
// hasLogin: entrou com e-mail e senha. Sem isso, o visitante anonimo so pode olhar.
let uid=null,profile=null,hasLogin=false,authReady=false,authMode='signup',authBusy=false,voteAfterLogin=false,stopListening=()=>{},lang=localStorage.getItem('grammy-lang')==='en'?'en':'pt';
let people=new Map(),draftPhoto='',profileDirty=false,peopleReady=false;
let index=0,players=[],picks={},saving=false,editingId=null;
const categories=DEFAULT_CATEGORIES;
// Prazo opcional apenas na interface. Para bloqueio seguro, configure tambem as regras do Firestore.
const DEADLINE_ISO='';
const PASSWORD_MIN=8;
const deadline=DEADLINE_ISO?new Date(DEADLINE_ISO).getTime():null;

const dict={
pt:{home:'Início',predictions:'Palpites',ranking:'Ranking',odds:'Previsões',account:'Conta',
heroSub:'Aposte com seus amigos nos vencedores e nos derrotados de cada categoria.',start:'Fazer meus palpites',categoriesTitle:'categorias em disputa',favorite:'Favorito',ofBets:'das apostas',
accountTitle:'Sua conta',signup:'Criar conta',signin:'Entrar',leadSignup:'Crie sua conta para votar e entrar de qualquer aparelho.',leadSignin:'Entre com o e-mail e a senha da sua conta.',leadLink:'Adicione e-mail e senha à sua conta. Seus palpites continuam salvos.',leadNickname:'Falta só escolher o apelido que aparece no ranking.',nicknameLabel:'Apelido',nicknameHint:'De 3 a 24 letras sem acento, números, _ ou -. Não dá para mudar depois.',emailLabel:'E-mail',passwordLabel:'Senha',passwordHint:'Use pelo menos 8 caracteres.',showPassword:'Mostrar senha',signupBtn:'Criar conta',signinBtn:'Entrar',nicknameBtn:'Salvar apelido',forgot:'Esqueci minha senha',logout:'Sair da conta',accountNote:'Seu e-mail serve só para entrar e não aparece para os participantes.',photoChoose:'Escolher foto',photoRemove:'Remover foto',photoBad:'Não foi possível abrir essa imagem. Tente uma foto em JPG ou PNG.',nameLabel:'Nome',bioLabel:'Frase',profilePublic:'Foto, nome e frase aparecem para todos os participantes.',profileSave:'Salvar perfil',profileSaved:'Perfil salvo!',accountCreated:'Conta criada!',profile:'Conectado como',signedOut:'Você saiu da conta.',working:'Só um instante...',nicknameBad:'Apelido inválido. Use de 3 a 24 letras sem acento, números, _ ou -.',already:'Este apelido já está em uso.',emailNeeded:'Digite seu e-mail para receber o link.',resetSent:'Se este e-mail tiver uma conta, o link para criar uma nova senha chega em instantes. Confira também o spam.',emailInUse:'Este e-mail já tem uma conta. Use a opção Entrar.',emailBad:'E-mail inválido.',passwordShort:'A senha precisa ter pelo menos 8 caracteres.',passwordWeak:'Senha fraca. Use mais caracteres, misturando letras e números.',loginBad:'E-mail ou senha incorretos.',tooMany:'Muitas tentativas. Espere alguns minutos e tente de novo.',emailOff:'O login por e-mail ainda não foi ativado no Firebase.',noNetwork:'Sem conexão. Verifique a internet e tente de novo.',
predictionTitle:'Seus palpites',previous:'Anterior',confirm:'Confirmar categoria',finish:'Confirmar e finalizar',win:'Vai ganhar',lose:'Vai perder',winShort:'Ganha',loseShort:'Perde',choose:'Escolha quem ganha e quem perde.',selectBoth:'Escolha um vencedor e um perdedor diferentes.',saving:'Salvando...',saved:'Categoria confirmada e salva online!',complete:'Todos os palpites confirmados!',login:'Entre na sua conta para votar.',closed:'Prazo encerrado. Palpites bloqueados.',notReady:'As categorias ainda não foram cadastradas no código.',progress:'Categoria',of:'de',done:'categorias confirmadas',edit:'Editar',saveEdit:'Salvar alteração',cancelEdit:'Cancelar edição',editHelp:'Selecione Editar para mudar uma categoria sem refazer as outras.',
rankingTitle:'Ranking',rankingHint:'Acertou quem ganha: +pontos. Se quem marcou para perder vencer: −pontos.',noPlayers:'Nenhum participante ainda.',view:'Ver palpites',hit:'acerto',correct:'acertos',points:'pontos',close:'Fechar',
oddsTitle:'Previsões',oddsHint:'Apostas acumuladas de todos os participantes em quem vai ganhar. Toque em + para ver quem apostou.',oddsBet:'aposta',oddsBets:'apostas',oddsEmpty:'Ninguém apostou nesta categoria ainda.',oddsWin:'Apostam que ganha',oddsLose:'Apostam que perde',oddsNobody:'ninguém',oddsYours:'Seu palpite',
language:'Idioma atual: português',loading:'Conectando ao Firebase...',online:'Conectado',offline:'Erro de conexão ou permissão. Confira as regras do Firestore.',footerText:'Um bolão independente entre amigos.',listen:'Ouvir prévia',previewBad:'Não foi possível tocar esta prévia.',tapToListen:'Toque na tela para ouvir',credits:'Fotos e capas: Deezer. Prévias: cortesia do iTunes.'},
en:{home:'Home',predictions:'Predictions',ranking:'Leaderboard',odds:'Odds',account:'Account',
heroSub:'Pick who will win and who will lose with your friends.',start:'Make my picks',categoriesTitle:'categories in play',favorite:'Favorite',ofBets:'of bets',
accountTitle:'Your account',signup:'Create account',signin:'Sign in',leadSignup:'Create your account to vote and sign in from any device.',leadSignin:'Sign in with your account email and password.',leadLink:'Add an email and password to your account. Your picks stay saved.',leadNickname:'Just pick the nickname shown on the leaderboard.',nicknameLabel:'Nickname',nicknameHint:'3 to 24 unaccented letters, numbers, _ or -. It cannot be changed later.',emailLabel:'Email',passwordLabel:'Password',passwordHint:'Use at least 8 characters.',showPassword:'Show password',signupBtn:'Create account',signinBtn:'Sign in',nicknameBtn:'Save nickname',forgot:'Forgot my password',logout:'Sign out',accountNote:'Your email is only used to sign in and is not shown to participants.',photoChoose:'Choose photo',photoRemove:'Remove photo',photoBad:'This image could not be opened. Try a JPG or PNG photo.',nameLabel:'Name',bioLabel:'Tagline',profilePublic:'Your photo, name and tagline are visible to every participant.',profileSave:'Save profile',profileSaved:'Profile saved!',accountCreated:'Account created!',profile:'Signed in as',signedOut:'You signed out.',working:'One moment...',nicknameBad:'Invalid nickname. Use 3 to 24 unaccented letters, numbers, _ or -.',already:'This nickname is already taken.',emailNeeded:'Enter your email to receive the link.',resetSent:'If this email has an account, a link to set a new password will arrive shortly. Check your spam too.',emailInUse:'This email already has an account. Use Sign in.',emailBad:'Invalid email.',passwordShort:'The password needs at least 8 characters.',passwordWeak:'Weak password. Use more characters, mixing letters and numbers.',loginBad:'Incorrect email or password.',tooMany:'Too many attempts. Wait a few minutes and try again.',emailOff:'Email sign-in has not been enabled in Firebase yet.',noNetwork:'No connection. Check your internet and try again.',
predictionTitle:'Your predictions',previous:'Previous',confirm:'Confirm category',finish:'Confirm and finish',win:'Will win',lose:'Will lose',winShort:'Wins',loseShort:'Loses',choose:'Choose who wins and who loses.',selectBoth:'Pick different nominees for winner and loser.',saving:'Saving...',saved:'Category confirmed and saved online!',complete:'All predictions confirmed!',login:'Sign in to vote.',closed:'Deadline reached. Predictions locked.',notReady:'Categories have not been configured in the code.',progress:'Category',of:'of',done:'categories confirmed',edit:'Edit',saveEdit:'Save changes',cancelEdit:'Cancel edit',editHelp:'Select Edit to change one category without repeating the others.',
rankingTitle:'Leaderboard',rankingHint:'Correct winner: +points. If your predicted loser wins: −points.',noPlayers:'No participants yet.',view:'View picks',hit:'correct',correct:'correct',points:'points',close:'Close',
oddsTitle:'Odds',oddsHint:'Every participant\'s bets on who will win, added up. Tap + to see who bet.',oddsBet:'bet',oddsBets:'bets',oddsEmpty:'Nobody has bet on this category yet.',oddsWin:'Betting it wins',oddsLose:'Betting it loses',oddsNobody:'nobody',oddsYours:'Your pick',
language:'Current language: English',loading:'Connecting to Firebase...',online:'Connected',offline:'Connection or permission error. Check Firestore rules.',footerText:'An independent prediction game among friends.',listen:'Play preview',previewBad:'This preview could not be played.',tapToListen:'Tap anywhere to listen',credits:'Photos and covers: Deezer. Previews: courtesy of iTunes.'}
};
const t=k=>dict[lang][k]||k;
const name=c=>c[lang]||c.pt;
const percent=share=>share.toLocaleString(lang==='pt'?'pt-BR':'en-US',{style:'percent',maximumFractionDigits:1});
const canVote=()=>!deadline||Date.now()<deadline;
const canPlay=()=>hasLogin&&!!profile;
const isPicked=c=>!!(picks[c.id]?.win&&picks[c.id]?.lose);
const complete=()=>categories.length>0&&categories.every(isPicked);
// Votos dos outros nao podem redesenhar a tela de palpites: isso apagaria a selecao ainda nao confirmada.
const samePicks=(a,b)=>categories.every(c=>a[c.id]?.win===b[c.id]?.win&&a[c.id]?.lose===b[c.id]?.lose);
const firstMissing=()=>Math.max(0,categories.findIndex(c=>!isPicked(c)));

// Junta o apelido (fixo) com o perfil publico (opcional).
const personOf=(id,nickname)=>({name:'',bio:'',photo:'',...people.get(id),nickname:String(nickname??'')});
const displayName=person=>person.name||person.nickname;

function setStatus(id,text,error=false){$(id).textContent=text;$(id).classList.toggle('error',error);}

const home=createHome({stage:$('heroStage'),glow:$('heroGlow'),grid:$('categoryGrid'),title:$('homeCategoriesTitle'),t,name,percent,categories,openCategory:id=>{navigate('odds');odds.select(id);}});
const odds=createOdds({menu:$('oddsCategories'),card:$('oddsCard'),t,name,percent,categories,ownPick:id=>canPlay()?picks[id]?.win:undefined});

function navigate(tab){
  stopPreview();
  $('picksDialog').close();
  if(tab==='predictions'&&!canPlay())tab='account';
  if(!['home','predictions','ranking','odds','account'].includes(tab))tab='home';
  document.querySelectorAll('.page').forEach(e=>e.classList.toggle('active',e.id===tab));
  document.querySelectorAll('[data-tab]').forEach(e=>{
    e.classList.toggle('active',e.dataset.tab===tab);
    if(e.dataset.tab===tab)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current');
  });
  if(location.hash!==`#${tab}`)history.replaceState(null,'',`#${tab}`);
  window.scrollTo({top:0,behavior:'instant'});
  if(tab==='predictions')renderVote();
  if(tab==='ranking'){renderRanking();playEnter($('rankingList'));setTimeout(()=>$('rankingList').classList.remove('enter'),1200);}
  if(tab==='odds')odds.show();
  if(tab==='home')home.play();
}

function applyLanguage(){
  document.documentElement.lang=lang==='pt'?'pt-BR':'en';
  $('languageCode').textContent=lang.toUpperCase();
  $('language').setAttribute('aria-label',t('language'));
  $('picksClose').setAttribute('aria-label',t('close'));
  document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
  document.querySelectorAll('[data-tab]').forEach(a=>a.querySelector('span').textContent=t(a.dataset.tab));
  home.render();
  odds.render();
  renderAccount();
  renderVote();
  renderRanking();
}

function renderAccount(){
  const active=canPlay(),onlyNickname=hasLogin&&!profile,signup=onlyNickname||authMode==='signup';
  $('accountForm').hidden=active;
  $('authTabs').hidden=active||onlyNickname;
  $('signedIn').hidden=!active;
  $('accountLead').hidden=active;
  $('accountLead').textContent=t(onlyNickname?'leadNickname':!signup?'leadSignin':profile?'leadLink':'leadSignup');
  document.querySelectorAll('#authTabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===authMode)));
  $('nicknameField').hidden=!signup;
  $('nickname').required=signup;
  $('nickname').readOnly=!!profile;
  if(profile)$('nickname').value=profile.nickname;
  $('loginFields').hidden=onlyNickname;
  $('email').required=$('password').required=!onlyNickname;
  $('password').autocomplete=signup?'new-password':'current-password';
  $('password').minLength=signup?PASSWORD_MIN:0;
  $('passwordHint').hidden=!signup;
  $('showPassword').setAttribute('aria-label',t('showPassword'));
  $('forgot').hidden=signup;
  $('accountSubmitLabel').textContent=t(onlyNickname?'nicknameBtn':signup?'signupBtn':'signinBtn');
  $('profileInfo').innerHTML=active?`${esc(t('profile'))}<strong>@${esc(profile.nickname)}</strong>`:'';
  if(active)renderProfile();
}

// Nao sobrescreve o que a pessoa esta digitando quando chega uma atualizacao.
function renderProfile(){
  if(!profileDirty){
    const mine=personOf(uid,profile.nickname);
    $('personName').value=mine.name;
    $('personBio').value=mine.bio;
    draftPhoto=mine.photo;
  }
  $('profileAvatar').innerHTML=avatar({nickname:profile.nickname,name:$('personName').value.trim(),photo:draftPhoto},'large');
  $('photoRemove').hidden=!draftPhoto;
}

function editProfile(){profileDirty=true;setStatus('accountStatus','');renderProfile();}

async function choosePhoto(e){
  const file=e.target.files[0];
  e.target.value='';
  if(!file)return;
  try{
    draftPhoto=await readPhoto(file);
    editProfile();
  }catch(err){
    console.error(err);
    setStatus('accountStatus',t('photoBad'),true);
  }
}

async function saveProfile(e){
  e.preventDefault();
  if(!canPlay())return;
  // Sem ter lido o perfil atual, salvar poderia apagar campos ja preenchidos.
  if(!peopleReady){setStatus('accountStatus',t('offline'),true);return;}
  const person=cleanPerson({name:$('personName').value,bio:$('personBio').value,photo:draftPhoto});
  $('profileSave').disabled=true;
  setStatus('accountStatus',t('saving'));
  try{
    await setDoc(doc(db,'people',uid),{uid,...person,updatedAt:serverTimestamp()});
    people.set(uid,person);
    profileDirty=false;
    renderPeople();
    setStatus('accountStatus',t('profileSaved'));
  }catch(err){
    console.error(err);
    setStatus('accountStatus',t('offline'),true);
  }finally{
    $('profileSave').disabled=false;
  }
}

function nomineeCard(nominee,i,p){
  const {artist,work}=splitNominee(nominee),off=canVote()?'':'disabled';
  const choice=(type,symbol)=>`<label class="choice ${type}"><input type="radio" name="step-${type}" value="${i}" ${p[type]===nominee?'checked':''} ${off}>${icon(symbol)}<span>${t(`${type}Short`)}</span><span class="sr-only">: ${esc(nominee)}</span></label>`;
  return `<article class="nominee" style="--i:${i}"><div class="nominee-art">${photo(nominee,500)}${work?cover(nominee,250,'nominee-cover'):''}${playButton(nominee,t('listen'))}<div class="nominee-text"><strong>${esc(artist)}</strong>${work?`<span>${esc(work)}</span>`:''}${trackLine(nominee)}</div></div><div class="choices">${choice('win','trophy')}${choice('lose','thumbs-down')}</div></article>`;
}

function renderProgress(current){
  $('progress').innerHTML=categories.map((c,i)=>`<span class="${isPicked(c)?'done':''} ${i===current?'current':''}"></span>`).join('');
}

function renderVote(){
  stopPreview($('voteCard'));
  const card=$('voteCard'),previous=$('previous'),confirm=$('confirm');
  $('cancelEdit').hidden=true;
  if(!canPlay()||!categories.length){
    card.innerHTML=`<p class="empty-state">${t(categories.length?'login':'notReady')}</p>`;
    $('stepCount').textContent='';
    renderProgress(-1);
    previous.hidden=confirm.hidden=true;
    return;
  }
  if(complete()&&editingId===null){renderSummary();return;}
  const c=editingId!==null?categories.find(x=>x.id===editingId):categories[index];
  if(!c){editingId=null;index=firstMissing();renderVote();return;}
  const p=picks[c.id]||{},current=categories.indexOf(c),changed=card.dataset.enterKey!==c.id;
  $('stepCount').textContent=`${t('progress')} ${current+1} ${t('of')} ${categories.length}`;
  renderProgress(current);
  card.innerHTML=`<div class="vote-head"><h3>${esc(name(c))}</h3><span class="points">${c.points} ${t('points')}</span></div><p class="lead">${t('choose')}</p><div class="nominees" data-count="${c.nominees.length}">${c.nominees.map((n,i)=>nomineeCard(n,i,p)).join('')}</div>`;
  playEnter(card,c.id);
  if(changed&&$('predictions').classList.contains('active'))window.scrollTo({top:0,behavior:'instant'});
  previous.hidden=editingId!==null;
  previous.disabled=index===0;
  $('cancelEdit').hidden=editingId===null;
  confirm.hidden=false;
  confirm.disabled=!canVote()||saving;
  $('confirmLabel').textContent=t(editingId!==null?'saveEdit':current===categories.length-1?'finish':'confirm');
  if(!canVote())setStatus('voteStatus',t('closed'),true);
}

function renderSummary(){
  const card=$('voteCard');
  $('stepCount').textContent=`${categories.filter(isPicked).length} ${t('of')} ${categories.length} ${t('done')}`;
  renderProgress(-1);
  $('previous').hidden=$('confirm').hidden=true;
  card.innerHTML=`<p class="lead">${t('editHelp')}</p><div class="summary-grid">${categories.map(c=>`<article class="summary-card"><header><h3>${esc(name(c))}</h3><span class="points">${c.points} ${t('points')}</span></header>${pickLine('win',t('win'),picks[c.id].win)}${pickLine('lose',t('lose'),picks[c.id].lose)}<button type="button" class="btn secondary edit-category" data-category="${esc(c.id)}" ${canVote()?'':'disabled'}>${icon('pencil')}<span>${t('edit')}</span><span class="sr-only">: ${esc(name(c))}</span></button></article>`).join('')}</div>`;
  playEnter(card,'summary');
  card.querySelectorAll('.edit-category').forEach(b=>b.addEventListener('click',()=>{editingId=b.dataset.category;setStatus('voteStatus','');renderVote();}));
}

async function saveStep(){
  if(saving)return;
  if(!canPlay()){navigate('account');return;}
  if(!canVote()){setStatus('voteStatus',t('closed'),true);return;}
  const c=editingId!==null?categories.find(x=>x.id===editingId):categories[index];
  if(!c)return;
  const w=document.querySelector('input[name="step-win"]:checked'),l=document.querySelector('input[name="step-lose"]:checked');
  if(!w||!l||w.value===l.value){setStatus('voteStatus',t('selectBoth'),true);return;}
  const next={...picks,[c.id]:{win:c.nominees[Number(w.value)],lose:c.nominees[Number(l.value)]}};
  saving=true;
  $('confirm').disabled=true;
  setStatus('voteStatus',t('saving'));
  try{
    await setDoc(doc(db,'picks',uid),{uid,nickname:profile.nickname,picks:next,updatedAt:serverTimestamp()});
    picks=next;
    setStatus('voteStatus',t('saved'));
    if(editingId!==null)editingId=null;
    else if(!complete()){
      index=Math.min(index+1,categories.length-1);
      if(isPicked(categories[index]))index=firstMissing();
    }else setStatus('voteStatus',t('complete'));
    renderVote();
  }catch(e){
    console.error(e);
    setStatus('voteStatus',t('offline'),true);
  }finally{
    saving=false;
    if(!$('confirm').hidden)$('confirm').disabled=!canVote();
  }
}

function scorePlayer(p){
  let score=0,hits=0;
  for(const c of categories){
    const pick=p.picks?.[c.id];
    if(!c.winner||!pick)continue;
    if(pick.win===c.winner){score+=c.points;hits++;}
    if(pick.lose===c.winner)score-=c.points;
  }
  return {score,hits};
}

function renderRanking(){
  const ranked=players.map(p=>({...p,person:personOf(p.uid,p.nickname),...scorePlayer(p)})).sort((a,b)=>b.score-a.score||b.hits-a.hits||a.person.nickname.localeCompare(b.person.nickname));
  // Medalhas so aparecem depois do primeiro resultado: antes disso todos estao empatados.
  const started=categories.some(c=>c.winner);
  const favorites=p=>categories.map(c=>p.picks?.[c.id]?.win).filter(Boolean).slice(0,4).map(n=>cover(n,250)).join('');
  $('rankingList').innerHTML=ranked.length?`<ol class="rank-list">${ranked.map((p,i)=>`<li class="rank-row ${started&&i<3?`medal-${i+1}`:''}" style="--i:${Math.min(i,8)}"><span class="rank-position">${i+1}</span>${avatar(p.person)}<span class="rank-name"><strong>${esc(displayName(p.person))}</strong>${p.person.name?`<small>@${esc(p.person.nickname)}</small>`:''}</span><span class="rank-covers" aria-hidden="true">${favorites(p)}</span><span class="rank-score"><strong>${p.score}</strong> ${t('points')}<small>${p.hits} ${t(p.hits===1?'hit':'correct')}</small></span><button type="button" class="btn secondary" data-uid="${esc(p.uid)}">${t('view')}<span class="sr-only">: ${esc(displayName(p.person))}</span></button></li>`).join('')}</ol>`:`<p class="empty-state">${t('noPlayers')}</p>`;
  $('rankingList').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>openPicks(ranked.find(x=>x.uid===b.dataset.uid))));
}

function openPicks(p){
  $('picksName').textContent=displayName(p.person);
  $('picksBio').textContent=[p.person.name&&`@${p.person.nickname}`,p.person.bio].filter(Boolean).join(' · ');
  $('picksAvatar').innerHTML=avatar(p.person);
  $('publicPicks').innerHTML=categories.map(c=>`<section><h4>${esc(name(c))}</h4><div class="pick-pair">${pickLine('win',t('win'),p.picks?.[c.id]?.win)}${pickLine('lose',t('lose'),p.picks?.[c.id]?.lose)}</div></section>`).join('');
  $('picksDialog').showModal();
  $('publicPicks').scrollTop=0;
}

// Redesenha tudo que mostra participantes, depois de um voto ou de uma mudanca de perfil.
function renderPeople(){
  renderRanking();
  odds.refresh(players.map(p=>({...p,nickname:displayName(personOf(p.uid,p.nickname))})));
  home.refresh(players);
  if(canPlay())renderProfile();
}

const AUTH_ERRORS={
  'taken':'already',
  'auth/email-already-in-use':'emailInUse','auth/credential-already-in-use':'emailInUse',
  'auth/invalid-email':'emailBad','auth/missing-email':'emailBad',
  'auth/weak-password':'passwordWeak','auth/password-does-not-meet-requirements':'passwordWeak',
  'auth/invalid-credential':'loginBad','auth/wrong-password':'loginBad','auth/user-not-found':'loginBad','auth/user-disabled':'loginBad',
  'auth/too-many-requests':'tooMany',
  'auth/operation-not-allowed':'emailOff','auth/admin-restricted-operation':'emailOff',
  'auth/network-request-failed':'noNetwork'
};
const authError=err=>t(AUTH_ERRORS[err.code||err.message]||'offline');

// O apelido e unico: a reserva e o perfil sao gravados juntos.
async function claimNickname(nickname){
  const slug=nickname.toLowerCase(),owner=uid;
  await runTransaction(db,async tx=>{
    const nickRef=doc(db,'nicknames',slug),profileRef=doc(db,'profiles',owner);
    const [n,p]=await Promise.all([tx.get(nickRef),tx.get(profileRef)]);
    if(n.exists()&&n.data().uid!==owner)throw new Error('taken');
    if(p.exists()&&p.data().slug!==slug)throw new Error('taken');
    if(!n.exists())tx.set(nickRef,{uid:owner});
    if(!p.exists())tx.set(profileRef,{uid:owner,nickname,slug});
  });
  profile={uid:owner,nickname};
}

async function createAccount(nickname,email,password){
  if(!profile){
    // Confere antes de criar o login, para nao deixar uma conta sem apelido.
    const taken=await getDoc(doc(db,'nicknames',nickname.toLowerCase()));
    if(taken.exists()&&taken.data().uid!==uid)throw new Error('taken');
  }
  if(!hasLogin){
    // Transforma o visitante anonimo em conta: o uid e os palpites continuam os mesmos.
    await linkWithCredential(auth.currentUser,EmailAuthProvider.credential(email,password));
    hasLogin=true;
  }
  if(!profile)await claimNickname(nickname);
  setStatus('accountStatus',t('accountCreated'));
  startVoting();
}

function startVoting(){
  renderAccount();
  renderPeople();
  index=firstMissing();
  editingId=null;
  navigate('predictions');
}

async function submitAccount(e){
  e.preventDefault();
  if(authBusy)return;
  if(!authReady){setStatus('accountStatus',t('loading'));return;}
  const nickname=$('nickname').value.trim(),email=$('email').value.trim(),password=$('password').value;
  const onlyNickname=hasLogin&&!profile,signup=onlyNickname||authMode==='signup';
  if(signup&&!profile&&!/^[A-Za-z0-9_-]{3,24}$/.test(nickname)){setStatus('accountStatus',t('nicknameBad'),true);return;}
  if(signup&&!onlyNickname&&password.length<PASSWORD_MIN){setStatus('accountStatus',t('passwordShort'),true);return;}
  authBusy=$('accountSubmit').disabled=true;
  setStatus('accountStatus',t('working'));
  try{
    if(signup)await createAccount(nickname,email,password);
    else{
      voteAfterLogin=true; // loadUser continua daqui.
      await signInWithEmailAndPassword(auth,email,password);
    }
    $('password').value='';
  }catch(err){
    voteAfterLogin=false;
    console.error(err.code||err);
    setStatus('accountStatus',authError(err),true);
    renderAccount();
  }finally{
    authBusy=$('accountSubmit').disabled=false;
  }
}

async function resetPassword(){
  const email=$('email').value.trim();
  if(!email||!$('email').validity.valid){setStatus('accountStatus',t('emailNeeded'),true);$('email').focus();return;}
  $('forgot').disabled=true;
  try{
    auth.languageCode=lang==='pt'?'pt-BR':'en';
    await sendPasswordResetEmail(auth,email);
    setStatus('accountStatus',t('resetSent'));
  }catch(err){
    // Nao revela se o e-mail tem conta ou nao.
    if(err.code==='auth/user-not-found')setStatus('accountStatus',t('resetSent'));
    else{console.error(err.code||err);setStatus('accountStatus',authError(err),true);}
  }finally{
    $('forgot').disabled=false;
  }
}

async function logout(){
  stopListening();
  authMode='signin';
  try{
    await signOut(auth);
    setStatus('accountStatus',t('signedOut'));
  }catch(err){
    console.error(err);
    setStatus('accountStatus',t('offline'),true);
  }
}

$('accountForm').addEventListener('submit',submitAccount);
$('forgot').addEventListener('click',resetPassword);
document.querySelectorAll('#authTabs button').forEach(b=>b.addEventListener('click',()=>{authMode=b.dataset.mode;setStatus('accountStatus','');renderAccount();}));
$('showPassword').addEventListener('click',()=>{
  const show=$('password').type==='password';
  $('password').type=show?'text':'password';
  $('showPassword').setAttribute('aria-pressed',String(show));
});
setupPlayer($('voteCard'),()=>setStatus('voteStatus',t('previewBad'),true));
$('profileForm').addEventListener('submit',saveProfile);
$('photoFile').addEventListener('change',choosePhoto);
$('photoRemove').addEventListener('click',()=>{draftPhoto='';editProfile();});
for(const id of ['personName','personBio'])$(id).addEventListener('input',editProfile);
$('startBtn').addEventListener('click',()=>{
  if(!authReady){setStatus('homeStatus',t('loading'));return;}
  if(canPlay()){editingId=null;index=firstMissing();navigate('predictions');}else navigate('account');
});
$('previous').addEventListener('click',()=>{if(index>0){index--;renderVote();setStatus('voteStatus','');}});
$('confirm').addEventListener('click',saveStep);
$('cancelEdit').addEventListener('click',()=>{editingId=null;setStatus('voteStatus','');renderVote();});
// O mesmo indicado nao pode ganhar e perder: a escolha nova desmarca a anterior.
$('voteCard').addEventListener('change',e=>{
  if(!e.target.checked)return;
  const other=e.target.name==='step-win'?'step-lose':'step-win';
  const clash=$('voteCard').querySelector(`input[name="${other}"][value="${e.target.value}"]`);
  if(clash)clash.checked=false;
  setStatus('voteStatus','');
});
$('language').addEventListener('click',()=>{lang=lang==='pt'?'en':'pt';localStorage.setItem('grammy-lang',lang);applyLanguage();});
$('logout').addEventListener('click',logout);
$('picksClose').addEventListener('click',()=>$('picksDialog').close());
$('picksDialog').addEventListener('click',e=>{if(e.target===$('picksDialog'))$('picksDialog').close();});
window.addEventListener('hashchange',()=>navigate(location.hash.slice(1)));

// Roda ao abrir o site, ao entrar e ao sair: zera o estado da conta anterior e carrega a atual.
async function loadUser(user){
  stopListening();
  uid=user.uid;
  hasLogin=!user.isAnonymous;
  profile=null;
  picks={};
  index=0;
  editingId=null;
  authReady=peopleReady=profileDirty=false;
  $('personName').value=$('personBio').value=$('nickname').value='';
  draftPhoto='';
  try{
    const snap=await getDoc(doc(db,'profiles',uid));
    if(auth.currentUser?.uid!==user.uid)return;
    if(snap.exists())profile=snap.data();
    authReady=true;
    setStatus('homeStatus',t('online'));
    renderAccount();
    if(voteAfterLogin){
      voteAfterLogin=false;
      setStatus('accountStatus','');
      navigate(canPlay()?'predictions':'account');
    }else if($('predictions').classList.contains('active'))navigate('predictions');
    // Sem as regras novas do Firestore, esta leitura falha e o site segue so com os apelidos.
    const stopPeople=onSnapshot(collection(db,'people'),s=>{
      if(!peopleReady){peopleReady=true;profileDirty=false;}
      people=new Map(s.docs.map(x=>x.data()).map(data=>[data.uid,cleanPerson(data)]));
      renderPeople();
    },e=>console.warn('Perfis indisponiveis. Publique as regras de firestore.rules.',e));
    const stopPicks=onSnapshot(collection(db,'picks'),s=>{
      players=s.docs.map(x=>x.data());
      const own=players.find(p=>p.uid===uid),previous=picks;
      picks=own?.picks||{};
      if(!saving&&!editingId&&!samePicks(previous,picks)){
        if(!complete())index=firstMissing();
        renderVote();
      }
      renderPeople();
    },e=>{console.error(e);setStatus('homeStatus',t('offline'),true);});
    stopListening=()=>{stopPeople();stopPicks();stopListening=()=>{};};
  }catch(e){
    console.error(e);
    voteAfterLogin=false;
    setStatus('homeStatus',t('offline'),true);
    if($('account').classList.contains('active'))setStatus('accountStatus',t('offline'),true);
  }
}

async function init(){
  $('accountArt').innerHTML=slices((categories.find(c=>c.id==='album')||categories[0])?.nominees.slice(0,5)||[]);
  applyLanguage();
  navigate('home');
  onAuthStateChanged(auth,async user=>{
    if(user){loadUser(user);return;}
    // Visitantes entram como anonimos para poder ver o ranking e as previsoes.
    try{await signInAnonymously(auth);}catch(e){console.error(e);setStatus('homeStatus',t('offline'),true);}
  });
}
init();
