/* Gramer yol haritası (STAGES) ve tek sayfalık şemalar (SHEETS). Şema parçaları content/11'deki GT'den gelir. */
var SHEETS=[],STAGES=[];
{
const V=[
  ['beginnen','beginnt','begann','hat begonnen'],['bleiben','bleibt','blieb','ist geblieben'],['bringen','bringt','brachte','hat gebracht'],
  ['denken','denkt','dachte','hat gedacht'],['essen','isst','aß','hat gegessen'],['fahren','fährt','fuhr','ist gefahren'],
  ['finden','findet','fand','hat gefunden'],['fliegen','fliegt','flog','ist geflogen'],['geben','gibt','gab','hat gegeben'],
  ['gehen','geht','ging','ist gegangen'],['halten','hält','hielt','hat gehalten'],['haben','hat','hatte','hat gehabt'],
  ['helfen','hilft','half','hat geholfen'],['kennen','kennt','kannte','hat gekannt'],['kommen','kommt','kam','ist gekommen'],
  ['laufen','läuft','lief','ist gelaufen'],['lesen','liest','las','hat gelesen'],['liegen','liegt','lag','hat gelegen'],
  ['nehmen','nimmt','nahm','hat genommen'],['rufen','ruft','rief','hat gerufen'],['schlafen','schläft','schlief','hat geschlafen'],
  ['schreiben','schreibt','schrieb','hat geschrieben'],['sehen','sieht','sah','hat gesehen'],['sein','ist','war','ist gewesen'],
  ['sitzen','sitzt','saß','hat gesessen'],['sprechen','spricht','sprach','hat gesprochen'],['stehen','steht','stand','hat gestanden'],
  ['treffen','trifft','traf','hat getroffen'],['trinken','trinkt','trank','hat getrunken'],['tun','tut','tat','hat getan'],
  ['verstehen','versteht','verstand','hat verstanden'],['waschen','wäscht','wusch','hat gewaschen'],['werden','wird','wurde','ist geworden'],
  ['wissen','weiß','wusste','hat gewusst'],['ziehen','zieht','zog','hat gezogen'],['anrufen','ruft an','rief an','hat angerufen'],
  ['aufstehen','steht auf','stand auf','ist aufgestanden'],['einladen','lädt ein','lud ein','hat eingeladen'],
  ['mitnehmen','nimmt mit','nahm mit','hat mitgenommen'],['anfangen','fängt an','fing an','hat angefangen'],
  ['vergessen','vergisst','vergaß','hat vergessen'],['verlieren','verliert','verlor','hat verloren'],['gewinnen','gewinnt','gewann','hat gewonnen'],
  ['schließen','schließt','schloss','hat geschlossen'],['gefallen','gefällt','gefiel','hat gefallen'],['bekommen','bekommt','bekam','hat bekommen'],
  ['entscheiden','entscheidet','entschied','hat entschieden'],['empfehlen','empfiehlt','empfahl','hat empfohlen'],
  ['singen','singt','sang','hat gesungen'],['schwimmen','schwimmt','schwamm','ist geschwommen'],['umziehen','zieht um','zog um','ist umgezogen']
];
SHEETS.push(
 {id:'satz',t:'Cümle şeması: fiil nerede?',html:GT.satz},
 {id:'kasus',t:'Hâl tablosu: der / den / dem / des',html:GT.kasus+GT.box('Sorular: <b>wer/was?</b> Nominativ · <b>wen/was?</b> Akkusativ · <b>wem?</b> Dativ · <b>wessen?</b> Genitiv.')},
 {id:'pron',t:'Zamirler: ich / mich / mir',html:GT.pron},
 {id:'prep',t:'Edatlar ve hâlleri',html:GT.prep},
 {id:'zeit',t:'Zaman çizelgesi',html:GT.zeit},
 {id:'konn',t:'Bağlaçlar ve fiilin yeri',html:GT.konn},
 {id:'adj',t:'Sıfat ekleri',html:GT.adj},
 {id:'verben',t:'Düzensiz fiiller (50)',html:'<p>er-formu: Präsens · Präteritum · Perfekt. Fiilin yanındaki haben / sein ezberin yarısıdır.</p>'+
   GT.tbl(['Mastar','er (Präsens)','Präteritum','Perfekt'],V.map(r=>['<b>'+r[0]+'</b>',r[1],r[2],r[3]]))}
);

STAGES.push(
 {t:'A1: sıfırdan',nico:'A1',d:'Okuma, zamirler, ilk fiiller, isimler, sayılar, saat. Her ders 5 dakika okuma + kısa test.',l:[
   'Telaffuz: Almanca nasıl okunur?','Şahıs zamirleri ve du / Sie','sein ve haben: en önemli iki fiil','Präsens: fiil çekimi','Fiil ikinci sırada',
   'Artikel: der / die / das','İsimler: büyük harf ve çoğul','ein / kein / nicht','Sorular',"Sayılar: 0'dan 1000'e",'Saat: Wie spät ist es?',
   'gern, mögen, es gibt','Possessivartikel: mein, dein, sein ...','Zeitangaben: am, um, im, seit, vor']},
 {t:'Temel cümle (A2)',nico:'A2',d:'Cümlenin iskeleti ayrıntılı: fiilin yeri, olumsuzlama, artikel ipuçları.',l:[
   'Cümle kuruluşu: fiil nerede?','Olumsuzlama: nicht nereye gelir?','Artikel ipuçları: son ekler ve çoğul']},
 {t:'Hâller',nico:'A2',d:'Artikelin neden değiştiğini anlamak. Dördü de bir tabloda.',l:[
   'Akkusativ','Dativ: dem / der / dem / den','Personalpronomen: Akkusativ und Dativ','Dört hâl: Nominativ, Akkusativ, Dativ, Genitiv',
   'Edatlar ve hâlleri','Wechselpräpositionen: wo? / wohin?','Genitiv ve n-Deklination']},
 {t:'Fiiller',nico:'A2',d:'Yardımcı, ayrılan ve edatlı fiiller; emir.',l:[
   'Modalverben (möchten, können, müssen, wollen)','Modalverben ausführlich','Ayrılabilen fiiller','Reflexive Verben','Imperativ: emir kipi','Verben mit Präpositionen (warten auf ...)']},
 {t:'Geçmiş ve gelecek',nico:'A2',d:'Konuşmada Perfekt, yazıda Präteritum; zaman sözcükleri.',l:[
   'Perfekt (geçmiş zaman, A2)','Perfekt ve Partizip II: düzensiz fiiller','Präteritum: war, hatte, konnte, musste','Zaman cümleleri: als, wenn, bevor, nachdem ...',
   'Zamanlara genel bakış ve Futur I']},
 {t:'Cümleleri bağlamak',nico:'B1',d:'Neden, sonuç, karşıtlık. Fiilin yeri bağlaca göre değişir.',l:[
   'Hauptsatz-Verbindungen: und, oder, aber, denn, deshalb','Nebensätze: weil, dass, wenn, ob, obwohl','Bağlaçlar: tek tabloda','Infinitiv mit zu / um ... zu','Dolaylı sorular: Ich weiß nicht, wo ...']},
 {t:'B1 yapıları',nico:'B1',d:'Sıfat, karşılaştırma, nazik ve gerçek dışı ifade, ek bilgi cümleleri, edilgen.',l:[
   'Adjektivendungen (Grundlagen)','Sıfat ekleri: tüm tablo','Komparativ und Superlativ','Konjunktiv II: höfliche Bitten (hätte, wäre, würde, könnte)','Konjunktiv II: dilek, tavsiye, gerçek dışı',
   'Relativsätze (B1)','Relativpronomen: tablo','Passiv (B1)','Passiv: Präsens, Präteritum, Perfekt']}
);
}
