/* B1 sınav pratiği (2026-11-19): Goethe-Zertifikat B1 Schreiben ve Sprechen biçiminde, kendi konularımızla.
   Biçim resmî Modellsatz'tan (Erwachsene): Schreiben Aufgabe 1 e-posta (samimi) circa 80 Wörter, 20 dk, 3 madde;
   Aufgabe 2 tartışma yazısı (görüş) circa 80 Wörter, 25 dk; Aufgabe 3 e-posta (resmî) circa 40 Wörter, 15 dk;
   Sprechen Teil 2 sunum 5 slayt (Folien) ~3 dk, Teil 3 geri bildirim + bir soru ~2 dk; hazırlık 15 dk.
   B1W: yazma görevleri {id, part, t, tr, sit, sitTr, post?, pts:[[de,tr]], model:[cümleler], gram}
   B1P: sunumlar {id, t, tr, folien:[[cümleler] x5], fb:[geri bildirim], q:[soru]}
   B1R: kalıp grupları {t, l:[[de,tr]]}  · Model cümleler dokunarak çevrilir ve seslendirilir. */
var B1W=[],B1P=[],B1R=[];
{
B1W.push(
/* ---------- Aufgabe 3: resmî e-posta, circa 40 Wörter ---------- */
{id:"w3_vorstellung",part:3,t:"Vorstellungsgespräch verschieben",tr:"Mülakatı ertelemek",
 sit:"Frau Schneider aus der Personalabteilung hat Sie zu einem Vorstellungsgespräch am Montag eingeladen. Sie sind aber krank. Schreiben Sie an Frau Schneider. Entschuldigen Sie sich höflich, erklären Sie den Grund und bitten Sie um einen neuen Termin.",
 sitTr:"İK'dan Frau Schneider seni pazartesi mülakata çağırdı ama hastasın. Kibarca özür dile, sebebi açıkla ve yeni bir tarih iste.",
 pts:[["sich entschuldigen","özür dile"],["den Grund nennen","sebebi söyle"],["um einen neuen Termin bitten","yeni tarih iste"]],
 model:["Sehr geehrte Frau Schneider,","vielen Dank für die Einladung zum Vorstellungsgespräch.","Leider kann ich am Montag nicht kommen, weil ich krank bin.","Das tut mir sehr leid.","Wäre ein Termin in der nächsten Woche möglich?","Mit freundlichen Grüßen","Emin Yilmaz"],
 gram:"Konjunktiv II: höfliche Bitten (hätte, wäre, würde, könnte)"},
{id:"w3_heizung",part:3,t:"Heizung kaputt",tr:"Kalorifer bozuk",
 sit:"In Ihrer Wohnung funktioniert die Heizung seit drei Tagen nicht. Schreiben Sie an Ihren Vermieter, Herrn Wagner. Beschreiben Sie das Problem und bitten Sie höflich um eine schnelle Reparatur.",
 sitTr:"Dairende kalorifer üç gündür çalışmıyor. Ev sahibin Herr Wagner'e yaz: sorunu anlat ve kibarca hızlı bir tamir iste.",
 pts:[["das Problem beschreiben","sorunu anlat"],["um eine Reparatur bitten","tamir iste"],["Zeiten nennen, wann Sie zu Hause sind","evde olduğun saatleri söyle"]],
 model:["Sehr geehrter Herr Wagner,","seit drei Tagen funktioniert die Heizung in meiner Wohnung nicht.","Es ist sehr kalt.","Könnten Sie bitte schnell einen Techniker schicken?","Ich bin jeden Tag ab 16 Uhr zu Hause.","Vielen Dank im Voraus.","Mit freundlichen Grüßen","Emin Yilmaz"],
 gram:"Konjunktiv II: höfliche Bitten (hätte, wäre, würde, könnte)"},
{id:"w3_kurs",part:3,t:"Informationen zum Deutschkurs",tr:"Almanca kursu hakkında bilgi",
 sit:"Sie möchten im Januar einen B1-Kurs an einer Sprachschule besuchen. Schreiben Sie an Frau Becker vom Kursbüro. Fragen Sie nach den Kurszeiten und dem Preis und ob es einen Einstufungstest gibt.",
 sitTr:"Ocakta bir dil okulunda B1 kursuna gitmek istiyorsun. Kurs bürosundan Frau Becker'e yaz: kurs saatlerini, fiyatı ve seviye tespit sınavı olup olmadığını sor.",
 pts:[["nach den Kurszeiten fragen","kurs saatlerini sor"],["nach dem Preis fragen","fiyatı sor"],["nach einem Einstufungstest fragen","seviye sınavını sor"]],
 model:["Sehr geehrte Frau Becker,","ich interessiere mich für einen B1-Kurs im Januar.","Könnten Sie mir bitte sagen, wann der Kurs stattfindet und wie viel er kostet?","Muss ich vorher einen Einstufungstest machen?","Vielen Dank für Ihre Antwort.","Mit freundlichen Grüßen","Emin Yilmaz"],
 gram:"Dolaylı sorular: Ich weiß nicht, wo ..."},

/* ---------- Aufgabe 1: samimi e-posta, circa 80 Wörter ---------- */
{id:"w1_wg",part:1,t:"Umzug in die neue WG",tr:"Yeni WG'ye taşınma",
 sit:"Sie sind letzte Woche in eine neue WG gezogen. Ihr Freund Tom konnte beim Umzug nicht helfen, weil er arbeiten musste. Schreiben Sie Tom eine E-Mail.",
 sitTr:"Geçen hafta yeni bir WG'ye taşındın. Arkadaşın Tom çalışmak zorunda olduğu için yardım edemedi. Tom'a bir e-posta yaz.",
 pts:[["Beschreiben Sie: Wie ist die neue Wohnung?","Anlat: Yeni daire nasıl?"],["Begründen Sie: Was gefällt Ihnen an Ihrem Zimmer besonders und warum?","Gerekçelendir: Odanda en çok neyi seviyorsun, neden?"],["Machen Sie einen Vorschlag für einen Besuch.","Bir ziyaret için öneri yap."]],
 model:["Lieber Tom,","wie geht es dir?","Ich wohne jetzt seit einer Woche in meiner neuen WG in Altona.","Die Wohnung ist hell und groß, und meine zwei Mitbewohner sind sehr nett.","Am besten gefällt mir mein Zimmer, weil es einen kleinen Balkon hat.","Dort trinke ich morgens meinen Kaffee und lerne Deutsch.","Schade, dass du beim Umzug nicht dabei warst, aber du musstest ja arbeiten.","Hast du am Samstag Zeit?","Dann kannst du mich besuchen und wir kochen zusammen.","Schreib mir bald!","Viele Grüße","Emin"],
 gram:"Nebensätze: weil, dass, wenn, ob, obwohl"},
{id:"w1_job",part:1,t:"Der neue Job",tr:"Yeni iş",
 sit:"Sie arbeiten seit zwei Wochen als Werkstudent in einer Firma. Ihre Freundin Anna hat Sie gefragt, wie es Ihnen dort gefällt. Schreiben Sie Anna eine E-Mail.",
 sitTr:"İki haftadır bir firmada Werkstudent olarak çalışıyorsun. Arkadaşın Anna orayı nasıl bulduğunu sordu. Anna'ya bir e-posta yaz.",
 pts:[["Beschreiben Sie: Wie war Ihr erster Arbeitstag?","Anlat: İlk iş günün nasıldı?"],["Begründen Sie: Welche Aufgabe macht Ihnen am meisten Spaß und warum?","Gerekçelendir: En çok hangi görevden keyif alıyorsun, neden?"],["Machen Sie einen Vorschlag für ein Treffen.","Buluşmak için öneri yap."]],
 model:["Liebe Anna,","vielen Dank für deine Nachricht!","Seit zwei Wochen arbeite ich jetzt als Werkstudent in einer Firma für Automatisierung.","Am ersten Tag war ich sehr nervös, aber mein Team war sofort freundlich und hat mir alles gezeigt.","Am meisten Spaß macht mir die Arbeit im Labor, weil ich dort Sensoren testen kann.","So lerne ich viel für mein Studium.","Leider habe ich jetzt weniger Zeit, aber ich möchte dich gern wiedersehen.","Wollen wir am Sonntag zusammen frühstücken?","Ich kenne ein schönes Café am Hafen.","Liebe Grüße","Emin"],
 gram:"Perfekt (geçmiş zaman, A2)"},
{id:"w1_ostsee",part:1,t:"Ausflug an die Ostsee",tr:"Baltık kıyısına gezi",
 sit:"Sie haben am Wochenende mit Freunden einen Ausflug an die Ostsee gemacht. Ihr Freund Murat wollte mitkommen, war aber krank. Schreiben Sie Murat eine E-Mail.",
 sitTr:"Hafta sonu arkadaşlarınla Baltık kıyısına gittin. Arkadaşın Murat da gelmek istiyordu ama hastaydı. Murat'a bir e-posta yaz.",
 pts:[["Beschreiben Sie: Wie war der Ausflug?","Anlat: Gezi nasıldı?"],["Begründen Sie: Was war für Sie das Schönste und warum?","Gerekçelendir: Senin için en güzel ne oldu, neden?"],["Machen Sie einen Vorschlag für einen gemeinsamen Ausflug.","Birlikte bir gezi için öneri yap."]],
 model:["Lieber Murat,","wie geht es dir?","Ich hoffe, du bist wieder gesund.","Am Samstag waren wir an der Ostsee in Travemünde.","Wir sind mit dem Zug gefahren und das Wetter war zum Glück sonnig.","Das Schönste war für mich der lange Spaziergang am Strand, weil ich das Meer sehr liebe.","Am Abend haben wir Fisch gegessen und viel gelacht.","Schade, dass du nicht dabei warst!","Wollen wir im nächsten Monat zusammen nach Lübeck fahren?","Ich freue mich auf deine Antwort.","Viele Grüße","Emin"],
 gram:"Perfekt ve Partizip II: düzensiz fiiller"},

/* ---------- Aufgabe 2: görüş yazısı, circa 80 Wörter ---------- */
{id:"w2_homeoffice",part:2,t:"Homeoffice oder Büro?",tr:"Evden mi, ofisten mi çalışmak?",
 sit:"Sie haben im Radio eine Sendung zum Thema „Homeoffice“ gehört. Im Online-Gästebuch der Sendung finden Sie folgende Meinung. Schreiben Sie nun Ihre Meinung zum Thema.",
 sitTr:"Radyoda \"evden çalışma\" üzerine bir program dinledin. Programın çevrimiçi ziyaretçi defterinde aşağıdaki görüşü buluyorsun. Konu hakkında kendi görüşünü yaz.",
 post:["Markus","Ich arbeite nur noch im Homeoffice. Ich spare Zeit und Geld, weil ich nicht mehr mit der Bahn fahren muss. Ins Büro gehe ich nie wieder!"],
 pts:[["Ihre Meinung","kendi görüşün"],["Vorteile und Nachteile","avantaj ve dezavantaj"],["eigene Erfahrung oder Beispiel","kendi deneyimin ya da örnek"]],
 model:["Ich verstehe Markus, denn im Homeoffice spart man wirklich viel Zeit.","Trotzdem finde ich, dass man nicht nur zu Hause arbeiten sollte.","Im Büro kann man direkt mit den Kollegen sprechen und Probleme schneller lösen.","Außerdem fühlen sich viele Menschen im Homeoffice allein.","Als Werkstudent lerne ich im Büro besonders viel, weil ich meine Kollegen jederzeit fragen kann.","Meiner Meinung nach ist eine Mischung am besten: zwei oder drei Tage im Büro und die anderen Tage zu Hause."],
 gram:"Hauptsatz-Verbindungen: und, oder, aber, denn, deshalb"},
{id:"w2_apps",part:2,t:"Deutsch lernen mit Apps",tr:"Uygulamalarla Almanca öğrenmek",
 sit:"Sie haben in einem Online-Magazin einen Artikel zum Thema „Sprachen lernen mit dem Handy“ gelesen. Im Kommentarbereich finden Sie folgende Meinung. Schreiben Sie nun Ihre Meinung zum Thema.",
 sitTr:"Bir çevrimiçi dergide \"telefonla dil öğrenmek\" üzerine bir yazı okudun. Yorumlar kısmında aşağıdaki görüşü buluyorsun. Konu hakkında kendi görüşünü yaz.",
 post:["Sandra","Sprachkurse sind viel zu teuer. Mit einer App kann man eine Sprache genauso gut lernen, und das kostet fast nichts."],
 pts:[["Ihre Meinung","kendi görüşün"],["Vorteile und Nachteile","avantaj ve dezavantaj"],["eigene Erfahrung oder Beispiel","kendi deneyimin ya da örnek"]],
 model:["Ich stimme Sandra nur teilweise zu.","Apps sind praktisch, weil man jeden Tag ein bisschen lernen kann, zum Beispiel in der U-Bahn.","Ich lerne auch jeden Tag Wörter mit dem Handy.","Aber mit einer App kann man das Sprechen nicht richtig üben.","In einem Kurs bekommt man Feedback von einem Lehrer und kann mit anderen Menschen diskutieren.","Deshalb finde ich, dass eine App einen Kurs nicht ersetzen kann.","Am besten ist es, beides zu kombinieren."],
 gram:"Bağlaçlar: tek tabloda"},
{id:"w2_nebenjob",part:2,t:"Nebenjob im Studium",tr:"Okurken yan iş",
 sit:"Sie haben im Fernsehen eine Diskussion zum Thema „Arbeiten neben dem Studium“ gesehen. Im Online-Gästebuch der Sendung finden Sie folgende Meinung. Schreiben Sie nun Ihre Meinung zum Thema.",
 sitTr:"Televizyonda \"okurken çalışmak\" üzerine bir tartışma izledin. Programın çevrimiçi ziyaretçi defterinde aşağıdaki görüşü buluyorsun. Konu hakkında kendi görüşünü yaz.",
 post:["Petra","Studenten sollten nur studieren. Ein Job neben dem Studium ist zu viel, und dann werden die Noten schlecht."],
 pts:[["Ihre Meinung","kendi görüşün"],["Vorteile und Nachteile","avantaj ve dezavantaj"],["eigene Erfahrung oder Beispiel","kendi deneyimin ya da örnek"]],
 model:["Ich bin anderer Meinung als Petra.","Natürlich ist es anstrengend, wenn man neben dem Studium arbeitet.","Man hat weniger Freizeit und muss gut planen.","Aber ein Job hat auch viele Vorteile.","Man verdient Geld und sammelt Berufserfahrung, die später bei der Bewerbung hilft.","Außerdem lernt man, seine Zeit gut zu organisieren.","Ich suche zum Beispiel eine Stelle als Werkstudent, weil ich in der Praxis lernen möchte.","Wichtig ist nur, dass man nicht zu viele Stunden arbeitet."],
 gram:"Nebensätze: weil, dass, wenn, ob, obwohl"}
);

/* ---------- Sprechen Teil 2: 5 slaytlı sunum, Teil 3: geri bildirim + soru ---------- */
B1P.push(
{id:"p_nebenjob",t:"Arbeiten neben dem Studium",tr:"Okurken çalışmak",
 folien:[
  ["Ich möchte heute über das Thema „Arbeiten neben dem Studium“ sprechen.","Zuerst erzähle ich von meiner Situation, dann spreche ich über mein Heimatland und am Ende über Vor- und Nachteile."],
  ["Ich studiere Mechatronik in Hamburg und suche gerade eine Stelle als Werkstudent.","In der Türkei habe ich schon ein Praktikum gemacht und dabei sehr viel gelernt."],
  ["In der Türkei arbeiten nicht so viele Studenten neben dem Studium.","Oft helfen die Eltern mit Geld, oder man arbeitet nur in den Ferien, zum Beispiel in einem Café."],
  ["Ein Vorteil ist, dass man Geld verdient und Berufserfahrung sammelt.","Ein Nachteil ist, dass man weniger Zeit zum Lernen hat.","Ich finde, dass ein Job gut ist, wenn man nicht mehr als zwanzig Stunden pro Woche arbeitet."],
  ["Das war meine Präsentation.","Vielen Dank für Ihre Aufmerksamkeit.","Haben Sie noch Fragen?"]
 ],
 fb:["Ihre Präsentation hat mir gut gefallen.","Besonders interessant fand ich die Situation in der Türkei.","Das war für mich neu."],
 q:["Wie viele Stunden pro Woche möchten Sie als Werkstudent arbeiten?","Was machen Sie, wenn Sie in der Prüfungszeit viel lernen müssen?"]},
{id:"p_wohnen",t:"Wohnen in der Stadt oder auf dem Land",tr:"Şehirde mi, kırsalda mı yaşamak?",
 folien:[
  ["Mein Thema heute ist „Wohnen in der Stadt oder auf dem Land“.","Ich erzähle zuerst von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und sage meine Meinung."],
  ["Ich wohne in Hamburg in einer WG.","Die Miete ist hoch, aber ich bin in zwanzig Minuten an der Uni."],
  ["In der Türkei ziehen viele junge Leute in große Städte wie Istanbul oder Ankara, weil es dort mehr Arbeit gibt.","Auf dem Land wohnen oft nur noch die älteren Menschen."],
  ["In der Stadt gibt es viele Angebote, zum Beispiel Kinos, Restaurants und einen guten Nahverkehr.","Auf dem Land ist es ruhiger und die Wohnungen sind billiger.","Ich finde, für Studenten ist die Stadt besser, aber mit Familie würde ich lieber auf dem Land leben."],
  ["Damit bin ich am Ende meiner Präsentation.","Danke fürs Zuhören."]
 ],
 fb:["Vielen Dank für die Präsentation.","Ich fand gut, dass Sie viele Beispiele genannt haben."],
 q:["Wo möchten Sie in zehn Jahren wohnen?","Ist es in Hamburg schwer, eine Wohnung zu finden?"]},
{id:"p_online",t:"Online einkaufen",tr:"İnternetten alışveriş",
 folien:[
  ["Ich spreche heute über das Thema „Online einkaufen“.","Meine Präsentation hat vier Teile: meine Erfahrung, die Situation in meinem Heimatland, Vor- und Nachteile und ein kurzes Fazit."],
  ["Ich kaufe vor allem Elektronik und Bücher im Internet.","Letzten Monat habe ich Kopfhörer bestellt, aber sie waren kaputt und ich musste sie zurückschicken."],
  ["In der Türkei kaufen sehr viele Menschen online ein, auch Lebensmittel.","Die Lieferung ist oft sehr schnell, manchmal schon am selben Tag."],
  ["Ein großer Vorteil ist, dass man Zeit spart und Preise leicht vergleichen kann.","Ein Nachteil ist, dass man die Produkte vorher nicht anfassen kann.","Außerdem gibt es viel Verpackungsmüll.","Ich kaufe Kleidung lieber im Geschäft, weil ich sie anprobieren möchte."],
  ["Das war's von meiner Seite.","Vielen Dank, dass Sie zugehört haben."]
 ],
 fb:["Das Thema finde ich sehr wichtig.","Ihr Beispiel mit den Kopfhörern war interessant."],
 q:["Was kaufen Sie nie im Internet?","Haben Sie schon einmal ein Problem mit einer Lieferung gehabt?"]}
);

/* ---------- Kalıplar ---------- */
B1R.push(
{t:"E-posta: samimi (Aufgabe 1)",l:[["Lieber Tom, / Liebe Anna,","Sevgili Tom, / Sevgili Anna,"],["Wie geht es dir?","Nasılsın?"],["Vielen Dank für deine Nachricht!","Mesajın için çok teşekkürler!"],["Schade, dass du nicht dabei warst.","Orada olmaman yazık oldu."],["Hast du am Samstag Zeit?","Cumartesi vaktin var mı?"],["Schreib mir bald!","Yakında yaz!"],["Viele Grüße / Liebe Grüße","Selamlar / Sevgiler"]]},
{t:"E-posta: resmî (Aufgabe 3)",l:[["Sehr geehrte Frau Schneider,","Sayın Bayan Schneider,"],["Sehr geehrter Herr Wagner,","Sayın Bay Wagner,"],["Sehr geehrte Damen und Herren,","Sayın ilgili, (ismi bilmiyorsan)"],["Leider kann ich am Montag nicht kommen, weil …","Maalesef pazartesi gelemiyorum, çünkü …"],["Das tut mir sehr leid.","Çok üzgünüm."],["Könnten Sie mir bitte …?","Bana lütfen … -ebilir misiniz?"],["Vielen Dank im Voraus.","Şimdiden çok teşekkürler."],["Mit freundlichen Grüßen","Saygılarımla"]]},
{t:"Görüş bildirmek (Aufgabe 2)",l:[["Meiner Meinung nach …","Bence …"],["Ich finde, dass …","… olduğunu düşünüyorum."],["Ich stimme … zu.","…'ya katılıyorum."],["Ich bin anderer Meinung als …","…'dan farklı düşünüyorum."],["Einerseits …, andererseits …","Bir yandan …, öte yandan …"],["Ein Vorteil ist, dass …","Bir avantajı, … olması."],["Ein Nachteil ist, dass …","Bir dezavantajı, … olması."],["Zum Beispiel …","Örneğin …"],["Deshalb finde ich, dass …","Bu yüzden … düşünüyorum."]]},
{t:"Birlikte planlamak (Sprechen Teil 1)",l:[["Wie wäre es mit …?","… ne dersin?"],["Ich schlage vor, dass …","…'yi öneriyorum."],["Wir könnten …","…-ebiliriz."],["Was meinst du?","Ne dersin?"],["Gute Idee!","İyi fikir!"],["Einverstanden.","Anlaştık."],["Das ist eine gute Lösung.","Bu iyi bir çözüm."],["Das geht leider nicht, weil …","Maalesef olmaz, çünkü …"],["Vielleicht lieber …?","Belki … daha iyi?"],["Ich kümmere mich um …","… ile ben ilgilenirim."],["Also, dann machen wir es so: …","Tamam, o zaman şöyle yapalım: …"]]},
{t:"Sunum (Sprechen Teil 2)",l:[["Ich möchte heute über das Thema … sprechen.","Bugün … konusu hakkında konuşmak istiyorum."],["Zuerst …, dann …, am Ende …","Önce …, sonra …, sonunda …"],["Ich habe selbst erlebt, dass …","Bizzat … yaşadım."],["In meinem Heimatland …","Benim ülkemde …"],["Ein Vorteil ist, dass …","Bir avantajı, … olması."],["Ein Nachteil ist, dass …","Bir dezavantajı, … olması."],["Ich finde, dass …","… olduğunu düşünüyorum."],["Das war meine Präsentation.","Sunumum bu kadardı."],["Vielen Dank für Ihre Aufmerksamkeit.","İlginiz için çok teşekkürler."]]},
{t:"Geri bildirim ve soru (Sprechen Teil 3)",l:[["Ihre Präsentation hat mir gut gefallen.","Sunumunuz çok hoşuma gitti."],["Besonders interessant fand ich …","Özellikle … ilginç buldum."],["Das war für mich neu.","Bu benim için yeniydi."],["Ich habe eine Frage: …","Bir sorum var: …"],["Danke für die Frage.","Soru için teşekkürler."],["Das ist eine gute Frage.","Bu iyi bir soru."]]}
);
}
