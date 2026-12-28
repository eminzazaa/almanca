/* Gramer dersleri A2 → B1 (Ders 10 ve sonrası) */
LESSONS.push(
{t:"Dativ: dem / der / dem / den",html:`<p>Dativ, "kime / kiminle / nerede" sorularının hâlidir. Artikel değişir:</p>
<ul><li>der → <b>dem</b>, das → <b>dem</b>, die → <b>der</b>, çoğul (die) → <b>den</b> (+ isme -n eklenir: den Kindern)</li>
<li>ein → <b>einem</b>, eine → <b>einer</b>, mein → <b>meinem / meiner</b></li>
<li><b>Daima Dativ isteyen edatlar:</b> aus, bei, mit, nach, seit, von, zu. (Akılda tutma: "aus bei mit nach seit von zu".)</li>
<li>Dativ isteyen fiiller: helfen, gefallen, gehören, danken. Ich helfe <b>dem Mann</b>. Das gefällt <b>mir</b>.</li></ul>`,
qs:[{q:"Ich fahre mit ___ Bus. (der Bus)",o:["den","dem","der"],a:1},{q:"Ich helfe ___ Frau. (die Frau)",o:["die","dem","der"],a:2},{q:"Ich gehe zu ___ Arzt. (der Arzt)",o:["dem","den","der"],a:0},{q:"Sie kommt aus ___ Türkei. (die Türkei)",o:["die","der","dem"],a:1},{q:"Er wohnt bei ___ Eltern. (die Eltern)",o:["den","der","dem"],a:0},{q:"Ich komme nach ___ Arbeit. (die Arbeit)",o:["die","der","dem"],a:1}]},
{t:"Personalpronomen: Akkusativ und Dativ",html:`<p>Zamirler de hâle göre değişir:</p>
<table><tr><th>Nominativ</th><th>Akkusativ</th><th>Dativ</th></tr>
<tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr><tr><td>er</td><td>ihn</td><td>ihm</td></tr><tr><td>sie</td><td>sie</td><td>ihr</td></tr><tr><td>es</td><td>es</td><td>ihm</td></tr><tr><td>wir</td><td>uns</td><td>uns</td></tr><tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie / Sie</td><td>sie / Sie</td><td>ihnen / Ihnen</td></tr></table>
<ul><li>Ich sehe <b>ihn</b>. (Akk.) · Ich helfe <b>ihm</b>. (Dat.) · Das gefällt <b>mir</b>.</li></ul>`,
qs:[{q:"Ich rufe ___ an. (er)",o:["ihm","ihn","er"],a:1},{q:"Kannst du ___ helfen? (ich)",o:["mich","mir","ich"],a:1},{q:"Das Buch gehört ___. (sie, tekil)",o:["sie","ihr","ihm"],a:1},{q:"Ich besuche ___ morgen. (ihr, çoğul)",o:["euch","ihr","dich"],a:0},{q:"Das gefällt ___. (wir)",o:["wir","uns","euch"],a:1},{q:"Ich danke ___. (Sie, resmî)",o:["Ihnen","Sie","Ihr"],a:0}]},
{t:"Wechselpräpositionen: wo? / wohin?",html:`<p><b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b> hem Dativ hem Akkusativ alabilir:</p>
<ul><li><b>Wo?</b> (durum, yer) → <b>Dativ</b>: Ich bin in <b>der</b> Küche. Das Buch liegt auf <b>dem</b> Tisch.</li>
<li><b>Wohin?</b> (hareket, yön) → <b>Akkusativ</b>: Ich gehe in <b>die</b> Küche. Ich lege das Buch auf <b>den</b> Tisch.</li>
<li>Kısa: <i>bulunmak → Dativ, gitmek/koymak → Akkusativ.</i></li></ul>`,
qs:[{q:"Ich bin in ___ Küche. (die Küche)",o:["die","der","dem"],a:1},{q:"Ich gehe in ___ Küche. (die Küche)",o:["die","der","dem"],a:0},{q:"Das Buch liegt auf ___ Tisch. (der Tisch)",o:["den","dem","der"],a:1},{q:"Ich lege das Buch auf ___ Tisch. (der Tisch)",o:["den","dem","der"],a:0},{q:"Wir fahren in ___ Stadt. (die Stadt)",o:["die","der","dem"],a:0},{q:"Die Katze sitzt unter ___ Bett. (das Bett)",o:["das","dem","den"],a:1}]},
{t:"Nebensätze: weil, dass, wenn, ob, obwohl",html:`<p>Bu bağlaçlardan sonra <b>çekimli fiil cümlenin sonuna</b> gider (yan cümle).</p>
<ul><li>Ich lerne Deutsch, <b>weil</b> ich hier arbeiten <b>will</b>.</li><li>Ich glaube, <b>dass</b> er recht <b>hat</b>.</li><li><b>Wenn</b> ich Zeit <b>habe</b>, lerne ich. (Yan cümle başta ise, ana cümlede fiil hemen gelir: lerne ich.)</li><li>Ayrılan fiil yan cümlede birleşir: ..., weil ich dich <b>anrufe</b>.</li></ul>`,
qs:[{q:"Ich bleibe zu Hause, weil ich ___.",o:["bin krank","krank bin","krank ich bin"],a:1},{q:"Ich weiß, dass er morgen ___.",o:["kommt","kommt er","er kommt"],a:0},{q:"Wenn ich müde bin, ___ ich schlafen.",o:["gehe","ich gehe","gehe ich"],a:0,n:"Yan cümle başta: ana cümlede fiil önce gelir (Wenn ich müde bin, gehe ich schlafen)."},{q:"Hangisi doğru?",o:["Ich frage, ob er kommt Zeit hat.","Ich frage, ob er Zeit hat.","Ich frage, ob hat er Zeit."],a:1},{q:"Hangisi doğru?",o:["Ich gehe, obwohl ich müde bin.","Ich gehe, obwohl bin ich müde.","Ich gehe, obwohl ich bin müde."],a:0}]},
{t:"Hauptsatz-Verbindungen: und, oder, aber, denn, deshalb",html:`<p><b>und, oder, aber, denn, sondern</b> cümleyi bağlar ama kelime sırasını değiştirmez ("0. yer"): Ich bin müde, <b>aber</b> ich lerne.</p>
<p><b>deshalb, trotzdem, außerdem, dann</b> cümlede 1. yerdedir; <b>fiil hemen arkasından</b> gelir: Ich bin krank, <b>deshalb bleibe ich</b> zu Hause.</p>`,
qs:[{q:"Ich bin krank, ___ bleibe ich zu Hause.",o:["deshalb","weil","dass"],a:0},{q:"Hangisi doğru?",o:["Ich bin müde, trotzdem ich lerne.","Ich bin müde, trotzdem lerne ich.","Ich bin müde, trotzdem lernen ich."],a:1},{q:"Ich komme nicht aus Spanien, ___ aus Italien.",o:["aber","sondern","denn"],a:1},{q:"Ich bleibe zu Hause, ___ ich bin krank.",o:["denn","deshalb","dass"],a:0},{q:"Hangisi doğru?",o:["Außerdem spreche ich Englisch.","Außerdem ich spreche Englisch.","Außerdem sprechen Englisch ich."],a:0}]},
{t:"Präteritum: war, hatte, konnte, musste",html:`<p>Konuşmada geçmiş için çoğu fiilde Perfekt kullanılır, ama <b>sein, haben ve modal fiillerde</b> Präteritum tercih edilir.</p>
<table><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>müssen</th><th>wollen</th></tr>
<tr><td>ich / er</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td><td>wollte</td></tr>
<tr><td>du</td><td>warst</td><td>hattest</td><td>konntest</td><td>musstest</td><td>wolltest</td></tr>
<tr><td>wir / sie</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td><td>wollten</td></tr>
<tr><td>ihr</td><td>wart</td><td>hattet</td><td>konntet</td><td>musstet</td><td>wolltet</td></tr></table>
<ul><li>Gestern <b>war</b> ich müde. · Ich <b>hatte</b> keine Zeit. · Ich <b>musste</b> arbeiten.</li></ul>`,
qs:[{q:"Gestern ___ ich sehr müde. (sein)",o:["bin","war","waren"],a:1},{q:"Er ___ keine Zeit. (haben)",o:["hatte","hattest","hat"],a:0},{q:"Wir ___ gestern arbeiten. (müssen)",o:["musste","mussten","müssen"],a:1},{q:"Du ___ gut Deutsch sprechen. (können, geçmişte)",o:["konnte","konntest","konnten"],a:1},{q:"Ihr ___ gestern nicht da. (sein)",o:["wart","waren","war"],a:0}]},
{t:"Imperativ: emir kipi",html:`<p>Üç biçim var:</p>
<ul><li><b>du</b>: fiil kökü (-st yok): <i>Geh!</i> <i>Komm!</i> <i>Lern!</i> (e→i değişenler: <i>Lies! Nimm! Sprich!</i>)</li>
<li><b>ihr</b>: çekimli aynı biçim: <i>Geht! Kommt!</i></li>
<li><b>Sie</b> (resmî): <i>Gehen Sie! Kommen Sie!</i> (fiil + Sie)</li>
<li>Düzensiz: <b>sein</b> → <i>Sei ruhig! Seid ruhig! Seien Sie ruhig!</i></li>
<li>Ayrılan fiillerde ön ek sonda: <i>Ruf mich an! Füllen Sie das Formular aus!</i></li></ul>`,
qs:[{q:"(du) ___ bitte das Fenster! (öffnen)",o:["Öffne","Öffnen","Öffnest"],a:0},{q:"(Sie) ___ Sie bitte hier! (unterschreiben)",o:["Unterschreib","Unterschreiben","Unterschreibt"],a:1},{q:"(du) ___ mehr Wasser! (trinken)",o:["Trink","Trinkst","Trinken"],a:0},{q:"(ihr) ___ bitte leise! (sein)",o:["Sei","Seid","Seien"],a:1},{q:"(du) ___ mich später ___! (anrufen)",o:["Ruf ... an","Anruf ... mich","Rufst ... an"],a:0},{q:"(du) ___ das Buch! (lesen)",o:["Lese","Lies","Liest"],a:1}]},
{t:"Komparativ und Superlativ",html:`<p>Karşılaştırma: sıfat + <b>-er</b>, en üstünlük: <b>am + sıfat + -sten</b>. Karşılaştırmada <b>als</b>, eşitlikte <b>(so) ... wie</b>.</p>
<ul><li>schnell → schnell<b>er</b> → am schnell<b>sten</b></li><li>Çoğu tek heceli sıfatta ünlü ä/ö/ü olur: alt → <b>älter</b> → am <b>ältesten</b>; groß → <b>größer</b> → am <b>größten</b></li><li>Düzensiz: gut → <b>besser</b> → am <b>besten</b>; viel → <b>mehr</b> → am <b>meisten</b>; gern → <b>lieber</b> → am <b>liebsten</b></li>
<li>Der Zug ist schneller <b>als</b> der Bus. Das Zimmer ist so groß <b>wie</b> meins.</li></ul>`,
qs:[{q:"Der Zug ist ___ als der Bus.",o:["schneller","am schnellsten","schnell"],a:0},{q:"Das ist der ___ Weg. (gut, Superlativ)",o:["besser","beste","gut"],a:1,n:"En üstünlük isim önünde: der beste Weg."},{q:"Ich trinke ___ Tee als Kaffee. (gern)",o:["gern","lieber","am liebsten"],a:1},{q:"Berlin ist ___ als Hamburg. (groß)",o:["größer","größte","großer"],a:0},{q:"Er ist so alt ___ ich.",o:["als","wie","wenn"],a:1}]},
{t:"Possessivartikel: mein, dein, sein ...",html:`<p>Sahiplik: <b>mein, dein, sein, ihr, unser, euer, ihr / Ihr</b>. Sonuna <i>ein</i> gibi ekler gelir.</p>
<ul><li>mein Auto, meine Wohnung, mein<b>en</b> Termin (Akkusativ eril), mein<b>em</b> Freund (Dativ eril/nötr), mein<b>er</b> Freundin (Dativ dişil)</li>
<li>sein = onun (erkek), ihr = onun (kadın) / onların, Ihr = Sizin (resmî)</li>
<li>Das ist <b>meine</b> Frau. · Ich habe <b>meinen</b> Schlüssel verloren.</li></ul>`,
qs:[{q:"Ich suche ___ Schlüssel. (mein, der Schlüssel)",o:["mein","meine","meinen"],a:2},{q:"Das ist ___ Wohnung. (mein, die Wohnung)",o:["mein","meine","meinen"],a:1},{q:"Er hilft ___ Freundin. (sein, die Freundin, Dativ)",o:["seine","seiner","seinem"],a:1},{q:"Sie besucht ___ Mutter. (ihr, die Mutter)",o:["ihre","ihrem","ihren"],a:0},{q:"Haben Sie ___ Ausweis dabei? (Ihr, der Ausweis)",o:["Ihr","Ihre","Ihren"],a:2}]},
{t:"Adjektivendungen (Grundlagen)",html:`<p>İsimden <b>önce</b> gelen sıfat ek alır. En sık durum: <b>ein / eine ile</b>:</p>
<ul><li>Nominativ: ein gut<b>er</b> Kaffee · eine gut<b>e</b> Idee · ein gut<b>es</b> Buch</li>
<li>Akkusativ: ein<b>en</b> gut<b>en</b> Kaffee · eine gut<b>e</b> Idee · ein gut<b>es</b> Buch</li>
<li>Çoğunda -e / -en: der gute Kaffee, die gute Idee. Sıfat <b>isimden sonra yüklem olarak</b> gelirse ek almaz: Der Kaffee ist gut.</li></ul>`,
qs:[{q:"Das ist ein ___ Kaffee.",o:["gute","guter","gutes"],a:1},{q:"Das ist eine ___ Idee.",o:["gute","guter","gutes"],a:0},{q:"Das ist ein ___ Buch.",o:["gute","guter","gutes"],a:2},{q:"Ich trinke einen ___ Kaffee.",o:["guter","guten","gute"],a:1},{q:"Ich suche eine ___ Wohnung. (günstig)",o:["günstige","günstiger","günstigen"],a:0},{q:"Der Kaffee ist ___.",o:["gut","guter","gute"],a:0}]},
{t:"Reflexive Verben",html:`<p>Bazı fiiller <b>yansıma zamiri</b> (mich, dich, sich, uns, euch, sich) ile kullanılır: sich freuen, sich interessieren (für), sich vorstellen, sich beeilen.</p>
<ul><li>ich freue <b>mich</b>, du freust <b>dich</b>, er freut <b>sich</b>, wir freuen <b>uns</b>, ihr freut <b>euch</b>, sie freuen <b>sich</b></li>
<li>Ich interessiere mich <b>für</b> Technik. · Ich freue mich <b>auf</b> das Wochenende. (Perfekt: Ich habe <b>mich</b> gefreut.)</li></ul>`,
qs:[{q:"Ich freue ___ auf das Wochenende.",o:["mich","dich","sich"],a:0},{q:"Er interessiert ___ für Technik.",o:["mich","sich","ihn"],a:1},{q:"Wir treffen ___ um acht.",o:["uns","euch","sich"],a:0},{q:"Beeilst du ___?",o:["mich","dich","sich"],a:1},{q:"Ich interessiere mich ___ Automatisierung.",o:["für","auf","an"],a:0}]},
{t:"Infinitiv mit zu / um ... zu",html:`<p><b>zu + mastar</b> cümlenin sonunda: Ich habe Lust, ins Kino <b>zu gehen</b>. Ayrılan fiilde <b>zu</b> araya girer: <b>anzurufen</b>, <b>auszufüllen</b>.</p>
<p><b>um ... zu</b> = "-mek için": Ich lerne Deutsch, <b>um</b> hier <b>zu</b> arbeiten. Modal fiillerden sonra <b>zu</b> kullanılmaz: Ich kann kommen.</p>`,
qs:[{q:"Ich habe keine Lust, ins Kino ___.",o:["gehen","zu gehen","zu gegangen"],a:1},{q:"Ich lerne Deutsch, ___ hier zu arbeiten.",o:["um","damit","weil"],a:0},{q:"Vergiss nicht, mich ___!",o:["anzurufen","zu anrufen","an zu rufen"],a:0},{q:"Ich kann heute nicht ___.",o:["zu kommen","kommen","gekommen zu"],a:1},{q:"Es ist wichtig, pünktlich ___.",o:["sein","zu sein","zu gewesen"],a:1}]},
{t:"Konjunktiv II: höfliche Bitten (hätte, wäre, würde, könnte)",html:`<p>Nazik istek ve dilek için: <b>ich hätte gern</b>, <b>ich würde gern</b>, <b>könnten Sie ...?</b>, <b>wäre</b>.</p>
<ul><li>Ich <b>hätte</b> gern einen Kaffee. · Ich <b>würde</b> gern einen Termin vereinbaren.</li><li><b>Könnten</b> Sie mir bitte helfen? · <b>Wären</b> Sie so freundlich?</li>
<li>Gerçek olmayan durum: Wenn ich mehr Zeit <b>hätte</b>, <b>würde</b> ich mehr lernen. · Wenn ich Geld <b>hätte</b>, <b>wäre</b> ich glücklich.</li></ul>`,
qs:[{q:"Ich ___ gern einen Kaffee. (nazik)",o:["habe","hätte","hatte"],a:1},{q:"___ Sie mir bitte helfen? (nazik)",o:["Können","Könnten","Konnten"],a:1},{q:"Ich ___ gern einen Termin vereinbaren.",o:["würde","werde","wurde"],a:0},{q:"Wenn ich mehr Zeit ___, würde ich mehr lernen.",o:["habe","hatte","hätte"],a:2},{q:"Wenn ich reich ___, würde ich reisen.",o:["bin","wäre","war"],a:1}]},
{t:"Relativsätze (B1)",html:`<p>Relativsatz isme ek bilgi verir; <b>fiil sonda</b>. Relativpronomen, ismin cinsini ve cümledeki hâlini izler:</p>
<ul><li>Nominativ: <b>der</b> / <b>die</b> / <b>das</b> / <b>die</b> (çoğul)</li><li>Akkusativ: <b>den</b> / die / das / die</li><li>Dativ: <b>dem</b> / <b>der</b> / dem / <b>denen</b></li>
<li>Das ist der Mann, <b>der</b> in Hamburg wohnt. · Die Frau, <b>die</b> ich kenne, ist Ärztin. · Das Buch, <b>das</b> ich lese, ist gut.</li></ul>`,
qs:[{q:"Das ist der Mann, ___ in Hamburg wohnt.",o:["der","den","dem"],a:0},{q:"Die Frau, ___ ich kenne, ist Ärztin.",o:["die","der","das"],a:0},{q:"Das Buch, ___ ich lese, ist gut.",o:["der","das","dem"],a:1},{q:"Der Mann, ___ ich helfe, ist nett. (helfen + Dativ)",o:["den","dem","der"],a:1},{q:"Der Kaffee, ___ ich trinke, ist heiß. (der Kaffee, Akkusativ)",o:["der","den","dem"],a:1}]},
{t:"Passiv (B1)",html:`<p>Passiv: <b>werden</b> (çekimli, 2. yerde) + <b>Partizip II</b> (sonda). Eylemi yapan değil, <b>eylem</b> öne çıkar.</p>
<ul><li>Aktiv: Der Mitarbeiter füllt das Formular aus.</li><li>Passiv: Das Formular <b>wird</b> (vom Mitarbeiter) ausgefüllt.</li><li>Çoğul: Die Rechnungen <b>werden</b> bezahlt. · Perfekt: Das Formular ist ausgefüllt <b>worden</b>.</li></ul>`,
qs:[{q:"Das Formular ___ ausgefüllt.",o:["wird","werden","ist"],a:0},{q:"Die Rechnungen ___ bezahlt.",o:["wird","werden","wurde"],a:1},{q:"Hangisi Passiv?",o:["Er schreibt eine E-Mail.","Die E-Mail wird geschrieben.","Er hat eine E-Mail geschrieben."],a:1},{q:"Die Wohnung ___ gestern besichtigt. (Präteritum)",o:["wurde","wird","wurden"],a:0},{q:"Hier ___ Deutsch gesprochen.",o:["wird","wurde","werden"],a:0}]},
{t:"Zeitangaben: am, um, im, seit, vor",html:`<p>Zaman edatları:</p>
<ul><li><b>am</b> + gün / günün bölümü: am Montag, am Morgen, am Wochenende</li><li><b>um</b> + saat: um 8 Uhr</li><li><b>im</b> + ay / mevsim / yıl: im Januar, im Sommer, im Jahr 2026</li>
<li><b>seit</b> + Dativ (süregelen): Ich lerne seit einem Monat Deutsch.</li><li><b>vor</b> + Dativ (önce): vor zwei Tagen = iki gün önce</li><li><b>von ... bis</b>: von 9 bis 17 Uhr</li></ul>`,
qs:[{q:"Der Kurs beginnt ___ Montag.",o:["am","um","im"],a:0},{q:"Der Zug fährt ___ acht Uhr.",o:["am","um","im"],a:1},{q:"Im ___ ist es heiß. (Temmuz)",o:["Juli","Montag","Uhr"],a:0},{q:"Sie lernt ___ einem Monat Deutsch.",o:["vor","seit","für"],a:1},{q:"Ich habe ihn ___ zwei Tagen gesehen.",o:["vor","seit","in"],a:0},{q:"Ich arbeite ___ neun ___ fünf Uhr.",o:["von ... bis","ab ... bei","um ... nach"],a:0}]},
{t:"Perfekt ve Partizip II: düzensiz fiiller",html:`<p>Fiil kartlarındaki <b>Perfekt</b> satırını ezberle: yardımcı fiil + Partizip II.</p>
<ul><li><b>sein ile:</b> gehen, fahren, kommen, bleiben, fliegen, laufen, aufstehen, ankommen, umziehen (hareket / durum değişimi)</li><li><b>haben ile:</b> çoğu fiil, tüm geçişli fiiller: machen, kaufen, essen, lesen, schreiben</li>
<li><b>-ieren</b> fiilleri ge- almaz: studieren → studiert; <b>be-, ver-, er-, ent-</b> ile başlayanlar da almaz: bezahlt, verstanden, erklärt.</li>
<li>Ayrılan fiilde ge- ortaya girer: an<b>ge</b>rufen, auf<b>ge</b>standen.</li></ul>`,
qs:[{q:"Ich ___ nach Hause gegangen.",o:["habe","bin","hat"],a:1},{q:"Er hat Deutsch ___. (studieren)",o:["gestudiert","studiert","studieren"],a:1},{q:"Wir haben die Rechnung ___. (bezahlen)",o:["gebezahlt","bezahlt","bezahlen"],a:1},{q:"Sie ist um sieben Uhr ___. (aufstehen)",o:["aufgestanden","gestanden auf","aufstanden"],a:0},{q:"Ich habe dich gestern ___. (anrufen)",o:["geanruft","angerufen","anrufen"],a:1},{q:"Wir sind nach Berlin ___. (fahren)",o:["gefahrt","gefahren","gefährt"],a:1}]}
);
