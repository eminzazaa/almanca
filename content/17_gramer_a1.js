/* A1 temel dersleri (2026-11-11, Emin: "baştan itibaren hızlı ders anlatımları"). Kısa: 5 dk okuma + test.
   Yol haritasında 1. aşama "A1: sıfırdan" (content/12_gramer_harita.js). GT yardımcıları content/11'den. */
{
const {tbl,box,slots,m,f,n}=GT;
LESSONS.push(
{t:"Telaffuz: Almanca nasıl okunur?",html:`<p>Almanca neredeyse yazıldığı gibi okunur. Türkçeden farklı olan harfler şunlar; gerisi aynı.</p>`+
tbl(['Yazılış','Okunuş','Örnek'],[
 ['<b>ä</b>','e (açık)','Käse → <i>keze</i>'],['<b>ö</b>','ö','schön → <i>şön</i>'],['<b>ü</b>','ü','Tür → <i>tür</i>'],
 ['<b>ß</b>','ss','Straße → <i>ştrasse</i>'],['<b>ei</b>','ay','mein → <i>mayn</i>'],['<b>ie</b>','uzun i','Bier → <i>biir</i>'],
 ['<b>eu / äu</b>','oy','heute → <i>hoyte</i>'],['<b>sch</b>','ş','Schule → <i>şule</i>'],['<b>sp / st</b> (hece başında)','şp / şt','Sport → <i>şport</i>, Stadt → <i>ştat</i>'],
 ['<b>ch</b>','h (hırıltılı) / ş\'ye yakın','Buch → <i>buh</i>, ich → <i>iş</i>\'e yakın'],['<b>z</b>','ts','Zeit → <i>tsayt</i>'],
 ['<b>v</b>','f','Vater → <i>fater</i>'],['<b>w</b>','v','Wasser → <i>vasser</i>'],['<b>j</b>','y','ja → <i>ya</i>'],
 ['<b>s</b> (sesliden önce)','z','Sonne → <i>zonne</i>'],['<b>-er</b> (sonda)','a\'ya yakın','Lehrer → <i>lehra</i>'],['<b>h</b> (sesliden sonra)','okunmaz, sesliyi uzatır','gehen → <i>geen</i>']
])+box('İsimler her zaman büyük harfle başlar: <b>das Haus</b>, <b>die Arbeit</b>. Bu, cümlede ismi bulmanın en kolay yolu.'),
qs:[{q:"\"Zeit\" nasıl okunur?",o:["zeyt","tsayt","seit"],a:1},{q:"\"Wasser\" kelimesindeki W hangi sesi verir?",o:["v","w (İngilizce)","f"],a:0},
{q:"\"heute\" nasıl okunur?",o:["heute","hoyte","hayte"],a:1},{q:"\"Vater\" nasıl okunur?",o:["vater","fater","vatır"],a:1},
{q:"\"Schule\" nasıl okunur?",o:["şule","sşule","skule"],a:0},{q:"\"mein\" nasıl okunur?",o:["meyn","mein","mayn"],a:2}]},

{t:"Şahıs zamirleri ve du / Sie",html:`<p>Fiil, özneye göre ek alır; önce özneleri bil:</p>`+
tbl(['Almanca','Türkçe','Not'],[
 ['<b>ich</b>','ben','cümle başı dışında küçük harf'],['<b>du</b>','sen','arkadaş, aile, çocuk, öğrenci arası'],
 ['<b>er / sie / es</b>','o (erkek / kadın / nötr)','isim cinsine göre: der Tisch → er'],['<b>wir</b>','biz',''],
 ['<b>ihr</b>','siz (birkaç arkadaş)','samimi çoğul'],['<b>sie</b>','onlar','küçük s'],['<b>Sie</b>','siz (resmî)','büyük S; tek kişi ya da çok kişi']
])+box('<b>du mu, Sie mi?</b> İş başvurusu, mülakat, resmî daire, doktor, satıcı: <b>Sie</b>. Karşı taraf "Wir können uns duzen" derse <b>du</b>. Emin değilsen Sie de; yanlış Sie kaba sayılmaz, yanlış du sayılabilir.')+
`<p>Örnek: <b>Kommen Sie</b> aus der Türkei? (resmî) · <b>Kommst du</b> aus der Türkei? (samimi)</p>`,
qs:[{q:"Mülakatta İK sorumlusuna nasıl hitap edersin?",o:["du","Sie","ihr"],a:1},{q:"\"Biz\" Almancada:",o:["wir","ihr","sie"],a:0},
{q:"der Computer → zamiri nedir? (\"___ ist neu.\")",o:["sie","es","er"],a:2},{q:"die Wohnung → \"___ ist groß.\"",o:["sie","er","es"],a:0},
{q:"Birkaç arkadaşa \"siz\" derken:",o:["Sie","ihr","wir"],a:1},{q:"\"sie\" (küçük s) + fiil -en ne demek?",o:["o (kadın)","onlar","siz (resmî)"],a:1}]},

{t:"sein ve haben: en önemli iki fiil",html:`<p>İkisi de düzensiz; ezberle, her gün kullanacaksın. Ayrıca geçmiş zamanın (Perfekt) yardımcı fiilleri de bunlar.</p>`+
tbl(['','<b>sein</b> (olmak)','<b>haben</b> (sahip olmak)'],[
 ['ich','bin','habe'],['du','bist','hast'],['er / sie / es','ist','hat'],['wir','sind','haben'],['ihr','seid','habt'],['sie / Sie','sind','haben']
])+`<h3>Ne zaman hangisi?</h3><ul><li><b>sein</b>: kim, ne, nasıl, nerede: Ich <b>bin</b> Student. Ich <b>bin</b> müde. Er <b>ist</b> in Hamburg.</li>
<li><b>haben</b>: sahiplik ve bazı durumlar: Ich <b>habe</b> ein Fahrrad. Ich <b>habe</b> Hunger / Durst / Zeit / Fieber.</li></ul>`+
box('Türkçede "acıktım" denir ama Almancada "açlığım var": <b>Ich habe Hunger</b>. "Ich bin Hunger" yanlış. Yaş ise sein ile: <b>Ich bin 25 (Jahre alt)</b>.'),
qs:[{q:"Ich ___ Student.",o:["habe","bin","ist"],a:1},{q:"Wir ___ keine Zeit.",o:["haben","sind","habt"],a:0},
{q:"Du ___ müde.",o:["hast","bist","ist"],a:1},{q:"Ich ___ Hunger.",o:["bin","habe","hat"],a:1},
{q:"Ihr ___ in Hamburg.",o:["sind","seid","seit"],a:1},{q:"Er ___ 30 Jahre alt.",o:["hat","ist","bin"],a:1}]},

{t:"İsimler: büyük harf ve çoğul",html:`<p>Her isim büyük harfle yazılır ve bir artikel taşır. Çoğulda artikel her zaman <b>die</b> olur, isim ise farklı ekler alır:</p>`+
tbl(['Ek','Tekil','Çoğul','Kim alır? (çoğunlukla)'],[
 ['<b>-e</b>',m('der Tag'),'die Tag<b>e</b>','der ve das isimlerin çoğu'],['<b>¨-e</b>',m('der Stuhl'),'die St<b>ü</b>hl<b>e</b>','bazı der isimler (umlaut + e)'],
 ['<b>-(e)n</b>',f('die Frau'),'die Frau<b>en</b>','die isimlerin çoğu'],['<b>-er / ¨-er</b>',n('das Kind'),'die Kind<b>er</b>, die H<b>ä</b>us<b>er</b>','kısa das isimler'],
 ['<b>-s</b>',n('das Auto'),'die Auto<b>s</b>','yabancı kelimeler, -a/-o/-i ile bitenler'],['<b>–</b> (değişmez)',m('der Lehrer'),'die Lehrer','-er, -el, -en ile biten der/das']
])+box('Çoğulu da artikel gibi kelimeyle birlikte öğren: kartlarda "Çoğul:" satırı var. Kural yalnızca tahmin içindir.')+
`<p><b>ein</b> çoğulda yoktur: ein Apfel → Äpfel. Olumsuz çoğul: <b>keine</b> Äpfel.</p>`,
qs:[{q:"Çoğulda artikel hangisi?",o:["der","die","das"],a:1},{q:"die Frau → çoğul:",o:["die Fraue","die Frauen","die Fraus"],a:1},
{q:"das Kind → çoğul:",o:["die Kinder","die Kinde","die Kinds"],a:0},{q:"das Auto → çoğul:",o:["die Auten","die Autos","die Autoe"],a:1},
{q:"der Lehrer → çoğul:",o:["die Lehrern","die Lehrers","die Lehrer"],a:2},{q:"der Tag → çoğul:",o:["die Tage","die Tagen","die Täger"],a:0}]},

{t:"Sayılar: 0'dan 1000'e",html:tbl(['','','',''],[
 ['0 null','1 eins','2 zwei','3 drei'],['4 vier','5 fünf','6 sechs','7 sieben'],['8 acht','9 neun','10 zehn','11 elf'],['12 zwölf','13 dreizehn','16 sechzehn','17 siebzehn'],
 ['20 zwanzig','30 dreißig','40 vierzig','50 fünfzig'],['60 sechzig','70 siebzig','80 achtzig','90 neunzig'],['100 (ein)hundert','1000 (ein)tausend','','']
])+`<h3>21-99: önce birler, sonra onlar</h3>`+slots([['birler','ein'],['ve','und'],['onlar','zwanzig','v']])+
`<p>21 = <b>einundzwanzig</b> ("bir ve yirmi"), 47 = <b>siebenundvierzig</b>, 98 = <b>achtundneunzig</b>. Hepsi tek kelime.</p>
<p>Büyük sayılar: 135 = <b>hundertfünfunddreißig</b> · 2026 = <b>zweitausendsechsundzwanzig</b> · yıl olarak 1999 = <b>neunzehnhundertneunundneunzig</b>.</p>`+
box('Telefon numaraları tek tek ya da ikişer söylenir. Fiyat: 3,50 € = <b>drei Euro fünfzig</b>. Dikkat: 6 sech<b>s</b> ama 16 sech<b>zehn</b>, 60 sech<b>zig</b>; 7 sieben ama 17 sieb<b>zehn</b>.'),
qs:[{q:"34 nasıl söylenir?",o:["dreißigvier","vierunddreißig","dreiundvierzig"],a:1},{q:"\"siebzehn\" kaç?",o:["17","70","7"],a:0},
{q:"\"zweiundfünfzig\" kaç?",o:["25","52","502"],a:1},{q:"60 nasıl yazılır?",o:["sechszig","sechzig","sechsig"],a:1},
{q:"12,80 € nasıl söylenir?",o:["zwölf Euro achtzig","zwanzig Euro achtzehn","zwölf Komma acht"],a:0},{q:"\"hundertelf\" kaç?",o:["111","110","1011"],a:0}]},

{t:"Saat: Wie spät ist es?",html:`<p>Soru: <b>Wie spät ist es?</b> / <b>Wie viel Uhr ist es?</b> · "Saat kaçta?": <b>Um wie viel Uhr?</b> → <b>Um</b> acht Uhr.</p>`+
tbl(['Saat','Resmî (tren, randevu, iş)','Günlük konuşma'],[
 ['8:00','acht Uhr','acht'],['8:15','acht Uhr fünfzehn','Viertel <b>nach</b> acht'],['8:30','acht Uhr dreißig','<b>halb neun</b> (!)'],
 ['8:45','acht Uhr fünfundvierzig','Viertel <b>vor</b> neun'],['8:10','acht Uhr zehn','zehn nach acht'],['8:50','acht Uhr fünfzig','zehn vor neun'],['14:00','vierzehn Uhr','zwei (Uhr)']
])+box('<b>halb neun = 8:30</b>, 9:30 değil! "Dokuza yarım var" diye düşün. Türklerin en sık yaptığı hata bu; randevuya bir saat geç kalma.')+
`<p>nach = geçiyor, vor = var, Viertel = çeyrek, halb = buçuk (bir sonraki saate göre).</p>`,
qs:[{q:"\"halb drei\" saat kaç?",o:["3:30","2:30","3:15"],a:1},{q:"7:15 günlük dilde:",o:["Viertel vor sieben","Viertel nach sieben","halb sieben"],a:1},
{q:"\"Viertel vor zehn\" saat kaç?",o:["9:45","10:15","10:45"],a:0},{q:"Randevun 14:30'da. Almancası:",o:["um vierzehn Uhr dreißig","um halb vierzehn Uhr","um dreißig nach vierzehn"],a:0},
{q:"\"Saat kaçta?\" sorusu:",o:["Wie spät ist es?","Um wie viel Uhr?","Wann Uhr?"],a:1},{q:"\"zehn vor acht\" saat kaç?",o:["8:10","7:50","7:10"],a:1}]},

{t:"gern, mögen, es gibt",html:`<h3>gern: bir şeyi severek yapmak</h3><p>Fiil + <b>gern</b>: Ich spiele <b>gern</b> Fußball. (Futbol oynamayı severim.) Daha çok: <b>lieber</b>, en çok: <b>am liebsten</b>. Olumsuz: Ich koche <b>nicht gern</b>.</p>`+
`<h3>mögen: bir şeyi / birini sevmek</h3>`+tbl(['ich','du','er/sie/es','wir','ihr','sie/Sie'],[['mag','magst','mag','mögen','mögt','mögen']])+
`<p>Ich <b>mag</b> Kaffee. Magst du Hamburg? · Nazik istek için <b>möchte</b> (isterdim): Ich <b>möchte</b> einen Kaffee.</p>`+
`<h3>es gibt: var</h3><p><b>Es gibt</b> + Akkusativ: Es gibt einen Park in der Nähe. · Gibt es hier WLAN? · Es gibt keine Milch mehr.</p>`+
box('Türkçedeki "var / yok" çoğu zaman <b>es gibt / es gibt kein…</b> olur. Sahiplik için ise haben: Ich habe ein Auto (arabam var).'),
qs:[{q:"\"Yüzmeyi severim.\"",o:["Ich mag schwimmen gern.","Ich schwimme gern.","Ich gern schwimme."],a:1},{q:"Du ___ Pizza? (mögen)",o:["mag","magst","mögst"],a:1},
{q:"\"Burada süpermarket var mı?\"",o:["Gibt es hier einen Supermarkt?","Hat es hier einen Supermarkt?","Ist hier Supermarkt gibt?"],a:0},
{q:"Kafede kibarca: \"Ich ___ einen Tee.\"",o:["mag","möchte","gibt"],a:1},{q:"\"Hiç süt kalmadı.\"",o:["Es gibt nicht Milch.","Es gibt keine Milch mehr.","Ich habe nicht Milch."],a:1},
{q:"\"Çayı kahveden daha çok severim.\" Ich trinke ___ Tee.",o:["gern","lieber","am liebsten"],a:1}]}
);
}
