# Úpravy do další verze

**v6 (2026-10-19) – body 1–5 zapracovány** (`reel-kpz-foto.html`, hlas `assets-v5/`, render `out/kpz-telata-reel-v6.mp4`).
Nové připomínky přidávat pod tabulku; nevyrábět bez pokynu KPZ.

Seznam změn, které se mají promítnout při příštím renderu reelu o telatech.

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-19 | Titulky: „přes **9 500** litrů“ – devítka nesmí být oddělená od 500, číslo musí být v jednom titulku. Nevadí, když se 9 objeví o ~0,5 s později. | hotovo v6 |
| 2 | 2026-10-19 | Fotky: KPZ dodali tele v boudách, řadu boud, farmu z výšky a kravín (zevnitř, vrata) – zapracováno do `reel-kpz-foto.html` (hygiena = kravín KPZ, „samo v boxu“ = varianta podle volby A/B/C/D). Čísla na známkách rozostřená uvnitř známky. „Samo v boxu“ = **varianta A** (tele KPZ v kreslené boudě, `BOX = 'a'`); úvod = kráva se sajícím teletem od KPZ. Zbývá provizorní: pastviny (hygiena, zalehnutí) a pouto. | hotovo v6 (pastva u hygieny = masný skot KPZ; provizorní zůstává zalehnutí a pouto) |
| 3 | 2026-10-19 | **2:30** („Pokud ale konzumujete mateřské mléko nebo sýry…“, ~2:28–2:33) – obrazovka je prázdná, nahoře jen „Ani tady nehledejte útěchu“. Přidat „koření“: při slovech „mateřské mléko nebo sýry“ naskočí výstřižky / ilustrace mléka, sýra a jogurtu (+ linoryt nálepka), pak je vystřídají řádky Býčci → Jatka, Tzv. dojnice → Jatka. | hotovo v6 |
| 4 | 2026-10-19 | **2:16** – nadpis nad kartou farem „Jde to jinak“ zní, jako bychom to schvalovali → nový text (původní návrh „Krávy se dají zneužívat i „šetrněji““ stál ve scénáři v5, část B – ve scéně nebyl propsán). KPZ vybrali alternativu: **„„Šetrnější“ chov? Pořád využívání.“** | hotovo v6 |
| 5 | 2026-10-19 | **0:28** – karty 4 argumentů (Hygiena, Zalehnutí, Pouto, Přebytek mléka) mají každá jinou barvu → **všechny stejnou barvou**. | hotovo v6 |

Při další verzi: přegenerovat hlas a časování (`tts.py vo-v5.json --out-dir assets-v5`),
zkontrolovat délku pod 3:00 a kotvy slov ve scéně, pak jeden render.

## v7 (2026-10-19) – body 1–5 zapracovány, render `out/kpz-telata-reel-v7.mp4`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-19 | **0:18** „samo v boxu“ – do kreslené boudy dát nové tele od KPZ (`assets/foto-kpz/tele-studio.jpg`, celé, žluté známky bez čísel). Výstřižek připraven: `vystrizky/tele-studio.png` (ve scéně vyměnit `#h-bcalf` img; tele je vyšší a štíhlejší → doladit šířku/pozici). | hotovo v7 |
| 2 | 2026-10-19 | **Individuální boxy z výšky** (záběr z dronu, ořez kolem řad boud): utržený kus `vystrizky/boudy-z-vysky.png` (z `farma-z-vysky.jpg`). Umístění (KPZ potvrdili): 0:13–0:15 při „Tele pak **v drtivé většině chovů**…“ naskočí boudy z výšky se štítkem **„Desítky boxů, v každém jedno tele bez mámy“** (text KPZ), při „samo v boxu“ je vystřídá detail – nové tele v kreslené boudě (bod 1). | hotovo v7 |
| 3 | 2026-10-19 | **1:10** (zalehnutí, „U tzv. masných krav na pastvě se to prakticky neděje.“, ~1:07–1:11) – místo provizorní kreslené pastvy s krávou galloway dát fotku KPZ: stádo na pastvině s ležícími telaty (`assets/foto-kpz/pastva-stado.jpg`) jako utržený kus `vystrizky/pastva-stado.png` (panel `#z-past`; štítek „Tzv. masné krávy: prostor“ nechat). Fotka má jen 745 px → ve videu trochu měkká. | hotovo v7 |
| 4 | 2026-10-19 | **Fotky z pastvy ne jako pravidelný obdélník**, ale nepravidelný utržený kus (KPZ vybrali variantu **B**, `cutout.py --shape blob`). Připraveno: `vystrizky/masny-skot-tvar.png` (hygiena) a `vystrizky/pastva-stado-tvar.png` (1:10, zalehnutí). Platí i pro další krajinné fotky. | hotovo v7 |
| 5 | 2026-10-19 | Vyřezané fotky se lehce třesou jako papír (nápad KPZ, „nechám to na tobě“) – `jiggle()` ve scéně: 2 px / 0,6°, 6× za sekundu. | hotovo v7 |

## v8 (2026-10-20) – zapracováno, render `out/kpz-telata-reel-v8.mp4`, scénář `scenar-v8.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-19 | **Oprava faktu (~2:12, alt1):** „Přitom v Evropě je přes sto mléčných farem…“ je zavádějící – 104 je počet farem **dotázaných v jedné studii** (Eriksson et al. 2022: AT 15, CH 11, DE 21, FR 26, IT 19, SE 12; nereprezentativní vzorek, celkový počet takových farem nikdo neeviduje). Návrh hlasu: „Přitom **jen jedna studie popsala** přes sto mléčných farem, kde tele zůstává s matkou týdny až měsíce.“ Karta: „Jedna studie · 6 zemí Evropy · 104 farem“. Hlídat délku pod 3:00 (+~0,6 s). | hotovo v8 |
| 2 | 2026-10-19 | **Opravy z ověření tvrzení** – viz `overeni-tvrzeni.md`, tabulka „Shrnutí“ (#2 důvod vyřazení dojnic, #3 12 hodin = praxe 87,5 % farem, #4 pouto doložené, #5 zalehnutí, #6 1989: 3 982 l, #7 zdrojové řádky a popisek). Formulace schvaluje KPZ. | hotovo v8 |
| 3 | 2026-10-20 | **Rozhodnutí KPZ k ověření:** (a) dojnice: „…a tzv. dojnice taky, když přestanou být **pro lidi výnosné**.“ (text KPZ); řádek „Tzv. dojnice – nemoci, neplodnost, nízký výkon → Jatka (ČR: vyřazena průměrně ve 3.–4. laktaci)“. (b) 104 farem: „Přitom **jen jedna studie popsala** přes sto mléčných farem, kde tele zůstává s matkou týdny až měsíce.“ + karta „Jedna studie · 6 zemí Evropy · 104 farem“. (c) 12 h: návrh „Na naprosté většině českých farem se tele odebírá matce do 12 hodin po porodu. Často je to ale hned.“ + štítek „Do 12 h – 87,5 % farem“, zdroj Staněk et al. 2014 (VÚŽV) – čeká na potvrzení. (d) pouto: KPZ se ptali na nezávislost studií – odpovězeno (3 nezávislé týmy + EFSA), formulace čeká. (e) zalehnutí: argument zůstává (farmáři ho uvádějí na sociálních sítích, o zalehnutí na pastvě nejsou zprávy); návrh zpřesnit „…se o zalehnutí prakticky neslyší“ a „Mezi ty, které slýcháme nejčastěji, patří tyto čtyři“ – čeká. **Délka:** změny dají ~+1 s → 2:59–3:00, zkrátit pauzy. | hotovo v8 |
| 4 | 2026-10-20 | **Rozhodnuto KPZ:** (c) 12 h = varianta **A**: „Na naprosté většině českých farem se tele odebírá matce do 12 hodin po porodu. Často je to ale hned.“, štítek „Do 12 h – 87,5 % farem“, zdroj Staněk et al. 2014 (VÚŽV). (d) pouto: „Pozdější oddělení podle výzkumů bolí víc.“ (KPZ chtějí „bolí“ – psychická bolest; bez „prý“/„některých zdrojů“); graf „1. den“ / „později (4.–14. den)“, zdroj „Stěhulová et al. 2008 (VÚŽV) · Weary & Chua 2000 · Flower & Weary 2001“. (e) zalehnutí: „Mezi ty, které slýcháme nejčastěji, patří tyto čtyři.“ + „U tzv. masných krav na pastvě, kde je dost místa, se o zalehnutí prakticky neslyší.“ **Hlas zrychlit o ~3 %** (length_scale 0.75 → 0.73), cíl **max. 2:58** (nejistota, zda IG bere přesně 3:00). | hotovo v8 |
| 5 | 2026-10-20 | **Fotka mateřského pouta** od KPZ: kráva se sajícím teletem (holštýnka) – `assets/foto-kpz/pouto-krava-tele.jpg`, výstřižek `vystrizky/pouto-krava-tele.png`; nahradí provizorní „tele olizuje matku“ (scéna pouto, ~1:17). Známka bez čísla – bez úprav. | hotovo v8 |
| 6 | 2026-10-20 | **Nápad KPZ: zmínit studie o škodách.** Návrh do pouta za „Pozdější oddělení podle výzkumů bolí víc.“: „**Přitom výzkumy zároveň ukazují, že tele, které zůstane s mámou déle, lépe roste a je společenštější.**“ (Flower & Weary 2001; Meagher 2019), pak „Takže aby je odloučení nebolelo, odloučí je dřív.“ Štítek „S mámou déle: rychlejší růst, víc společenské“. +~3 s → hlídat 2:58. | hotovo v8 |

## v9 (2026-10-20) – zapracováno, render `out/kpz-telata-reel-v9.mp4`, scénář `scenar-v9.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-20 | **Hygiena: porodna + hala** (KPZ: „pojmi to do videa“; haly nechat – kdyby tele šlo s mámou do haly, je tam hnůj a moč). Návrh hyg2: „Jenže krávy často rodí ve společných porodnách, kde se nákazy snadno šíří. A s mámou by tele muselo do velkokapacitní haly: spousta krav na malé ploše, výkaly a moč přibývají průběžně. A i když bývají většinou uklízeny, bakteriím se tam logicky daří.“ Obraz: kreslená společná porodna (víc krav) + štítek „Společná porodna: 2/3 farem“ → foto haly + „Výkaly + moč = bakterie“. Zdroj: Staněk 2014 · VÚŽV 2023 („infekční agens v porodním kotci“) · EFSA 2023 (oddělení nenahrazuje hygienu porodny). Délka +~3,5 s → hlas 0.72 → 0.71 + kratší pauzy, cíl ≤ 2:58. | hotovo v9 (hlas 0.705, kratší pauzy → 2:56,9) |

## v10 (2026-10-20) – render `out/kpz-telata-reel-v10.mp4` (hlas v9 beze změny)

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-20 | **Pravidlo: zvíře = fotka, kresba = věci a schémata** (KPZ: „není divné, že je tam občas fotka a občas animace?“ → „zkus to“). Úvod: kreslená kráva + tele + nůžky → výstřižek krávy s teletem, při „hned“ se tele **vytrhne** (díra ve tvaru telete; `scripts/tear_pair.py`); hygiena: tele = tele-studio; přebytek mléka: fotka pouta (tele saje) + šipka „Pro tele“; řádky → Jatka: vytržené tele a máma s dírou z úvodu; společná porodna jako schéma shora (jako hala). | hotovo v10 |

## v11 (2026-10-21) – render `out/kpz-telata-reel-v11.mp4`, hlas `vo-v11.json` → `assets-v11/` (2:56,3), scénář `scenar-v11.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-21 | **0:09–0:11 vytržení telete** – po odtržení krávě chybí kus těla (díra po teleti), působí divně. KPZ dodali dvojici srovnaných fotek holštýnky: s kojícím teletem (`foto-kpz/krava-tele-hol.webp`) a stejnou krávu bez telete (`krava-sama-hol.webp`). Postup: před vytržením `vystrizky/trh2-par.png` (kráva + tele), v okamžiku trhnutí výměna za `trh2-mama.png` (celá kráva) + `trh2-tele.png` odjíždí pryč (`scripts/tear_swap.py` – maska z průhledného pozadí fotek, nohy krávy za teletem vyříznuté `--cut`; plátno 994×656). Fotky ověřit práva před zveřejněním. | hotovo v11 |
| 2 | 2026-10-21 | **Úvod 0–4 s:** místo tzv. masné krávy (hnědá, `krava-s-teletem`) dvojfotka holštýnky s teletem (`trh2-par`) – mluvíme o mléčných kravách. Fotka pak plynule přejede na místo v hooku (stejná kráva). | hotovo v11 |
| 3 | 2026-10-21 | **0:18 časová osa s nůžkami:** vyřadit „Měsíce“ (o tom by se dalo diskutovat); zbylé 4 body (Hned · 12 h · 1 den · Týden) roztáhnout přes celou osu, nůžky naskakují pomaleji přes celou větu. | hotovo v11 |
| 4 | 2026-10-21 | **1:41 přebytek mléka:** jiná fotka než pouto (to už je ve videu několikrát) → „další kráva“: holštýnka, pod ní ležící tele (`krava-tele-lezi`); šipka „Pro tele“ vede k hlavě telete. | hotovo v11 |
| 5 | 2026-10-21 | **1:42 hlas:** „Kráva ale dává mléko pro tele.“ → KPZ: „…primárně pro tele“, nebo varianta „Jako každá máma, tak i kráva dává mléko primárně pro tele.“ (mateřská nota). Zvoleno: „**Jako každá máma, i kráva dává mléko *primárně pro tele.***“ | hotovo v11 |
| 6 | 2026-10-21 | **2:26 hlas:** „…přebytek mléka je výmluva chovatelů, ne důvod.“ → „…výmluva chovatelů, **která se jim hodí**, ne důvod.“ Délka: hlas 0.705 → 0.69 (~2 % rychleji) → 2:56,3. | hotovo v11 |
| 7 | 2026-10-21 | **2:36 řádek „Tzv. dojnice → Jatka“:** fotka krávy s celým tělem („Celé tělo“, `krava-cele-telo`). | hotovo v11 |
| 8 | 2026-10-21 | **2:40 řádek „Býčci → Jatka“:** fotka „Růžové“ – býček s růžovými známkami (`tele-ruzove`). | hotovo v11 |

## v12 (2026-10-23) – render `out/kpz-telata-reel-v12.mp4`, hlas `vo-v12.json` → `assets-v12/` (2:56,7), scénář `scenar-v12.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-21 | **~0:59 zalehnutí – neprůstřelnost** (KPZ: telata v hale v ČR nikdy nejsou, jak můžeme tvrdit, že tam hrozí?). Rešerše (`overeni-tvrzeni.md` B5+): riziko se ve zdrojích váže na tlačenici (společné porodny, přeplněné haly), ne na matku; „hlavně“ nikdo nezměřil. Varianty s porodnou a halou („A prý taky v hale, kam by tele muselo, kdyby zůstalo s mámou“) vyšly dlouhé a složité → KPZ: zjednodušit. **Schválené cru2:** „To údajně hrozí **tam, kde je moc krav na malém prostoru.** Na pastvě u tzv. masných krav se o zalehnutí prakticky neslyší.“ Délka ≈ jako dosud (bez zrychlení). Obraz beze změny (přeplněná hala s teletem); kotva štítku `W('cru2','moc krav')`. | hotovo v12 |

## v13 (2026-10-24) – render `out/kpz-telata-reel-v13.mp4`, hlas ElevenLabs `vo-v13.json` → `assets-v13/` (2:55,4), nahrávky v `el-cache/`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-24 | **Hlas ElevenLabs** místo Piperu – hlas KPZ `7JbZPqJGWUfXXBim0T8U`. Předpoklad: KPZ přidají network secret (Allowed websites `api.elevenlabs.io`, hlavička `xi-api-key` bez prefixu). Postup: `tts.py vo-v12.json --engine elevenlabs --voice-id 7JbZPqJGWUfXXBim0T8U --out-dir assets-v13`, poslech výslovnosti (tzv., 9 500, 12 h), délka ≤ 2:58 (`speed`/pauzy), render. | hotovo v13: hlas **dSByRdUbTGloB7TFA1qD** (KPZ: „jo dobrý“; zkoušeny i 7JbZ a Fpj3 – ten o 60 % pomalejší), nádechy vystřižené (`debreath`), pauzy na koncích vět +0,15 s; úvodní otázka hook0 = varianta **E** (`eleven_v3`, bez kontextu – „nejlepší“, víc zní jako otázka); délka 2:55,4; text beze změny proti v12 (`scenar-v12.md`). |

## v14 (2026-10-24) – render `out/kpz-telata-reel-v14.mp4`, hlas `vo-v14.json` → `assets-v14/` (2:57,1), scénář `scenar-v14.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-24 | **2:42 „Zvíře není stroj ani zboží.“** (alt3) – říct důrazněji / důsledněji. Návrh: pár verzí jen této věty (`eleven_v3` jako u otázky, příp. „Zvíře. Není stroj. Ani zboží.“ jen v `say`, titulek beze změny), poslat na výběr, vybranou zapsat jako `"el"` u alt3. Rezerva do 2:58 ≈ 2,6 s. | KPZ: místo jiného podání **ticho ~0,5 s před i za větou**, ať vynikne jako heslo/slogan („šel bych do této verze“ → původní nahrávka alt3) → `pause` u alt2b a alt3 tak, aby skutečné ticho bylo ~0,5 s | hotovo v14 |
| 2 | 2026-10-24 | **Propad zvuku po vystřižených nádeších** (ve sluchátkách je slyšet „uříznutí“ – úplné digitální ticho proti „vzduchu“ v řeči). Návrh: pod celý hlas velmi tichý „room tone“ (šum prostoru podle tichých míst nahrávky), nádechy neřezat do nuly, ale ztlumit o ~20–25 dB s delšími přechody (~40 ms); ukázka A/B na poslech. Z cache, bez placení. KPZ: slyšet hlavně v **0:25** před „Za prvé: hygiena“ + „něco divnýho“ → rozbor: na konci věty „…tyto čtyři.“ (why) je v nahrávce ElevenLabs po 0,3 s ticha krátké lupnutí (10 ms, −26 dB, uříznutý začátek dalšího zvuku – není to nádech, debreath ho nechal). Totéž v **1:14,5** na konci „…tele a jeho máma.“ (cru3, 20 ms). Jinde po úpravě nic. Oprava: za posledním slovem segmentu po tichu (≥ 50 ms) zbytek odříznout s fade; pak room tone. | **oprava hotová v `tts.py`** (2026-10-24, KPZ znovu: „v 1:14 jde slyšet, že je to násilně střihlý“): `clean_edges` ztlumí zvuk za posledním / před prvním slovem segmentu (lupnutí 0:25 −34 dB a 1:14 −18 dB pryč, délka beze změny), přechody u nádechů 20 ms, `room_tone` −66 dBFS pod celým hlasem (nikde digitální ticho; tvrdé skoky 171 → 13 přirozených náběhů). Ukázka A/B `out/zvuk-*.mp3` poslána → hotovo v14 |
| 3 | 2026-10-24 | **~1:09 cru3 hlas:** „Problém je opět v malém prostoru, který vytvořili chovatelé.“ – KPZ: prostor není malý (kravíny jsou obrovské, jen je v nich hodně krav), „tlačenice“ je moc silná, „haly“ vynechávají porodny. Zvoleno (KPZ: „nechám to na tobě“): **„Problém je opět v tom, kolik krav chovatelé nahromadí na jedno místo.“** (porodny i haly, chovatelé jako ti, kdo to dělají; refrén „Problém je… / Odnese to… tele a jeho máma“ zůstává). Varianta „…moc krav na jednom místě. A to je rozhodnutí chovatelů.“ zamítnuta (druhá pointa těsně před „Odnese to zase…“, +1,5 s). Ostatní „moc krav **na** malém prostoru“ (hyg2, cru2, štítky) nechat – vyjadřuje hustotu, ne malý kravín. Sousední věty (cru2, bon1) nechat beze změny – při generování držet jejich kontext (stejný previous/next text), ať se nepřegenerují. | hotovo v14 (nová nahrávka jen cru3; cru2 a bon1 s pevným starým kontextem = beze změny) |
| 4 | 2026-10-24 | **0:04 hook1 „Na naprosté většině…“** – po otázce zní „chcíple“, má začít silněji jako nová věta (hlasitost je stejná, jde o podání: v2 s kontextem navazuje na otázku). Varianty v kontextu (`out/veta2-*.mp3`); KPZ: **E** – `eleven_v3` bez kontextu („není to dokonalý, ale jde to“) → u hook1 `"el": {"model_id": "eleven_v3", "context": false}`; +0,7 s. | hotovo v14 |
| 5 | 2026-10-24 | **~2:38 alt2b „…mají možná o trochu lépe.“** – „lépe“ nezní jako konec věty (hlas navazoval na další větu). Varianty v kontextu i s tichem kolem hesla (`out/lepe-*.mp3`): A původní (−3,5 půltónu na konci), **B** pevný kontext `"next_text": ""` – zná předchozí větu, ví, že tu věta končí (−5,7, nejvíc klesá; doporučeno), D bez kontextu (−2,6). | KPZ: **D** (bez kontextu) → `"el": {"context": false}` | hotovo v14 |

Ticho kolem hesla vyšlo samo (alt2b bez kontextu končí delší pauzou): před 0,59 s, za 0,56 s.

## v15 (2026-10-25) – render `out/kpz-telata-reel-v15.mp4`, hlas `vo-v15.json` → `assets-v15/` (2:56,3), scénář `scenar-v15.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-24 | **2:15 alt1** – „Přitom **jen** jedna studie popsala…“ → **„Přitom jedna studie popsala přes sto mléčných farem, kde tele zůstává s matkou týdny až měsíce.“** (KPZ: „nevím, proč je tam to ‚jen‘“). „Jen“ pochází z opravy ve v8 (zdůraznit, že 104 je vzorek jedné studie); bez něj je věta pořád přesná – karta „Jedna studie · mléčné farmy · 6 zemí Evropy“ zůstává. Hlas + titulek; přegeneruje se jen alt1, sousedům (loop, alt1b) držet starý kontext (`next_text`/`previous_text`). Délka −0,2 s. | hotovo v15 (nová nahrávka jen alt1; 2:56,3) |
| 2 | 2026-10-24 | **Outro (poslední záběr, ~2:52)** – přidat adresu **www.kolektivprozvirata.cz**. Návrh: pod název „Kolektiv pro zvířata“ (y ≈ 1150) jako blok v tématu KPZ, naskočí chvíli po názvu; „Zdroje v popisku“ posunout níž (y ≈ 1250, pořád v zóně grafiky do 1300). Jen grafika, hlas beze změny (adresu neříká). | hotovo v15 (`#o-web`, krémový blok pod názvem, y 1160; „Zdroje v popisku“ y 1262) |

## v16 (2026-10-25) – render `out/kpz-telata-reel-v16.mp4`, hlas `vo-v16.json` → `assets-v16/` (2:56,4), scénář `scenar-v16.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-25 | **2:13 karta 104 farem** – číslo stojí ~1,5 s na „0 farem“ (počítá až od slova „sto“) → může vypadat jako „žádná farma“. KPZ: **nechat naskočit se začátkem věty** – `count(| **zrušeno** – KPZ: „Beru zpět to s tou nulou. Líbí se mi, jak to z nuly nabíhá na to číslo farem.“ |
| 2 | 2026-10-25 | **0:48 hygiena – fotka tzv. masných krav** (`#g-past`, teď `masny-skot-tvar.png`) vyměnit; KPZ pošlou několik fotek, vybrat jednu a vystřihnout stejně: čísla na známkách rozostřit (`tag_retouch.py --rect`), `cutout.py --shape blob` (nepravidelný utržený kus, šířka ~940 px). Výběr: celá zvířata, pastva s prostorem, ideálně krávy s telaty (věta: „telata tam zůstávají s matkami měsíce“). | ve scéně: KPZ poslali 4 fotky (`masne-pastva-rada/lezi/celem/kojeni.jpg`); 0:48 = **kojeni** (tele pije u krávy, ležící tele, hodně prostoru) → `vystrizky/masne-pastva-kojeni-tvar.png` (blob, crop 225,200,1105,610, ×1,4), `#g-past` šířka 1000, štítek `#g-tag2` y 950. Čísla na známkách nečitelně malá → bez úprav. | hotovo v16 |
| 3 | 2026-10-25 | **1:06 zalehnutí – fotka tzv. masných krav na pastvě** („v 1:06 uděláš to samý“) → **lezi** (tele leží těsně u stojící krávy – k větě „na pastvě se o zalehnutí prakticky neslyší“; býk vpravo mimo výřez) → `vystrizky/masne-pastva-lezi-tvar.png` (blob, crop 110,140,990,650, ×1,3), `#z-past`. Jiná fotka než v 0:48 (pravidlo neopakovat). | hotovo v16 |
| 4 | 2026-10-25 | **1:36 bon5 „Není to bizarní důsledek systému?“** – má znít víc jako otázka. Varianty v kontextu (`out/bizarni-*.mp3`): A původní (konec +0,2 půltónu), C v3 seed 11, **E** bez kontextu (+3,2), **F** bez kontextu seed 33 (+6,4, stoupá nejvíc). | hotovo v16: KPZ „na základě tohoto jdi do další verze“ bez písmene → vybráno **F** (stoupá nejvíc), `"el": {"context": false, "seed": 33}`; po otázce 0,8 s ticha. Na požádání vyměnit za E/C/A. |

## v17 (2026-10-26) – render `out/kpz-telata-reel-v17.mp4`, hlas beze změny (`assets-v16/`, 2:56,4), scénář `scenar-v16.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-25 | **1:06–1:08 zalehnutí – jiná fotka** (KPZ poslali novou: stádo tzv. masných krav, tele leží mezi pasoucími se kravami, další tele u ležící krávy) → `foto-kpz/masne-pastva-lezi2.webp` → `vystrizky/masne-pastva-lezi2-tvar.png` (blob, crop 70,90,1456,700, `--tight 0.8`, seed 66 – zvířata u krajů fotky; nová volba `cutout.py --tight`), `#z-past` šířka 1000, top 450; štítek `#z-tag2` y 960. Zvířata menší (stádo přes celou šířku). Čísla na známkách nečitelná. | hotovo v17 |

## v18 (2026-10-26) – render `out/kpz-telata-reel-v18.mp4`, hlas beze změny (`assets-v16/`, 2:56,4), scénář `scenar-v18.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-26 | **0:36 velkokapacitní hala – 2 fotky KPZ za sebou** místo `kravin-uvnitr`. Vývoj: „vedle sebe, nebo se prostřídají“ → „mohly by být tři“ (koláž hala + 2 bloby) → KPZ: „chci, aby ta vlevo dole byla vidět celá… nebo se vysrat na tu vpravo dole a prostě prostřídat“. Výsledek: při „…do velkokapacitní haly“ **hala zhora** (`#g-photo`, `hala-stan-zhora.png`, logo družstva a DeLaval rozmazané), při „spousta krav“ ji vystřídá **celá fotka krav ve slámě** (`#g-photo2`, `hala-kravy-slama-cela.png`, čísla rozostřená), štítek „Spousta krav na malé ploše“ pod ní; schéma haly až při „přibývají“. Fotka u krmného žlabu = rezerva (`hala-krmny-zlab.png`). Práva k fotkám ověřit. | hotovo v18 |
| 2 | 2026-10-26 | **0:37 štítek pod fotkou krav ve slámě:** „Spousta krav na malé ploše“ → **„Spousta krav pod jednou střechou“** (KPZ: krávy se v hale pohnou, „je to kumulovaně moc krav“ – „relativně“ by znělo jako vytáčka; pro hygienu je podstatné nahromadění, ne plocha; sedí k obří hale). Hlas beze změny („spousta krav na malé ploše“ = hustota). | hotovo v18 |
| 3 | 2026-10-26 | **0:41 schéma haly (kreslené krávy shora)** – KPZ: na fotkách krávy nejsou jedna na druhé, ve schématu ~o 30 % víc místa. Návrh: `herdRows()` – 22 krav v posunutých řadách 6/5/6/5 místo mřížky 4×7 = 28 (~+27 % místa na krávu). Schéma zalehnutí (`#z-herd`, „Hodně zvířat, málo prostoru“) zatím beze změny. | 1. návrh 22 krav → KPZ „ještě o trošku víc místa“ → 20 krav → KPZ „ještě 10 % místa navíc“ → 18 krav → KPZ „dej tam 14 krav“ → **14 krav** (řady 4/3/4/3, kratší posunuté do mezer; 2× víc místa proti 28) – hotovo v18 |

## v19 (2026-10-26) – render `out/kpz-telata-reel-v19.mp4`, hlas `vo-v19.json` → `assets-v19/` (2:56,3), scénář `scenar-v19.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-26 | **1:52 mil3:** „dá v průměru“ → **„tvoří v průměru“** (hlas i titulek); nová nahrávka jen mil3, mil2/mil4 s pevným kontextem. | hotovo v19 |
| 2 | 2026-10-26 | **0:37 hyg2 hlas:** „spousta krav na malé ploše“ → **„spousta krav pod jednou střechou“** (sladit se štítkem); nová nahrávka jen hyg2, hyg1/hyg3 s pevným kontextem; kotvy ve scéně beze změny. | hotovo v19 |
| 3 | 2026-10-26 | **1:00 schéma zalehnutí:** **14 krav** (řady 4/3/4/3 jako v hale, `herdRows`) + **2 telata** v mezerách – jedno v kroužku (ohrožené, `#zh-calf`/`#zh-ring`), druhé vpravo nahoře (`#zh-calf2`, naskočí o 0,3 s později). Štítek „Hodně zvířat, málo prostoru“ beze změny. | hotovo v19 |

## v20 (2026-10-26) – render `out/kpz-telata-reel-v20.mp4`, hlas `vo-v20.json` → `assets-v20/` (2:57,6; limit KPZ 2:59), scénář `scenar-v20.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-26 | **1:35 „odloučí je dřív.“ – konec useknutý.** Příčina: koncové „v“ zní jako neznělé [f] (šum) a `debreath` ho bral jako nádech. Oprava v `tts.py`: šum navazující bez ticha na slovo zakončené sykavkou / „v z h ř“ se nestříhá. Dotklo se 2 míst („dřív“ +0,06 s, „byznys“ +0,11 s – doznívající „s“), délka +0,17 s. | hotovo v20 |
| 2 | 2026-10-26 | **1:46 mil2:** „A tolik ho **dává** proto, že ji lidé…“ → **„A tolik ho tvoří proto…“** (první „kráva dává mléko primárně pro tele“ zůstává). Nová nahrávka mil2, mil1/mil3 s pevným kontextem. | hotovo v20 |
| 3 | 2026-10-26 | **2:23 alt1b:** návrh KPZ „Okamžité oddělení tedy nutné není **ani z pohledu chovatelů**.“ – KPZ souhlasí s variantou: „Okamžité oddělení tedy nutné není ani z pohledu chovatelů. A přebytek mléka je jen výmluva, která se jim hodí, ne důvod.“ Karta: řádek „ani z pohledu chovatelů“ (naskočí se slovem), karta y 760, štítek „Přebytek mléka = výmluva“ y 1170. | hotovo v20 |

## v21 (2026-10-27) – render `out/kpz-telata-reel-v21.mp4`, hlas `vo-v21.json` → `assets-v21/` (2:58,3), scénář `scenar-v21.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-27 | **0:15 hook3 „samo v boxu“** – KPZ: boudy bývají vedle sebe, „to je první, co nám vyčtou“ (vyhláška 208/2004 Sb. vyžaduje zrakový a hmatový kontakt se sousedy). Zvolena alternativa: **„Tele pak v drtivé většině chovů tráví týdny v samostatném boxu. Ostatní telata vidí jen přes ohrádku, přestože je to společenské zvíře.“** Nahrávka +3 s → 3:00,6 → zkráceny pauzy (19 běžných −0,06 s, mil1→mil2 0,59→0,41, po „Není to bizarní…?“ 0,82→0,61, před „Za prvé/Za třetí“ −0,1 s, lead_in/tail) = **2:58,6**; ticho kolem hesla beze změny. Obraz: štítek „Samostatný box · často až 8 týdnů“; fotka řady bud při „Ostatní telata“ zkoušena a **vyřazena** (KPZ: „vždyť je tam ten záběr z dronu v 0:13, kde je dost telat najednou“) – zůstává kreslená bouda s teletem. | hotovo v21 |
| 2 | 2026-10-27 | **0:41 hyg2 „A i když bývají většinou uklízeny, bakteriím se tam logicky daří.“** – KPZ: i po odklizení zůstává směs výkalů s močí na podlaze, čisto tam nebude. Zvoleno: **„A i když se uklízejí, podlaha čistá nebude a bakteriím se tam daří.“** (stejná délka). Nová nahrávka hyg2. | hotovo v21 |

## v22 (2026-10-27) – render `out/kpz-telata-reel-v22.mp4`, hlas `vo-v22.json` → `assets-v22/` (2:58,9), scénář `scenar-v22.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-27 | **0:41 hyg2 – vrátit „většinou“** (KPZ: „zapomněli jsme na ‚i když se většinou uklízejí‘“ – v návrhu pro v21 vypadlo): „A i když se **většinou** uklízejí, podlaha čistá nebude a bakteriím se tam daří.“ Nová nahrávka je o ~1 s delší (pomalejší tempo, ne pauzy; 2 další take se seedem po vyčištění delší) → 2:59,3. KPZ navrhli vyhodit „Zvíře není stroj ani zboží“ (−2,9 s) – doporučeno nechat (jádro videa, heslo s tichem). Místo toho pauzy: po „Není to bizarní…?“ 0,61→0,50, před „Za prvé/Za třetí“ −0,05, alt1b a dem2 −0,05, lead_in 0,1, tail 0,3 → **2:58,9**. | hotovo v22 (KPZ: heslo nechat – „OK, tak jo“) |

## v23 (2026-10-27) – render `out/kpz-telata-reel-v23.mp4`, hlas `vo-v23.json` → `assets-v23/` (2:58,5), scénář `scenar-v23.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-27 | **1:45 mil2:** „…primárně pro tele“ → **„…primárně pro své mládě“** (KPZ: zní, jako by každá matka dávala mléko pro tele). Nová nahrávka o 0,3 s kratší. Štítek „Pro tele“ u fotky beze změny. | hotovo v23 |
| 2 | 2026-10-27 | **Zdroje:** řádky po tvrzeních místo po záběrech (hygiena měla 1 řádek na 20 s), české zdroje (Náš chov 2018 místo NSW DPI, Bučková 2020 na kartě místo Beaver, Náš chov 1/2026 místo Flower & Weary, Weary & Chua vypuštěni), „hned“ + metodika VÚŽV 2023, vyhláška 208/2004 k ohrádce, EFSA k zalehnutí; graf pouta 4.–7. den; popisek přepsán podle hlasu v23 (dřív text v9 s „hlavně v přeplněných halách“). Kontrola: `overeni-tvrzeni.md` část G. | hotovo v23 |

## v24 (2026-10-27) – render `out/kpz-telata-reel-v24.mp4`, hlas `vo-v24.json` → `assets-v24/` (2:58,3), scénář `scenar-v24.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-27 | **0:17 veg2:** „Ať hned, nebo později**:** oddělit mládě…“ → **„Ať hned, nebo později, oddělit mládě od matky po porodu je kruté.“** (KPZ: jedna věta; bez „tak“). Přenamluvit jen veg2 (sousedé s pevným kontextem); v obraze `#v-eye` „Ať hned, nebo později,“. | hotovo v24 |
| 2 | 2026-10-27 | **2:07 „kravami“** – dotaz KPZ, zda „krávami“: spisovně je 7. p. mn. č. **kravami** (krácení jako „žabami“). Beze změny. | vyřízeno |
| 3 | 2026-10-27 | **0:44 karta „Přínos časného oddělení pro zdraví telat: neprokázán“** – zdroj na kartě „Beaver et al. 2019 · K. Bučková (VÚŽV), Náš chov 2020“ (v23 jen Bučková; metodika VÚŽV 2023 tvrdí opak). KPZ: „sedí to s tím, co říkáme ve videu?“ – vysvětleno. KPZ: varianta B bez dvojtečky → **„Přínos časného oddělení pro zdraví telat je ve studiích nejednoznačný“**, zdroj na kartě „Beaver et al. 2019 · K. Bučková (VÚŽV), Náš chov 2020“. Dotaz KPZ „neříkáme tím, že je kvůli bakteriím oddělit musí?“ – vysvětleno: riziko v těchto podmínkách přiznáváme záměrně (problém = prostředí vytvořené chovateli, odebrání telete = „řešení“ na úkor telete a mámy; schéma Problém → ~~Víc prostoru a úklid~~ → Odebrat tele). | hotovo v24 |
| 4 | 2026-10-27 | **0:45 hyg2b – nová věta v hlase:** KPZ: „určitě i do hlasu“ – **„Výzkumy přitom jednoznačně nepotvrzují, že by tele bez mámy bylo zdravější.“** hned za „…bakteriím se tam daří“, kdy naskočí karta. Kvůli délce: hyg3 „U tzv. masných krav na pastvě je ale prostoru dost…“ (bez „Zajímavé je, že například“), loop „…a kravami vyšlechtěnými…“ (anchor `vyšlechtěn`) a celý hlas **tempo 1.016** (ffmpeg atempo, nová volba `tts.py`) → 2:58,3. Sousedé změněných vět s pevným kontextem. | hotovo v24 |

## v25 (2026-10-27) – render `out/kpz-telata-reel-v25.mp4`, hlas `vo-v25.json` → `assets-v25/` (2:58,5), scénář `scenar-v25.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-27 | **0:45 hyg2b:** KPZ „Nicméně, výzkumy přitom…“ → bez zdvojení a bez čárky: **„Nicméně výzkumy jednoznačně nepotvrzují, že by tele bez mámy bylo zdravější.“** Nová nahrávka jen hyg2b. | hotovo v25 |

## v26 (2026-10-27) – render `out/kpz-telata-reel-v26.mp4`, hlas `vo-v26.json` → `assets-v26/` (2:58,6), scénář `scenar-v26.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-27 | **0:50 hyg3:** KPZ – po „Nicméně výzkumy…“ nesedí „U tzv. masných krav … je **ale** …“ → **„Například u tzv. masných krav na pastvě je prostoru dost a telata tam zůstávají s matkami měsíce.“** Nová nahrávka jen hyg3 (hyg2b/hyg4 s pevným kontextem), pauza před ní +0,06 s. | hotovo v26 |

## v27 (2026-10-27) – render `out/kpz-telata-reel-v27.mp4`, hlas `vo-v27.json` → `assets-v27/` (2:58,6), scénář `scenar-v27.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-27 | **Kontrola očima kritického zemědělce** (KPZ) → `kritika-zemedelce.md`: 5 vážných bodů (původ fotek / AI, chybí argument mlezivo, „vidí jen přes ohrádku“ × vyhláška hmatový kontakt, „ani z pohledu chovatelů“, „s matkou“ × kojná), 7 středních. | bod 1 (AI fotky): **neoznačovat** (KPZ – pastviny z Midjourney místo cizích fotek, holštýnky přiznají na dotaz); body 2–5 čekají |
| 2 | 2026-10-27 | K fotkám se **nikde nic nepíše** (KPZ). Bod 2 (mlezivo): **nechat „Nejčastěji slýcháme tyto čtyři“**. | rozhodnuto |
| 3 | 2026-10-27 | **0:15 hook3:** „Ostatní telata vidí jen přes ohrádku“ zní jako celé stádo za plotem – ve skutečnosti 1 zleva, 1 zprava, často ani to (prázdné boudy). KPZ: „soused zní nekonkrétně“ → zvoleno **„Jiné tele má nanejvýš ve vedlejším boxu, přestože je to společenské zvíře.“** Zdroj: „box s otvory do vedlejších – vyhláška 208/2004 Sb.“ | hotovo v27 |
| 4 | 2026-10-27 | **2:10 alt1:** „…kde tele zůstává **s matkou**…“ → **„…s krávou…“** (část farem s kojnou). | hotovo v27 |
| 5 | 2026-10-27 | **2:21 alt1b:** „…nutné není **ani z pohledu chovatelů**“ – návrh „Okamžité oddělení tedy nutné není. Jde to i jinak.“ → KPZ: **nechat beze změny**. | vyřízeno |

## v28 (2026-10-27) – render `out/kpz-telata-reel-v28.mp4`, hlas `vo-v28.json` → `assets-v28/` (2:56,3), scénář `scenar-v28.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-27 | **0:15 hook3:** dvakrát „v boxu“; KPZ: proti výtce „sousedé“ už argumentuje záběr z dronu s řadami bud → druhá věta pryč: **„Tele pak v drtivé většině chovů tráví týdny v samostatném boxu, přestože je to společenské zvíře.“** Zdroj bez vyhlášky. −2,5 s. | hotovo v28 |

## v29 (2026-10-28) – render `out/kpz-telata-reel-v29.mp4`, hlas `vo-v29.json` → `assets-v29/` (2:58,8), scénář `scenar-v29.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-28 | **Hygiena – nové pořadí** (KPZ: výzkumy rozbíjely kontrast hala × pastva): hala → **„Oproti tomu u tzv. masných krav na pastvě…“** → **„Ani v kravínech ale výzkumy jednoznačně nepotvrzují, že by tele bez mámy bylo zdravější.“** (vrací se kreslená hala s kartou studií) → **„I kdyby měli chovatelé pravdu, problém je stejně v prostředí, které sami vytvořili. Odnese to, jak jinak, tele a jeho máma.“** (KPZ navrhli „Pokud bychom ale přistoupili na rétoriku některých chovatelů…“ – zjednodušeno). Nové nahrávky 3 vět (o 3,6 s delší) → tempo 1,016 → 1,022, závěrečné ticho 0,2 s = 2:58,8. Přeškrtnutí „Víc prostoru a úklid“ při „problém“. | hotovo v29 |
| 2 | 2026-10-28 | **„Ilustrační záběr“** (KPZ: krýt se, že nenapadáme konkrétní kravín) – malý nápis v rohu skutečných fotek z farem: boudy z dronu, hala zhora, krávy ve slámě (`.ilu`). | hotovo v29 |

## v30 (2026-10-29) – render `out/kpz-telata-reel-v30.mp4`, hlas beze změny (`assets-v29/`, 2:58,8), scénář `scenar-v29.md`

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-29 | **0:38 třetí fotka haly** (KPZ): krávy ležící v boxech, zezadu, rošty (`foto-kpz/hala-boxy-lezi.jpg` → kus `vystrizky/hala-boxy-lezi.png`; čísla nečitelná, bez loga) – při „výkaly a moč přibývají“ (krávy ve slámě do té doby), kreslená hala až při „uklízejí“. „Ilustrační záběr“ i na ní. | hotovo v30 |
| 2 | 2026-10-29 | **„Ilustrační záběr“ i na pastvinách** (0:46 a 1:06), uvnitř nepravidelného tvaru. | hotovo v30 |

## v31 (2026-10-29) – render `out/kpz-telata-reel-v31.mp4`, hlas beze změny (`assets-v29/`, 2:58,8)

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-29 | **1:24 pouto – nová fotka** (KPZ): holštýnka a tele stojící vedle ní (`foto-kpz/krava-tele-vedle.webp` → výstřižek `vystrizky/krava-tele-vedle.png`, `--largest`) místo krávy se sajícím teletem; `#p-photo` šířka 780, top 405. Původní `pouto-krava-tele.png` jinde ve videu není. | hotovo v31 |

## v32 (2026-10-29) – render `out/kpz-telata-reel-v32.mp4`, hlas beze změny (`assets-v29/`, 2:58,8)

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-29 | **0:50 pastvina masných krav – nová fotka** (KPZ): stádo na pastvě s ležícími telaty, kopce a obloha (`foto-kpz/masne-pastva-2.webp` → blob `vystrizky/masne-pastva-2-tvar.png`, crop 20,40,1440,760, `--tight 0.8`, seed 71 – zvířata u krajů celá; víc oblohy a trávy, ať je vidět prostor). `#g-past` šířka 1020, top 400; štítek y 960; „Ilustrační záběr“ zůstává. | hotovo v32 |

## v33 (2026-11-01, zkušební) – render `out/kpz-telata-reel-v33.mp4`, hlas beze změny (`assets-v29/`, 2:58,8). Návrat k fotkám = v32 (`git` commit před v33).

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-11-01 | **Pastviny jako video** (KPZ: „zkus to, kdyžtak se vrátíme k předchozí verzi“, bez zvuku, úsek bez čitelných známek). 0:46 hygiena = `assets/video/pastva-svitani.mp4` 0,5–8,1 s (svítání, stádo daleko); 1:11 zalehnutí = `assets/video/pastva-stado.mp4` 52,3–57,2 s (stádo jde přes louku; při 432 px čísla nečitelná). Videa jsou na výšku a malá (540/432 px) → utržený kus **na výšku** 600×800 (`scripts/video_cutout.py`, snímky 12 fps do canvasu), štítky pod kusem. Fotky zůstávají v `vystrizky/`. | zkušební render v33 |

## v34 (2026-11-08) – render `out/kpz-telata-reel-v34.mp4`, hlas beze změny (`assets-v29/`, 2:58,8). Scéna vychází z v32 (videa z v33 odstraněna, zůstávají v `assets/video/`).

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-11-08 | **Skutečné fotky pastvin místo AI** (KPZ: „dvě fotky krav na pastvě, co vyfotila kamarádka; jako první tu, kde jsou blíž, jako druhou tu, kde jsou dál – klidně ji přibliž“). 0:46 hygiena = `foto-kpz/pastva-skutecna-blize.jpg` (stádo u stromů, telata u krav) → blob `pastva-skutecna-blize-tvar.png`; 1:06 zalehnutí = `pastva-skutecna-dal.jpg` (stádo daleko, podzimní les) přiblížená ~1,5× → `pastva-skutecna-dal-tvar.png`. Čísla na známkách nečitelná. Štítky těsně pod fotkami (y 860 / 880). „Ilustrační záběr“ zůstává. Pro návrat stačí vyměnit `src` zpět na `masne-pastva-2-tvar.png` / `masne-pastva-lezi2-tvar.png`. | hotovo v34 |

## v35 (2026-11-09, hlas v29 beze změny, jen grafika) – vyrenderováno, 2:58,8, out/kpz-telata-reel-v35.mp4

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-11-09 | Zalehnutí (kritika GPT z pohledu chovatele). **KPZ:** větu o pastvě nechat („o zalehnutí na pastvě se opravdu prakticky neslyší“), náhradu od GPT nepoužít; zdrojový řádek vyměnit → **„Zdroj: zalehnutí cizí krávou – VFU Brno 2024 · vysoká hustota ustájení – EFSA 2023“** (nejdřív jsem dal Virginia Tech 1998 – KPZ: „měli bychom hlavně vycházet z českých zdrojů“ → český zdroj: VFU Brno, přednáška Chov a welfare skotu 2024: individuální porodní kotec = „snížení rizika zalehnutí, přišlápnutí cizí krávou“ – ověřeno jen z úryvku vyhledávače, cit.vfu.cz je ze sítě session blokovaný). Popisek doplněn. | ✅ ve scéně |
| 2 | 2026-11-09 | Česká procenta – rok a vzorek (kritika GPT). Štítek „na 87,5 % českých farem“ → „na 87,5 % ze 136 farem (VÚŽV 2014)“; zdrojové řádky 96,7 % a 67,6 % → „ze 136 farem“. Hlas beze změny (přítomný čas dokládá Šárová 2021: „převažuje“). Rok sběru dat (GPT: 2012) neověřen – článek je za paywallem, uvádí se rok vydání. | ✅ ve scéně (KPZ: „udělej, co myslíš, že je dobrý“) |
| 3 | 2026-11-09 | Hygiena (kritika GPT): „zdravotní rizika nezpůsobuje jen špína“, „VÚŽV 2023 časné oddělení podporuje“, „s mámou by tele muselo do velkokapacitní haly – není jediná možnost“. Doporučení: neměnit – VÚŽV 2023 citujeme jen k nákazám v porodním kotci (tak, jak GPT sám uznává), závěr o zdraví stojí na Beaver 2019 a Bučkové 2020, hyg4 je podmíněný postoj („I kdyby…“); hala = kde dojnice v ČR žije (i 80 % farem s kontaktem jsou haly, Eriksson 2022); změna by znamenala přegenerovat 16 s hlasu. | **KPZ: necháváme** |
| 4 | 2026-11-09 | Poměr zdrojů (KPZ: „z chovu v kravínech bychom měli mít hlavně české, etologie klidně zahraniční“): 11 českých / 5 zahraničních. Karta „Tele: ~8–15 l denně“ (Virginia Tech 2016) → **„Tele: ~8–20 l denně“** podle Náš chov 1/2026 („může vypít až 20 litrů… omezený systém 8–12 litrů“); zdrojový řádek zkrácen na „MZe 2006“. Zahraniční zůstávají: EFSA („hned“ – český podíl neexistuje; doplněk u zalehnutí), Eriksson 2022 (farmy s kontaktem v ČR nejsou), Beaver 2019 (s Bučkovou), Meagher 2019 (etologie). | ✅ ve scéně |

## v35b – zkušebně bez sloganu (2026-11-09) → nahrazeno v36

Slogan vystřižený přímo z vo.wav v29 (skript `strih-bez-sloganu.py`, kopie scény) – 2:57,1. Soubory smazány ve v36 (jsou v historii gitu).

## v36 (2026-11-09) – bez sloganu, pomalejší hlas

KPZ: „Jsme na 2:57, co ten hlas zpomalit na 2:59? Přijde mi to lepší teď bez toho hesla.“
- `vo-v36.json` = vo-v29 bez `alt3`; `alt2b` pauza 0,63 s (stejná mezera jako ve v35b); `dem1` s pevným `previous_text` „Zvíře není stroj ani zboží.“ → stejný take z cache; **tempo 1,022 → 1,0118** (hlas o ~1 % pomalejší). Vše z `el-cache`, nic se negenerovalo (tts.py spuštěn s vypnutým `el_request`).
- Hlavní scéna `reel-kpz-foto.html` načítá `assets-v36`; záběr 11 (tmavý slogan) se přeskočí díky `HAS('alt3')`.
- Délka **2:58,7**. Render `out/kpz-telata-reel-v36.mp4`. Scénář `scenar-v36.md`.

## v37 (2026-11-09) – pokus: bez „Odnese to … tele a jeho máma“ → **zamítnuto, zpět na v36**

KPZ: „Zkusme verzi, kde odděláme ‚Odnese to tele a jeho máma‘, je to tam dvakrát. A o to víc to natáhneš, aby hlas nebyl tak rychlej. Je to jen pokus – když to tam bude chybět, zůstaneme u v36.“
- `vo-v37.json`: hyg4 a cru3 s `cut_after` („vytvořili.“, „jedno místo.“) – nová volba `tts.py`, usekne zbytek věty z nahrávky v cache; `say` celé původní → stejný take, sousedé beze změny. Pauza po obou 0,6 s (místo 0,23 / 0,14), ať „Odebrat tele“ chvíli visí.
- Tempo 1,0118 → **0,9854** (hlas ~1,5 % pomalejší než přirozený, o ~2,6 % pomalejší než v36). Délka **2:58,6**. Nic se negenerovalo.
- Scéna: „Odebrat tele“ naskočí při „které sami vytvořili“ / „nahromadí“ (`hasW`), s větou „Odnese“ funguje i dál (v36).
- Návrat na v36: v `reel-kpz-foto.html` načíst `assets-v36/vo-timing.js`.
- **KPZ:** „Podle mě to tam chybí. Sice cítím, jak je text pomalejší, ale chybí to tam. Zůstaneme u předchozí verze.“ → scéna zpět na `assets-v36` (platná verze = **v36**, `out/kpz-telata-reel-v36.mp4`). `vo-v37.json` / `assets-v37` ponechány jako záznam pokusu.

## v38 (2026-11-18) – dvě nové fotky od KPZ (hlas v36) – vyrenderováno, out/kpz-telata-reel-v38.mp4

KPZ: „Ke krávám, jak tam je pár fotek z kravína, ještě přihoď tu fotku přes ten plot. U telat bych přidal taky jednu – ty telata, ale rozmaž známky, ať nejdou přečíst.“
- Hook 0:15: kreslená bouda („v samostatném boxu“) → **skutečná fotka dvou telat v boudách** při „přestože je to společenské zvíře“ (štítek „Společenské zvíře“ nad fotkou). Čísla na 4 známkách rozostřená (`tag_retouch.py --rect`).
- Hygiena 0:40: po fotce boxů (výkaly a moč) **kravín přes plot s hromadou hnoje** při „průběžně“, pak kreslená hala s úklidem.
- Obě s nápisem „Ilustrační záběr“. Délka beze změny 2:58,7.

## v39 (2026-11-18) – „Většinou je to ale hned.“

KPZ: „V 0:10 bych dal místo ‚Často‘ ‚Většinou‘.“ + „Je to korektní? Podle našich informací je to většinou hned. Nebo do hodiny nebo tak.“
- Nově namluvena jen věta hook2 (stejné nastavení, `next_text` připnutý), hook3 s připnutým původním `previous_text` → ostatní věty z cache. Tempo 1,0118 → 1,0133 (delší slovo) → **2:58,7**.
- Štítek „V praxi často: hned“ → „V praxi většinou: hned“; popisek upraven.
- Opora: EFSA 2023 „the great majority of dairy farms separate dam and calf immediately after birth“ (EU) + metodika VÚŽV 2023 doporučuje do 2 h + zkušenost KPZ. Český podíl „hned“ nikdo neměřil (Staněk 2014 jen „do 12 h“ na 87,5 % farem).
- Render `out/kpz-telata-reel-v39.mp4`.

## v40 (2026-11-18) – věta o metodice VÚŽV

KPZ: „Tak tam dej tu metodiku.“ → „Nevím, jak to namluvit.“ → „Buď ‚Většinou do dvou hodin, což potvrzuje i metodika…‘, nebo jen ‚Výzkumný ústav živočišné výroby dokonce doporučuje do dvou hodin.‘ – tak, aby to dávalo smysl.“
- Zvolena 2. varianta: první by nebyla pravda (metodika 2 h **doporučuje**, praxi nepotvrzuje; „většinou do 2 h“ nikdo v ČR neměřil) a vypadlo by jediné změřené české číslo (12 h, 87,5 %).
- Nový segment `hook1b` „Výzkumný ústav živočišné výroby dokonce doporučuje do dvou hodin.“ (nově namluven jen on); hook2 s připnutým původním `previous_text` → stejný take. Řada 12 h → 2 h → hned.
- Štítek „VÚŽV doporučuje: do 2 h“ (vystřídá ho „V praxi většinou: hned“); zdroj „do 2 h – metodika VÚŽV (Malá a kol. 2023)“; popisek doplněn.
- +3,8 s → **tempo 1,0133 → 1,0362** (hlas ~3,6 % rychleji než přirozený; v29 byl 2,2 %) → 2:58,8.

## v41 (2026-11-18) – zpět „Často je to ale hned.“

KPZ: „Dal bych tam ‚Často je to ale hned‘, protože my nevíme, jak často to je.“
- hook2 = původní take z v36 (cache), hook1b s připnutým `next_text` z v40 → stejný take. Nic se negenerovalo. Tempo 1,0347 → **2:58,8**.
- Štítek zpět „V praxi často: hned“, popisek upraven.

## v42 (2026-11-18) – začátek výzkumným ústavem, bez „do 12 hodin“ → **zamítnuto, platí v41**

KPZ: „Já ale chtěl oddělat to do těch 12 hodin. A začít tím výzkumným ústavem.“
- hook1 nově: **„Podle Výzkumného ústavu živočišné výroby by tele nemělo zůstat u matky déle než dvě hodiny.“** (eleven_v3 bez kontextu jako dřív hook1; namluvena jen tato věta). Metodika doslova „do 2 h doporučuje“ neříká (viz overeni-tvrzeni I) → formulace podle textu metodiky. hook1b vypuštěn, hook2 „Často je to ale hned.“ původní take.
- Grafika: velké „Max. 2 h“ + „u matky – podle VÚŽV (metodika 2023)“ (místo „Do 12 h / 87,5 %“); štítek „V praxi často: hned“. Zdroj: „2 h – metodika VÚŽV (Malá a kol. 2023): telata u matky déle než 2 h víc onemocní · hned – EFSA 2023“.
- Tempo 1,016 → **2:58,8**. Popisek upraven (87,5 % už ve videu není).
- **KPZ:** „Ne, to zní debilně. Kde jsme vzali těch 12 hodin? To je doporučení?“ → (12 h = změřená praxe, Staněk 2014 / Šárová 2021) → „Nechme verzi 41.“ Scéna a popisek vráceny na v41 (`assets-v41`), render v42 zastaven. **Platná verze = v41** (`out/kpz-telata-reel-v41.mp4`).
- Připravená odpověď, kdyby někdo napadl „doporučuje do dvou hodin“: metodika VÚŽV 2023 (Malá a kol., s. 6) – „Včasné oddělení telete od matky … má pozitivní vliv na snížení incidence onemocnění. U telat, která zůstala u krav po dobu delší než 2 hodiny, byla prokázána vyšší frekvence výskytu onemocnění.“

## v43 (2026-11-18) – v41 + kravín přes plot bez přepálení

KPZ: „U té fotky kravínu v 0:44 trošku stáhnout tu přeexponovanost.“ → `kravin-pres-plot-upr.jpg`: světla stažena (33 % plochy bylo přepálených – nebe, bílá zeď; teď nic nad 230), jemný kontrast ve středech a sytost, ať fotka nezšedne. Hlas v41 beze změny, 2:58,8. Render `out/kpz-telata-reel-v43.mp4`.

## v44 (2026-11-24) – další dvě fotky kravínů, rychlé střídání

KPZ: „Jak tam ukazujeme ty kravíny, přidej ještě tyto dva obrázky. V jednom jde vidět známka, rozbluruj. A nenatahuj to video, klidně ať se kravíny střídají rychle.“ + „Ten první ukazuje detail těch hoven. Mezi slámou.“
- Hygiena 0:37–0:45, 6 fotek po ~1 s (přejezd 0,3 s místo 0,45 s): hala zhora („velkokapacitní haly“) → krávy ve slámě („spousta krav“) → **boxy z boku** („pod jednou střechou“) → **výkaly mezi slámou u žlabu** („výkaly a moč“) → boxy na roštech („přibývají průběžně“) → kravín přes plot („A i když se“).
- Čísla na známkách rozostřená, „Ilustrační záběr“. Hlas v41 beze změny, 2:58,8. Render `out/kpz-telata-reel-v44.mp4`.

## Thumbnail (2026-11-24)

KPZ: „Můžeš k tomu udělat thumbnail?“ → `thumbnail.html` (1080×1920, styl KPZ): nadpis z hooku „Krabice mléka z obchodu začíná porodem.“, kráva a od ní odtržené tele (stejné výstřižky jako v hooku), štítek „Tele pryč od mámy“. Vše podstatné ve středu 3:4 (y 240–1680) kvůli mřížce profilu. Render: `node …/render.mjs thumbnail.html --still 1 --out out/thumbnail-v1.png` → `out/kpz-telata-thumbnail.jpg` + náhled mřížky `out/kpz-telata-thumbnail-mrizka-3x4.jpg`.

## v45 (2026-11-26) – delší pauza před „Ať hned, nebo později“ (KPZ: „chci jen toto, renderuj“)

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-11-26 | 0:20 – delší pauza před „Ať hned, nebo později“ (KPZ: „trošku prodloužit, jestli můžeš“). `vo-v45.json`: pauza po hook3 0,23 → **0,55 s**, tempo 1,0347 → 1,0366 (dorovnání délky), vše z cache → `assets-v45`, 2:58,8. Scéna přepnuta na `assets-v45`. Render `out/kpz-telata-reel-v45.mp4`. | ✅ |

## Plátno 16:9 – VeganFest (2026-11-26)

KPZ: „Udělej širokoúhlou verzi videa. Budeme to pouštět na VeganFestu mezi přednáškami na plátně. Takže žádný socky.“ → volby: nové rozvržení 16:9, přirozená rychlost hlasu, „Zdroje v popisku“ vystřihnout, titulky nechat. + „Zdroje v popisku oddělej. A klidně to audio může být ještě pomalejší. Normální vyprávění prostě.“
- **Hlas** `vo-platno.json` (z v45): tempo **0,95** (o 5 % pomaleji než přirozený hlas), pauzy mezi větami ×1,7 (min. 0,35 s), uvnitř souvětí až 0,28 s, outro `cut_after` „zvířata.“ (bez „Zdroje v popisku“), konec drží logo 3 s. Vše z cache → `assets-platno`, **3:25**.
- **Obraz** `reel-kpz-foto-16x9.html` (1920×1080) vzniká `python3 make-wide.py` ze svislé scény + `wide.css` (text vlevo, fotky/kresby vpravo, kruhy uprostřed, titulky ~y 975, zdroj dole přes šířku, logo vlevo nahoře; „Zdroje v popisku“ skryté). Svislá scéna nově počítá posun úvodní fotky z pozic a odjezdy prvků mimo obraz podle šířky (`OFF`) – svislý výstup beze změny.
- Render: `node …/render.mjs reel-kpz-foto-16x9.html --audio assets-platno/vo.wav --out out/kpz-telata-platno-16x9.mp4`.
- Změny ve svislé verzi se do plátna dostanou novým `python3 make-wide.py` (nové prvky potřebují pozici ve `wide.css`).

## v46 (reel, 2026-11-29) – delší pauza a pomalejší otázka „Není to bizarní důsledek systému?“

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-11-29 | 1:46 „Není to bizarní důsledek systému?“ – KPZ: „mezeru za tím, ať víc vyzní otázka; případně poslední slovo víc jako otázku“. `vo-v46.json`: pauza po bon5 0,19 → **0,8 s** (jako ve v16), tempo 1,0366 → 1,040 → 2:58,8. Nové take otázky (eleven_v3 seed 7/21/33, v2 seed 77) změřeny – stoupání na konci −2,4 až +1,1 půltónu; současný take (v2, bez kontextu, seed 33) **+3,8 půltónu = pořád nejvíc** → nechán. Nové take jsou v `el-cache`. | ✅ |
| 2 | 2026-11-29 | KPZ: „Ta otázka je furt taková rychlá.“ → ukázky A/B/C s větou před i po (KPZ: „pošli to s větou předtím a potom, abych slyšel kontrast“) → **„Chci verzi C“**: jen otázka `"tempo": 0.86` (o ~17 % pomaleji než zbytek; nová volba segmentu v `tts.py`), zbytek tempo 1,040 → 1,0426 → **2:58,8**. Render `out/kpz-telata-reel-v46.mp4`. | ✅ |

## v47 (reel, 2026-11-29)

KPZ: „V 1:44 zkrať tu pauzu za otázkou tak o 20 %.“ → `vo-v47.json`: pauza po bon5 0,8 → **0,64 s**, vše z cache, **2:58,7**. Render `out/kpz-telata-reel-v47.mp4`.

## v48 (reel, 2026-11-29)

KPZ: „Ještě o 10 %.“ → pauza za otázkou 0,64 → **0,58 s**, vše z cache. Render `out/kpz-telata-reel-v48.mp4`.

## v49 (reel, 2026-11-29)

KPZ: „Ještě zkrať mezeru o 10 %.“ → pauza za otázkou 0,58 → **0,52 s**, vše z cache. Render `out/kpz-telata-reel-v49.mp4`.

## v50 (reel, 2026-11-29)

KPZ: „Ještě to zkrať o 10 %.“ → pauza za otázkou 0,52 → **0,47 s**, vše z cache. Render `out/kpz-telata-reel-v50.mp4`.

## v51 (reel, 2026-11-29)

KPZ: „Ještě o 10 % to zkrať.“ → mezera za otázkou 0,47 → **0,42 s**, vše z cache. Render `out/kpz-telata-reel-v51.mp4`.

## v52 (reel, 2026-11-29) – **FINÁLNÍ VERZE REELU**

KPZ: „Ještě to zkrať o 10 %, myslím tu mezeru. Pošli zvukovou ukázku.“ → mezera za otázkou 0,42 → **0,38 s**, vše z cache, 2:58,4. Poslána jen ukázka `out/v52-ukazka-otazka.mp3`; scéna už načítá `assets-v52`.
- KPZ: „OK, pošli mi to takto. To bude final.“ → render `out/kpz-telata-reel-v52-final.mp4` (2:58,4). Zdroj pravdy: `reel-kpz-foto.html` + `vo-v52.json` / `assets-v52` (vo.wav se skládá z `el-cache` přes `tts.py`).

## v53 (reel, 2026-12-01) – nový finál

KPZ: „V 1:04 ‚Přeplněná hala‘? Místa tam mají spousty – jde o to, že tam zůstávají bakterie z výkalů a krávy nemůžou jinam. „Plná výkalů“ zní jako hromady hoven – většinou se uklízí, zůstávají vodové zbytky.“ → 10 návrhů → „1 je super“.
- Schéma hygieny: Problém **„Stovky krav, jedna podlaha“** (místo „Přeplněná, špinavá hala“), přeškrtnuté řešení **„Pastva a víc prostoru“** (místo „Víc prostoru a úklid“).
- Bizarní kruh: uzel **„Stovky krav, jedna podlaha“** (místo „Málo místa, výkaly“).
- Hlas v52 beze změny, 2:58,4. Render `out/kpz-telata-reel-v53.mp4`.
- Dotaz KPZ „víme, že jich v kravíně bývají stovky?“ → průměrné stádo holštýnek 327 krav (KU 2023/24), Staněk 2014: 326; na jednu halu data nejsou (viz overeni-tvrzeni J). **KPZ: nechat „Stovky krav, jedna podlaha“.**

## v54 (reel, 2026-12-01)

KPZ: „Můžou holštýnky být v zimě na pastvě?“ (rešerše L: venku ano, pastva jen v sezóně) → „A co tam dát jen víc prostoru?“ → „Víc prostoru nevadí, dej to tam.“
- Schéma hygieny: přeškrtnuté řešení **„Víc prostoru“** (místo „Pastva a víc prostoru“) – stejné jako u zalehnutí (společný kořen problému).
- Hlas v52 beze změny, 2:58,4. Render `out/kpz-telata-reel-v54.mp4`.

## v55 (reel, 2026-12-01) – nahrazeno v56

KPZ: „Můžeme říct ‚Často je to ale hned‘? … aby vegani neřekli ‚zlehčujete to‘ a zemědělci ‚vymýšlíte si‘“ → „Často zní, že jen občas“ → **„dej tam jedničku“**.
- Místo „Výzkumný ústav … dokonce doporučuje do dvou hodin. Často je to ale hned.“ → **„Většinou už během prvních hodin, někde i hned.“** (nová jen tato věta; id hook2).
- Štítek „Většinou do pár hodin, někde hned“ (naskočí s větou; tele se vytrhne při „hned“), štítek VÚŽV 2 h pryč. Zdroj: EFSA 2023, Zemědělský svaz ČR 2019. Popisek a zdroje pro sítě upraveny.
- Uvolněné ~2 s → tempo 1,0426 → 1,030 (hlas o kousek pomalejší), **2:58,4**.

## v56 (reel, 2026-12-01) – nahrazeno v57

KPZ: „Furt mi přijde, že to zní: do 12 hodin a občas někde i dřív.“ → otočit pořadí → „Na naprosté většině velkochovů…? Do dat započítáváme i Frantíka s pěti kravami.“ (ne – průzkum Staněk 2014: 136 farem, průměrně 326 krav) → „jednička dobrá, jen ta poslední věta“.
- hook1 **„Na českých farmách se tele odebírá matce většinou hned nebo během pár hodin po porodu.“** (eleven_v3 bez kontextu), hook2 **„Na naprosté většině velkochovů nejpozději do 12 hodin.“** – obě nově namluvené.
- Obraz: štítek „Většinou hned nebo do pár hodin“ při „většinou“, tele se vytrhne při „hned“, pak velké „Do 12 h“ + „na 87,5 % ze 136 velkochovů (VÚŽV 2014)“. Zdroj: „hned / pár hodin – EFSA 2023, Zemědělský svaz ČR 2019 · do 12 h – Staněk… (136 farem, průměrně 326 krav)…“. Popisek a zdroje pro sítě upraveny.
- Tempo 1,0345 → **2:58,7**.

## v57 (reel, 2026-12-01)

KPZ: „Přemýšlím, jestli neoddělat těch 12 hodin úplně.“ → doporučeno: jen z hlasu, na obrazovce nechat → „OK, udělej rovnou nový render.“ + „Sedí k tomu teď zdroje?“
- Hlas: věta „Na naprosté většině velkochovů nejpozději do 12 hodin.“ vystřižena (z cache, nic nového). Pauza po „…hned nebo během pár hodin po porodu.“ 0,8 s, tempo 1,0345 → **1,015** (uvolněný čas = pomalejší hlas), **2:58,6**.
- Obraz: „Do 12 h“ + „nejpozději · na 87,5 % ze 136 velkochovů (VÚŽV 2014)“ naskočí na konci věty jako doklad.
- Audit zdrojových řádků: všechny odpovídají tvrzením; nově zdroj ke „Stovky krav, jedna podlaha“ (SCHHS KU 2023/24: 327 krav; Staněk 2014: 326) – i v popisku a textech pro sítě.
- Render `out/kpz-telata-reel-v57.mp4`.

## v58 (reel, 2026-12-01)

KPZ: „Spíš ‚V českých velkochovech…‘ (biochovatelé by se ozvali) + nesedí výška hlasu k ‚Tele pak…‘ + mělo by to navazovat na úvod.“ → v2 místo v3 (v3 byl o 5 půltónů výš) → „začátek věty nadšeně, jako nová kapitola“ → expresivnější take → „přidej ‚totiž‘“ → vybrána **dvojka**; dlouhá varianta „…ze kterých pochází drtivá většina mléka na trhu…“ zkoušena a zamítnuta (KPZ: „nejsem spokojený, ta informace tam být nemusí“).
- hook1 **„V českých velkochovech se totiž tele odebírá matce většinou hned nebo během pár hodin po porodu.“** – `eleven_multilingual_v2`, plný kontext, `voice_settings: {stability 0.3, style 0.5}`; výška −0,1 půltónu proti „Tele pak…“. Tempo 1,015, **2:58,7**.
- Zdroj ke „Stovky krav“: průměrně 272 krav na stáj (ČMSCH 2019) · stádo holštýnek 327 (SCHHS); popisek a texty pro sítě upraveny.
- Render `out/kpz-telata-reel-v58.mp4`.

## v59 (reel, 2026-12-01) – připraveno, nerenderováno

KPZ: „Teď je tam zbytečně velká pauza u ‚Tele pak tráví‘.“ → pauza po hook1 0,8 → **0,35 s**, „Do 12 h“ naskočí o chvilku dřív (0,6 s před „po porodu“), vše z cache, **2:58,3**. Poslána zvuková ukázka.

## v60 (reel, 2026-12-01) – KPZ: „tohle je ideál“, render `out/kpz-telata-reel-v60.mp4`

KPZ: „Ještě o 20 % to zkrať.“ → pauza před „Tele pak tráví…“ 0,35 → **0,28 s**, vše z cache. Poslána zvuková ukázka.

## v61 (reel, 2026-12-01)

KPZ: „Klidně to dej na 2:59 a zpomal text.“ (+ „to už člověk asi neucítí“) → tempo 1,015 → **1,011** (o 0,4 % pomaleji), **2:58,9**, vše z cache. Render `out/kpz-telata-reel-v61.mp4` (render v60 zastaven).

## v62 (reel, 2026-12-01)

KPZ: „Nedávej tam ‚Většinou hned…‘, ale ‚často hned, nebo pár hodin po porodu‘. To je podle mě nejvíc neprůstřelný.“ → 3 take → „Dvojka.“
- hook1 **„V českých velkochovech se totiž tele odebírá matce často hned, nebo pár hodin po porodu.“** – `eleven_multilingual_v2`, `voice_settings: {stability 0.3, style 0.5}`, seed 3; ostatní z cache. Tempo 1,0087, **2:58,9** (`vo-v62.json`, `assets-v62`).
- Obraz: štítek „Často hned, nebo pár hodin po porodu“ naskočí při „často“; „Do 12 h – nejpozději · na 87,5 % ze 136 velkochovů“ beze změny. Popisek a texty pro sítě sladěny.
- Render `out/kpz-telata-reel-v62.mp4`.

## Plátno 16:9 podle v62 (2026-12-03)

KPZ: „Už jsem to uzavřel a uploadnul. Teď udělej znovu verzi 16:9.“
- **Hlas** `vo-platno.json` nově z `vo-v62.json` stejným převodem jako poprvé: tempo 0,95, gap 0,32, breath_pause 0,28, pauzy ×1,7 (min. 0,35 s), outro `cut_after` „zvířata.“, konec drží logo 3 s. Řečnická otázka (bon5) `tempo` 0,81 = stejný poměr zpomalení proti zbytku jako v reelu (0,86 / 1,0087). Vše z cache → `assets-platno`, **3:20**.
- **Obraz** `python3 make-wide.py` z finální svislé scény (nový úvod, „Často hned, nebo pár hodin po porodu“, „Do 12 h“, fotky kravínů, „Stovky krav, jedna podlaha“, „Víc prostoru“) – `wide.css` beze změny, kontaktní archy 88 + 42 snímků bez kolizí.
- Render `out/kpz-telata-platno-16x9-v62.mp4`.
