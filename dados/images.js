// Fotos dos artistas e capas das obras, servidas pelo Deezer (os direitos sao dos artistas e gravadoras).
// Cada valor e o codigo da imagem no Deezer: https://api.deezer.com/search/artist?q=NOME (picture_xl)
// ou https://api.deezer.com/search/album?q=NOME (cover_xl). Sem codigo, o site mostra as iniciais.
// Um artista pode usar uma capa como foto: "cover/CODIGO".

// Chave: artista principal do indicado.
const ARTISTS = {
  "Olivia Rodrigo": "2c9e480317183c037eaebcd7ba96daf4",
  "Ariana Grande": "721d8fab84b315502de422b8d0901509",
  "Ella Langley": "77aa9c0c9d9789bb43151a3882166d20",
  "ROSALÍA": "96636156440182f1e7db3f77d39e6545",
  "Taylor Swift": "cc2495870fe1a792ad0cdb05501ad5ec",
  "Olivia Dean": "fed7c3b756cf6049da62988cb8e744be",
  "Bruno Mars": "90f0b5b11df4f87ee878f38569b5995b",
  "RAYE": "9e900a735869624b69df52ae1b806c70",
  "Phoebe Bridgers": "aaf9a93b5b4dc7a2368d375201cc58e1",
  "Tame Impala": "879015e713cc6ad6ffaeec154c027505",
  "Angine de Poitrine": "c21b44bc8beca51d3166caad74591b10",
  "Geese": "12bdd82dca27fa26ec5185d7c3b41342",
  "Slayyyter": "8f57c870d83e676aaecbbad6aec08acc",
  "Sienna Spiro": "6f778ffd11cb07365112baaa2047c254",
  "Don Toliver": "2670219ffd5035c27aab2295dca242dd",
  "Remi Wolf": "792a707ae07ad4ce238285400a0530a1",
  "The Womack Sisters": "53bb3cc12d2b773e7d8d31dd241434c5",
  "Lady Gaga": "7565262f7661b0d762621a8d69ba6f49",
  "Madonna": "62896581ffe80588d00fdf89667adb02",
  "Karol G": "cover/f794dd1931dac42fc13f938850b686c6",
  "Jorge Drexler": "40db57a581b82e9b0dea476e55a9199e",
  "Milo J": "fbd45c09a10daa3d94efaae309f92af5",
  "Mon Laferte": "2e9ec51e69cca1c53b74db5f0727cc8b",
  "Rawayana": "3e40bfe94af555a6abd13af83f605696",
  "Elena Rose": "59a1a5762948820ad5e4b7757d5742ab",
  "Carín León": "bc375ebd3f94dec3c986441da83baabf",
  "Angélique Kidjo": "0c739459cab7a9e6a42d79be17508fca",
  "KerreKe": "a8a9246a5e07204d4dc5bc745fedce58",
  "Devan Ekambaram": "3824175ea6169fe7b59be793893cba18",
  "Shakira": "69c569506a8ff6ab0edfecbd1adf94b0",
  "Charli xcx": "5a4f593c65c71292b4389e871f76c023",
  "Andrew Bird": "cfe1f9cfd7256aea60dcdd30f2bb519c",
  "Cynthia Erivo": "330f2922b353634234eed75aad687c23",
  "Gemer8ion": "24689cdc118fa4449ad24fa86483ccf7",
  "Anitta": "e874033338b645f174694ba024a14557",
  "Davido": "bb20fa59263d537ce7a27160b8471aed",
  "Ayra Starr": "dbbf92fde4a28452a455f885b065008e",
  "Tems": "6afe2edff567600abf781c3d8a29344b",
  "Charli XCX": "5a4f593c65c71292b4389e871f76c023",
  "Alabama Shakes": "0296fe2a1282a32dcbc50f54b4c2596d",
  "Gorillaz": "ebbb1c133ed0220c714b9ed5d254561f",
  "Rosalía": "96636156440182f1e7db3f77d39e6545",
  "Hayley Williams": "5db2e7f4e82e0ceb93b1f475a29569ab",
  "Nine Inch Nails": "cb15e0065ad89b90f688a250f46001f4",
  "Fred Again..": "3f0a4f39334266aa963038d95bbb267f",
  "Robyn": "664975f32fa20a3f6f445796fe23d6fd",
  "Skrillex": "0075f053766d7d0e12e4a7be22b85e6a",
  "Zara Larsson": "6858acaacf2fd005e37f7d68e625b44c",
  "Tinashe": "b79a955ffdaa96ee6a313185de52c570",
  "Raye": "9e900a735869624b69df52ae1b806c70",
  "Fred again..": "3f0a4f39334266aa963038d95bbb267f",
  "Underscores": "30a62c4adfc14aa4d8ddbc21c4690d27",
  "CA7RIEL & Paco Amoroso": "c69cb7418c2564e8fa85046f609317b3"
};

// Chave: texto exato do indicado em defaults.js.
const COVERS = {
  "Berghain — ROSALÍA, Björk, Yves Tumor": "0dd6cd0e783f1505cd57778953ab77a1",
  "Choosin' Texas — Ella Langley": "749ad2ad7609ec768e342bec41078095",
  "the cure — Olivia Rodrigo": "07d6896c8afea3a87dcf9381c3d0e6c7",
  "I Knew It, I Knew You (from Toy Story 5) — Taylor Swift": "3524f60445caca0b06a75c30f1e9817c",
  "hate that i made you love me — Ariana Grande": "020b1804e8c8a2aba6770f5b2763847b",
  "Man I Need — Olivia Dean": "73eb46e655061c72096b67f70a8dc609",
  "WHERE IS MY HUSBAND! — RAYE": "924237f02fb85d4c849ab324ff42b30d",
  "Risk it All — Bruno Mars": "d68fc5f1f260273691180b9f4b77b354",
  "Lost Weekend — Phoebe Bridgers": "01971eab99b872cd6afb0110a5b8931d",
  "The Art of Loving — Olivia Dean": "b7aaad0f696b5dbfe7f1ebf2c72346a5",
  "Dandelion — Ella Langley": "b1bde069e57968a190b0506aef2b6e3e",
  "The Romantic — Bruno Mars": "d68fc5f1f260273691180b9f4b77b354",
  "THIS MUSIC MAY CONTAIN HOPE. — RAYE": "b181b1871e57fb1f7273b43343941766",
  "you seem pretty sad for a girl so in love — Olivia Rodrigo": "07d6896c8afea3a87dcf9381c3d0e6c7",
  "LUX (Complete Works) — ROSALÍA": "dfd5a96d3e47a50989785a61a7a6fc7a",
  "The Life of a Showgirl — Taylor Swift": "d0bed55a0efb3c5c3ddb3dacda67d9b3",
  "I Just Might — Bruno Mars": "d68fc5f1f260273691180b9f4b77b354",
  "The Fate of Ophelia — Taylor Swift": "d0bed55a0efb3c5c3ddb3dacda67d9b3",
  "Dracula — Tame Impala With JENNIE": "b428fa5da7496083cd2c2e87b94e2ceb",
  "Risk It All — Bruno Mars": "d68fc5f1f260273691180b9f4b77b354",
  "Sauvignon Blanc — ROSALÍA": "0dd6cd0e783f1505cd57778953ab77a1",
  "Runway — Lady Gaga, Doechii": "5606addad3c17c4cf7edf11905160176",
  "Bring Your Love — Madonna, Sabrina Carpenter": "368e162b61376cf1a35311d69e5744c8",
  "Click Clack Symphony. — RAYE Featuring Hans Zimmer": "b181b1871e57fb1f7273b43343941766",
  "The Life of a Showgirl — Taylor Swift, Sabrina Carpenter": "d0bed55a0efb3c5c3ddb3dacda67d9b3",
  "petal — Ariana Grande": "d7353e7f013511372451627aed94c974",
  "Ahí — Karol G, Drake": "f794dd1931dac42fc13f938850b686c6",
  "¿Cómo se ama? — Jorge Drexler": "34493959a436f008ddf46e1c60e3f656",
  "Hasta Jesús Tuvo un Mal Día — CA7RIEL & Paco Amoroso, Sting": "d1d41220b7a8c471a6f70077d8947759",
  "La Perla — ROSALÍA, Yahritza Y Su Esencia": "0dd6cd0e783f1505cd57778953ab77a1",
  "Niño — Milo J": "c72e7cab03e497eb005c3490f3be703d",
  "NO ME ARREPIENTO DE SENTIR TANTO — Karol G": "f794dd1931dac42fc13f938850b686c6",
  "Femme Fatale — Mon Laferte": "eeff461069ce10d23cb66c4c5dac4435",
  "Muda — Carín León": "a6560a17a2ee539428bea32c6f1f46f8",
  "¿Dónde Es El After? — Rawayana": "a660228b6d2cfb1eda27593a3ff21ce9",
  "Bendito Verano — Elena Rose": "d11e1dc71377989b292a6b870740715b",
  "Varuvaaiy — Devan Ekambaram Featuring Susha": "83ce4ded778c48bad0b3549f420e72d1",
  "Una Flor En Cada Estrella — KerreKe, Mireya, Alex E. Chávez": "9a8f421f97e49dd2e0110a9f6c1f8b7c",
  "Bando [Orchestral] — Angélique Kidjo Featuring Pharrell Williams & Quavo": "d1deece6222c89cce7914e3f4199cdba",
  "Porcelana — ROSALÍA, Dougie F": "0dd6cd0e783f1505cd57778953ab77a1",
  "Dai Dai — Shakira, Burna Boy": "a7f9bae0243c512059298a68d09f45a1",
  "House (O Morro dos Ventos Uivantes) — Charli xcx Featuring John Cale": "06024a909553e0f2ec76c0da1628cdda",
  "I Knew It, I Knew You (Toy Story 5) — Taylor Swift": "6ea69ad82943ab6997c5262d85591f84",
  "Need Someone (The Pitt) — Andrew Bird, Gavin Brivik": "f13ce0c1775967745517b8e49a427219",
  "No Place Like Home (Wicked: Parte 2) — Cynthia Erivo": "b84e3b2ac2e7a2f32cf633402cd8994d",
  "Runway (O Diabo Veste Prada 2) — Lady Gaga, Doechii": "5606addad3c17c4cf7edf11905160176",
  "Lost Boys — Phoebe Bridgers": "01971eab99b872cd6afb0110a5b8931d",
  "Storm — Gemer8ion, Yung Lean": "ea9782202a27ecb386625846177f8f30",
  "Hate That I Made You Love Me — Ariana Grande": "020b1804e8c8a2aba6770f5b2763847b",
  "Click Clack Symphony — RAYE Featuring Hans Zimmer": "b181b1871e57fb1f7273b43343941766",
  "Berghain — ROSALÍA Featuring Björk & Yves Tumor": "0dd6cd0e783f1505cd57778953ab77a1",
  "Equilibrivm — Anitta": "551cb5502b2de3c54cc781314a16cd6c",
  "Oriadé — Davido": "c1eb4ca22f60cab34fec32e24d805b0f",
  "Hope!! — Angélique Kidjo": "5b1a13631d26a3e81a34f4abdd139a28",
  "Starrgirl — Ayra Starr": "64f822132d39a3677d59f745a248a2ce",
  "Love Is a Kingdom — Tems": "584f40f4d2b62b611a7ab8561b656ff3",
  "I Must Be Dreaming — Alabama Shakes": "ce07e8f9679741dbbf66dd0718d92333",
  "Music, Fashion, Film — Charli XCX": "3a72ff0b4250bdc6d93f381b6f095287",
  "Getting Killed — Geese": "1a3a5db10b99646e925aa979d01c4c80",
  "The Mountain — Gorillaz": "fb86decc775f4140fdc5c9433ac1170d",
  "Fabienk — Angine de Poitrine": "081d76954770ca7c4d9e4138fe717629",
  "Kill Me — Phoebe Bridgers": "01971eab99b872cd6afb0110a5b8931d",
  "Au Pays du Cocaine — Geese": "1a3a5db10b99646e925aa979d01c4c80",
  "Reliquia — Rosalía": "0dd6cd0e783f1505cd57778953ab77a1",
  "Showbiz — Hayley Williams": "6e947717dede73960b99908b7d5a1eb9",
  "Beto's Horns (Fred Remix) — Fred Again.., Tom Norris, CA7RIEL & Paco Amoroso": "a6279bf7f7a9a76ee1e849295813afde",
  "I Just Might (Austin Millz Remix) — Bruno Mars, Austin Millz": "6a52a47b462e294fd913a1e46c48c29f",
  "Love Sensation — Madonna & Kylie Minogue": "368e162b61376cf1a35311d69e5744c8",
  "Opalite (Chris Lake Remix) — Taylor Swift": "554039e830fd31741be3006478dbbdbd",
  "A Question of Trust – Boys Noize Remix — Nine Inch Nails, Boys Noize": "01bf1ec65315f1db684e79eac8876b16",
  "Confessions II — Madonna": "368e162b61376cf1a35311d69e5744c8",
  "Sexistential — Robyn": "4692a13ef0fafc4894733d4362007a92",
  "Soma — Skrillex": "7cf94d9b00f1789abf20229fc5f78732",
  "Wor$t Girl in America — Slayyyter": "9b717d3011fd7ce7f7206c110a624536",
  "Blue Moon — Zara Larsson": "19bf09a63824955c504abea3f958c584",
  "Deadbeat — Tame Impala": "23b006b2e956536d97612847bbd7a3b7",
  "Dance... — Slayyyter": "9b717d3011fd7ce7f7206c110a624536",
  "Danceteria — Madonna": "368e162b61376cf1a35311d69e5744c8",
  "Too Easy — Tinashe": "562036c5d7129b7e917e3d444d6d4930",
  "Life Boat. — Raye": "b181b1871e57fb1f7273b43343941766",
  "Lights Burn Dimmer — Fred again.., Jamie T": "bf4cc920f89823e11aec17d4255367ea",
  "My Old Ways — Tame Impala": "23b006b2e956536d97612847bbd7a3b7",
  "Melatonin — Tinashe": "562036c5d7129b7e917e3d444d6d4930",
  "I Feel So Free — Madonna": "368e162b61376cf1a35311d69e5744c8",
  "Crank — Slayyyter": "9b717d3011fd7ce7f7206c110a624536",
  "Music — Underscores": "2b7ebf336f61c1aca52c0bfec0a4b30e"
};

const url=(kind,code,size)=>code?`https://cdn-images.dzcdn.net/images/${code.includes('/')?code:`${kind}/${code}`}/${size}x${size}-000000-80-0-0.jpg`:'';

// "Obra — Artista" vira {artist, work}. Sem travessao, o indicado e o proprio artista.
export function splitNominee(nominee){
  const at=nominee.lastIndexOf(' — ');
  return at<0?{artist:nominee,work:''}:{artist:nominee.slice(at+3),work:nominee.slice(0,at)};
}

export function mainArtist(nominee){
  const {artist}=splitNominee(nominee),first=artist.split(/,| Featuring | With /)[0].trim();
  return Object.hasOwn(ARTISTS,first)?first:first.split(' & ')[0].trim();
}

export function initials(artist){
  return artist.split(/\s+/).slice(0,2).map(word=>[...word][0]).join('').toUpperCase();
}

export const artistPhoto=(nominee,size=500)=>{const key=mainArtist(nominee);return url('artist',Object.hasOwn(ARTISTS,key)?ARTISTS[key]:'',size);};
export const coverArt=(nominee,size=500)=>url('cover',Object.hasOwn(COVERS,nominee)?COVERS[nominee]:'',size);
