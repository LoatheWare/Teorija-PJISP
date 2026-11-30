const POGLAVLJA=["Algoritmi i dijagrami toka", "Brojni sistemi", "Linux terminal", "Bitovi i operatori", "Stabla i hip", "Liste", "Stek, red i dek", "Dinamička memorija i datoteke", "Strukture podataka i tipovi", "Pokazivači", "Osnove jezika C"];
const PITANJA=[
{
"c": 0,
"q": "Šta je algoritam?",
"o": [
"opis obrade podataka u kom su precizirane operacije od kojih se obrada sastoji i redosled njihovog obavljanja",
"postupak izražen u programskom jeziku",
"postupak pravljenja programa"
],
"e": "Algoritam je opis obrade podataka sa preciziranim operacijama i redosledom njihovog izvršavanja."
},
{
"c": 10,
"q": "Kako se naziva opis obrade podataka u kome su precizirane operacije od kojih se obrada sastoji i redosled njihovog obavljanja?",
"o": [
"algoritam",
"izvršilac",
"programiranje",
"programski jezik"
],
"e": "Algoritam je opis obrade podataka sa preciziranim operacijama i redosledom njihovog izvršavanja."
},
{
"c": 0,
"q": "Izvršilac algoritma može biti:",
"o": [
"isključivo čovek",
"isključivo računar",
"oba ponuđena"
],
"e": "Algoritam može izvršavati i čovek i računar."
},
{
"c": 0,
"q": "Kako se naziva algoritam izražen u programskom jeziku?",
"o": [
"program",
"izvršilac",
"programiranje",
"programski jezik",
"binarni kod",
"proces"
],
"e": "Algoritam zapisan u programskom jeziku je program, a njegova izrada je programiranje."
},
{
"c": 0,
"q": "Skup svih algoritama je:",
"o": [
"prebrojiv",
"neprebrojiv",
"kontinualan",
"konačan"
],
"e": "Algoritama ima beskonačno mnogo, ali se mogu poređati u niz — skup je prebrojiv."
},
{
"c": 10,
"q": "Ako su dva algoritma funkcionalno ekvivalentni, tada im se poklapaju i:",
"o": [
"kodeksi",
"algoritamski sistemi",
"algoritamska teza"
],
"e": "Po skripti, funkcionalno ekvivalentnim algoritmima poklapaju se kodeksi."
},
{
"c": 0,
"q": "U sintetičkoj definiciji algoritma, algoritam je uređena četvorka (X, Y, G, Z). Šta predstavlja G?",
"o": [
"alfabetski operator",
"ulazni alfabet",
"izlazni alfabet",
"kodeks"
],
"e": "G je alfabetski operator koji ulaz preslikava u izlaz."
},
{
"c": 0,
"q": "Element dijagrama toka sa jednom ulaznom i jednom izlaznom linijom u kome se obavlja obrada ili prenos podataka naziva se:",
"o": [
"proces",
"predikat",
"kolektor"
],
"e": "Proces ima jednu ulaznu i jednu izlaznu liniju i obavlja obradu; predikat ima dva izlaza, a kolektor dva ulaza."
},
{
"c": 1,
"q": "Koja je osnova binarnog brojnog sistema?",
"o": [
"2",
"4",
"6",
"8",
"10",
"16",
"{0, 1}",
"{0, 1, 2, 3, 4, 5, 6, 7}",
"{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F}"
],
"e": "Binarni sistem ima samo cifre 0 i 1, pa mu je osnova 2."
},
{
"c": 1,
"q": "Koja je osnova oktalnog brojnog sistema?",
"o": [
"8",
"2",
"4",
"6",
"10",
"16",
"{0, 1}",
"{0, 1, 2, 3, 4, 5, 6, 7}",
"{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F}"
],
"e": "Oktalni sistem ima cifre 0–7, pa mu je osnova 8."
},
{
"c": 1,
"q": "Koja je osnova heksadecimalnog brojnog sistema?",
"o": [
"16",
"2",
"4",
"6",
"8",
"10",
"{0, 1}",
"{0, 1, 2, 3, 4, 5, 6, 7}",
"{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F}"
],
"e": "Heksadecimalni sistem ima 16 simbola: 0–9 i A–F, pa mu je osnova 16."
},
{
"c": 1,
"q": "Koje su cifre binarnog brojnog sistema?",
"o": [
"{0, 1}",
"2",
"4",
"6",
"8",
"10",
"16",
"{0, 1, 2, 3, 4, 5, 6, 7}",
"{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F}"
],
"e": "Binarni sistem ima samo cifre 0 i 1, pa mu je osnova 2."
},
{
"c": 1,
"q": "Koje su cifre oktalnog brojnog sistema?",
"o": [
"{0, 1, 2, 3, 4, 5, 6, 7}",
"2",
"4",
"6",
"8",
"10",
"16",
"{0, 1}",
"{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F}"
],
"e": "Oktalni sistem ima cifre 0–7, pa mu je osnova 8."
},
{
"c": 1,
"q": "Koje su cifre heksadecimalnog brojnog sistema?",
"o": [
"{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F}",
"2",
"4",
"6",
"8",
"10",
"16",
"{0, 1}",
"{0, 1, 2, 3, 4, 5, 6, 7}"
],
"e": "Heksadecimalni sistem ima 16 simbola: 0–9 i A–F, pa mu je osnova 16."
},
{
"c": 10,
"q": "Parametri funkcije su:",
"o": [
"lokalne promenljive",
"globalne promenljive",
"nisu promenljive",
"neinicijalizovane lokalne promenljive",
"neinicijalizovane globalne promenljive"
],
"e": "Parametri funkcije su lokalne promenljive i važe samo u toj funkciji."
},
{
"c": 10,
"q": "Oblast važenja parametra funkcije je:",
"o": [
"funkcija",
"oblast važenja parametra nije ograničena",
"zaglavlje funkcije",
"celokupna datoteka izvornog koda"
],
"e": "Parametri funkcije su lokalne promenljive i važe samo u toj funkciji."
},
{
"c": 2,
"q": "Listanje sadržaja direktorijuma u Linux terminalu vrši se upotrebom komande:",
"o": [
"ls",
"cd",
"mkdir"
],
"e": "ls (list) ispisuje sadržaj direktorijuma."
},
{
"c": 2,
"q": "Promena direktorijuma u Linux terminalu vrši se upotrebom komande:",
"o": [
"cd",
"dir",
"ls",
"mkdir"
],
"e": "cd (change directory) menja tekući direktorijum."
},
{
"c": 2,
"q": "Prelazak u roditeljski direktorijum u Linux terminalu vrši se upotrebom komande:",
"o": [
"cd ..",
"cd",
"cd .",
"cd ./",
"cd ~",
"dir ~",
"ls .",
"mkdir .."
],
"e": "Dve tačke (..) označavaju roditeljski direktorijum."
},
{
"c": 2,
"q": "Kompajliranje u Linux terminalu vrši se upotrebom komande:",
"o": [
"gcc -o zadatak zadatak.c",
"gcc -o zadatak zadatak",
"gcc -o zadatak.c zadatak",
"gcc -o zadatak.c zadatak.c"
],
"e": "Sintaksa je gcc -o ime_izlaza izvor.c — iza -o ide ime izvršne datoteke."
},
{
"c": 2,
"q": "Kompajliranje, sa uključivanjem matematičke biblioteke, u Linux terminalu vrši se upotrebom komande:",
"o": [
"gcc -o zadatak zadatak.c -lm",
"gcc -o zadatak zadatak.c",
"gcc -o zadatak.c zadatak",
"gcc -o zadatak.c zadatak -lm"
],
"e": "Opcija -o zadaje ime izlazne datoteke, a -lm povezuje matematičku biblioteku."
},
{
"c": 2,
"q": "U Linux terminalu, nakon poziva komande gcc zadatak.c, dobijena izvršna datoteka pokreće se komandom:",
"o": [
"./a.out",
"a.out",
"zadatak",
"/zadatak",
"./zadatak",
"./zadatak.c"
],
"e": "Bez opcije -o izvršna datoteka se zove a.out, a pokreće se sa ./a.out (./ je tekući direktorijum)."
},
{
"c": 2,
"q": "U Linux terminalu, nakon poziva komande gcc -o zadatak zadatak.c, dobijena izvršna datoteka pokreće se komandom:",
"o": [
"./zadatak",
"a.out",
"./a.out",
"zadatak",
"/zadatak",
"./zadatak.c"
],
"e": "Izlaz je nazvan zadatak, pa se pokreće sa ./zadatak."
},
{
"c": 10,
"q": "Kako se može uneti prvih 8 vrednosti niza realnih brojeva a?",
"o": [
"for(i=0;i<8;i++) scanf(\"%f\",&a[i]);",
"for(i=0;i<8;i++) scanf(\"%f\",a[i]);",
"for(i=0;i<9;i++) scanf(\"%f\",a[i]);",
"for(i=0;i<9;i++) scanf(\"%f\",&a[i]);"
],
"e": "scanf traži adresu, zato &a[i]; osam elemenata su indeksi 0–7, pa je uslov i<8."
},
{
"c": 9,
"q": "Da li je NULL pokazivač isto što i neinicijalizovani pokazivač?",
"o": [
"ne",
"da"
],
"e": "NULL je definisana vrednost (ne pokazuje ni na šta), a neinicijalizovani pokazivač ima nepoznatu vrednost."
},
{
"c": 9,
"q": "Unarni operator referenciranja &:",
"o": [
"vraća adresu promenljive",
"omogućuje posredan pristup nekom podatku putem njegove memorijske adrese",
"vraća sadržaj pokazivačke promenljive"
],
"e": "Operator & vraća adresu promenljive."
},
{
"c": 9,
"q": "Unarni operator dereferenciranja *:",
"o": [
"omogućuje posredan pristup nekom podatku putem njegove memorijske adrese",
"vraća adresu promenljive",
"vraća sadržaj pokazivačke promenljive"
],
"e": "Operator * omogućuje pristup podatku preko njegove adrese."
},
{
"c": 9,
"q": "Pokazivač tipa void * može da predstavlja:",
"o": [
"adresu bilo kog objekta",
"vrednost bilo kog objekta",
"tip bilo kog objekta"
],
"e": "void * čuva samo adresu, bez tipa podatka; za pristup podatku mora se kastovati."
},
{
"c": 9,
"q": "Ograničeni pokazivač dobija se primenom kvalifikatora:",
"o": [
"restrict",
"extern",
"const",
"inline"
],
"e": "Kvalifikator restrict: objektu se tokom života pokazivača pristupa (ili ga menja) samo preko tog pokazivača."
},
{
"c": 9,
"q": "Između ograničenog pokazivača i objekta na koji on pokazuje postoji sledeća veza:",
"o": [
"tokom životnog veka pokazivača, objekat se može menjati ili mu se može pristupati samo putem tog pokazivača",
"tokom životnog veka pokazivača, objekat se ne može menjati",
"tokom životnog veka objekta, pokazivač se ne može menjati"
],
"e": "Kvalifikator restrict: objektu se tokom života pokazivača pristupa (ili ga menja) samo preko tog pokazivača."
},
{
"c": 6,
"q": "Promenljivi pokazivač na promenljive podatke se deklariše sa:",
"o": [
"tip *p",
"tip *const p",
"const tip *p",
"const tip *const p"
],
"e": "Čitaj zdesna nalevo: const ispred * štiti podatke, a const iza * štiti sam pokazivač."
},
{
"c": 6,
"q": "Nepromenljivi pokazivač na promenljive podatke se deklariše sa:",
"o": [
"tip *const p",
"tip *p",
"const tip *p",
"const tip *const p"
],
"e": "Čitaj zdesna nalevo: const ispred * štiti podatke, a const iza * štiti sam pokazivač."
},
{
"c": 6,
"q": "Promenljivi pokazivač na nepromenljive podatke se deklariše sa:",
"o": [
"const tip *p",
"tip *p",
"tip *const p",
"const tip *const p"
],
"e": "Čitaj zdesna nalevo: const ispred * štiti podatke, a const iza * štiti sam pokazivač."
},
{
"c": 6,
"q": "Nepromenljivi pokazivač na nepromenljive podatke se deklariše sa:",
"o": [
"const tip *const p",
"tip *p",
"tip *const p",
"const tip *p"
],
"e": "Čitaj zdesna nalevo: const ispred * štiti podatke, a const iza * štiti sam pokazivač."
},
{
"c": 9,
"q": "Pokazivač p iz izraza tip *p je:",
"o": [
"promenljivi pokazivač na promenljive podatke",
"nepromenljivi pokazivač na promenljive podatke",
"promenljivi pokazivač na nepromenljive podatke",
"nepromenljivi pokazivač na nepromenljive podatke"
],
"e": "Čitaj zdesna nalevo: const ispred * štiti podatke, a const iza * štiti sam pokazivač."
},
{
"c": 9,
"q": "Pokazivač p iz izraza tip *const p je:",
"o": [
"nepromenljivi pokazivač na promenljive podatke",
"promenljivi pokazivač na promenljive podatke",
"promenljivi pokazivač na nepromenljive podatke",
"nepromenljivi pokazivač na nepromenljive podatke"
],
"e": "Čitaj zdesna nalevo: const ispred * štiti podatke, a const iza * štiti sam pokazivač."
},
{
"c": 9,
"q": "Pokazivač p iz izraza const tip *p je:",
"o": [
"promenljivi pokazivač na nepromenljive podatke",
"promenljivi pokazivač na promenljive podatke",
"nepromenljivi pokazivač na promenljive podatke",
"nepromenljivi pokazivač na nepromenljive podatke"
],
"e": "Čitaj zdesna nalevo: const ispred * štiti podatke, a const iza * štiti sam pokazivač."
},
{
"c": 9,
"q": "Pokazivač p iz izraza const tip *const p je:",
"o": [
"nepromenljivi pokazivač na nepromenljive podatke",
"promenljivi pokazivač na promenljive podatke",
"nepromenljivi pokazivač na promenljive podatke",
"promenljivi pokazivač na nepromenljive podatke"
],
"e": "Čitaj zdesna nalevo: const ispred * štiti podatke, a const iza * štiti sam pokazivač."
},
{
"c": 9,
"q": "Kako se pravilno uvezuje pokazivač pi na promenljivu i?",
"o": [
"pi = &i;",
"pi = i;",
"*pi = i;",
"*pi = &i;"
],
"e": "Pokazivaču se dodeljuje adresa promenljive: pi = &i;"
},
{
"c": 9,
"q": "U programskom jeziku C dozvoljeno je dodavanje proizvoljne celobrojne vrednosti na postojeću vrednost pokazivača.",
"o": [
"tačno",
"netačno",
"dozvoljena je isključivo upotreba operatora inkrementatora i dekrementatora"
],
"e": "Pokazivaču se može dodati bilo koji ceo broj (p+n); pomeraj je u jedinicama veličine pokazivanog tipa."
},
{
"c": 10,
"q": "Šta od navedenog ne može da bude naziv promenljive u programskom jeziku C?",
"o": [
"1brojac",
"_123456",
"JakoDugackiNazivPromenljive",
"jako_dugacak_naziv_promenljive"
],
"e": "Identifikator ne sme početi cifrom, sadržati '-' niti biti ključna reč; C razlikuje velika i mala slova, pa je Break dozvoljeno."
},
{
"c": 10,
"q": "Šta od navedenog može da bude naziv promenljive u programskom jeziku C?",
"o": [
"Break",
"goto",
"continue",
"2drugi_op",
"prvi-op"
],
"e": "Identifikator ne sme početi cifrom, sadržati '-' niti biti ključna reč; C razlikuje velika i mala slova, pa je Break dozvoljeno."
},
{
"c": 10,
"q": "Šta od navedenog može da bude naziv promenljive u programskom jeziku C?",
"o": [
"prvi_op",
"break",
"goto",
"continue",
"2drugi_op"
],
"e": "Identifikator ne sme početi cifrom, sadržati '-' niti biti ključna reč; C razlikuje velika i mala slova, pa je Break dozvoljeno."
},
{
"c": 10,
"q": "Šta od navedenog može da bude naziv promenljive u programskom jeziku C?",
"o": [
"arm64",
"goto",
"continue",
"2drugi_op",
"Break"
],
"e": "Identifikator ne sme početi cifrom, sadržati '-' niti biti ključna reč; C razlikuje velika i mala slova, pa je Break dozvoljeno."
},
{
"c": 10,
"q": "Kako se pravilno ispisuje promenljiva dužine osam bita, u decimalnom formatu:",
"o": [
"printf(\"%d\", promenljiva);",
"printf(\"%b\", promenljiva);",
"printf(\"%c\", promenljiva);",
"printf(\"%c\", &promenljiva);",
"printf(\"%d\", &promenljiva);",
"scanf(\"%b\",   promenljiva);",
"scanf(\"%c\", promenljiva);",
"scanf(\"%c\", &promenljiva);",
"scanf(\"%d\", promenljiva);",
"scanf(\"%d\", &promenljiva);"
],
"e": "%d je decimalni, a %c ASCII format; scanf traži adresu (&), printf vrednost."
},
{
"c": 10,
"q": "Kako se pravilno ispisuje promenljiva dužine jedan bajt, u ASCII formatu:",
"o": [
"printf(\"%c\", promenljiva);",
"printf(\"%b\", promenljiva);",
"printf(\"%c\", &promenljiva);",
"printf(\"%d\", promenljiva);",
"printf(\"%d\", &promenljiva);",
"scanf(\"%b\", promenljiva);",
"scanf(\"%c\", promenljiva);",
"scanf(\"%c\", &promenljiva);",
"scanf(\"%d\", promenljiva);",
"scanf(\"%d\", &promenljiva);"
],
"e": "%d je decimalni, a %c ASCII format; scanf traži adresu (&), printf vrednost."
},
{
"c": 10,
"q": "Kako se pravilno učitava promenljiva dužine jedan bajt, u decimalnom formatu:",
"o": [
"scanf(\"%d\", &promenljiva);",
"printf(\"%b\", promenljiva);",
"printf(\"%c\", promenljiva);",
"printf(\"%c\", &promenljiva);",
"printf(\"%d\", promenljiva);",
"printf(\"%d\", &promenljiva);",
"scanf(\"%b\", promenljiva);",
"scanf(\"%c\", promenljiva);",
"scanf(\"%c\", &promenljiva);",
"scanf(\"%d\", promenljiva);"
],
"e": "%d je decimalni, a %c ASCII format; scanf traži adresu (&), printf vrednost."
},
{
"c": 10,
"q": "Kako se pravilno učitava promenljiva dužine osam bita, u ASCII formatu:",
"o": [
"scanf(\"%c\", &promenljiva);",
"printf(\"%b\", promenljiva);",
"printf(\"%c\", promenljiva);",
"printf(\"%c\", &promenljiva);",
"printf(\"%d\", promenljiva);",
"printf(\"%d\", &promenljiva);",
"scanf(\"%b\",   promenljiva);",
"scanf(\"%c\",   promenljiva);",
"scanf(\"%d\", promenljiva);",
"scanf(\"%d\", &promenljiva);"
],
"e": "%d je decimalni, a %c ASCII format; scanf traži adresu (&), printf vrednost."
},
{
"c": 10,
"q": "Kako se pravilno učitava celobrojna promenljiva n:",
"o": [
"scanf(\"%d\", &n);",
"scanf(\"%d\", n);",
"scanf(\"%d\", %n);",
"scanf(\"%f\", &n);",
"scanf(\"%n\");",
"scanf(\"d\", &n);",
"scanf(n);",
"scanf(&n);"
],
"e": "scanf(\"%d\", &n); — %d za int i adresa promenljive."
},
{
"c": 10,
"q": "Kako se pravilno ispisuje promenljiva tipa double:",
"o": [
"printf(\"%lf\",   celzijusi);",
"printf(\"%.2\", celzijusi);",
"printf(\"%.2\", &celzijusi);",
"printf(\"%d\",    celzijusi);",
"printf(\"%d\", &celzijusi);",
"printf(\"%lf\", &celzijusi);"
],
"e": "Za double se koristi %lf, a printf prima vrednost bez &."
},
{
"c": 10,
"q": "Data je reč \"0123456789\", najmanji string u koji se ona može upisati u celosti je:",
"o": [
"char str[11]",
"char str[9]",
"char str[10]"
],
"e": "String od n znakova zahteva n+1 bajt zbog završne nule '\\0'."
},
{
"c": 10,
"q": "Data je reč \"012346789\", najmanji string u koji se ona može upisati u celosti je:",
"o": [
"char str[10]",
"char str[9]",
"char str[11]"
],
"e": "String od n znakova zahteva n+1 bajt zbog završne nule '\\0'."
},
{
"c": 10,
"q": "Data je reč \"123456789\", najmanji string u koji se ona može upisati u celosti je:",
"o": [
"char str[10]",
"char str[9]",
"char str[11]"
],
"e": "String od n znakova zahteva n+1 bajt zbog završne nule '\\0'."
},
{
"c": 10,
"q": "Data je reč \"12346789\", najmanji string u koji se ona može upisati u celosti je:",
"o": [
"char str[9]",
"char str[10]",
"char str[11]"
],
"e": "String od n znakova zahteva n+1 bajt zbog završne nule '\\0'."
},
{
"c": 10,
"q": "Najmanji string u koji se podatak \"\" može upisati u celosti je:",
"o": [
"char str[1]",
"char str[0]",
"char str[2]"
],
"e": "String od n znakova zahteva n+1 bajt zbog završne nule '\\0'."
},
{
"c": 10,
"q": "Kako se sledeći string može ispisati u celosti na standardni izlaz:\nchar str[] = \"Primer prvog stringa\";",
"o": [
"sa oba ponuđena",
"isključivo sa printf(\"%s\", str);",
"isključivo sa puts(str);"
],
"e": "puts ispisuje ceo string; gets učitava celu liniju s razmacima, a scanf(\"%s\") staje na prvom razmaku."
},
{
"c": 10,
"q": "Kako se sledeći string može ispisati u celosti na standardni izlaz:\nchar str[] = \"Primer prvog stringa\";",
"o": [
"isključivo sa puts(str);",
"isključivo sa gets(str);",
"sa oba ponuđena"
],
"e": "puts ispisuje ceo string; gets učitava celu liniju s razmacima, a scanf(\"%s\") staje na prvom razmaku."
},
{
"c": 10,
"q": "Kako se sledeći string može učitati u celosti sa standardnog ulaza:\nchar str[] = \"Primer prvog stringa\";",
"o": [
"isključivo sa gets(str);",
"isključivo sa scanf(\"%s\", str);",
"sa oba ponuđena"
],
"e": "puts ispisuje ceo string; gets učitava celu liniju s razmacima, a scanf(\"%s\") staje na prvom razmaku."
},
{
"c": 10,
"q": "Kako se sledeći string može učitati u celosti sa standardnog ulaza:\nchar str[] = \"Primer_prvog_stringa\";",
"o": [
"sa oba ponuđena",
"isključivo sa gets(str);",
"isključivo sa scanf(\"%s\", str);"
],
"e": "puts ispisuje ceo string; gets učitava celu liniju s razmacima, a scanf(\"%s\") staje na prvom razmaku."
},
{
"c": 10,
"q": "Nakon poziva funkcije strcmp(str1, str2) dobili smo povratnu vrednost 0, što nam govori da:",
"o": [
"su str1 i str2 istog sadržaja",
"su str1 i str2 različiti",
"je str1 manji od str2",
"je str2 manji od str1",
"smo uspešno kopirali vrednost stringa str2 u str1",
"smo uspešno kopirali vrednost stringa str1 u str2"
],
"e": "strcmp vraća 0 kad su stringovi istog sadržaja, a različito od 0 kad se razlikuju."
},
{
"c": 10,
"q": "Nakon poziva funkcije strcmp(str1, str2) dobili smo povratnu vrednost 1, što nam govori da:",
"o": [
"su str1 i str2 različiti",
"su str1 i str2 istog sadržaja",
"smo uspešno kopirali vrednost stringa str2 u str1",
"smo uspešno kopirali vrednost stringa str1 u str2"
],
"e": "strcmp vraća 0 kad su stringovi istog sadržaja, a različito od 0 kad se razlikuju."
},
{
"c": 10,
"q": "Koji od navedenih znakova nije podržan u tipu char?",
"o": [
"svi navedeni znakovi su podržani",
"'0'",
"'Q'",
"'#'",
"'?'",
"'%'"
],
"e": "Tip char čuva svaki znak ASCII skupa, uključujući cifre i simbole."
},
{
"c": 4,
"q": "Binarni hip je:",
"o": [
"nelinearna struktura",
"linearna struktura",
"LIFO",
"FIFO",
"FUFI"
],
"e": "Hip je binarno stablo, dakle nelinearna struktura."
},
{
"c": 3,
"q": "Kojim bitwise operatorom se postavlja vrednost željenog bita na 0?",
"o": [
"&",
"~",
"!",
"&&",
"|",
"||",
"^"
],
"e": "Bit se briše operatorom & (AND) sa maskom u kojoj je taj bit 0."
},
{
"c": 3,
"q": "Kojim bitwise operatorom se dobavlja vrednost željenog bita?",
"o": [
"&",
"~",
"!",
"&&",
"|",
"||",
"^"
],
"e": "AND (&) sa maskom izdvaja vrednost željenog bita."
},
{
"c": 3,
"q": "Kojim bitwise operatorom se invertuje vrednost željenog bita?",
"o": [
"^",
"~",
"!",
"&",
"&&",
"|",
"||"
],
"e": "XOR (^) sa 1 menja vrednost bita."
},
{
"c": 3,
"q": "Koja će biti vrednost izraza 1 & 31?",
"o": [
"1",
"0",
"30",
"31",
"32",
"33"
],
"e": "00001 & 11111 = 00001, tj. 1."
},
{
"c": 3,
"q": "Koja će biti vrednost izraza 0 && 31?",
"o": [
"0",
"1",
"30",
"31",
"32",
"33"
],
"e": "Logičko I: prvi operand je 0 (netačno), pa je rezultat 0."
},
{
"c": 3,
"q": "Koja će biti vrednost izraza 1 | 32?",
"o": [
"33",
"0",
"1",
"30",
"31",
"32"
],
"e": "Bitovno ILI: 000001 | 100000 = 100001 = 33."
},
{
"c": 3,
"q": "Koja će biti vrednost izraza 0 || 31?",
"o": [
"1",
"31",
"0",
"30",
"32",
"33"
],
"e": "Logičko ILI daje samo 0 ili 1; 31 je tačno, pa je rezultat 1."
},
{
"c": 3,
"q": "Koja će biti vrednost izraza 1 ^ 31?",
"o": [
"30",
"0",
"1",
"31",
"32",
"33"
],
"e": "XOR: 00001 ^ 11111 = 11110 = 30."
},
{
"c": 7,
"q": "U programskom jeziku C za pristup datotekama koriste se:",
"o": [
"funkcije standardne biblioteke",
"naredbe programskog jezika",
"programski jezik C ne podržava rad sa datotekama, već samo sa standardnim tokovima podataka"
],
"e": "Datoteke se obrađuju funkcijama standardne biblioteke (fopen, fclose, fprintf...), ne naredbama jezika."
},
{
"c": 6,
"q": "Deskriptor spregnute realizacije deka sadrži:",
"o": [
"dva pokazivača",
"jedan pokazivač",
"tri pokazivača",
"deskriptor reda ne sadrži pokazivače"
],
"e": "Deskriptor reda i deka čuva dva pokazivača: na početak i na kraj."
},
{
"c": 5,
"q": "Prilikom spregnute realizacije deka memorija za čvorove se zauzima:",
"o": [
"dinamički",
"statički",
"sekvencijalno"
],
"e": "Čvorovi spregnutih struktura zauzimaju se dinamički (malloc) tokom rada programa."
},
{
"c": 7,
"q": "U programskom jeziku C za dinamičko upravljanje memorijom koriste se:",
"o": [
"funkcije standardne biblioteke",
"naredbe programskog jezika",
"programski jezik C ne podržava dinamičko upravljanje memorijom"
],
"e": "malloc, calloc, realloc i free su funkcije standardne biblioteke (stdlib.h)."
},
{
"c": 7,
"q": "Prilikom definisanja skalarnih promenljiva memorija se zauzima:",
"o": [
"statički",
"dinamički",
"upotrebom funkcije malloc",
"upotrebom funkcije free"
],
"e": "Skalarne promenljive i nizovi zauzimaju memoriju statički."
},
{
"c": 7,
"q": "Prilikom definisanja spregnutih struktura memorija se zauzima:",
"o": [
"dinamički",
"statički",
"sekvencijalno"
],
"e": "Čvorovi spregnutih struktura zauzimaju se dinamički (malloc) tokom rada programa."
},
{
"c": 7,
"q": "\"Curenje\" memorije je efekat koji nastaje u slučaju:",
"o": [
"dinamičkog zauzimanja memorije, bez njenog pravovremenog oslobađanja",
"statičkog zauzimanja memorije",
"nedovoljne količine memorije u računaru",
"čestih poziva funkcije free"
],
"e": "Curenje memorije nastaje kad se dinamički zauzeta memorija ne oslobodi pomoću free."
},
{
"c": 7,
"q": "U programskom jeziku C viseći pokazivači:",
"o": [
"pokazuju na deo memorije koji više nije zauzet",
"nalaze se na kraju kružne liste",
"koriste se za završetak deka",
"koriste se za završetak liste",
"rešavaju problem lažne popunjenosti liste",
"rešavaju problem lažne popunjenosti reda"
],
"e": "Viseći pokazivač pokazuje na memoriju koja je već oslobođena."
},
{
"c": 5,
"q": "U poslednjem čvoru dvostruko spregnute liste, vrednost pokazivača na sledeći čvor je:",
"o": [
"NULL",
"END",
"EOF",
"FF",
"glava",
"void"
],
"e": "Pokazivač na sledeći u poslednjem čvoru je NULL, što označava kraj liste."
},
{
"c": 5,
"q": "Drugi naziv za dvostruko spregnute liste je:",
"o": [
"simetrična lista",
"lista sa zaglavljem",
"pokazivačka lista",
"težinska lista"
],
"e": "Dvostruko spregnuta lista je simetrična: veza se pamti u oba smera."
},
{
"c": 5,
"q": "Za operaciju brisanja čvora iz dvostruko spregnute liste dovoljno je znati:",
"o": [
"pokazivač na čvor koji brišemo ( TEKUCI)",
"pokazivač na prethodni čvor (PRETHODNI)",
"pokazivač na prethodni čvor (PRETHODNI) i pokazivač na čvor koji brišemo ( TEKUCI)",
"pokazivač na sledeci čvor (SLEDECI)",
"pokazivač na sledeci čvor (SLEDECI) i pokazivač na čvor koji brišemo ( TEKUCI)",
"pokazivač na sledeci čvor (SLEDECI) i pokazivač na prethodni čvor ( PRETHODNI)"
],
"e": "Čvor ima pokazivače i na prethodni i na sledeći, pa je dovoljan pokazivač na čvor koji se briše."
},
{
"c": 5,
"q": "U poslednjem čvoru jednostruko spregnute liste, vrednost pokazivača na sledeći čvor je:",
"o": [
"NULL",
"END",
"EOF",
"FF",
"glava",
"void"
],
"e": "Pokazivač na sledeći u poslednjem čvoru je NULL, što označava kraj liste."
},
{
"c": 5,
"q": "Koja vrsta liste poseduje specijalni čvor koji: pokazuje na prvi čvor liste, razlikuje se od svih drugih čvorova po specijalnoj vrednosti u svom polju INFO, pri čemu ta vrednost polja INFO ne može biti validni sadržaj nekog čvora?",
"o": [
"kružna lista sa zaglavljem",
"jednostruko spregnuta lista",
"dvostruko spregnuta lista",
"kružna lista"
],
"e": "Opis (poseban čvor sa nedozvoljenom vrednošću INFO koji pokazuje na prvi čvor) je zaglavlje liste."
},
{
"c": 5,
"q": "Operacija spajanja dve kružne liste CONCATENATE(glava1, glava2) zahteva prolazak do kraja prve liste.",
"o": [
"netačno",
"tačno",
"CONCATENATE je operacija koja se ne izvršava nad kružnim listama"
],
"e": "Glava kružne liste već pokazuje na kraj, pa spajanje ne traži prolazak do kraja prve liste."
},
{
"c": 5,
"q": "Dvostruko spregnute liste mogu biti u kružnom obliku.",
"o": [
"tačno",
"netačno",
"samo jednostruko spregnute liste mogu imati kružni oblik"
],
"e": "Dvostruko spregnute liste mogu biti i kružne."
},
{
"c": 5,
"q": "U poslednjem čvoru kružne liste, vrednost pokazivača na sledeći čvor je:",
"o": [
"glava",
"END",
"EOF",
"FF",
"NULL",
"Void"
],
"e": "Kod kružne liste poslednji čvor pokazuje nazad na glavu."
},
{
"c": 5,
"q": "Za koju strukturu podataka važi sledeće: prvi element nema prethodnika, poslednji element nema sledbenika, a svi ostali elementi imaju i prethodnika i sledbenika?",
"o": [
"linearna lista",
"uopšteno stablo",
"n-arno stablo",
"binarno stablo",
"binarno stablo pristupa"
],
"e": "To je definicija linearne liste."
},
{
"c": 5,
"q": "Pronalaženje prethodnika (ili sledbenika) posmatranog elementa je operacija nad:",
"o": [
"linearnom listom",
"uopštenim stablom",
"n-arnim stablom",
"binarnim stablom",
"binarnim stablom pristupa"
],
"e": "Prethodnik i sledbenik postoje u linearnoj listi; kod stabla postoji hijerarhija."
},
{
"c": 5,
"q": "Ako se nad informacionim sadržajem elementa može definisati funkcija poređenja i ako su na osnovu te funkcije svi elementi liste poređani u rastućem (ili opadajućem) redosledu, za takvu listu se kaže da je:",
"o": [
"uređena",
"homogena",
"spregnuta",
"sekvencijalna"
],
"e": "Lista je uređena kad su elementi poređani po funkciji poređenja nad INFO."
},
{
"c": 5,
"q": "Lista je homogena ako su svi njeni elementi:",
"o": [
"istovetnog tipa",
"istovetne vrednosti",
"popunjeni (tj. nema praznih mesta u listi)",
"u zadatom opsegu vrednosti",
"manji od unapred zadate maksimalne vrednosti MAX",
"veći od unapred zadate minimalne vrednosti MIN"
],
"e": "Homogena lista ima sve elemente istog tipa."
},
{
"c": 5,
"q": "Kada su elementi linearne liste \"razbacani\" po memoriji, logički linearni poredak se održava tako što:",
"o": [
"elementi liste sadrže eksplicitnu adresu sebi narednog elementa",
"elemente liste posmatramo sekvencijalno",
"ne može se uspostaviti logički linearni poredak"
],
"e": "Poredak se održava jer svaki element pamti adresu narednog."
},
{
"c": 5,
"q": "Ubacivanje novog elementa u unutrašnjost linearne liste je značajno jednostavnije kod:",
"o": [
"fizičke realizacije sa direktnim adresiranjem",
"sekvencijalne fizičke realizacije",
"ne zavisi od fizičke realizacije"
],
"e": "Kod spregnute realizacije ubacivanje samo menja pokazivače, a kod sekvencijalne se elementi moraju pomerati."
},
{
"c": 6,
"q": "Red je struktura tipa:",
"o": [
"FIFO",
"LIFO",
"FUFI"
],
"e": "Red je FIFO: prvi ušao, prvi izlazi."
},
{
"c": 6,
"q": "Deskriptor spregnute realizacije reda sadrži:",
"o": [
"dva pokazivača",
"jedan pokazivač",
"tri pokazivača",
"deskriptor reda ne sadrži pokazivače"
],
"e": "Deskriptor reda i deka čuva dva pokazivača: na početak i na kraj."
},
{
"c": 6,
"q": "Provera da li je red prazan je:",
"o": [
"izvedena operacija nad redom",
"osnovna operacija nad redom",
"operacija koja se ne može izvršiti nad redom",
"primitivna funkcija nad redom"
],
"e": "Provera se izvodi iz osnovnih operacija, pa je to izvedena operacija."
},
{
"c": 4,
"q": "Kod kompletnog stabla (reda n):",
"o": [
"svi elementi, osim listova, imaju izlazni stepen n",
"svi putevi od korena do listova su iste dužine",
"broj elemenata na istom nivou stabla razlikuje se najviše za 1"
],
"e": "Kod kompletnog stabla reda n svi čvorovi osim listova imaju tačno n potomaka."
},
{
"c": 4,
"q": "Obilazak binarnog stabla u sledećem redosledu je:\npristupi levom podstablu\npristupi desnom podstablu\npristupi nadredjenom",
"o": [
"obilazak sa dna ka vrhu",
"obilazak sa vrha ka dnu",
"obilazak sleva-udesno"
],
"e": "Levo, desno pa nadređeni je obilazak sa dna ka vrhu; nadređeni pa levo i desno je obilazak sa vrha ka dnu."
},
{
"c": 4,
"q": "Obilazak binarnog stabla u sledećem redosledu je:\npristupi nadredjenom\npristupi levom podstablu\npristupi desnom podstablu",
"o": [
"obilazak sa vrha ka dnu",
"obilazak sa dna ka vrhu",
"obilazak sleva-udesno"
],
"e": "Levo, desno pa nadređeni je obilazak sa dna ka vrhu; nadređeni pa levo i desno je obilazak sa vrha ka dnu."
},
{
"c": 4,
"q": "Kako se naziva orijentisani skup čvorova uopštenog stabla, koji su povezani granama:",
"o": [
"put",
"lanac",
"graf",
"digraf"
],
"e": "Orijentisani lanac, tj. skup čvorova povezanih granama, je put."
},
{
"c": 6,
"q": "Stek je struktura tipa:",
"o": [
"LIFO",
"FIFO",
"FUFI"
],
"e": "Stek je LIFO: poslednji ušao, prvi izlazi."
},
{
"c": 6,
"q": "Stek je:",
"o": [
"linearna struktura",
"nelinearna struktura",
"u zavisnosti od fizičke realizacije može biti ili linearna ili nelinearna struktura"
],
"e": "Stek je linearna struktura."
},
{
"c": 6,
"q": "Najjednostavnija implementacija steka je:",
"o": [
"sekvencijalna realizacija",
"spregnuta realizacija",
"realizacija upotrebom jednostruko spregnute liste",
"realizacija upotrebom dvostruko spregnute liste",
"realizacija upotrebom binarnog stabla"
],
"e": "Sekvencijalna realizacija (niz i indeks vrha) je najjednostavnija."
},
{
"c": 5,
"q": "Prilikom sekvencijalne realizacije steka memorija za čvorove se zauzima:",
"o": [
"statički",
"dinamički",
"upotrebom funkcije malloc",
"upotrebom funkcije free"
],
"e": "Niz je unapred zadate veličine, pa se memorija zauzima statički."
},
{
"c": 5,
"q": "Prilikom spregnute realizacije steka memorija za čvorove se zauzima:",
"o": [
"dinamički",
"statički",
"sekvencijalno"
],
"e": "Čvorovi spregnutih struktura zauzimaju se dinamički (malloc) tokom rada programa."
},
{
"c": 8,
"q": "Zajednički imenitelj za sve linearne strukture podataka je:",
"o": [
"postojanje serije podataka jednodimenzionalnog poretka",
"upotreba funkcije malloc",
"upotreba funkcije free"
],
"e": "Sve linearne strukture imaju niz podataka jednodimenzionalnog poretka."
},
{
"c": 8,
"q": "Struktura podataka koja sadrži pokazivač na objekat istog tipa kao što je i ona sama naziva se:",
"o": [
"samo-upućujuća struktura podataka",
"dinamička struktura podataka",
"statička struktura podataka"
],
"e": "Struktura sa pokazivačem na samu sebe je samo-upućujuća (npr. čvor liste)."
},
{
"c": 7,
"q": "Skalarni tip podatka koji sadrži adresu nekog objekta u memoriji naziva se:",
"o": [
"pokazivač",
"dinamička struktura podataka",
"samo-upućujuća struktura podataka",
"statička struktura podataka"
],
"e": "Pokazivač je skalarni tip koji čuva adresu."
},
{
"c": 8,
"q": "Dinamička struktura podataka koja je linearna po svakoj relaciji uspostavljenoj među njenim podacima naziva se:",
"o": [
"lista",
"matrica",
"stablo",
"hip"
],
"e": "Lista je dinamička struktura linearna po svim relacijama."
},
{
"c": 8,
"q": "Linearna struktura podataka koja se sastoji od konačno mnogo elemenata istog skalarnog (ili strukturnog) tipa naziva se:",
"o": [
"niz",
"stablo",
"hip"
],
"e": "Niz čini konačno mnogo elemenata istog tipa."
},
{
"c": 8,
"q": "Kod koje linearne strukture podataka se poklapaju njena logička i fizička reprezentacija?",
"o": [
"niz",
"stek",
"red",
"dek"
],
"e": "Kod niza su logički i fizički poredak isti: susedni elementi su susedni i u memoriji."
},
{
"c": 6,
"q": "Koja od sledećih struktura podataka koristi FIFO metodu pristupa?",
"o": [
"red",
"stek",
"n-arno stablo",
"binarno stablo",
"binarno stablo pristupa",
"uopšteno stablo"
],
"e": "FIFO pristup ima red."
},
{
"c": 6,
"q": "Koja struktura podataka je definisana kao uređeni par D = (S(D), r(D)), sa sledećim osobinama:\nstruktura je linearna dozvoljen je pristup svakom elementu ukloniti se mogu samo svi elementi odjednom novi element se uvek dodaje na kraj",
"o": [
"sekvenca",
"dek",
"red",
"stek",
"n-arno stablo",
"binarno stablo",
"binarno stablo pristupa",
"uopšteno stablo"
],
"e": "Opis (linearna, brisanje samo svih odjednom, dodavanje na kraj) odgovara sekvenci."
},
{
"c": 6,
"q": "Koja linearna struktura podataka intuitivno modelira proces čekanja na kasi u prodavnici?",
"o": [
"red",
"stek",
"dek",
"sekvenca",
"n-arno stablo",
"binarno stablo",
"binarno stablo pristupa",
"uopšteno stablo"
],
"e": "Čekanje na kasi je red (FIFO)."
},
{
"c": 6,
"q": "Struktura podataka koja po svojim osobinama predstavlja sintezu reda i steka naziva se:",
"o": [
"dek",
"red",
"stek",
"sekvenca",
"n-arno stablo",
"binarno stablo",
"binarno stablo pristupa",
"uopšteno stablo"
],
"e": "Dek dozvoljava dodavanje i uklanjanje na oba kraja."
},
{
"c": 5,
"q": "Jednostruko spregnuta lista može se upotrebiti za fizičku realizaciju:",
"o": [
"i reda i steka",
"reda, ali ne i steka",
"steka, ali ne i reda",
"ni reda ni steka"
],
"e": "Jednostruko spregnuta lista dovoljna je i za stek i za red."
},
{
"c": 7,
"q": "U programskom jeziku C jedna struktura ima isto memorijsko zauzeće kao i:",
"o": [
"zbirno memorijsko zauzeće svih njenih elemenata",
"zauzeće njenog memorijski najzahtevnijeg elementa",
"zauzeće memorijski najzahtevnijeg podržanog tipa podatka u programskom jeziku C",
"zauzeće srodne joj unije, koja se sastoji od istovetnih elemenata"
],
"e": "Struktura zauzima zbir veličina svih svojih članova."
},
{
"c": 7,
"q": "U programskom jeziku C jedna unija ima isto memorijsko zauzeće kao i:",
"o": [
"zauzeće njenog memorijski najzahtevnijeg elementa",
"zbirno memorijsko zauzeće svih njenih elemenata",
"zauzeće memorijski najzahtevnijeg podržanog tipa podatka u programskom jeziku C",
"zauzeće srodne joj strukture, koja se sastoji od istovetnih elemenata"
],
"e": "Unija zauzima koliko i njen najveći član, jer članovi dele isti prostor."
},
{
"c": 8,
"q": "Za identifikaciju pojedine pozicije u vektoru koristi se:",
"o": [
"indeks",
"pokazivač",
"generički pokazivač",
"viseći pokazivač"
],
"e": "Pozicija u vektoru se identifikuje indeksom."
},
{
"c": 8,
"q": "Dvodimenzionalna generalizacija vektora zove se:",
"o": [
"matrica",
"binarno stablo",
"stek",
"dek"
],
"e": "Dvodimenzionalna generalizacija vektora je matrica."
},
{
"c": 8,
"q": "Čemu je ekvivalentan izraz p[i][j], ako je dvostruki pokazivač p definisan na sledeći način:\nint **p;\np = calloc(10, sizeof(int*));",
"o": [
"*(*(p+i)+j)",
"*(*p+i+j)",
"**(p+i+j)",
"**p+i+j",
"**p+(i+j)",
"*p+(i+j)"
],
"e": "p[i] je *(p+i), pa je p[i][j] isto što i *(*(p+i)+j)."
}
];
