/* Kelime grupları (2026-11-09, Emin'in isteği): birbiriyle ilgili kelimeler AYNI GÜN, art arda öğrenilir
   (lang ↔ kurz, dick ↔ dünn, günler, renkler). Bir gruptan bir kart sıraya girince grubun diğer yeni kartları
   hemen arkasından gelir; kart ekranında grubun diğer kelimeleri "Birlikte" satırında görünür.
   Biçim: "kart id ; kart id ; ..." (kart id = kind harfi + ':' + Almanca metin). Bir kart birden fazla grupta olabilir.
   CTX_GRAM: senaryo sayfasında gösterilen gramer dersi (tam başlık). */
var GROUPS=[
 /* zıt sıfatlar */
 "w:lang ; w:kurz","w:dick ; w:dünn","w:breit ; w:schmal","w:eng ; w:weit","w:nah ; w:weit","w:hart ; w:weich",
 "w:groß ; w:klein","w:alt ; w:neu ; w:jung","w:hell ; w:dunkel","w:laut ; w:leise","w:warm ; w:kalt ; w:heiß ; w:kühl",
 "w:schnell ; w:langsam","w:früh ; w:spät","w:richtig ; w:falsch","w:sauber ; w:schmutzig","w:billig ; w:teuer ; w:günstig",
 "w:leicht ; w:schwer","w:einfach ; w:schwierig","w:hoch ; w:niedrig","w:voll ; w:leer","w:offen ; w:geschlossen",
 "w:stark ; w:schwach","w:reich ; w:arm","w:nass ; w:trocken","w:gut ; w:schlecht","w:interessant ; w:langweilig",
 "w:schön ; w:hässlich","w:möglich ; w:unmöglich","w:frei ; w:besetzt","w:gesund ; w:krank","w:hungrig ; w:durstig ; w:satt",
 "w:gleich ; w:verschieden ; w:ähnlich","w:fertig ; w:bereit",
 /* tatlar, yerler, yönler */
 "w:süß ; w:sauer ; w:salzig ; w:scharf","w:oben ; w:unten","w:drinnen ; w:draußen","w:links ; w:rechts ; w:geradeaus",
 /* zıt fiiller */
 "v:kaufen ; v:verkaufen","v:öffnen ; v:schließen","v:einsteigen ; v:aussteigen","v:ankommen ; v:abfahren",
 "v:kommen ; v:gehen","v:geben ; v:nehmen","v:fragen ; v:antworten","v:anfangen ; v:aufhören","v:suchen ; v:finden ; v:verlieren",
 "v:lachen ; v:weinen","v:schlafen ; v:aufstehen",
 /* zıt isimler, kadın / erkek */
 "n:die Zusage ; n:die Absage","n:die Stärke ; n:die Schwäche","n:die Abfahrt ; n:die Ankunft","n:der Vermieter ; n:der Mieter ; n:die Vermieterin",
 "n:der Kollege ; n:die Kollegin","n:der Arzt ; n:die Ärztin","n:der Kellner ; n:die Kellnerin","n:der Ingenieur ; n:die Ingenieurin",
 "n:der Mitarbeiter ; n:die Mitarbeiterin","n:der Nachbar ; n:die Nachbarin","n:der Freund ; n:die Freundin","n:der Mann ; n:die Frau",
 "n:der Junge ; n:das Mädchen","n:das Original ; n:die Kopie","n:der Sommer ; n:der Winter ; n:der Frühling ; n:der Herbst",
 /* aile */
 "n:die Mutter ; n:der Vater ; n:die Eltern","n:der Bruder ; n:die Schwester ; n:die Geschwister","n:der Sohn ; n:die Tochter ; n:das Kind",
 "n:die Oma ; n:der Opa","n:die Tante ; n:der Onkel","n:der Cousin ; n:die Cousine","n:der Ehemann ; n:die Ehefrau",
 /* küçük setler */
 "w:rot ; w:blau ; w:grün ; w:gelb","w:schwarz ; w:weiß ; w:grau ; w:braun",
 "n:der Montag ; n:der Dienstag ; n:der Mittwoch ; n:der Donnerstag ; n:der Freitag ; n:der Samstag ; n:der Sonntag",
 "n:der Januar ; n:der Februar ; n:der März ; n:der April ; n:der Mai ; n:der Juni",
 "n:der Juli ; n:der August ; n:der September ; n:der Oktober ; n:der November ; n:der Dezember",
 "n:der Morgen ; n:der Mittag ; n:der Nachmittag ; n:der Abend ; n:die Nacht",
 "n:das Frühstück ; n:das Mittagessen ; n:das Abendessen","n:die Vorspeise ; n:die Hauptspeise ; n:der Nachtisch",
 "n:die Sekunde ; n:die Minute ; n:die Stunde","n:der Tag ; n:die Woche ; n:der Monat ; n:das Jahr",
 "w:gestern ; w:heute ; w:morgen","w:vorgestern ; w:übermorgen","w:täglich ; w:wöchentlich ; w:monatlich",
 "w:immer ; w:oft ; w:manchmal ; w:selten ; w:nie","w:sonnig ; w:regnerisch ; w:windig ; w:bewölkt",
 "n:die Sonne ; n:der Regen ; n:der Schnee ; n:der Wind ; n:die Wolke",
 "w:glücklich ; w:traurig","w:ruhig ; w:nervös ; w:gestresst","w:zufrieden ; w:enttäuscht","w:wütend ; w:stolz ; w:überrascht",
 "n:die Freude ; n:die Angst ; n:die Sorge ; n:die Hoffnung",
 "n:der Kopf ; n:das Auge ; n:das Ohr ; n:die Nase ; n:der Mund","n:der Arm ; n:die Hand ; n:das Bein ; n:der Fuß",
 "n:der Hals ; n:der Rücken ; n:der Bauch","n:die Erkältung ; n:der Husten ; n:der Schnupfen ; n:das Fieber",
 "n:die Jacke ; n:der Mantel ; n:der Pullover","n:die Hose ; n:das Hemd ; n:das T-Shirt ; n:das Kleid","n:der Schuh ; n:die Socke",
 "n:die Mütze ; n:der Schal","n:das Bett ; n:der Schrank ; n:das Regal","n:der Tisch ; n:der Stuhl ; n:das Sofa",
 "n:die Küche ; n:das Bad ; n:das Wohnzimmer ; n:das Schlafzimmer","n:der Balkon ; n:der Keller ; n:der Flur",
 "n:das Fenster ; n:die Tür","n:der Aufzug ; n:die Treppe","n:die Waschmaschine ; n:der Kühlschrank",
 "n:die Kartoffel ; n:die Tomate ; n:die Zwiebel","n:das Salz ; n:der Pfeffer ; n:der Zucker","n:das Mehl ; n:das Öl ; n:die Butter",
 "n:das Brot ; n:das Brötchen ; n:der Kuchen","n:die Wurst ; n:der Schinken ; n:der Käse","n:das Fleisch ; n:das Hähnchen ; n:der Fisch",
 "n:das Gemüse ; n:das Obst ; n:der Apfel","n:der Kaffee ; n:der Tee ; n:die Milch","n:das Wasser ; n:der Saft ; n:die Limonade",
 "n:das Bier ; n:der Wein","n:die Suppe ; n:der Salat",
 "n:der Bus ; n:die U-Bahn ; n:der Zug","n:der Bahnhof ; n:die Haltestelle ; n:das Gleis","n:das Flugzeug ; n:der Flughafen ; n:der Flug",
 "n:der Berg ; n:der See ; n:das Meer ; n:der Fluss","n:der Wald ; n:der Baum ; n:die Blume","n:der Hund ; n:die Katze",
 "n:der Computer ; n:der Laptop ; n:der Bildschirm ; n:die Tastatur","n:das Ladekabel ; n:der Akku ; n:die Steckdose",
 "n:die Kreditkarte ; n:das Bargeld ; n:das Wechselgeld","n:die Quittung ; n:der Bon ; n:der Beleg",
 "n:der Reisepass ; n:der Ausweis","n:die Bewerbung ; n:der Lebenslauf ; n:das Anschreiben",
 /* edatlar ve soru kelimeleri */
 "w:über ; w:unter","w:vor ; w:hinter ; w:neben","w:in ; w:an ; w:auf","w:mit ; w:ohne",
 "w:wo ; w:wohin ; w:woher","w:wer ; w:was ; w:wann ; w:warum ; w:wie"
];
var CTX_GRAM={
kennenlernen:"Präsens: fiil çekimi",baecker:"Akkusativ",supermarkt:"Modalverben (möchten, können, müssen, wollen)",
fahrkarte:"Ayrılabilen fiiller",weg:"Imperativ: emir kipi",smalltalk:"Perfekt (geçmiş zaman, A2)",
arzt1:"Zeitangaben: am, um, im, seit, vor",arzt2:"Personalpronomen: Akkusativ und Dativ",apotheke:"Dativ: dem / der / dem / den",
restaurant:"Konjunktiv II: höfliche Bitten (hätte, wäre, würde, könnte)",wohnung:"Wechselpräpositionen: wo? / wohin?",
wg:"Artikel ipuçları: son ekler ve çoğul",heizung:"Nebensätze: weil, dass, wenn, ob, obwohl",buergeramt:"Reflexive Verben",
bank:"Dört hâl: Nominativ, Akkusativ, Dativ, Genitiv",post:"Edatlar ve hâlleri",
vorstellung:"Hauptsatz-Verbindungen: und, oder, aber, denn, deshalb",gehalt:"Modalverben ausführlich",
nachfragen:"Verben mit Präpositionen (warten auf ...)",arbeitstag:"Fiil ikinci sırada",labor:"Passiv (B1)",
it:"Perfekt ve Partizip II: düzensiz fiiller",krank:"Zaman cümleleri: als, wenn, bevor, nachdem ...",
verschieben:"Cümle kuruluşu: fiil nerede?",kleidung:"Adjektivendungen (Grundlagen)",umtausch:"Relativsätze (B1)",
handy:"Olumsuzlama: nicht nereye gelir?",familie:"Possessivartikel: mein, dein, sein ...",freizeit:"Infinitiv mit zu / um ... zu",
geburtstag:"ein / kein / nicht",wetter:"Komparativ und Superlativ",gefuehle:"Konjunktiv II: dilek, tavsiye, gerçek dışı",
hotel:"Zamanlara genel bakış ve Futur I",zugausfall:"Präteritum: war, hatte, konnte, musste",
nachbarn:"Genitiv ve n-Deklination",auslaender:"Passiv: Präsens, Präteritum, Perfekt",uni:"Dolaylı sorular: Ich weiß nicht, wo ..."
};
