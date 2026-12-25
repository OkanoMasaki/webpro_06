"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  {id:1, code:"JE01", name:"東京駅"},
  {id:2, code:"JE07", name:"舞浜駅"},
  {id:3, code:"JE12", name:"新習志野駅"},
  {id:4, code:"JE13", name:"幕張豊砂駅"},
  {id:5, code:"JE14", name:"海浜幕張駅"},
  {id:6, code:"JE05", name:"新浦安駅"},
];

app.get("/keiyo",(req, res) => {
  res.render('db2',{ data:station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.redirect('/public/keiyo_add.html');
});

 let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線, 中央線, etc", passengers:403831, distance:0},
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2},
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4},
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156, distance:12.7},
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3},
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0}, 
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線, 外房線", passengers:31328, distance:43.0},
 ]

// 一覧
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Read
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

app.get("/keiyo2/:number", (req, res) => {
  
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {data: detail} );
});



app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  let hand = req.query.hand;
  let win = Number(req.query.win);
  let total = Number(req.query.total);
  console.log({hand, win, total});
  const num = Math.floor(Math.random() * 3 + 1);
  let cpu = '';
  let judgement = '';
  if(num == 1) cpu = 'グー';
  else if(num == 2) cpu = 'チョキ';
  else cpu = 'パー';
  // 勝敗の判定
  if(hand == cpu) {
    judgement = 'あいこ';
  }
  else if(
    (hand == 'グー' && cpu == 'チョキ') ||
    (hand == 'チョキ' && cpu == 'パー') ||
    (hand == 'パー' && cpu == 'グー')
  ) {
    judgement = '勝ち';
    win += 1;
  }
  else {
    judgement = '負け';
  }
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render('janken2', display);
});

let music = [
  {id:1, title:"天体観測", artist:"BUMP OF CHICKEN", year:2001},
  {id:2, title:"小さな恋のうた", artist:"MONGOL800", year:2001},
  {id:3, title:"チェリー", artist:"スピッツ", year:1996},
  {id:4, title:"青と夏", artist:"Mrs. GREEN APPLE", year:2018},
  {id:5, title:"怪獣の花唄", artist:"Vaundy", year:2020}
];

app.get("/music", (req, res) => {
  res.render('music', {data:music});
});

app.get("/music_add", (req, res) => {
  let id = Number(req.query.id);
  let title = req.query.title;
  let artist = req.query.artist;
  let year = Number(req.query.year);

  let newdata = {
    id: id,
    title: title,
    artist: artist,
    year: year
  };

  music.push(newdata);

  res.redirect("/music");
});

//===================システム① ポケモン育成論================================

// 初期データ
let pokemon = [
  {
    id: 1,
    name: "ゲンガー",

    type1: "ゴースト",
    type2: "どく",
    ability: "のろわれボディ",

    nature: "おくびょう",
    upStat: "speedPoint",
    downStat: "attackPoint",

    hp: 159,
    attack: 76,
    defense: 80,
    spAttack: 160,
    spDefense: 95,
    speed: 178,

    hpPoint: 24,
    attackPoint: 0,
    defensePoint: 0,
    spAttackPoint: 10,
    spDefensePoint: 0,
    speedPoint: 32,

    move1: "たたりめ",
    move2: "ヘドロウェーブ",
    move3: "おにび",
    move4: "いたみわけ",
    dexNumber: 94,

    item: "ゲンガナイト",
  },

  {
    id: 2,
    name: "グライオン",

    type1: "じめん",
    type2: "ひこう",
    ability: "ポイズンヒール",

    nature: "わんぱく",
    upStat: "defensePoint",
    downStat: "spAttackPoint",

    hp: 179,
    attack: 115,
    defense: 176,
    spAttack: 58,
    spDefense: 117,
    speed: 115,

    hpPoint: 29,
    attackPoint: 0,
    defensePoint: 15,
    spAttackPoint: 0,
    spDefensePoint: 22,
    speedPoint: 0,

    move1: "じしん",
    move2: "とんぼがえり",
    move3: "まもる",
    move4: "どくどく",
    dexNumber: 472,

    item: "どくどくだま",
  },
  
  {
    id: 3,
    name: "ヘイラッシャ",

    type1: "みず",
    type2: "-",
    ability: "てんねん",

    nature: "わんぱく",
    upStat: "defensePoint",
    downStat: "spAttackPoint",

    hp: 257,
    attack: 120,
    defense: 154,
    spAttack: 76,
    spDefense: 114,
    speed: 55,

    hpPoint: 32,
    attackPoint: 0,
    defensePoint: 5,
    spAttackPoint: 0,
    spDefensePoint: 29,
    speedPoint: 0,

    move1: "ウェーブタックル",
    move2: "まもる",
    move3: "のろい",
    move4: "ねむる",
    dexNumber: 977,

    item: "たべのこし",
  }, 

  {
    id: 4,
    name: "ガブリアス",

    type1: "ドラゴン",
    type2: "じめん",
    ability: "さめはだ",

    nature: "しんちょう",
    upStat: "spDefensePoint",
    downStat: "spAttackPoint",

    hp: 215,
    attack: 150,
    defense: 147,
    spAttack: 90,
    spDefense: 117,
    speed: 122,

    hpPoint: 32,
    attackPoint: 0,
    defensePoint: 32,
    spAttackPoint: 0,
    spDefensePoint: 2,
    speedPoint: 0,

    move1: "じしん",
    move2: "ドラゴンテール",
    move3: "ステルスロック",
    move4: "まきびし",
    dexNumber: 445,

    item: "オボンのみ",
  }, 

  {
    id: 5,
    name: "アシレーヌ",

    type1: "みず",
    type2: "フェアリー",
    ability: "げきりゅう",

    nature: "ずぶとい",
    upStat: "defensePoint",
    downStat: "spAttackPoint",

    hp: 187,
    attack: 84,
    defense: 138,
    spAttack: 148,
    spDefense: 136,
    speed: 80,

    hpPoint: 32,
    attackPoint: 0,
    defensePoint: 32,
    spAttackPoint: 2,
    spDefensePoint: 0,
    speedPoint: 0,

    move1: "うたかたのアリア",
    move2: "ムーンフォース",
    move3: "クイックターン",
    move4: "アクアジェット",
    dexNumber: 730,

    item: "とつげきチョッキ",
  }, 

  {
    id: 6,
    name: "ルカリオ",

    type1: "かくとう",
    type2: "はがね",
    ability: "せいしんりょく",

    nature: "ひかえめ",
    upStat: "spAttackPoint",
    downStat: "attackPoint",

    hp: 171,
    attack: 117,
    defense: 102,
    spAttack: 166,
    spDefense: 91,
    speed: 121,

    hpPoint: 26,
    attackPoint: 0,
    defensePoint: 12,
    spAttackPoint: 16,
    spDefensePoint: 1,
    speedPoint: 11,

    move1: "はどうだん",
    move2: "てっていこうせん",
    move3: "あくのはどう",
    move4: "しんくうは",
    dexNumber: 448,

    item: "ルカリオナイトZ",
  }, 

];

// 一覧
app.get("/pokemon", (req, res) => {
  res.render('pokemon', {data: pokemon});
});

// Create
app.get("/pokemon/create", (req, res) => {
  res.redirect('/public/pokemon_new.html');
});

// Read
app.get("/pokemon/:number", (req, res) => {
  const number = req.params.number;
  const detail = pokemon[number];
  res.render('pokemon_detail', {id: number, data: detail});
});

// Create
app.post("/pokemon", (req, res) => {
  const id = pokemon.length + 1;
  const name = req.body.name;
  const type1 = req.body.type1;
  const type2 = req.body.type2;
  const ability = req.body.ability;
  const item = req.body.item;
  const nature = req.body.nature;
  
  const hp = Number(req.body.hp);
  const attack = Number(req.body.attack);
  const defense = Number(req.body.defense);
  const spAttack = Number(req.body.spAttack);
  const spDefense = Number(req.body.spDefense);
  const speed = Number(req.body.speed);

  const hpPoint = Number(req.body.hpPoint);
  const attackPoint = Number(req.body.attackPoint);
  const defensePoint = Number(req.body.defensePoint);
  const spAttackPoint = Number(req.body.spAttackPoint);
  const spDefensePoint = Number(req.body.spDefensePoint);
  const speedPoint = Number(req.body.speedPoint);

  const upStat = req.body.upStat;
  const downStat = req.body.downStat;

  const move1 = req.body.move1;
  const move2 = req.body.move2;
  const move3 = req.body.move3;
  const move4 = req.body.move4;
  const dexNumber = Number(req.body.dexNumber);

  pokemon.push({
    id: id,
    dexNumber: dexNumber,
    name: name,
    type1: type1,
    type2: type2,
    ability: ability,
    item: item,
    nature: nature,

    hp: hp,
    attack: attack,
    defense: defense,
    spAttack: spAttack,
    spDefense: spDefense,
    speed: speed,

    hpPoint: hpPoint,
    attackPoint: attackPoint,
    defensePoint: defensePoint,
    spAttackPoint: spAttackPoint,
    spDefensePoint: spDefensePoint,
    speedPoint: speedPoint,

    upStat: upStat,
    downStat: downStat,

    move1: move1,
    move2: move2,
    move3: move3,
    move4: move4,
  });

  console.log(pokemon);
  res.render('pokemon', {data: pokemon});
});

// Edit
app.get("/pokemon/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = pokemon[number];
  res.render('pokemon_edit', {id: number, data: detail});
});

// Update
app.post("/pokemon/update/:number", (req, res) => {
  pokemon[req.params.number].name = req.body.name;
  pokemon[req.params.number].build = req.body.build;

  pokemon[req.params.number].type1 = req.body.type1;
  pokemon[req.params.number].type2 = req.body.type2;
  pokemon[req.params.number].ability = req.body.ability;

  pokemon[req.params.number].nature = req.body.nature;
  pokemon[req.params.number].upStat = req.body.upStat;
  pokemon[req.params.number].downStat = req.body.downStat;

  pokemon[req.params.number].hp = Number(req.body.hp);
  pokemon[req.params.number].attack = Number(req.body.attack);
  pokemon[req.params.number].defense = Number(req.body.defense);
  pokemon[req.params.number].spAttack = Number(req.body.spAttack);
  pokemon[req.params.number].spDefense = Number(req.body.spDefense);
  pokemon[req.params.number].speed = Number(req.body.speed);

  pokemon[req.params.number].hpPoint = Number(req.body.hpPoint);
  pokemon[req.params.number].attackPoint = Number(req.body.attackPoint);
  pokemon[req.params.number].defensePoint = Number(req.body.defensePoint);
  pokemon[req.params.number].spAttackPoint = Number(req.body.spAttackPoint);
  pokemon[req.params.number].spDefensePoint = Number(req.body.spDefensePoint);
  pokemon[req.params.number].speedPoint = Number(req.body.speedPoint);

  pokemon[req.params.number].move1 = req.body.move1;
  pokemon[req.params.number].move2 = req.body.move2;
  pokemon[req.params.number].move3 = req.body.move3;
  pokemon[req.params.number].move4 = req.body.move4;
  pokemon[req.params.number].dexNumber = Number(req.body.dexNumber);

  pokemon[req.params.number].item = req.body.item;

  pokemon[req.params.number].image = req.body.image;

  console.log(pokemon);
  res.redirect('/pokemon');
});

// Delete
app.get("/pokemon/delete/:number", (req, res) => {
  pokemon.splice(req.params.number, 1);
  res.redirect('/pokemon');
});

//===================システム② バンドセットリスト============================//

//初期データ
let setlist = [
  {
     id: 1,
     title: "踊り子",
     artist: "Vaundy",
     date: "2021/11/17",
     duration: "3:49",
     status: "演奏可能",
     instruments: "Vo & Key, Gt, Ba, Dr"
  },

  {
     id: 2,
     title: "シルエット",
     artist: "KANA-BOON",
     date: "2014/11/26",
     duration: "4:01",
     status: "練習中",
     instruments: "Vo & Gt, Gt, Ba, Dr"
  },

  {
     id: 3,
     title: "インフェルノ",
     artist: "Mrs. GREEN APPLE",
     date: "2019/10/12",
     duration: "3:33",
     status: "練習中",
     instruments: "Vo $ Gt, Gt, Ba, Dr"
  },

  {
     id: 4,
     title: "SUN",
     artist: "星野源",
     date: "2015/05/27",
     duration: "3:42",
     status: "未練習",
     instruments: "Vo & Key, Gt, Ba, Dr"
  },

  {
     id: 5,
     title: "小さな恋のうた",
     artist: "MONGOL800",
     date: "2001/09/16",
     duration: "3:42",
     status: "未練習",
     instruments: "Vo, Gt, Ba, Dr"
  },
];

// 一覧
app.get("/setlist", (req, res) => {
  res.render('setlist', {data: setlist});
});

// Create
app.get("/setlist/create", (req, res) => {
  res.redirect('/public/setlist_new.html');
});

// Read
app.get("/setlist/:number", (req, res) => {
  const number = req.params.number;
  const detail =  setlist[number];
  res.render('setlist_detail', {id: number, data: detail});
});

// Create
app.post("/setlist", (req, res) => {
  const id = setlist.length + 1;
  const title = req.body.title;
  const artist = req.body.artist;
  const date = req.body.date;
  const duration = req.body.duration;
  const status = req.body.status;
  const instruments = req.body.instruments;
  
  setlist.push({
    id: id,
    title: title,
    artist: artist,
    date: date,
    duration: duration,
    status: status,
    instruments: instruments,
  });

  console.log(setlist);
  res.render('setlist', {data: setlist});
});

// Edit
app.get("/setlist/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = setlist[number];
  res.render('setlist_edit', {id: number, data: detail});
});

// Update
app.post("/setlist/update/:number", (req, res) => {
  setlist[req.params.number].name = req.body.title;
  setlist[req.params.number].artist = req.body.artist;
  setlist[req.params.number].date = req.body.date;
  setlist[req.params.number].duration = req.body.duration;
  setlist[req.params.number].status = req.body.status;
  setlist[req.params.number].instruments = req.body.instruments;

  console.log(setlist);
  res.redirect('/setlist');
});

// Delete
app.get("/setlist/delete/:number", (req, res) => {
  setlist.splice(req.params.number, 1);
  res.redirect('/setlist');
});

//===================システム③ 声優データベース============================//

//初期データ
let voiceactor = [
    {
        id: 1,
        name: "花江夏樹",
        birthday: "1991/6/26",
        birthplace: "神奈川県",
        agency: "アクロスエンタテインメント",
        debutYear: "2011",
        work1: "鬼滅の刃",
        character1: "竈門炭治郎",
        work2: "チェンソーマン",
        character2: "ビーム",
    },

   {
        id: 2,
        name: "鬼頭明里",
        birthday: "1994/10/16",
        birthplace: "愛知県",
        agency: "ラクーンドック",
        debutYear: "2014",
        work1: "鬼滅の刃",
        character1: "竈門禰󠄀豆子",
        work2: "アオのハコ",
        character2: "蝶野雛",
    },

   {
        id: 3,
        name: "上田麗奈",
        birthday: "1994/1/17",
        birthplace: "富山県",
        agency: "81プロデュース",
        debutYear: "2016",
        work1: "アオのハコ",
        character1: "鹿野千夏",
        work2: "チェンソーマン",
        character2: "レぜ",
    },

   {
        id: 4,
        name: "石橋陽彩",
        birthday: "2004/8/24",
        birthplace: "千葉県",
        agency: "エイベックス・ピクチャーズ",
        debutYear: "2012",
        work1: "リメンバー・ミー",
        character1: "ミゲル",
        work2: "どこよりも遠い場所にいる君へ",
        character2: "月々瀬和希",
    },

   {
        id: 5,
        name: "永瀬アンナ",
        birthday: "2005/3/31",
        birthplace: "東京都",
        agency: "81プロデュース",
        debutYear: "2020",
        work1: "呪術廻戦",
        character1: "天内理子",
        work2: "超かぐや姫！",
        character2: "酒寄彩葉",
    }
];

// 一覧
app.get("/voiceactor", (req, res) => {
  res.render('voiceactor', {data: voiceactor});
});

// Create
app.get("/voiceactor/create", (req, res) => {
  res.redirect('/public/voiceactor_new.html');
});

// Read
app.get("/voiceactor/:number", (req, res) => {
  const number = req.params.number;
  const detail =  voiceactor[number];
  res.render('voiceactor_detail', {id: number, data: detail});
});

// Create
app.post("/voiceactor", (req, res) => {
  const id = voiceactor.length + 1;
  const name = req.body.name;
  const birthday = req.body.birthday;
  const birthplace = req.body.birthplace;
  const agency = req.body.agency;
  const debutYear = req.body.debutYear;
  const work1 = req.body. work1;
  const character1 = req.body. character1;
  const work2 = req.body. work2;
  const character2 = req.body. character2;

  voiceactor.push({
    id: id,
    name: name,
    birthday: birthday,
    birthplace: birthplace,
    agency: agency,
    debutYear: debutYear,
    work1: work1,
    character1: character1,
    work2: work2,
    character2: character2,
  }),

  console.log(voiceactor);
  res.render('voiceactor', {data: voiceactor});
});

// Edit
app.get("/voiceactor/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = voiceactor[number];
  res.render('voiceactor_edit', {id: number, data: detail});
});

// Update
app.post("/voiceactor/update/:number", (req, res) => {
  voiceactor[req.params.number].name = req.body.name;
  voiceactor[req.params.number].birthday = req.body.birthday;
  voiceactor[req.params.number].birthplace = req.body.birthplace;
  voiceactor[req.params.number].agency = req.body.agency;
  voiceactor[req.params.number].debutYear = req.body.debutYear;
  voiceactor[req.params.number].work1 = req.body.work1;
  voiceactor[req.params.number].character1 = req.body.character1;
  voiceactor[req.params.number].work2 = req.body.work2;
  voiceactor[req.params.number].character2 = req.body.character2;


  console.log(voiceactor);
  res.redirect('/voiceactor');
});

// Delete
app.get("/voiceactor/delete/:number", (req, res) => {
  voiceactor.splice(req.params.number, 1);
  res.redirect('/voiceactor');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
