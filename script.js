
"use strict";

/* =========================
   הגדרות בסיס
========================= */

const CLUB = "מ.ס. קדימה צורן";
const SAVE_KEY = "kadimaCareer_v5";

const positionList = [
  "שוער", "בלם", "מגן ימני", "מגן שמאלי",
  "קשר אחורי", "קשר מרכזי", "קשר התקפי",
  "כנף ימין", "כנף שמאל", "חלוץ"
];

const rosterText = `
מ.ס. קדימה צורן|88
נהוראי מקרו|82;ירדן מזור|80;שקד יוסף|79;עומר רונן|78;עילאי לוי|78;יהונתן קטורזה|77;שקד צוברי|77;מיטב ביטון|76;ירדן אשכנזי|76;הראל סוננזון|75;יורי גלנטה|74;עידו ברעם|73;אליאל ריחניאן|72;אלון דרוויש|71;נדב ביטון|70;יהונתן שבתאי|69;עידו הרלינג|68;דניאל ברנדווין|68;יואב אוחנה|66;נועם גילעדי|66;נועם דוד|66;יהונתן לוין|63

הפועל עפולה|84
אילוק ליאם|84;אלון גז|82;לורנס אליאס|80;איתמר הדרי|78;מאור מקוריה|77;תומר סמולר|76;ראם גואל|76;יגל אלוש|75;גיא טלר|75;מוחמד זועבי|75;יהודה יוסף|74;רני זריהן|74;אוריאל ברהני|73;עמרי אשכנזי|73;אדר רווח|73;רם נחום|72;אור עמוסי|72;איתי גור|71;מורן לוין|71;אור שובל|70;דורי ארנון|70;גיא סגלצ'יק|68

הפועל אום אל פאחם|80
אחמד אגבאריה|82;אבראהים מחאמיד|80;נימר אגבאריה|79;כרם מחאמיד|77;ודיע גבארין|76;טלאל מחאג'נה|76;מוחמד אגבארייה|75;נור אל דין חוסרי|75;אדם מחאגנה|74;קוסאי אגבאריה|74;חאלד מחאגנה|74;מוחמד מחאגנה|73;עאדל אגבאריה|73;כרים מחאמיד|73;עומר מחאמיד|72;רג'א מחאמיד|72;אחמד אגבאריה|72;אבראהים מחאגנה|72;מאלק מחאמיד|71;פאדי מחאמיד|71;מוחמד גבארין|71;תיים מחאמיד|70;עדנאן מחאג'נה|70;מגד אגבאריה|70;אליאס ראדי|69

מכבי עתלית|78
אייל קשת|81;הילל אשר|80;עמית גולן|79;ליעד יתאח|77;נועם בן סימון|76;ירדן הארי|76;מאור מרדכייב|76;יהונתן כדורי|75;אופרי ונונו|75;עילאי בוזגלו|75;אדיר לוי|74;אלדר לוי|74;אורי בן ישי|74;אבישי אזולאי|73;איתן ליבוביץ'|73;לירון עמית|73;ליעד מרגלית|72;ליאם משה בנימין|72;בן איסתון|72;רוי טורונטו|72;אורי מורדוך|71;אלון פפר|71;עתי רוזין|71;עמית ריכנברג|71;טום לוי|70;ארבל שמואלי|70;אופיר שפר|70;לביא חיים קורן|70;מאור לוי|70;יהונתן כדורי|70

מ.ס. שפרעם|77
כמאל גרוס|80;עומר גראד|79;מוחמד סואעד|77;אחמד מג'דוב|76;עבדאללה כעבייה|76;תאמר כעביה|75;מוחמד עיאדה|75;ורד סיף|74;מוחמד אבו אלעולא|74;מישל שקור|73;האדי משאעל|73;ראזי חדאד|73;מוחמד חוג'יראת|72;אחמד חסן|72;ויסאם נאסר|72;מוחמד סעדי|71;מוחמד אלטייב|71;מוחמד ספורי|71;שאמס שומאלי|71;נסר שומלי|70;אמיר קדרי|70;איהם חסנין|70

מכבי עמק חפר|75
עילאי יהודה|82;סעד עסלי|78;עלי אסמאעיל|77;קרם מסעוד|76;אדם גוליק|75;גסאן כרמאוי|75;אלון בן נאים|74;אורי כרמל|74;יהלי קפון|74;מוחמד והבי עתאמנה|73;עידן הושמנד|73;בן להב|73;לירון עטרי|72;אלעד הייט|72;ינאי אריה|72;דין רוזן|72;איתן מלמוט|71;נועם זוארץ|71;אסא לוקץ'|71;אחמד עמארנה|70;מחמד אבו פול|70;אדם אבו עיסה|70;יונתן קזניץ|70;ליבי שליי|69;דילן קוטלר-דואני|68

הפועל איחוד בני ג׳ת|73
אדם אבו עסבה|78;מוחמד גאנם|77;כרים אבו פול|76;אדם נאטור|75;בראא גרה|75;אשרף גאנם|74;טארק גרה|74;עאדל בדראן|73;מוחמד וותד|73;עובאדה ותד|73;אברהים ותד|72;עבדאללה זמירו|72;מוחמד גרה|72;אדם גאנם|72;ימאן גרה|71;וורד מרעי|71;מרואן נאטור|71;יזיד ותד|71;עבד אל רחמאן אבו מחסן|70;עבד אל רחמן ותד|70;עאדל בדראן|70;עמרו ותד|70;מחמוד אבו ארקיה|70;אמיר דולה|69;אאוס חמודה|69;עוביידה עוודי|69;עבדאללה עופי|69

מ.ס. קריית ים|72
איתן יוחננוב|81;נזר ריסוחין|79;אליה ביטון|76;עילאי משה אברג'ל|76;רז חיים יחיאל|75;מיכאל דיסקין|74;יוחאי גנץ|74;טוהר בראשית|73;מתן חיים דנצין|73;מירון פוליאקוב|73;ליאור ורדי|72;עידו חזן|72;אריאל דוד מזרחי|72;יהלי זיסק גולדרינג|71;מיכאל פיסמן|71;אורן אביטל|71;אלרואי בראל|70;איתן יוחננוב|70;אמתי חנוכאייב|70;שמעון שלמה דרוקמן|70

הפועל כפר סבא מערב|70
נועם בורנשטיין|79;אופיר מרמור|78;אורי נדל|77;דניאל רנדרוק|76;עומר גולדמן|75;ירדן אלפי|74;טל ארגמן|73;ליאם בר עוז|73;בר קהת|73;עמית פרלמוטר|72;ליאור וולודינסקי|72;יואב זמיר|72;נדב חצב זלכה|72;גל טולדו|71;לירן כהן|71;מוחמד ריאן|71;איתמר בוצינסקי|71;מתן גורביץ׳|71;נגה בר נועם|70;דניאל גלברט|70;תיים דאהר|70;הראל דפני|70;אורי שלום צדוק|70;עומר קרני|70;דן רייכמן|69;נדב שביט|69

הפועל לב השרון|68
אורי מור|80;עילי זהר|78;אביב פלקה|77;אלעד לידני|76;רון חלפון|75;יונתן אבירם|74;עומרי גבארה|74;נהוראי גטהון|73;עילאי סדון|73;קרם חמודה|73;דילן לוי|72;איתמר מצר|72;עדי נאטור|72;יונתן דן|72;שחר בניון|71;ינון דוד גואטה|71;רוי בדש|71;רון אגמי|71;אורי כהן|71;אימרי כהן|70;איתי צרור|70;נועם צירקלביץ|70;יהונתן גיארי|70;אורי אברהם זמיר|70;כרים אבו ראס|69;יהונתן איידנזון|69;ליאור שלמה אסרף|69;עומרי עשור|69;אורי סיטין|69;ירין קרייזל|69;ניתאי ריעני|68;עידו שלום|68

הפועל חדרה מערב|66
נבו אילוז|77;עילאי חליוה|76;שקד ביטון|75;שון ציטקילוב|74;אוריין שבת|74;איליי בוזאלי|73;ליאב נחום|73;תמיר וזאן|72;מישל מלייב|72;שילה אבודרהם|72;הראל אריה|71;יהלי ביטון|71;אוריין בן סימון|71;אריאל גואטה|71;עידו שלום חסן|70;איתי יאלנסקי|70;אורי כלפון|70;עילאי איפראימוב|70;נאור בוצוק|70;אוריין זורנו|69;נדב שלמה עמר|69;איתמר ענקי|69;אליה שמעון פיטוסי|69;עילאי שלומוב|68

מכבי צור שלום ביאליק|65
דניאל סלוצקי|79;עילאי דוד פדאל|76;שחר בוזגלו|74;אלרואי הרוש|74;אגם גולדפין|73;אריאל אברהם|72;הלל אנידזר|72;אורי אלוש|72;לירוי גבאי|71;ינון הרוש|71;עילאי ממן|71;רז יוסף פרנקו|71;אלרוי איטח|70;אוריה אסולין|70;איילון ביטון|70;הראל זנו|70;רון-חיים כהן|70;יובל-תמיר ליברמן|69;יהונתן פייגר|69;שגיא קוסטיקה|69;דניאל קליבנר|69;נבו שלוש|68;אושרי שמואלי|68

הפועל טירת כרמל|63
עתי גולן|77;טמסגאן אלמיהו|75;אליאב מנדפרו|74;לירוי יצחק|72;איתן בוגלה|72;ליאם סלמן|71;מגד סויטאת|71;ברנרד פדול|70;יוסף סעאידה|70;מוחמד ריאן|70;ליעד יונה|70;בן מירו|69;לירן פרישברג|69;אושר גז|69;אליה נניקשוילי|69;וסים גזמאוי|68;יהאלי בן צור|68;ליאם יוסף ישראל|68;ברוק מולה|68;אדם צ'ורני|67

מכבי נווה שאנן ז׳אק בז׳ה|61
תהל בוחניק|75;שהם טל|74;אורי אוחנה|73;עומר דמתי|73;דניאל כהן|72;אלדר יוסף פלוקה|72;עילאי זוהר|72;יאיר לוי|71;אריאל זוסמנובסקי|71;איתי יונה|71;רואי לוין|70;ליאור בראזני|70;יגל בני|70;יועד ברוקמן|70;אור בר-טל|69;אוראל אדיב|69;אורי יוחאי|69;איתי בוטבול|69;עידו נקבלי|69;עידן הובר|69;אריאל אבזוב|68;אופיר אגוסטון|68;אורי חיים אופנהיים|68;ליאל וונדמו בלטה|68;נועם יחיאל בן דניוו|68;אשכול לביא בן זריהם|68;אלעאי בן ציון|68;עידן פינקלשטיין|68;ליעד צור|67;יואב שוטן|67;נועם שני|67

הפועל הרצליה עירוני מערב|59
עמית אלון|74;מלאכי אקווה|73;אדם הולצמן|72;עומר שלמה טרבולוס|72;יונתן לוצאטי|71;דניאל מנשורי|71;שחר סטריזוב|71;יהלי סעדון|70;תומר פינטו|70;אורי פלג|70;איתי פלג|70;רני צלניקר|69;יעקב קוגן|69;ברק רביץ|69;יונתן רובין|69;בן רובינזון|69;גבע מיכאל רכטר|69;אדם רתם|69;אמיתי דוד שורצקי|68;אורי שרשבסקי|68;אלון בן-דוד|68;ניל בראז|68;אדם ברודנו|68;דן ברקאי ברומברג|68;ליאור גורדנה|68;שלו הריס|68;עידו ירום|68;יואב מרדיקס|67

אחווה כפר קרע|57
מוחמד זחאלקה|73;מגד זחאלקה|72;אחמד דאהר|71;קרים אבו עטא|71;מוחמד אבו פני|70;אחמד אבו פנה|70;בשאר מסארוה|70;סאלח מסארוה|69;עומר זחאלקה|69;מחמוד זחאלקה|69;ויסאם זייד|69;יחיא חאג|68;אחמד טיארה|68;יאמן יונס|68;מוחמד יעקוב|68;מג'ד מחיסן|68;אדם מסרי|68;מוחמד סעאבני|67;כרים עלאוי|67;יוסף עסלי|67;אייהם עתאמנה|67;רידא עתמאן|67;תיים אללה פונדק|66;מוחמד אעלימי|66;אבראהים בויראת|66
`;

/* =========================
   טבלת כובשי שערים
========================= */

const realGoals = {
  "נהוראי מקרו":6,
  "עילאי לוי":6,
  "יהונתן קטורזה":4,
  "הראל סוננזון":3,
  "אלון דרוויש":3,
  "יואב אוחנה":2,
  "אליאל ריחניאן":1,
  "דניאל ברנדווין":1,
  "עידו ברעם":1
};

/* =========================
   עמדות קדימה
========================= */

const kadimaPositions = [
  "כנף שמאל","מגן שמאלי","קשר התקפי","קשר אחורי",
  "חלוץ","מגן ימני","שוער","קשר מרכזי","קשר התקפי",
  "כנף ימין","בלם","בלם","קשר מרכזי","חלוץ",
  "קשר מרכזי","קשר אחורי","מגן שמאלי","קשר מרכזי",
  "בלם","בלם","שוער","מגן ימני"
];

/* =========================
   עמדות לפי קבוצות
========================= */

const positionPatterns = {
  "הפועל עפולה": [
    "חלוץ","כנף ימין","כנף שמאל","קשר התקפי",
    "קשר מרכזי","חלוץ","קשר אחורי","מגן ימני",
    "כנף ימין","כנף שמאל","קשר מרכזי","בלם",
    "מגן שמאלי","קשר אחורי","קשר התקפי","בלם",
    "קשר מרכזי","מגן ימני","קשר אחורי","מגן שמאלי",
    "בלם","שוער"
  ],
  "מכבי עמק חפר": [
    "חלוץ","כנף שמאל","כנף ימין","קשר התקפי",
    "קשר מרכזי","בלם","מגן ימני","מגן שמאלי",
    "קשר אחורי","כנף ימין","קשר מרכזי","בלם"
  ],
  "מ.ס. שפרעם": [
    "חלוץ","כנף ימין","כנף שמאל","קשר התקפי",
    "קשר מרכזי","בלם","מגן ימני","חלוץ",
    "קשר אחורי","מגן שמאלי"
  ]
};

/* =========================
   פונקציות עזר
========================= */

function random(min,max) {
  return Math.floor(Math.random()*(max-min+1))+min;
}

function clamp(value,min=1,max=99) {
  return Math.max(min,Math.min(max,value));
}

function moneyText(n) {
  return "₪"+Number(n).toLocaleString("he-IL");
}

function average(list) {
  if(!list.length) return 0;
  return Math.round(list.reduce((s,p)=>s+p.rating,0)/list.length);
}

function makeId() {
  return "p"+Math.random().toString(36).slice(2)+Date.now().toString(36);
}

function makePlayer(data) {
  const r=data.rating;
  return {
    id:makeId(),
    name:data.name,
    pos:data.pos || "קשר מרכזי",
    rating:r,
    pace:clamp(data.pace ?? r+random(-5,8)),
    shooting:clamp(data.shooting ?? r+random(-7,8)),
    passing:clamp(data.passing ?? r+random(-5,8)),
    dribbling:clamp(data.dribbling ?? r+random(-6,8)),
    defending:clamp(data.defending ?? r+random(-8,8)),
    physical:clamp(data.physical ?? r+random(-5,8)),
    price:data.price || r*1500,
    goals:data.goals || 0,
    assists:data.assists || 0,
    appearances:data.appearances || 0,
    team:data.team || CLUB
  };
}

/* =========================
   טעינת קבוצות ואיחוד כפילויות
========================= */

function parseRosters(text) {
  const result=[];
  let current=null;

  text.split("\n").map(x=>x.trim()).filter(Boolean).forEach(line=>{
    if(line.includes("|") && !line.includes(";")) {
      const parts=line.split("|");
      current={
        name:parts[0],
        rating:Number(parts[1]),
        players:[]
      };
      result.push(current);
      return;
    }

    if(!current) return;

    line.split(";").forEach(entry=>{
      const parts=entry.split("|");
      if(parts.length!==2) return;

      const name=parts[0].trim();
      const rating=Number(parts[1]);

      if(!name || !Number.isFinite(rating)) return;

      const existing=current.players.find(p=>p.name===name);

      if(existing) {
        existing.rating=Math.max(existing.rating,rating);
        existing.price=existing.rating*1500;
        return;
      }

      const index=current.players.length;

      let pos=current.name===CLUB
        ? kadimaPositions[index] || "קשר מרכזי"
        : (positionPatterns[current.name] || positionList)[
            index%(positionPatterns[current.name] || positionList).length
          ];

      let adjustedRating=rating;

      if(current.name===CLUB) {
        const goals=realGoals[name] || 0;
        adjustedRating=clamp(rating+Math.min(8,Math.ceil(goals*0.8))+1,60,95);
      }

      current.players.push(makePlayer({
        name,
        rating:adjustedRating,
        pos,
        team:current.name
      }));
    });
  });

  return result;
}

let teams=parseRosters(rosterText);
let kadima=teams.find(t=>t.name===CLUB);
let players=kadima.players;

let money=250000;
let formation="4-3-3";
let tactic="לחץ גבוה";
let captain="נהוראי מקרו";
let currentRound=1;
let facilityLevel=1;
let news=["ברוכים הבאים למועדון!"];
let matchHistory=[];
let lineup=[];
let liveMatch=null;
let matchTimer=null;
let cup={round:1,active:true};
let currentPage="home";
let market=[];
let paused=false;
let speed=700;
let lastReplay=[];

const searchCatalog=teams
  .filter(t=>t.name!==CLUB)
  .flatMap(t=>t.players);

const formations={
  "4-3-3":["שוער","מגן ימני","בלם","בלם","מגן שמאלי","קשר אחורי","קשר מרכזי","קשר התקפי","כנף ימין","חלוץ","כנף שמאל"],
  "4-4-2":["שוער","מגן ימני","בלם","בלם","מגן שמאלי","קשר מרכזי","קשר אחורי","קשר מרכזי","כנף שמאל","חלוץ","חלוץ"],
  "3-5-2":["שוער","בלם","בלם","בלם","מגן ימני","קשר מרכזי","קשר אחורי","קשר התקפי","מגן שמאלי","חלוץ","חלוץ"],
  "4-2-3-1":["שוער","מגן ימני","בלם","בלם","מגן שמאלי","קשר אחורי","קשר מרכזי","כנף ימין","קשר התקפי","כנף שמאל","חלוץ"]
};

lineup=players.slice(0,11).map(p=>p.id);

/* =========================
   נתוני קבוצות ושמירה
========================= */

function getPlayer(id) {
  return players.find(p=>p.id===id);
}

function getTeam(name) {
  return teams.find(t=>t.name===name)?.players || [];
}

function saveGame() {
  localStorage.setItem(SAVE_KEY,JSON.stringify({
    players,money,formation,tactic,captain,currentRound,
    facilityLevel,news,matchHistory,lineup,cup,
    paused:false,speed
  }));
}

function loadGame() {
  const raw=localStorage.getItem(SAVE_KEY);
  if(!raw) return;

  try {
    const d=JSON.parse(raw);
    if(Array.isArray(d.players)) players=d.players;
    money=d.money ?? money;
    formation=d.formation || formation;
    tactic=d.tactic || tactic;
    captain=d.captain || captain;
    currentRound=d.currentRound || 1;
    facilityLevel=d.facilityLevel || 1;
    news=d.news || news;
    matchHistory=d.matchHistory || [];
    lineup=d.lineup || lineup;
    cup=d.cup || cup;
    speed=d.speed || 700;

    kadima.players=players;
    players.forEach(p=>p.team=CLUB);
  } catch(e) {
    console.error("שמירה לא תקינה",e);
  }
}

/* =========================
   ממשק ראשי
========================= */

const content=document.getElementById("content");

function showPage(page) {
  currentPage=page;

  if(matchTimer) {
    clearInterval(matchTimer);
    matchTimer=null;
  }

  document.querySelectorAll("nav button").forEach(b=>{
    b.classList.toggle("active",b.dataset.page===page);
  });

  const pages={
    home:showHome,
    squad:showSquad,
    lineup:showLineup,
    search:showSearch,
    transfers:showTransfers,
    league:showLeague,
    cup:showCup,
    matches:showMatches,
    training:showTraining,
    finance:showFinance
  };

  (pages[page] || showHome)();
}

document.querySelectorAll("nav button").forEach(b=>{
  b.addEventListener("click",()=>showPage(b.dataset.page));
});

/* =========================
   דף הבית
========================= */

function showHome() {
  const table=standings();
  const place=table.findIndex(t=>t.name===CLUB)+1;

  content.innerHTML=`
    <section class="panel">
      <h2>ברוך הבא למועדון</h2>
      <div class="grid">
        <div class="stat">תקציב<strong>${moneyText(money)}</strong></div>
        <div class="stat">דירוג סגל<strong>${average(players)}</strong></div>
        <div class="stat">שחקנים<strong>${players.length}</strong></div>
        <div class="stat">מקום בליגה<strong>${place}</strong></div>
      </div>
    </section>

    <section class="panel">
      <h2>חדשות המועדון</h2>
      ${news.slice(0,8).map(n=>`<div class="notice">${n}</div>`).join("")}
    </section>

    <section class="panel">
      <h2>המשחק הבא</h2>
      <p>${CLUB} נגד ${opponentForRound()}</p>
      <button onclick="startLeagueMatch()">שחק משחק</button>
    </section>

    ${leadersHTML()}
  `;

  updateMoney();
}

function updateMoney() {
  const el=document.getElementById("money");
  if(el) el.textContent=moneyText(money);
}

/* =========================
   סגל ופרופילים
========================= */

function showSquad() {
  content.innerHTML=`
    <section class="panel">
      <h2>סגל ${CLUB}</h2>
      <div class="grid">
        ${players.map(p=>playerCard(p,true)).join("")}
      </div>
    </section>
    ${leadersHTML()}
  `;
}

function playerCard(p,owned=false) {
  return `
    <div class="player-card">
      <h3>${p.name}</h3>
      <div class="player-meta">
        עמדה: ${p.pos}<br>
        דירוג: <span class="rating">${p.rating}</span><br>
        שערים: ${p.goals} | בישולים: ${p.assists}<br>
        קבוצה: ${p.team}<br>
        שווי: ${moneyText(p.price)}
      </div>
      <div class="actions">
        <button onclick="profile('${p.id}')">פרופיל</button>
        ${owned?`<button class="secondary" onclick="sellPlayer('${p.id}')">מכור</button>`:""}
      </div>
    </div>
  `;
}

function profile(id) {
  const p=players.find(x=>x.id===id) ||
    searchCatalog.find(x=>x.id===id);

  if(!p) return;

  content.innerHTML=`
    <section class="panel">
      <button class="secondary" onclick="showPage('squad')">חזרה</button>
      <h2>${p.name}</h2>

      <div class="grid">
        <div class="stat">דירוג<strong>${p.rating}</strong></div>
        <div class="stat">עמדה<strong>${p.pos}</strong></div>
        <div class="stat">שערים<strong>${p.goals}</strong></div>
        <div class="stat">בישולים<strong>${p.assists}</strong></div>
      </div>

      ${attribute("מהירות",p.pace)}
      ${attribute("בעיטות",p.shooting)}
      ${attribute("מסירות",p.passing)}
      ${attribute("כדרור",p.dribbling)}
      ${attribute("הגנה",p.defending)}
      ${attribute("פיזיות",p.physical)}

      <p>שווי שוק: ${moneyText(p.price)}</p>

      ${p.team===CLUB
        ?`<button onclick="setCaptain('${p.id}')">הפוך לקפטן</button>`
        :`<button onclick="buyPlayer('${p.id}')">רכוש שחקן</button>`}
    </section>
  `;
}

function attribute(name,value) {
  const v=clamp(value);
  return `
    <div class="attribute">
      <span>${name}</span>
      <div class="attribute-bar">
        <div class="attribute-fill" style="width:${v}%"></div>
      </div>
      <strong>${v}</strong>
    </div>
  `;
}

function setCaptain(id) {
  const p=getPlayer(id);
  if(!p) return;

  captain=p.name;
  news.unshift(`${p.name} מונה לקפטן.`);
  saveGame();
  profile(id);
}

function sellPlayer(id) {
  const p=getPlayer(id);

  if(!p || players.length<=11) {
    alert("אי אפשר למכור את השחקן הזה.");
    return;
  }

  if(!confirm(`למכור את ${p.name} תמורת ${moneyText(p.price)}?`)) return;

  money+=p.price;
  players=players.filter(x=>x.id!==id);
  lineup=lineup.filter(x=>x!==id);

  news.unshift(`${p.name} נמכר.`);
  saveGame();
  showSquad();
}

/* =========================
   הרכב
========================= */

function showLineup() {
  const selected=players.filter(p=>lineup.includes(p.id));

  content.innerHTML=`
    <section class="panel">
      <h2>הרכב הקבוצה</h2>

      <label>מערך</label>
      <select onchange="formation=this.value;saveGame();showLineup()">
        ${Object.keys(formations).map(f=>
          `<option ${f===formation?"selected":""}>${f}</option>`
        ).join("")}
      </select>

      <label>טקטיקה</label>
      <select onchange="tactic=this.value;saveGame()">
        ${["לחץ גבוה","התקפה","מאוזן","הגנה","מתפרצות"].map(t=>
          `<option ${t===tactic?"selected":""}>${t}</option>`
        ).join("")}
      </select>

      <div class="pitch">
        <div class="pitch-players">
          ${selected.slice(0,11).map(p=>
            `<div class="pitch-player">${p.name}<br>${p.pos}<br>${p.rating}</div>`
          ).join("")}
        </div>
      </div>

      <p>דירוג ההרכב: ${average(selected)}</p>
      <p>קפטן: ${captain}</p>
      <p>שחקנים בהרכב: ${selected.length}/11</p>
    </section>

    <section class="panel">
      <h2>בחירת שחקנים</h2>
      ${players.map(p=>`
        <div class="player-card search-result">
          <span>${p.name} | ${p.pos} | ${p.rating}</span>
          <button onclick="toggleLineup('${p.id}')">
            ${lineup.includes(p.id)?"הוצא":"הכנס"}
          </button>
        </div>
      `).join("")}
    </section>
  `;
}

function toggleLineup(id) {
  if(lineup.includes(id)) {
    lineup=lineup.filter(x=>x!==id);
  } else {
    if(lineup.length>=11) return alert("אפשר לבחור עד 11 שחקנים.");
    lineup.push(id);
  }

  saveGame();
  showLineup();
}

function selectedEleven() {
  let list=players.filter(p=>lineup.includes(p.id));
  list=list.concat(players.filter(p=>!lineup.includes(p.id)));
  return list.slice(0,11);
}

/* =========================
   חיפוש שחקנים
========================= */

function showSearch() {
  content.innerHTML=`
    <section class="panel">
      <h2>חיפוש שחקנים מכל הקבוצות</h2>

      <div class="filters">
        <div>
          <label>שם שחקן</label>
          <input id="sName" oninput="filterPlayers()" placeholder="חיפוש לפי שם">
        </div>

        <div>
          <label>קבוצה</label>
          <select id="sTeam" onchange="filterPlayers()">
            <option value="">כל הקבוצות</option>
            ${teams.filter(t=>t.name!==CLUB).map(t=>
              `<option>${t.name}</option>`
            ).join("")}
          </select>
        </div>

        <div>
          <label>עמדה</label>
          <select id="sPos" onchange="filterPlayers()">
            <option value="">כל העמדות</option>
            ${positionList.map(p=>`<option>${p}</option>`).join("")}
          </select>
        </div>

        <div>
          <label>דירוג מינימלי</label>
          <input id="sMin" type="number" min="1" max="100"
            oninput="filterPlayers()" placeholder="1">
        </div>

        <div>
          <label>דירוג מקסימלי</label>
          <input id="sMax" type="number" min="1" max="100"
            oninput="filterPlayers()" placeholder="100">
        </div>

        <div>
          <label>מחיר מינימלי</label>
          <input id="sPriceMin" type="number" min="0"
            oninput="filterPlayers()" placeholder="0">
        </div>

        <div>
          <label>מחיר מקסימלי</label>
          <input id="sPrice" type="number" min="0"
            oninput="filterPlayers()" placeholder="ללא הגבלה">
        </div>
      </div>

      <button class="secondary" onclick="clearSearch()">נקה חיפוש</button>

      <p id="sCount" class="search-count"></p>
      <div id="sResults"></div>
    </section>
  `;

  filterPlayers();
}

function filterPlayers() {
  const box=document.getElementById("sResults");
  if(!box) return;

  const name=(document.getElementById("sName").value||"").toLowerCase();
  const team=document.getElementById("sTeam").value;
  const pos=document.getElementById("sPos").value;
  const min=Number(document.getElementById("sMin").value||0);
  const max=Number(document.getElementById("sMax").value||100);
  const minPrice=Number(document.getElementById("sPriceMin").value||0);
  const maxPrice=Number(document.getElementById("sPrice").value||Infinity);

  const found=searchCatalog.filter(p=>
    p.name.toLowerCase().includes(name) &&
    (!team || p.team===team) &&
    (!pos || p.pos===pos) &&
    p.rating>=min &&
    p.rating<=max &&
    p.price>=minPrice &&
    p.price<=maxPrice
  );

  document.getElementById("sCount").textContent=
    `נמצאו ${found.length} שחקנים`;

  box.innerHTML=found.map(p=>`
    <div class="player-card search-result">
      <div>
        <strong>${p.name}</strong>
        <div class="player-meta">
          ${p.team}<br>
          ${p.pos} | דירוג ${p.rating}<br>
          מחיר: ${moneyText(p.price)}
        </div>
      </div>
      <div class="actions">
        <button class="secondary" onclick="profile('${p.id}')">פרופיל</button>
        <button onclick="buyPlayer('${p.id}')">רכוש שחקן</button>
      </div>
    </div>
  `).join("") || "<p>לא נמצאו שחקנים.</p>";
}

function clearSearch() {
  ["sName","sMin","sMax","sPrice","sPriceMin"].forEach(id=>{
    document.getElementById(id).value="";
  });

  document.getElementById("sTeam").value="";
  document.getElementById("sPos").value="";

  filterPlayers();
}

function buyPlayer(id) {
  const p=searchCatalog.find(x=>x.id===id);
  if(!p) return;

  if(money<p.price) return alert("אין מספיק כסף.");
  if(players.length>=35) return alert("הגעת למגבלת 35 שחקנים בסגל.");

  if(players.some(x=>x.name===p.name)) {
    return alert("השחקן כבר נמצא בסגל שלך.");
  }

  if(!confirm(`לרכוש את ${p.name} מ${p.team} תמורת ${moneyText(p.price)}?`)) return;

  money-=p.price;

  const newP=makePlayer({
    name:p.name,
    pos:p.pos,
    rating:p.rating,
    price:p.price,
    team:CLUB,
    pace:p.pace,
    shooting:p.shooting,
    passing:p.passing,
    dribbling:p.dribbling,
    defending:p.defending,
    physical:p.physical
  });

  players.push(newP);
  kadima.players=players;

  news.unshift(`${p.name} הצטרף לקבוצה.`);
  saveGame();
  showSearch();
}

/* =========================
   העברות
========================= */

function showTransfers() {
  if(!market.length) {
    market=searchCatalog.slice()
      .sort(()=>Math.random()-.5)
      .slice(0,12);
  }

  content.innerHTML=`
    <section class="panel">
      <h2>שוק העברות</h2>
      <p>תקציב: ${moneyText(money)}</p>
      <button onclick="market=[];showTransfers()">רענן שוק</button>
      <div class="grid">${market.map(p=>playerCard(p)).join("")}</div>
    </section>
  `;
}

/* =========================
   ליגה וטבלה
========================= */

function opponentForRound() {
  return teams.filter(t=>t.name!==CLUB)[(currentRound-1)%15].name;
}

function standings() {
  const rows=teams.map(t=>({
    name:t.name,
    played:0,
    wins:0,
    draws:0,
    losses:0,
    gf:0,
    ga:0,
    points:0
  }));

  matchHistory.filter(m=>m.type==="league").forEach(m=>{
    const h=rows.find(t=>t.name===m.home);
    const a=rows.find(t=>t.name===m.away);

    if(!h || !a) return;

    h.played++;
    a.played++;

    h.gf+=m.hg;
    h.ga+=m.ag;
    a.gf+=m.ag;
    a.ga+=m.hg;

    if(m.hg>m.ag) {
      h.wins++;
      h.points+=3;
      a.losses++;
    } else if(m.hg<m.ag) {
      a.wins++;
      a.points+=3;
      h.losses++;
    } else {
      h.draws++;
      a.draws++;
      h.points++;
      a.points++;
    }
  });

  return rows.sort((a,b)=>
    b.points-a.points ||
    (b.gf-b.ga)-(a.gf-a.ga) ||
    b.gf-a.gf
  );
}

function showLeague() {
  content.innerHTML=`
    <section class="panel">
      <h2>טבלת הליגה</h2>
      <table>
        <thead>
          <tr>
            <th>#</th><th>קבוצה</th><th>מש'</th>
            <th>נ'</th><th>ת'</th><th>ה'</th>
            <th>זכות</th><th>חובה</th><th>נק'</th>
          </tr>
        </thead>
        <tbody>
          ${standings().map((t,i)=>`
            <tr>
              <td>${i+1}</td>
              <td>${t.name}</td>
              <td>${t.played}</td>
              <td>${t.wins}</td>
              <td>${t.draws}</td>
              <td>${t.losses}</td>
              <td>${t.gf}</td>
              <td>${t.ga}</td>
              <td>${t.points}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </section>
  `;
}

/* =========================
   משחק ליגה חי
========================= */

function startLeagueMatch() {
  if(liveMatch) return alert("כבר מתקיים משחק.");

  const opponent=opponentForRound();
  const own=selectedEleven();
  const other=getTeam(opponent);

  liveMatch={
    home:CLUB,
    away:opponent,
    hg:0,
    ag:0,
    minute:0,
    own,
    other,
    events:["שריקת פתיחה!"],
    replay:[]
  };

  paused=false;
  speed=700;

  showLive();
  matchTimer=setInterval(matchTick,speed);
}

function matchTick() {
  if(!liveMatch || paused) return;

  const m=liveMatch;
  m.minute++;

  const ownRating=average(m.own);
  const otherRating=average(m.other);

  let tacticalBonus=0;
  if(tactic==="התקפה") tacticalBonus=.025;
  if(tactic==="לחץ גבוה") tacticalBonus=.015;
  if(tactic==="הגנה") tacticalBonus=-.025;
  if(tactic==="מתפרצות") tacticalBonus=.005;

  const diff=ownRating-otherRating;
  const ourChance=Math.max(.035,Math.min(.24,.09+diff*.004+tacticalBonus));
  const theirChance=Math.max(.035,Math.min(.24,.09-diff*.004));

  if(Math.random()<ourChance/7) goal(true);
  if(Math.random()<theirChance/7) goal(false);

  if(m.minute===45) {
    m.events.unshift("שריקת מחצית!");
    paused=true;
    showLive();
    return;
  }

  if(m.minute>=90) {
    finishMatch();
    return;
  }

  showLive();
}

function goal(ours) {
  const m=liveMatch;
  const list=ours?m.own:m.other;

  if(!list.length) return;

  const scorer=list[Math.floor(Math.random()*list.length)];

  if(ours) {
    m.hg++;
    scorer.goals++;
    scorer.appearances=scorer.appearances || 0;

    let assist=null;

    if(Math.random()<.7) {
      const possible=list.filter(p=>p.id!==scorer.id);
      if(possible.length) {
        assist=possible[Math.floor(Math.random()*possible.length)];
        assist.assists++;
      }
    }

    const event=`⚽ ${m.minute}' - ${scorer.name} כבש!${assist?" בישול: "+assist.name:""}`;
    m.events.unshift(event);
    m.replay.unshift(event);
  } else {
    m.ag++;
    const event=`⚽ ${m.minute}' - ${scorer.name} כבש ל${m.away}!`;
    m.events.unshift(event);
    m.replay.unshift(event);
  }
}

function showLive() {
  const m=liveMatch;
  if(!m) return;

  content.innerHTML=`
    <section class="panel">
      <h2>שידור חי</h2>

      <div class="stat" style="text-align:center">
        <h2>${m.home}</h2>
        <div style="font-size:38px">${m.hg} - ${m.ag}</div>
        <h2>${m.away}</h2>
        <strong>דקה ${m.minute}'</strong>
      </div>

      <div class="actions">
        <button onclick="pauseLive()">עצור / המשך</button>
        <button onclick="changeSpeed()">מהירות: ${speed===700?"רגילה":"מהירה"}</button>
        ${m.minute===45 && paused
          ?`<button onclick="secondHalf()">התחל מחצית שנייה</button>`
          :""}
        <button class="secondary" onclick="showReplay()">שידור חוזר</button>
        <button class="danger" onclick="finishMatch()">סיים משחק</button>
      </div>

      ${paused?`<div class="notice">המשחק מושהה.</div>`:""}
    </section>

    <section class="panel">
      <h2>אירועי המשחק</h2>
      ${m.events.map(e=>`<div class="notice">${e}</div>`).join("")}
    </section>
  `;
}

function pauseLive() {
  if(!liveMatch) return;

  paused=!paused;

  if(matchTimer) {
    clearInterval(matchTimer);
    matchTimer=null;
  }

  if(!paused) {
    matchTimer=setInterval(matchTick,speed);
  }

  showLive();
}

function secondHalf() {
  if(!liveMatch || liveMatch.minute!==45) return;

  paused=false;

  if(matchTimer) clearInterval(matchTimer);

  matchTimer=setInterval(matchTick,speed);
  liveMatch.events.unshift("תחילת המחצית השנייה!");
  showLive();
}

function changeSpeed() {
  speed=speed===700?250:700;

  if(matchTimer) {
    clearInterval(matchTimer);
    matchTimer=setInterval(matchTick,speed);
  }

  showLive();
}

function showReplay() {
  if(!liveMatch) return;

  content.innerHTML=`
    <section class="panel">
      <h2>שידור חוזר - אירועים מרכזיים</h2>
      <button class="secondary" onclick="showLive()">חזרה למשחק</button>
      ${liveMatch.replay.length
        ?liveMatch.replay.map(e=>`<div class="notice">${e}</div>`).join("")
        :"עדיין אין אירועים להצגה."}
    </section>
  `;
}

function finishMatch() {
  if(!liveMatch) return;

  if(matchTimer) clearInterval(matchTimer);
  matchTimer=null;

  const m=liveMatch;

  m.own.forEach(p=>p.appearances++);

  const result=m.hg>m.ag?"ניצחון":m.hg<m.ag?"הפסד":"תיקו";

  matchHistory.push({
    type:"league",
    home:m.home,
    away:m.away,
    hg:m.hg,
    ag:m.ag,
    result,
    round:currentRound
  });

  money+=result==="ניצחון"?12000:result==="תיקו"?6000:3000;

  news.unshift(`${result}: ${m.home} ${m.hg}-${m.ag} ${m.away}`);

  currentRound++;
  lastReplay=m.events.slice();
  liveMatch=null;
  paused=false;

  saveGame();

  content.innerHTML=`
    <section class="panel">
      <h2>סיום המשחק</h2>
      <h2>${m.home} ${m.hg}-${m.ag} ${m.away}</h2>
      <h3>${result}</h3>
      <button onclick="showPage('home')">חזרה לבית</button>
      <button class="secondary" onclick="showPage('league')">טבלת הליגה</button>
    </section>

    <section class="panel">
      <h2>אירועים</h2>
      ${m.events.map(e=>`<div class="notice">${e}</div>`).join("")}
    </section>
  `;
}

/* =========================
   גביע
========================= */

function showCup() {
  const opponents=teams.filter(t=>t.name!==CLUB);
  const opponent=opponents[(cup.round*3)%opponents.length];

  content.innerHTML=`
    <section class="panel">
      <h2>גביע</h2>
      <p>שלב ${cup.round}</p>

      ${cup.active?`
        <p>המשחק הבא: ${CLUB} נגד ${opponent.name}</p>
        <button onclick="playCup()">שחק משחק גביע</button>
      `:"הודחת מהגביע."}
    </section>
  `;
}

function playCup() {
  if(!cup.active) return;

  const opponent=teams.filter(t=>t.name!==CLUB)[(cup.round*3)%15];

  const own=average(selectedEleven());
  const other=average(opponent.players);

  const hg=Math.max(0,Math.floor(Math.random()*4)+(own>other?1:0));
  const ag=Math.max(0,Math.floor(Math.random()*4)+(other>own?1:0));

  const won=hg>ag;

  matchHistory.push({
    type:"cup",
    home:CLUB,
    away:opponent.name,
    hg,
    ag,
    result:won?"ניצחון":"הפסד",
    round:"גביע "+cup.round
  });

  if(won) {
    cup.round++;
    money+=18000;
    news.unshift(`עלית שלב בגביע לאחר ניצחון ${hg}-${ag}.`);
  } else {
    cup.active=false;
    news.unshift(`הודחת מהגביע לאחר תוצאה ${hg}-${ag}.`);
  }

  saveGame();

  content.innerHTML=`
    <section class="panel">
      <h2>תוצאת משחק הגביע</h2>
      <h2>${CLUB} ${hg}-${ag} ${opponent.name}</h2>
      <h3>${won?"עלית לשלב הבא!":"הודחת מהגביע."}</h3>
      <button onclick="showCup()">המשך</button>
    </section>
  `;
}

/* =========================
   משחקים והיסטוריה
========================= */

function showMatches() {
  content.innerHTML=`
    <section class="panel">
      <h2>היסטוריית משחקים</h2>

      ${matchHistory.length?`
        <table>
          <tr>
            <th>מחזור</th>
            <th>משחק</th>
            <th>תוצאה</th>
            <th>סוג</th>
          </tr>

          ${matchHistory.slice().reverse().map(m=>`
            <tr>
              <td>${m.round}</td>
              <td>${m.home} - ${m.away}</td>
              <td>${m.hg}-${m.ag}</td>
              <td>${m.type==="cup"?"גביע":"ליגה"}</td>
            </tr>
          `).join("")}
        </table>
      `:"עדיין לא שוחקו משחקים."}
    </section>

    <section class="panel">
      <h2>שידור חוזר אחרון</h2>
      ${lastReplay.length
        ?lastReplay.map(e=>`<div class="notice">${e}</div>`).join("")
        :"אין עדיין שידור חוזר."}
    </section>
  `;
}

/* =========================
   מלכי שערים ובישולים
========================= */

function leadersHTML() {
  const scorers=players.slice()
    .sort((a,b)=>b.goals-a.goals)
    .slice(0,5);

  const assists=players.slice()
    .sort((a,b)=>b.assists-a.assists)
    .slice(0,5);

  return `
    <section class="panel">
      <h2>מלך השערים</h2>
      ${scorers.map((p,i)=>`
        <div class="player-card search-result">
          <span>${i+1}. ${p.name}</span>
          <strong>${p.goals}</strong>
        </div>
      `).join("")}
    </section>

    <section class="panel">
      <h2>מלך הבישולים</h2>
      ${assists.map((p,i)=>`
        <div class="player-card search-result">
          <span>${i+1}. ${p.name}</span>
          <strong>${p.assists}</strong>
        </div>
      `).join("")}
    </section>
  `;
}

/* =========================
   אימונים
========================= */

function showTraining() {
  content.innerHTML=`
    <section class="panel">
      <h2>אימונים</h2>
      <p>רמת מתקן: ${facilityLevel}</p>
      <button onclick="trainTeam()">אימון קבוצתי</button>
      <button class="secondary" onclick="upgradeFacility()">
        שדרוג מתקן - ${moneyText(facilityLevel*30000)}
      </button>
    </section>

    <section class="panel">
      <h2>אימון אישי</h2>
      ${players.map(p=>`
        <div class="player-card search-result">
          <span>${p.name} | דירוג ${p.rating}</span>
          <button onclick="trainPlayer('${p.id}')">אמן</button>
        </div>
      `).join("")}
    </section>
  `;
}

function trainTeam() {
  let count=0;

  players.forEach(p=>{
    if(p.rating<99 && Math.random()<.35) {
      p.rating++;
      count++;
    }
  });

  news.unshift(`${count} שחקנים השתפרו באימון.`);
  saveGame();
  showTraining();
}

function trainPlayer(id) {
  const p=getPlayer(id);

  if(!p || p.rating>=99) return;

  p.rating++;
  p.price=Math.round(p.price*1.04);

  news.unshift(`${p.name} השתפר באימון אישי.`);
  saveGame();
  showTraining();
}

function upgradeFacility() {
  const cost=facilityLevel*30000;

  if(money<cost) return alert("אין מספיק כסף.");

  money-=cost;
  facilityLevel++;

  saveGame();
  showTraining();
}

/* =========================
   כספים
========================= */

function showFinance() {
  content.innerHTML=`
    <section class="panel">
      <h2>כספים</h2>

      <div class="grid">
        <div class="stat">תקציב<strong>${moneyText(money)}</strong></div>
        <div class="stat">שווי הסגל<strong>${moneyText(players.reduce((s,p)=>s+p.price,0))}</strong></div>
        <div class="stat">רמת מתקן<strong>${facilityLevel}</strong></div>
      </div>

      <p>ניצחון בליגה: 12,000 ₪</p>
      <p>תיקו בליגה: 6,000 ₪</p>
      <p>הפסד בליגה: 3,000 ₪</p>
      <p>ניצחון בגביע: 18,000 ₪</p>
    </section>
  `;
}

/* =========================
   איפוס קריירה
========================= */

function resetGame() {
  if(!confirm("לאפס את כל הקריירה?")) return;

  localStorage.removeItem(SAVE_KEY);
  location.reload();
}

/* =========================
   הפעלת המשחק
========================= */

loadGame();

const resetButton=document.createElement("button");
resetButton.textContent="אפס קריירה";
resetButton.className="danger";
resetButton.onclick=resetGame;

document.querySelector("footer").appendChild(resetButton);

showPage("home");
