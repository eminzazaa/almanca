/* Wichtige Verben mit allen sechs Formen und Perfekt (er-Form) */
{
const PERF_OLD={sein:"ist gewesen",haben:"hat gehabt",heißen:"hat geheißen",kommen:"ist gekommen",wohnen:"hat gewohnt",sprechen:"hat gesprochen",lernen:"hat gelernt",studieren:"hat studiert",kaufen:"hat gekauft",brauchen:"hat gebraucht",essen:"hat gegessen",trinken:"hat getrunken",bezahlen:"hat bezahlt",nehmen:"hat genommen",kosten:"hat gekostet",gehen:"ist gegangen",machen:"hat gemacht",arbeiten:"hat gearbeitet",finden:"hat gefunden",sehen:"hat gesehen",fahren:"ist gefahren",schreiben:"hat geschrieben",suchen:"hat gesucht",verstehen:"hat verstanden",anrufen:"hat angerufen","sich bewerben":"hat sich beworben",anfangen:"hat angefangen",helfen:"hat geholfen",schicken:"hat geschickt",ausfüllen:"hat ausgefüllt"};
CARDS.forEach(c=>{if(c.kind==='verb'&&PERF_OLD[c.de])c.perf=PERF_OLD[c.de]});

const T="Wichtige Verben";
/* unregelmäßig */
V6(T,"geben","vermek","gebe|gibst|gibt|geben|gebt|geben","hat gegeben","Kannst du mir das Salz geben?","Tuzu bana verir misin?");
V6(T,"lesen","okumak","lese|liest|liest|lesen|lest|lesen","hat gelesen","Ich lese gern Bücher.","Kitap okumayı severim.");
V6(T,"laufen","koşmak, yürümek","laufe|läufst|läuft|laufen|lauft|laufen","ist gelaufen","Wir laufen zur Haltestelle.","Durağa yürüyoruz.");
V6(T,"schlafen","uyumak","schlafe|schläfst|schläft|schlafen|schlaft|schlafen","hat geschlafen","Ich schlafe acht Stunden.","Sekiz saat uyurum.");
V6(T,"wissen","bilmek (bilgi)","weiß|weißt|weiß|wissen|wisst|wissen","hat gewusst","Ich weiß es nicht.","Bilmiyorum.");
V6(T,"werden","olmak, -leşmek","werde|wirst|wird|werden|werdet|werden","ist geworden","Es wird kalt.","Hava soğuyor.");
V6(T,"tun","yapmak, etmek","tue|tust|tut|tun|tut|tun","hat getan","Das tut weh.","Bu acıtıyor.");
V6(T,"treffen","karşılaşmak, buluşmak","treffe|triffst|trifft|treffen|trefft|treffen","hat getroffen","Ich treffe morgen einen Freund.","Yarın bir arkadaşla buluşuyorum.");
V6(T,"vergessen","unutmak","vergesse|vergisst|vergisst|vergessen|vergesst|vergessen","hat vergessen","Ich habe mein Passwort vergessen.","Şifremi unuttum.");
V6(T,"einladen","davet etmek","lade ein|lädst ein|lädt ein|laden ein|ladet ein|laden ein","hat eingeladen","Ich lade dich zum Essen ein.","Seni yemeğe davet ediyorum.");
V6(T,"teilnehmen","katılmak","nehme teil|nimmst teil|nimmt teil|nehmen teil|nehmt teil|nehmen teil","hat teilgenommen","Er nimmt am Deutschkurs teil.","O Almanca kursuna katılıyor.");
V6(T,"abfahren","(araç) kalkmak","fahre ab|fährst ab|fährt ab|fahren ab|fahrt ab|fahren ab","ist abgefahren","Der Zug fährt um acht Uhr ab.","Tren saat sekizde kalkıyor.");
V6(T,"herunterladen","indirmek (dosya)","lade herunter|lädst herunter|lädt herunter|laden herunter|ladet herunter|laden herunter","hat heruntergeladen","Ich lade die Datei herunter.","Dosyayı indiriyorum.");
V6(T,"empfehlen","tavsiye etmek","empfehle|empfiehlst|empfiehlt|empfehlen|empfehlt|empfehlen","hat empfohlen","Was können Sie empfehlen?","Ne tavsiye edersiniz?");
V6(T,"messen","ölçmek","messe|misst|misst|messen|messt|messen","hat gemessen","Wir messen die Temperatur.","Sıcaklığı ölçüyoruz.");
V6(T,"gefallen","hoşuna gitmek (+Dativ)","gefalle|gefällst|gefällt|gefallen|gefallt|gefallen","hat gefallen","Das gefällt mir.","Bu hoşuma gidiyor.");
V6(T,"halten","tutmak; durmak","halte|hältst|hält|halten|haltet|halten","hat gehalten","Der Bus hält hier.","Otobüs burada duruyor.");
V6(T,"waschen","yıkamak","wasche|wäschst|wäscht|waschen|wascht|waschen","hat gewaschen","Ich wasche die Wäsche.","Çamaşırları yıkıyorum.");
V6(T,"tragen","taşımak; giymek","trage|trägst|trägt|tragen|tragt|tragen","hat getragen","Er trägt eine Jacke.","O ceket giyiyor.");
V6(T,"mögen","sevmek, hoşlanmak","mag|magst|mag|mögen|mögt|mögen","hat gemocht","Ich mag Tee.","Çayı severim.");
V6(T,"dürfen","izni olmak","darf|darfst|darf|dürfen|dürft|dürfen","hat gedurft","Darf ich hier sitzen?","Burada oturabilir miyim?");
V6(T,"sollen","-meli (tavsiye, görev)","soll|sollst|soll|sollen|sollt|sollen","hat gesollt","Du sollst mehr schlafen.","Daha çok uyumalısın.");
V6(T,"sich treffen","buluşmak","treffe mich|triffst dich|trifft sich|treffen uns|trefft euch|treffen sich","hat sich getroffen","Wir treffen uns um acht.","Saat sekizde buluşuyoruz.");

/* regelmäßige Präsensformen */
R(T,"fragen","sormak","hat gefragt","Darf ich dich etwas fragen?","Sana bir şey sorabilir miyim?");
R(T,"glauben","inanmak, sanmak","hat geglaubt","Ich glaube, er kommt später.","Sanırım daha sonra gelir.");
R(T,"hören","duymak, dinlemek","hat gehört","Ich höre gern Musik.","Müzik dinlemeyi severim.");
R(T,"kochen","pişirmek, yemek yapmak","hat gekocht","Heute koche ich Nudeln.","Bugün makarna pişiriyorum.");
R(T,"putzen","temizlemek","hat geputzt","Am Samstag putze ich die Wohnung.","Cumartesi evi temizliyorum.");
R(T,"zeigen","göstermek","hat gezeigt","Kannst du mir den Weg zeigen?","Bana yolu gösterebilir misin?");
R(T,"benutzen","kullanmak","hat benutzt","Ich benutze die U-Bahn.","Metroyu kullanıyorum.");
R(T,"bestellen","sipariş vermek","hat bestellt","Ich bestelle einen Tee.","Bir çay sipariş ediyorum.");
R(T,"besuchen","ziyaret etmek","hat besucht","Am Wochenende besuche ich Freunde.","Hafta sonu arkadaşlarımı ziyaret ediyorum.");
R(T,"erklären","açıklamak","hat erklärt","Der Lehrer erklärt die Grammatik.","Öğretmen dil bilgisini açıklıyor.");
R(T,"erzählen","anlatmak","hat erzählt","Sie erzählt von ihrer Reise.","O seyahatinden anlatıyor.");
R(T,"verkaufen","satmak","hat verkauft","Er verkauft sein Fahrrad.","O bisikletini satıyor.");
R(T,"öffnen","açmak","hat geöffnet","Bitte öffnen Sie das Fenster.","Lütfen pencereyi açın.");
R(T,"schließen","kapatmak","hat geschlossen","Das Geschäft schließt um acht Uhr.","Dükkân saat sekizde kapanıyor.");
R(T,"bleiben","kalmak","ist geblieben","Ich bleibe heute zu Hause.","Bugün evde kalıyorum.");
R(T,"bringen","getirmek","hat gebracht","Ich bringe dir einen Tee.","Sana bir çay getiriyorum.");
R(T,"denken","düşünmek","hat gedacht","Ich denke oft an meine Familie.","Sık sık ailemi düşünüyorum.");
R(T,"kennen","tanımak","hat gekannt","Kennst du diese Frau?","Bu kadını tanıyor musun?");
R(T,"liegen","(yatay) durmak, yatmak","hat gelegen","Das Buch liegt auf dem Tisch.","Kitap masanın üstünde duruyor.");
R(T,"sitzen","oturmak","hat gesessen","Wir sitzen im Park.","Parkta oturuyoruz.");
R(T,"stehen","(dik) durmak, ayakta olmak","hat gestanden","Das Fahrrad steht im Keller.","Bisiklet bodrumda duruyor.");
R(T,"beginnen","başlamak","hat begonnen","Der Kurs beginnt um neun Uhr.","Kurs saat dokuzda başlıyor.");
R(T,"verlieren","kaybetmek","hat verloren","Ich habe meinen Schlüssel verloren.","Anahtarımı kaybettim.");
R(T,"bekommen","almak, elde etmek","hat bekommen","Ich bekomme morgen ein Paket.","Yarın bir paket alacağım.");
R(T,"fliegen","uçmak","ist geflogen","Wir fliegen nach Istanbul.","İstanbul'a uçuyoruz.");
R(T,"schwimmen","yüzmek","ist geschwommen","Im Sommer schwimme ich gern.","Yazın yüzmeyi severim.");
R(T,"singen","şarkı söylemek","hat gesungen","Sie singt sehr gut.","O çok iyi şarkı söylüyor.");
R(T,"leben","yaşamak","hat gelebt","Meine Familie lebt in der Türkei.","Ailem Türkiye'de yaşıyor.");
R(T,"heiraten","evlenmek","hat geheiratet","Mein Bruder heiratet im Sommer.","Kardeşim yazın evleniyor.");
R(T,"reisen","seyahat etmek","ist gereist","Ich reise gern.","Seyahat etmeyi severim.");
R(T,"tanzen","dans etmek","hat getanzt","Wir tanzen auf der Party.","Partide dans ediyoruz.");
R(T,"spielen","oynamak, çalmak","hat gespielt","Die Kinder spielen im Park.","Çocuklar parkta oynuyor.");
R(T,"warten","beklemek","hat gewartet","Ich warte auf den Bus.","Otobüsü bekliyorum.");
R(T,"gehören","ait olmak (+Dativ)","hat gehört","Das Buch gehört mir.","Bu kitap bana ait.");
R(T,"vermissen","özlemek","hat vermisst","Ich vermisse meine Familie.","Ailemi özlüyorum.");
R(T,"wählen","seçmek","hat gewählt","Sie können zwischen drei Menüs wählen.","Üç menü arasından seçebilirsiniz.");
R(T,"unterschreiben","imzalamak","hat unterschrieben","Bitte unterschreiben Sie hier.","Lütfen buraya imza atın.");
R(T,"reparieren","tamir etmek","hat repariert","Er repariert das Fahrrad.","O bisikleti tamir ediyor.");

/* trennbare Verben */
R(T,"aufstehen","kalkmak (yataktan)","ist aufgestanden","Ich stehe um sieben Uhr auf.","Saat yedide kalkıyorum.",{pre:"auf"});
R(T,"mitbringen","yanında getirmek","hat mitgebracht","Ich bringe Kuchen mit.","Pasta getiriyorum.",{pre:"mit"});
R(T,"einkaufen","alışveriş yapmak","hat eingekauft","Ich kaufe im Supermarkt ein.","Marketten alışveriş yapıyorum.",{pre:"ein"});
R(T,"ankommen","varmak","ist angekommen","Der Zug kommt um zehn Uhr an.","Tren saat onda varıyor.",{pre:"an"});
R(T,"aussteigen","(araçtan) inmek","ist ausgestiegen","Ich steige an der nächsten Haltestelle aus.","Bir sonraki durakta iniyorum.",{pre:"aus"});
R(T,"einsteigen","(araca) binmek","ist eingestiegen","Wir steigen in den Bus ein.","Otobüse biniyoruz.",{pre:"ein"});
R(T,"umsteigen","aktarma yapmak","ist umgestiegen","Ich steige am Hauptbahnhof um.","Ana istasyonda aktarma yapıyorum.",{pre:"um"});
R(T,"zurückkommen","geri gelmek","ist zurückgekommen","Er kommt um sechs Uhr zurück.","O saat altıda geri geliyor.",{pre:"zurück"});
R(T,"abholen","almaya gitmek, teslim almak","hat abgeholt","Ich hole dich vom Bahnhof ab.","Seni istasyondan alıyorum.",{pre:"ab"});
R(T,"anmelden","kaydetmek, kayıt yaptırmak","hat angemeldet","Ich melde mich für den Kurs an.","Kursa kayıt yaptırıyorum.",{pre:"an"});
R(T,"absagen","iptal etmek","hat abgesagt","Sie sagt den Termin ab.","O randevuyu iptal ediyor.",{pre:"ab"});
R(T,"aufräumen","toplamak, düzenlemek","hat aufgeräumt","Ich räume das Zimmer auf.","Odayı topluyorum.",{pre:"auf"});
R(T,"anziehen","giymek","hat angezogen","Ich ziehe eine Jacke an.","Bir ceket giyiyorum.",{pre:"an"});
R(T,"aufmachen","açmak","hat aufgemacht","Kannst du bitte die Tür aufmachen?","Kapıyı açar mısın?",{pre:"auf"});
R(T,"umziehen","taşınmak","ist umgezogen","Wir ziehen nächsten Monat um.","Gelecek ay taşınıyoruz.",{pre:"um"});

/* reflexive Verben */
R(T,"sich freuen","sevinmek","hat gefreut","Ich freue mich auf das Wochenende.","Hafta sonunu dört gözle bekliyorum.");
R(T,"sich interessieren","ilgilenmek (für)","hat interessiert","Ich interessiere mich für Technik.","Teknikle ilgileniyorum.");
R(T,"sich entscheiden","karar vermek","hat entschieden","Ich entscheide mich für das Zimmer.","Odayı seçiyorum, ona karar veriyorum.");
R(T,"sich vorstellen","kendini tanıtmak","hat vorgestellt","Ich stelle mich kurz vor.","Kendimi kısaca tanıtıyorum.",{pre:"vor"});
R(T,"sich fühlen","hissetmek","hat gefühlt","Ich fühle mich heute nicht gut.","Bugün kendimi iyi hissetmiyorum.");
R(T,"sich erinnern","hatırlamak (an)","hat erinnert","Ich erinnere mich an den Tag.","O günü hatırlıyorum.");
R(T,"sich ausruhen","dinlenmek","hat ausgeruht","Nach der Arbeit ruhe ich mich aus.","İşten sonra dinleniyorum.",{pre:"aus"});
R(T,"sich beeilen","acele etmek","hat beeilt","Wir müssen uns beeilen.","Acele etmeliyiz.");
R(T,"sich setzen","oturmak (oturma hareketi)","hat gesetzt","Bitte setzen Sie sich.","Lütfen oturun.");
R(T,"sich anmelden","kayıt olmak","hat angemeldet","Ich melde mich online an.","İnternetten kayıt oluyorum.",{pre:"an"});
}
