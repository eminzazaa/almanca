/* B1'e kadar eksik gramer dersleri + şema parçaları (GT). Şemalar content/12'de bu parçalardan kurulur. */
var GT={};
{
const slots=a=>'<div class="slots">'+a.map(x=>`<div class="sl${x[2]?' '+x[2]:''}"><small>${x[0]}</small>${x[1]}</div>`).join('')+'</div>';
const tbl=(head,rows,cls)=>'<div class="scroll"><table'+(cls?` class="${cls}"`:'')+'>'+(head?'<tr>'+head.map(h=>`<th>${h}</th>`).join('')+'</tr>':'')+rows.map(r=>'<tr>'+r.map(c=>`<td>${c}</td>`).join('')+'</tr>').join('')+'</table></div>';
const box=t=>`<div class="box">${t}</div>`;
const m=t=>`<span class="der">${t}</span>`, f=t=>`<span class="die">${t}</span>`, n=t=>`<span class="das">${t}</span>`;
GT.slots=slots;GT.tbl=tbl;GT.box=box;GT.m=m;GT.f=f;GT.n=n;

/* ---------- ortak şema parçaları ---------- */
GT.kasus=tbl(['',m('maskulin'),f('feminin'),n('neutral'),'çoğul'],[
  ['<b>Nominativ</b><br><small>wer? was?</small>',m('der / ein'),f('die / eine'),n('das / ein'),'die / –'],
  ['<b>Akkusativ</b><br><small>wen? was?</small>',m('den / einen'),f('die / eine'),n('das / ein'),'die / –'],
  ['<b>Dativ</b><br><small>wem?</small>',m('dem / einem'),f('der / einer'),n('dem / einem'),'den / – (+ isme -n)'],
  ['<b>Genitiv</b><br><small>wessen?</small>',m('des / eines (+ -s)'),f('der / einer'),n('des / eines (+ -s)'),'der / –']
]);
GT.satz=
  '<h3>1 · Düz cümle: fiil 2. yerde</h3>'+
  slots([['1. yer','Heute'],['fiil','gehe','v'],['geri kalan','ich ins Büro']])+
  slots([['1. yer','Ich'],['fiil','gehe','v'],['geri kalan','heute ins Büro']])+
  '<p class="small">Başa ne gelirse gelsin (özne, zaman, yer) fiil 2. yerde kalır; özne fiilin arkasına geçer.</p>'+
  '<h3>2 · Soru</h3>'+
  slots([['fiil 1. yerde','Gehst','v'],['geri kalan','du heute ins Büro?']])+
  slots([['soru sözcüğü','Wohin'],['fiil','gehst','v'],['geri kalan','du heute?']])+
  '<h3>3 · Yan cümle: fiil en sonda</h3>'+
  slots([['ana cümle','Ich bleibe zu Hause,'],['bağlaç','weil'],['özne ve diğerleri','ich heute krank'],['çekimli fiil','bin','v e']])+
  '<h3>4 · Fiil parantezi: iki parça, arada her şey</h3>'+
  slots([['','Ich'],['çekimli','will','v'],['','heute ins Büro'],['mastar','gehen','v e']])+
  slots([['','Ich'],['yardımcı','bin','v'],['','gestern ins Büro'],['Partizip II','gegangen','v e']])+
  slots([['','Ich'],['çekimli','rufe','v'],['','dich morgen'],['önek','an','v e']])+
  box('<b>Sıra:</b> Zaman, Neden, Nasıl, Nerede (Ich fahre <u>heute</u> <u>wegen der Arbeit</u> <u>mit dem Bus</u> <u>nach Berlin</u>). Vurgulamak istediğini başa al.');

GT.zeit=
  '<div class="tl"><div><small>geçmiş</small><b>Plusquamperfekt</b>ich hatte gearbeitet<br><b>Perfekt</b>ich habe gearbeitet<br><b>Präteritum</b>ich arbeitete</div>'+
  '<div class="now"><small>şimdi</small><b>Präsens</b>ich arbeite</div>'+
  '<div><small>gelecek</small><b>Präsens + zaman</b>ich arbeite morgen<br><b>Futur I</b>ich werde arbeiten</div></div>'+
  tbl(['Zaman','Yapı','Ne zaman kullanılır'],[
    ['<b>Präsens</b>','ich arbeite','şimdi, alışkanlık, planlanmış gelecek (Morgen arbeite ich.)'],
    ['<b>Perfekt</b>','haben / sein + Partizip II<br>ich habe gearbeitet · ich bin gegangen','konuşma, mesaj, mail; geçmiş için varsayılan'],
    ['<b>Präteritum</b>','ich arbeitete · ich war · ich hatte · ich konnte','yazı, haber, hikâye; konuşmada sadece sein, haben, modal fiiller'],
    ['<b>Plusquamperfekt</b>','hatte / war + Partizip II<br>ich hatte gearbeitet','geçmişte, başka bir olaydan <i>önce</i> olan (nachdem)'],
    ['<b>Futur I</b>','werden + mastar (sonda)<br>ich werde arbeiten','niyet, söz, tahmin (Er wird wohl krank sein.)']
  ])+
  tbl(['werden','ich','du','er / sie / es','wir','ihr','sie / Sie'],[['Präsens','werde','wirst','wird','werden','werdet','werden']]);

GT.prep=tbl(['Hâl','Edatlar','Akılda tut'],[
  ['<b>Akkusativ</b>','durch · für · gegen · ohne · um · bis · entlang','"für, ohne, gegen, durch, um": hep hareket / amaç'],
  ['<b>Dativ</b>','aus · außer · bei · mit · nach · seit · von · zu · gegenüber','"aus bei mit nach seit von zu"'],
  ['<b>Wechsel</b><br><small>Akk. veya Dat.</small>','an · auf · hinter · in · neben · über · unter · vor · zwischen','wo? → Dativ · wohin? → Akkusativ'],
  ['<b>Genitiv</b>','während · wegen · trotz · statt · innerhalb · außerhalb','yazıda Genitiv, konuşmada çoğu zaman Dativ']
])+
tbl(['kısaltma','açılımı','örnek'],[
  ['im','in dem','im Büro'],['am','an dem','am Montag'],['beim','bei dem','beim Arzt'],['vom','von dem','vom Bahnhof'],
  ['zum','zu dem','zum Arzt'],['zur','zu der','zur Arbeit'],['ins','in das','ins Kino'],['ans','an das','ans Fenster']
]);

GT.konn=tbl(['Grup','Sözcükler','Fiil nerede?','Örnek'],[
  ['<b>Pozisyon 0</b>','und · oder · aber · denn · sondern','cümle normal sürer, bağlaç sayılmaz','Ich bin müde, <b>denn</b> ich habe schlecht geschlafen.'],
  ['<b>Pozisyon 1</b><br><small>zarf bağlaçlar</small>','deshalb · deswegen · darum · trotzdem · außerdem · dann · danach · sonst · also','bağlaçtan hemen sonra fiil','Es regnet. <b>Trotzdem gehe ich</b> spazieren.'],
  ['<b>Yan cümle</b>','weil · dass · wenn · als · ob · obwohl · damit · falls · während · bevor · nachdem · bis · seit · sobald · indem · sodass','çekimli fiil en sonda','Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.']
])+
tbl(['İkili bağlaç','anlamı','örnek'],[
  ['nicht nur … sondern auch','sadece … değil, … de','Er spricht nicht nur Deutsch, sondern auch Englisch.'],
  ['entweder … oder','ya … ya da','Entweder kommst du, oder ich gehe.'],
  ['sowohl … als auch','hem … hem de','Sowohl er als auch ich sprechen Türkisch.'],
  ['weder … noch','ne … ne de','Ich habe weder Zeit noch Geld.'],
  ['zwar … aber','gerçi … ama','Es ist zwar teuer, aber gut.'],
  ['je … desto','ne kadar … o kadar','Je mehr ich lerne, desto besser spreche ich.']
]);

GT.adj=
  '<h3>Belirli artikel (der, die, das, dieser)</h3>'+
  tbl(['',m('m.'),f('f.'),n('n.'),'çoğul'],[['Nominativ','-e','-e','-e','-en'],['Akkusativ','-en','-e','-e','-en'],['Dativ','-en','-en','-en','-en'],['Genitiv','-en','-en','-en','-en']])+
  '<h3>Belirsiz artikel (ein, kein, mein)</h3>'+
  tbl(['',m('m.'),f('f.'),n('n.'),'çoğul'],[['Nominativ','-er','-e','-es','-en'],['Akkusativ','-en','-e','-es','-en'],['Dativ','-en','-en','-en','-en'],['Genitiv','-en','-en','-en','-en']])+
  '<h3>Artikelsiz (sıfat + isim)</h3>'+
  tbl(['',m('m.'),f('f.'),n('n.'),'çoğul'],[['Nominativ','-er','-e','-es','-e'],['Akkusativ','-en','-e','-es','-e'],['Dativ','-em','-er','-em','-en'],['Genitiv','-en','-er','-en','-er']])+
  box('<b>Kural:</b> Artikel cinsi ve hâli zaten gösteriyorsa sıfat sade kalır (<b>-e / -en</b>). Göstermiyorsa (ein … maskulin / neutral Nominativ, artikelsiz) sıfat artikelin yerini alır: <b>-er / -es</b>. Sıfat isimden sonra yüklemse ek almaz: Der Kaffee ist gut.');

GT.pron=
  '<h3>Kişi zamirleri</h3>'+
  tbl(['Nominativ','Akkusativ','Dativ','Genitiv (sahiplik)'],[
    ['ich','mich','mir','mein-'],['du','dich','dir','dein-'],['er','ihn','ihm','sein-'],['sie','sie','ihr','ihr-'],['es','es','ihm','sein-'],
    ['wir','uns','uns','unser-'],['ihr','euch','euch','euer-'],['sie / Sie','sie / Sie','ihnen / Ihnen','ihr- / Ihr-']])+
  '<h3>Dönüşlü zamir (reflexiv)</h3>'+
  tbl(['','Akkusativ','Dativ'],[['ich','mich','mir'],['du','dich','dir'],['er / sie / es','sich','sich'],['wir','uns','uns'],['ihr','euch','euch'],['sie / Sie','sich','sich']])+
  box('Sahiplik zamirleri <b>ein</b> gibi çekilir: mein<b>en</b> Bruder (Akk.), mein<b>er</b> Schwester (Dat.), meine Eltern (çoğul).');

/* ---------- yeni dersler ---------- */
LESSONS.push(
{t:'Cümle kuruluşu: fiil nerede?',sheet:'satz',html:
  '<p>Almancada sıra serbest gibi görünür ama bir kural sabittir: <b>çekimli fiilin yeri</b>. Dört şema yeter.</p>'+GT.satz,
 qs:[
  {q:'Hangi cümle doğru?',o:['Morgen ich gehe zum Arzt.','Morgen gehe ich zum Arzt.','Morgen zum Arzt gehe ich.'],a:1,n:'Başa ne gelirse gelsin fiil 2. yerde, özne fiilin arkasına geçer.'},
  {q:'Hangi soru doğru?',o:['Gehst du heute ins Büro?','Du gehst heute ins Büro?','Gehen du heute ins Büro?'],a:0,n:'Evet/hayır sorusunda çekimli fiil 1. yerde.'},
  {q:'Ich lerne Deutsch, weil ich in Hamburg ___ will.',o:['arbeiten','arbeite','arbeitet'],a:0,n:'Yan cümlede çekimli fiil (will) en sonda, mastar ondan önce.'},
  {q:'Ich habe gestern ein Formular ___.',o:['ausgefüllt','ausgefüllen','ausfüllt'],a:0,n:'Perfekt: haben 2. yerde, Partizip II cümle sonunda.'},
  {q:'Hangi cümle doğru?',o:['Ich anrufe dich morgen.','Ich rufe dich morgen an.','Ich rufe an dich morgen.'],a:1,n:'Ayrılan önek (an) cümlenin sonuna gider.'}
 ]},
{t:'Olumsuzlama: nicht nereye gelir?',html:
  '<p><b>kein</b> ismi olumsuzlar, <b>nicht</b> geri kalan her şeyi.</p>'+
  tbl(['kein','nicht'],[
    ['<b>ein-</b> ile ya da artikelsiz isim<br>Ich habe <b>kein</b> Auto. · Ich habe <b>keine</b> Zeit.','<b>der / mein-</b> ile belirli isim<br>Ich habe das Auto <b>nicht</b>. · Ich habe mein Auto <b>nicht</b> dabei.'],
    ['','fiil, sıfat, zarf<br>Ich arbeite heute <b>nicht</b>. · Ich bin <b>nicht</b> müde.']
  ])+
  '<h3>nicht nereye?</h3>'+
  '<ul><li>Tüm cümleyi olumsuzluyorsa <b>cümle sonuna</b>: Ich kenne ihn <b>nicht</b>. Ich arbeite heute <b>nicht</b>.</li>'+
  '<li>Fiil parantezinin parçasından, sıfattan ve yönden <b>önce</b>: Ich habe ihn <b>nicht</b> gesehen. · Ich rufe dich <b>nicht</b> an. · Ich bin <b>nicht</b> müde. · Ich fahre <b>nicht</b> nach Berlin.</li>'+
  '<li>Tek bir sözcüğü düzeltiyorsan onun önüne: Ich fahre <b>nicht</b> heute, sondern morgen.</li></ul>'+
  box('<b>Ja / nein / doch:</b> Olumsuz soruya "evet, var" demek için <b>doch</b>: Hast du keine Zeit? – <b>Doch</b>, ich habe Zeit. (Ja burada kafa karıştırır.)'),
 qs:[
  {q:'Ich habe heute ___ Zeit.',o:['nicht','kein','keine'],a:2,n:'Zeit (die) belirsiz isim: keine.'},
  {q:'Ich sehe das Auto ___.',o:['kein','nicht','keinen'],a:1,n:'Belirli isim (das Auto) olumsuzlanırken nicht kullanılır, cümlenin sonuna gider.'},
  {q:'Ich bin ___ müde.',o:['nicht','kein','keine'],a:0,n:'Sıfat nicht ile olumsuzlanır.'},
  {q:'Hangi cümle doğru?',o:['Ich habe nicht den Film gesehen.','Ich habe den Film nicht gesehen.','Ich nicht habe den Film gesehen.'],a:1,n:'nicht, Partizip II\'den önce gelir.'},
  {q:'Hast du keine Zeit? – ___, ich habe Zeit.',o:['Ja','Nein','Doch'],a:2,n:'Olumsuz soruya olumlu cevap: doch.'}
 ]},
{t:'Dört hâl: Nominativ, Akkusativ, Dativ, Genitiv',sheet:'kasus',html:
  '<p>Hâl, cümledeki <b>rolü</b> gösterir. Artikel hâle göre değişir:</p>'+GT.kasus+
  box('<b>Hile:</b> Akkusativ\'da sadece <b>maskulin</b> değişir (der → den). Feminin, neutral ve çoğulda Nominativ = Akkusativ. Dativ\'da kural: <b>dem · der · dem · den</b>.')+
  '<h3>Kim ne alır?</h3>'+
  slots([['Nominativ (özne)','Der Mann'],['fiil','gibt','v'],['Dativ (kime?)','dem Kind'],['Akkusativ (neyi?)','den Ball.']])+
  '<ul><li><b>Akkusativ:</b> haben, brauchen, kaufen, sehen, suchen, nehmen, essen.</li>'+
  '<li><b>Dativ:</b> helfen, danken, gehören, gefallen, schmecken, antworten, gratulieren.</li>'+
  '<li><b>Dativ + Akkusativ:</b> geben, zeigen, schicken, schenken, erklären, empfehlen.</li></ul>',
 qs:[
  {q:'Ich kaufe ___ Computer.',o:['der','den','dem'],a:1,n:'der Computer Akkusativ\'da: den Computer.'},
  {q:'Ich helfe ___ Frau.',o:['die','der','den'],a:1,n:'helfen + Dativ: der Frau.'},
  {q:'Das ist das Auto ___ Lehrers.',o:['der','des','dem'],a:1,n:'Genitiv maskulin: des Lehrers.'},
  {q:'Ich gebe ___ Kind einen Ball.',o:['das','dem','den'],a:1,n:'Kime? → Dativ: dem Kind.'},
  {q:'Ich sehe ___ Frau.',o:['die','der','den'],a:0,n:'Feminin Akkusativ: die Frau (Nominativ ile aynı).'}
 ]},
{t:'Edatlar ve hâlleri',sheet:'prep',html:
  '<p>Her edatın sabit bir hâli vardır. Edatı, hâliyle birlikte öğren.</p>'+GT.prep+
  '<ul><li>Ich fahre <b>mit dem</b> Bus <b>zur</b> Arbeit. · <b>Nach der</b> Arbeit kaufe ich <b>für die</b> Familie ein.</li>'+
  '<li>Wechselpräposition: Ich bin <b>im</b> Park (wo? Dativ). Ich gehe <b>in den</b> Park (wohin? Akkusativ).</li></ul>',
 qs:[
  {q:'Ich fahre mit ___ Bus.',o:['den','dem','der'],a:1,n:'mit + Dativ: dem Bus.'},
  {q:'Das Geschenk ist für ___ Mutter.',o:['die','der','den'],a:0,n:'für + Akkusativ: die Mutter.'},
  {q:'Ich wohne bei ___ Eltern.',o:['meine','meiner','meinen'],a:2,n:'bei + Dativ, çoğul: meinen Eltern.'},
  {q:'Wohin gehst du? In ___ Park.',o:['den','dem','der'],a:0,n:'wohin? → Akkusativ: in den Park.'},
  {q:'Ich gehe ___ Arzt.',o:['zum','zur','ins'],a:0,n:'zu + dem = zum.'}
 ]},
{t:'Genitiv ve n-Deklination',html:
  '<h3>Genitiv: "-in", sahiplik</h3>'+
  tbl(['',m('maskulin'),f('feminin'),n('neutral'),'çoğul'],[['Genitiv',m('des Lehrer<b>s</b>'),f('der Frau'),n('des Auto<b>s</b>'),'der Kinder']])+
  '<ul><li>das Auto <b>des Lehrers</b> · die Tasche <b>der Frau</b> · die Namen <b>der Kinder</b></li>'+
  '<li>Konuşmada çoğu zaman <b>von + Dativ</b>: das Auto <b>von meinem Vater</b>. Özel isimler: <b>Emins</b> Buch.</li>'+
  '<li>Genitiv isteyen edatlar: <b>wegen, trotz, während, statt</b>. Wegen des Regens bleibe ich zu Hause.</li></ul>'+
  '<h3>n-Deklination: bazı maskulin isimler</h3>'+
  '<p>Nominativ dışında <b>-(e)n</b> alır: der Student → den <b>Studenten</b>, dem <b>Studenten</b>, des <b>Studenten</b>.</p>'+
  '<ul><li>der Kollege, der Kunde, der Junge, der Mensch, der Nachbar, der Praktikant, der Patient, der Polizist, der Experte, der Herr (den Herrn), der Name (des Namens)</li>'+
  '<li>Ich kenne den <b>Studenten</b>. · Ich spreche mit meinem <b>Kollegen</b>.</li></ul>',
 qs:[
  {q:'Das ist das Auto ___ Lehrers.',o:['des','der','dem'],a:0,n:'Genitiv maskulin: des Lehrers.'},
  {q:'Das ist die Tasche ___ Frau.',o:['des','der','den'],a:1,n:'Genitiv feminin: der Frau.'},
  {q:'Ich kenne den ___.',o:['Student','Studenten','Studentes'],a:1,n:'n-Deklination: den Studenten.'},
  {q:'Ich spreche mit meinem ___.',o:['Kollege','Kollegen','Kolleges'],a:1,n:'n-Deklination: dem Kollegen.'},
  {q:'___ des Regens bleibe ich zu Hause.',o:['Wegen','Mit','Nach'],a:0,n:'wegen + Genitiv.'}
 ]},
{t:'Modalverben ausführlich',html:
  '<p>Modal fiil 2. yerde çekimlenir, ana fiil mastar olarak <b>sonda</b> kalır.</p>'+
  tbl(['','ich','du','er / sie / es','wir','ihr','sie / Sie','Präteritum'],[
    ['<b>können</b>','kann','kannst','kann','können','könnt','können','konnte'],
    ['<b>müssen</b>','muss','musst','muss','müssen','müsst','müssen','musste'],
    ['<b>wollen</b>','will','willst','will','wollen','wollt','wollen','wollte'],
    ['<b>dürfen</b>','darf','darfst','darf','dürfen','dürft','dürfen','durfte'],
    ['<b>sollen</b>','soll','sollst','soll','sollen','sollt','sollen','sollte'],
    ['<b>möchten</b>','möchte','möchtest','möchte','möchten','möchtet','möchten','wollte']
  ])+
  tbl(['fiil','anlamı','örnek'],[
    ['können','yapabilmek, yetenek / ihtimal','Ich kann gut kochen.'],
    ['müssen','zorunda olmak','Ich muss heute arbeiten.'],
    ['wollen','kararlı istek','Ich will Deutsch lernen.'],
    ['dürfen','izin var','Hier darf man parken.'],
    ['sollen','başkası söylüyor, -meli','Der Arzt sagt, ich soll mehr schlafen.'],
    ['möchten','nazik istek','Ich möchte einen Kaffee.']
  ])+
  box('<b>Tuzak:</b> <b>nicht müssen</b> = gerek yok (Du musst nicht kommen). <b>nicht dürfen</b> = yasak (Du darfst nicht kommen).'),
 qs:[
  {q:'Du ___ hier nicht rauchen. (yasak)',o:['musst','darfst','willst'],a:1,n:'nicht dürfen = yasak.'},
  {q:'Du ___ nicht kommen. Es ist nicht nötig.',o:['darfst','musst','sollst'],a:1,n:'nicht müssen = gerek yok.'},
  {q:'Er ___ gut Deutsch sprechen.',o:['kann','kannst','können'],a:0,n:'er kann: ich/er için ek yok.'},
  {q:'Gestern ___ ich lange arbeiten.',o:['muss','musste','müsste'],a:1,n:'Modalverb geçmişi Präteritum: musste.'},
  {q:'Der Arzt sagt: Du ___ mehr Wasser trinken.',o:['sollst','willst','darfst'],a:0,n:'Başkasının tavsiyesi / isteği: sollen.'}
 ]},
{t:'Verben mit Präpositionen (warten auf ...)',html:
  '<p>Bazı fiiller sabit bir edatla kullanılır. Edatla birlikte, <b>hâliyle</b> öğren:</p>'+
  tbl(['Akkusativ','Dativ'],[
    ['warten <b>auf</b> · sich freuen <b>auf</b> (gelecek) / <b>über</b> (şimdi, geçmiş) · sich interessieren <b>für</b> · denken <b>an</b> · sich kümmern <b>um</b> · sich ärgern <b>über</b> · sich erinnern <b>an</b> · achten <b>auf</b> · sich entscheiden <b>für</b> · sich verlieben <b>in</b> · sich bewerben <b>um</b>',
     'teilnehmen <b>an</b> · Angst haben <b>vor</b> · träumen <b>von</b> · abhängen <b>von</b> · sich beschäftigen <b>mit</b> · fragen <b>nach</b> · suchen <b>nach</b> · bestehen <b>aus</b> · gehören <b>zu</b> · helfen <b>bei</b> · arbeiten <b>an</b>']
  ])+
  '<h3>Soru ve zamir: wo(r)- / da(r)-</h3>'+
  tbl(['','Şey için','Kişi için'],[
    ['Soru','<b>Worauf</b> wartest du? · <b>Wofür</b> interessierst du dich? · <b>Woran</b> denkst du?','<b>Auf wen</b> wartest du? · <b>An wen</b> denkst du? · <b>Mit wem</b> sprichst du?'],
    ['Cevap','Ich warte <b>darauf</b>. · Ich denke <b>daran</b>.','Ich warte auf <b>meinen Freund</b>.']
  ])+
  '<p class="small">Ünlüyle başlayan edatta araya <b>r</b> girer: wo<b>r</b>auf, da<b>r</b>an, wo<b>r</b>über. Ich freue mich <b>darauf</b>, dich zu sehen. · Ich freue mich <b>darauf</b>, dass du kommst.</p>',
 qs:[
  {q:'Ich warte ___ den Bus.',o:['auf','für','an'],a:0,n:'warten auf + Akkusativ.'},
  {q:'Ich interessiere mich ___ Technik.',o:['für','von','an'],a:0,n:'sich interessieren für + Akkusativ.'},
  {q:'___ wartest du? – Auf meinen Freund.',o:['Worauf','Auf wen','Auf wem'],a:1,n:'Kişi için: Auf wen? Şey için: Worauf?'},
  {q:'___ denkst du? – An den Urlaub.',o:['Woran','An wen','Wofür'],a:0,n:'Şey için wo(r)-: Woran?'},
  {q:'Ich habe Angst ___ der Prüfung.',o:['vor','für','auf'],a:0,n:'Angst haben vor + Dativ.'},
  {q:'Ich freue mich ___ das Wochenende. (gelecek)',o:['auf','über','für'],a:0,n:'Gelecek için sich freuen auf, olmuş bir şey için über.'}
 ]},
{t:'Zamanlara genel bakış ve Futur I',sheet:'zeit',html:
  '<p>Hangi zaman, ne zaman? Konuşmada üç zaman yeter, geri kalanı tanımak yeterli.</p>'+GT.zeit,
 qs:[
  {q:'Ich ___ nächstes Jahr in Hamburg arbeiten. (Futur I)',o:['werde','wurde','habe'],a:0,n:'Futur I: werden + mastar (sonda).'},
  {q:'Gestern ___ ich im Büro.',o:['war','bin','werde'],a:0,n:'sein geçmişte Präteritum: war.'},
  {q:'Konuşmada çoğu fiilin geçmişi hangi zamanla kurulur?',o:['Präteritum','Perfekt','Futur I'],a:1,n:'Konuşmada Perfekt, yazıda Präteritum.'},
  {q:'Als ich ankam, ___ der Zug schon abgefahren.',o:['war','hatte','ist'],a:0,n:'Plusquamperfekt: war + abgefahren (gitmek: sein).'},
  {q:'Wir ___ gestern ins Kino gegangen.',o:['haben','sind','waren'],a:1,n:'gehen sein ile: wir sind gegangen.'}
 ]},
{t:'Zaman cümleleri: als, wenn, bevor, nachdem ...',html:
  '<p>Hepsi <b>yan cümle</b> kurar: çekimli fiil sonda.</p>'+
  tbl(['Bağlaç','Anlamı','Örnek'],[
    ['<b>als</b>','geçmişte <i>tek sefer</i>','<b>Als</b> ich zehn war, wohnten wir in Ankara.'],
    ['<b>wenn</b>','her seferinde, şimdi, gelecek','<b>Wenn</b> ich Zeit habe, lerne ich. · Immer <b>wenn</b> er kam, ...'],
    ['<b>bevor</b>','-meden önce','<b>Bevor</b> ich zur Arbeit gehe, trinke ich Kaffee.'],
    ['<b>nachdem</b>','-dikten sonra','<b>Nachdem</b> ich gegessen hatte, bin ich gegangen.'],
    ['<b>während</b>','-erken (aynı anda)','<b>Während</b> ich koche, höre ich Musik.'],
    ['<b>seit / seitdem</b>','-dığından beri','<b>Seit</b> ich in Hamburg wohne, lerne ich Deutsch.'],
    ['<b>bis</b>','-e kadar','Ich warte, <b>bis</b> der Bus kommt.']
  ])+
  box('<b>nachdem</b> ile önce olan olay bir zaman geri gider: ana cümle Präteritum / Perfekt ise yan cümle <b>Plusquamperfekt</b> (hatte / war + Partizip II). Ana cümle Präsens ise yan cümle Perfekt: Nachdem ich gegessen habe, gehe ich.')+
  '<p class="small">Yan cümle başta ise ana cümlede fiil hemen gelir: <b>Wenn ich Zeit habe, lerne ich</b> Deutsch.</p>',
 qs:[
  {q:'___ ich ein Kind war, wohnte ich in Ankara.',o:['Wenn','Als','Während'],a:1,n:'Geçmişte tek dönem: als.'},
  {q:'___ ich Zeit habe, lerne ich Deutsch.',o:['Als','Wenn','Nachdem'],a:1,n:'Şimdiki / tekrarlayan durum: wenn.'},
  {q:'___ ich gegessen hatte, ging ich spazieren.',o:['Bevor','Nachdem','Bis'],a:1,n:'Önce yemek, sonra yürüyüş: nachdem + Plusquamperfekt.'},
  {q:'Bevor ich ___, trinke ich Kaffee.',o:['gehe zur Arbeit','zur Arbeit gehe','zur gehe Arbeit'],a:1,n:'Yan cümlede fiil sonda.'},
  {q:'Ich warte, ___ der Bus kommt.',o:['bis','seit','bevor'],a:0,n:'bis = -e kadar.'}
 ]},
{t:'Bağlaçlar: tek tabloda',sheet:'konn',html:
  '<p>Bağlaçlar üç gruba ayrılır; ayıran şey <b>fiilin yeri</b>.</p>'+GT.konn,
 qs:[
  {q:'Ich bin müde, ___ ich habe schlecht geschlafen.',o:['weil','denn','dass'],a:1,n:'denn pozisyon 0: arkasından normal cümle (ich habe).'},
  {q:'Es regnet. Trotzdem ___ spazieren.',o:['ich gehe','gehe ich','gehe'],a:1,n:'trotzdem pozisyon 1: fiil hemen arkasından gelir.'},
  {q:'Ich bleibe zu Hause, ___ ich krank bin.',o:['weil','deshalb','trotzdem'],a:0,n:'weil yan cümle kurar: fiil sonda (bin).'},
  {q:'Ich schreibe die Mail, ___ du sie lesen kannst.',o:['damit','um','denn'],a:0,n:'Farklı özne: damit. Aynı özne: um ... zu.'},
  {q:'Er ist krank, ___ kommt er nicht.',o:['deshalb','weil','denn'],a:0,n:'deshalb + fiil: kommt er nicht.'}
 ]},
{t:'Dolaylı sorular: Ich weiß nicht, wo ...',html:
  '<p>Soru başka bir cümlenin içine girince <b>yan cümleye</b> dönüşür: fiil sonda.</p>'+
  tbl(['Doğrudan soru','Dolaylı soru'],[
    ['Wo ist der Bahnhof?','Können Sie mir sagen, <b>wo</b> der Bahnhof <b>ist</b>?'],
    ['Wann kommt der Zug?','Ich weiß nicht, <b>wann</b> der Zug <b>kommt</b>.'],
    ['Kommt er heute?','Ich frage mich, <b>ob</b> er heute <b>kommt</b>.'],
    ['Hat sie schon gegessen?','Weißt du, <b>ob</b> sie schon gegessen <b>hat</b>?']
  ])+
  '<ul><li><b>W-sorusu</b> (wo, wann, wie, warum): soru sözcüğü kalır.</li><li><b>Evet/hayır sorusu</b>: <b>ob</b> eklenir.</li>'+
  '<li>Giriş kalıpları: Ich weiß nicht, · Können Sie mir sagen, · Ich möchte wissen, · Wissen Sie, · Ich frage mich,</li></ul>'+
  '<p class="small">Resmî ve nazik konuşmada çok işe yarar: "Wo ist der Bahnhof?" yerine "Können Sie mir sagen, wo der Bahnhof ist?"</p>',
 qs:[
  {q:'Können Sie mir sagen, wo ___?',o:['ist der Bahnhof','der Bahnhof ist','der ist Bahnhof'],a:1,n:'Dolaylı soruda fiil sonda.'},
  {q:'Ich weiß nicht, ___ er heute kommt. (evet/hayır sorusu)',o:['ob','wo','dass'],a:0,n:'Evet/hayır sorusu dolaylı olunca ob.'},
  {q:'Ich möchte wissen, ___ du wohnst.',o:['wo','ob','dass'],a:0,n:'W-sorusunda soru sözcüğü korunur.'},
  {q:'Ich frage mich, ob sie schon ___.',o:['gegessen hat','hat gegessen','gegessen'],a:0,n:'Yan cümlede çekimli fiil (hat) en sonda.'},
  {q:'Hangisi doğru?',o:['Ich weiß nicht, wann kommt der Zug.','Ich weiß nicht, wann der Zug kommt.','Ich weiß nicht, wann der Zug kommen.'],a:1,n:'wann + özne ... fiil sonda.'}
 ]},
{t:'Sıfat ekleri: tüm tablo',sheet:'adj',html:
  '<p>Sıfat isimden <b>önce</b> gelince ek alır. Ek, öndeki sözcüğe göre üç tablodan birinden seçilir.</p>'+GT.adj,
 qs:[
  {q:'Der neu___ Kollege ist nett.',o:['e','en','er'],a:0,n:'der + Nominativ maskulin: -e.'},
  {q:'Ich suche einen neu___ Job.',o:['en','er','e'],a:0,n:'einen + Akkusativ maskulin: -en.'},
  {q:'Ich habe ein gut___ Buch.',o:['es','e','en'],a:0,n:'ein + neutral: sıfat göstergeyi üstlenir: -es.'},
  {q:'Mit dem alt___ Auto fahre ich nicht.',o:['en','e','em'],a:0,n:'Belirli artikel + Dativ: hep -en.'},
  {q:'Ich trinke gern kalt___ Wasser.',o:['es','en','e'],a:0,n:'Artikelsiz, neutral, Akkusativ: -es.'},
  {q:'Das ist eine interessant___ Idee.',o:['e','er','en'],a:0,n:'eine + feminin Nominativ: -e.'}
 ]},
{t:'Konjunktiv II: dilek, tavsiye, gerçek dışı',html:
  '<p>Nazik rica dışında üç yerde kullanılır: tavsiye, dilek, gerçek olmayan koşul.</p>'+
  tbl(['','ich','du','er / sie / es','wir','ihr','sie / Sie'],[
    ['<b>haben</b>','hätte','hättest','hätte','hätten','hättet','hätten'],
    ['<b>sein</b>','wäre','wär(e)st','wäre','wären','wär(e)t','wären'],
    ['<b>werden</b>','würde','würdest','würde','würden','würdet','würden']
  ])+
  '<ul><li><b>Tavsiye:</b> An deiner Stelle <b>würde</b> ich den Job annehmen. · Du <b>solltest</b> mehr schlafen.</li>'+
  '<li><b>Dilek:</b> Ich <b>wünschte</b>, ich <b>hätte</b> mehr Zeit.</li>'+
  '<li><b>Gerçek dışı koşul (şimdi):</b> <b>Wenn</b> ich mehr Geld <b>hätte</b>, <b>würde</b> ich reisen. · Wenn ich du <b>wäre</b>, ...</li>'+
  '<li><b>Geçmişte olmayan:</b> Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich <b>gekommen</b>. (hätte / wäre + Partizip II)</li></ul>'+
  box('Çoğu fiilde <b>würde + mastar</b> yeter. <b>hätte, wäre, könnte, müsste, sollte</b> kısa ve yaygın olduğu için doğrudan kullanılır.'),
 qs:[
  {q:'Wenn ich mehr Geld ___, würde ich reisen.',o:['hätte','habe','hatte'],a:0,n:'Gerçek dışı koşulda haben → hätte.'},
  {q:'Wenn du Zeit ___, würden wir uns treffen.',o:['hättest','hast','hattest'],a:0,n:'du için Konjunktiv II: hättest.'},
  {q:'An deiner Stelle ___ ich den Job annehmen.',o:['würde','werde','wollte'],a:0,n:'Tavsiye: an deiner Stelle würde ich ...'},
  {q:'Wenn ich du ___, würde ich das nicht machen.',o:['wäre','bin','war'],a:0,n:'Gerçek dışı: wäre.'},
  {q:'Wenn ich das gewusst ___, wäre ich gekommen.',o:['hätte','wäre','würde'],a:0,n:'Geçmişte olmayan: hätte + gewusst.'}
 ]},
{t:'Passiv: Präsens, Präteritum, Perfekt',html:
  '<p>Yapanı değil <b>olan işi</b> öne çıkarır. Yapı: <b>werden</b> + <b>Partizip II</b>.</p>'+
  tbl(['Zaman','Yapı','Örnek'],[
    ['Präsens','wird + Partizip II','Das Formular <b>wird</b> ausgefüllt.'],
    ['Präteritum','wurde + Partizip II','Das Paket <b>wurde</b> geliefert.'],
    ['Perfekt','ist + Partizip II + <b>worden</b>','Das Auto <b>ist</b> repariert <b>worden</b>.'],
    ['Modalverb','muss + Partizip II + <b>werden</b>','Die Rechnung <b>muss</b> bezahlt <b>werden</b>.']
  ])+
  '<ul><li>Yapan belirtilecekse <b>von + Dativ</b> (kişi, kurum): Der Brief wurde <b>vom Chef</b> geschrieben. Araç, neden: <b>durch + Akkusativ</b>.</li>'+
  '<li>Çoğu zaman yapan söylenmez: Hier <b>wird</b> Deutsch <b>gesprochen</b>.</li>'+
  '<li><b>Zustandspassiv</b> (sein + Partizip II) sonucu bildirir: Das Geschäft <b>ist</b> am Sonntag <b>geschlossen</b>.</li></ul>',
 qs:[
  {q:'Das Formular ___ gerade ausgefüllt.',o:['wird','hat','ist'],a:0,n:'Süren işlem: wird + Partizip II.'},
  {q:'Gestern ___ das Paket geliefert.',o:['wurde','wird','ist'],a:0,n:'Geçmiş: wurde + Partizip II.'},
  {q:'Das Auto ist repariert ___.',o:['worden','geworden','wurden'],a:0,n:'Perfekt Passiv: ... worden (geworden değil).'},
  {q:'Die Rechnung muss bis Freitag bezahlt ___.',o:['werden','wird','worden'],a:0,n:'Modalverb + Partizip II + werden.'},
  {q:'Der Brief wurde ___ dem Chef geschrieben.',o:['von','durch','mit'],a:0,n:'Yapan kişi: von + Dativ.'},
  {q:'Das Geschäft ist am Sonntag ___.',o:['geschlossen','geschließt','schließen'],a:0,n:'Sonuç durumu: sein + Partizip II.'}
 ]},
{t:'Relativpronomen: tablo',html:
  '<p>Relativpronomen iki şeyi izler: <b>cinsiyet / sayı</b> (öncül isimden) ve <b>hâl</b> (kendi cümlesindeki rolünden).</p>'+
  tbl(['',m('maskulin'),f('feminin'),n('neutral'),'çoğul'],[
    ['Nominativ',m('der'),f('die'),n('das'),'die'],
    ['Akkusativ',m('den'),f('die'),n('das'),'die'],
    ['Dativ',m('dem'),f('der'),n('dem'),'denen'],
    ['Genitiv',m('dessen'),f('deren'),n('dessen'),'deren']
  ])+
  '<ul><li>Der Kollege, <b>der</b> in Hamburg wohnt, ist nett. (özne → Nominativ)</li>'+
  '<li>Der Mann, <b>den</b> ich gesehen habe, ist Arzt. (nesne → Akkusativ)</li>'+
  '<li>Die Firma, <b>bei der</b> ich arbeite, ist groß. (edat önde, hâl edattan) · Die Kollegen, <b>mit denen</b> ich arbeite, sind nett.</li></ul>'+
  '<p class="small">Fiil yan cümlenin sonunda, cümle virgülle ayrılır.</p>',
 qs:[
  {q:'Das ist der Kollege, ___ in Hamburg wohnt.',o:['der','den','dem'],a:0,n:'Kollege özne: Nominativ maskulin der.'},
  {q:'Das ist die Firma, bei ___ ich arbeite.',o:['die','der','dem'],a:1,n:'bei + Dativ feminin: der.'},
  {q:'Der Mann, ___ ich gesehen habe, ist Arzt.',o:['der','den','dem'],a:1,n:'ich gesehen habe: Mann nesne, Akkusativ den.'},
  {q:'Die Kollegen, mit ___ ich arbeite, sind nett.',o:['den','denen','die'],a:1,n:'mit + Dativ çoğul: denen.'},
  {q:'Das Buch, ___ ich lese, ist gut.',o:['das','dem','den'],a:0,n:'Neutral Akkusativ: das.'}
 ]},
{t:'Artikel ipuçları: son ekler ve çoğul',html:
  '<h3>Çoğul: beş yol</h3>'+
  tbl(['Son ek','Örnek','Not'],[
    ['<b>-e</b> (¨)','der Tisch → die Tische · der Stuhl → die Stühle','çoğu maskulin'],
    ['<b>-er</b> (¨)','das Kind → die Kinder · das Buch → die Bücher','çoğu neutral'],
    ['<b>-(e)n</b>','die Frau → die Frauen · die Woche → die Wochen','çoğu feminin'],
    ['<b>-s</b>','das Auto → die Autos · das Handy → die Handys','yabancı sözcükler'],
    ['<b>–</b> (¨)','der Lehrer → die Lehrer · die Mutter → die Mütter','-er, -el, -en ile bitenler']
  ])+
  '<p class="small">Çoğulda artikel hep <b>die</b>. Kelimeyle birlikte çoğulunu da öğren.</p>'+
  '<h3>Cinsiyet ipuçları (Artikel dersine ek)</h3>'+
  '<ul><li>'+f('die')+': -ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ur, -ei, -in (die Lehrerin)</li>'+
  '<li>'+n('das')+': -chen, -lein, -ment, -um, -ma; fiilden isim: das Essen, das Lernen</li>'+
  '<li>'+m('der')+': -er (kişi, alet), -ling, -ismus, -or</li>'+
  '<li><b>Birleşik isim:</b> cinsiyeti <b>son sözcük</b> belirler: der Tag → der Arbeitstag · die Bewerbung → die Bewerbungsmappe.</li></ul>',
 qs:[
  {q:'Hangi isim "die" alır?',o:['Bewerbung','Mädchen','Computer'],a:0,n:'-ung → die.'},
  {q:'Hangi isim "das" alır?',o:['Praktikum','Freundschaft','Lehrerin'],a:0,n:'-um → das. (Freundschaft ve Lehrerin: die)'},
  {q:'Der Tag ist maskulin. Arbeitstag: ___.',o:['der','die','das'],a:0,n:'Son sözcük belirler: der Arbeitstag.'},
  {q:'das Kind → die ___',o:['Kinder','Kinde','Kinds'],a:0,n:'Çoğul -er: Kinder.'},
  {q:'die Frau → die ___',o:['Frauen','Fraus','Fräue'],a:0,n:'Feminin çoğu zaman -(e)n.'},
  {q:'das Auto → die ___',o:['Autos','Autoe','Autoen'],a:0,n:'Yabancı sözcük: -s.'}
 ]}
);
}
