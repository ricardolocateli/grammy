GRAMMY 2027 - SEM PAINEL ADMINISTRATIVO

PASTAS DO SITE (todas precisam ir para o GitHub Pages):
index.html            pagina (precisa ficar na raiz)
css/style.css         cores e visual
js/                   codigo
  app.js              conta, votacao, ranking e textos PT/EN
  ui.js               fotos, capas, icones e avatares usados em todas as telas
  home.js             pagina inicial (TRACK_SECONDS: tempo de cada musica)
  odds.js             aba Previsoes
  profile.js          foto, nome e frase dos participantes
  player.js           toca as previas de 30 segundos (inicio e votacao)
  firebase-config.js  conexao com o Firebase
dados/                conteudo que muda sem mexer no codigo
  defaults.js         categorias, indicados, pontos e vencedores
  images.js           foto de cada artista e capa de cada obra
  previews.js         musica de cada indicado
firestore.rules       regras do banco (coladas no Firebase Console)

O QUE FOI REMOVIDO:
- Aba Admin, login especial admin e UID privilegiado.
- Arquivo settings.js e qualquer edicao de categorias pelo site.
- Dependencia da colecao settings/game no Firestore.

EDICOES DIRETAMENTE PELO CODIGO:
- dados/defaults.js: nomes PT/EN, indicados, pontuacoes e vencedores.
- Em cada categoria, winner: "" indica resultado nao anunciado.
  Para registrar o resultado, use exatamente um dos textos de nominees.
- Ao mudar o texto de um indicado, mude tambem em dados/images.js e
  dados/previews.js. Sem imagem aparecem as iniciais; sem previa, o botao
  de ouvir some.
- js/app.js: DEADLINE_ISO (ex.: '2027-01-01T20:00:00-03:00').

ATENCAO - CONFIGURACAO OBRIGATORIA:
0. ANTES de publicar esta versao, ative o login por e-mail em Firebase
   Console > Authentication > Sign-in method > E-mail/senha > Ativar.
   Mantenha tambem o provedor Anonimo ativo: e ele que deixa visitantes
   verem o ranking. Sem o e-mail ativo, ninguem consegue criar conta.
1. Publique o conteudo de firestore.rules em Firebase Console >
   Firestore Database > Regras > Publicar.
   Sem as regras atuais, o site abre, mas ninguem consegue salvar
   foto, nome e frase no perfil.
2. Nao abra as regras com allow read, write: if true.
3. Substitua os arquivos antigos no GitHub e faca Commit changes.
4. Teste com dois navegadores, com apelidos diferentes.

LIMITACOES DE SEGURANCA:
- Como a configuracao agora esta apenas em arquivos publicos do GitHub
  Pages, o prazo de encerramento em js/app.js nao e protegido no servidor.
  Um cliente modificado pode continuar enviando palpites.
- Para bloquear realmente as apostas por prazo, sera preciso fixar
  um horario tambem nas regras do Firestore ou ter um backend.
- O login usa e-mail e senha do Firebase. A senha nunca passa pelo codigo
  do site nem fica no Firestore, e o e-mail nao aparece para ninguem.
- Quem ja jogava com apelido + PIN cria o e-mail e a senha no MESMO
  navegador de antes: a conta e os palpites sao mantidos.
- Os palpites ja salvos continuam no Firestore, se mantiver o projeto.
- A foto do perfil e reduzida para 240x240 e salva no proprio Firestore
  (colecao people). Foto, nome e frase sao visiveis a todos no site.
- O ranking recalcula com os resultados definidos em dados/defaults.js.
- Os indicados sao a lista fornecida pelo organizador.
- Fotos e capas sao carregadas do Deezer e pertencem aos artistas e
  gravadoras. Icones: Lucide (licenca ISC). Fontes: Google Fonts.
  Previas de musica: cortesia do iTunes.
