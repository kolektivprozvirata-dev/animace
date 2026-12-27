# Úpravy do další verze – reel o kuřatech

Nové připomínky přidávat pod tabulku; nevyrábět bez pokynu KPZ.

## v1 (2026-10-29) – render `out/kpz-brojleri-reel-v1.mp4`, hlas `vo-v1.json` → `assets-v1/` (1:57,5), scénář `scenar-v1.md`

Scénář schválen KPZ („potvrzuju ti vše“), u otázek ze scénáře platí doporučení: 30–40 dní, investigace KPZ jen v popisku,
vykání divákům, ironická otázka místo „nevyplatí se“, provizorní fotky.

## v2 (2026-10-29) – render `out/kpz-brojleri-reel-v2.mp4`, hlas `vo-v2.json` → `assets-v2/` (2:18,7), scénář `scenar-v2.md`

Text KPZ (`hlas-v1.txt` → upravený). Viz hlavička `scenar-v2.md` (opravy pravopisu a věta o 110 milionech).

## v3 (2026-11-13) – render `out/kpz-brojleri-reel-v3.mp4`, hlas `vo-v3.json` → `assets-v3/` (2:42,8), scénář `scenar-v3.md`

Hlas pomaleji (`speed` 0.9, pauzy +0,15 s, čárky 0,22 s – celý namluvený znovu, hook0 beze změny), věta o přisypávání
podle KPZ (+ „Podestýlka se vyklidí…“ jako samostatný segment `pod2b`), řečnická otázka v `eleven_multilingual_v2` (seed 2)
místo `eleven_v3` (byla o 3,8 půltónu výš). Kontrola přepisem (ElevenLabs Scribe): text sedí slovo od slova.

## v4 (2026-11-13) – render `out/kpz-brojleri-reel-v4.mp4`, hlas `vo-v4.json` → `assets-v4/` (2:37,1), scénář `scenar-v4.md`

Tempo mezi v2 a v3 (`tempo` 1.05 nad nahrávkami v3, pauzy −0,075 s), „Jenže v hale je stále…“, důrazný konec „…nepočítá.“,
nová věta „A většina z nich se předtím týdny válí ve vlastních výkalech.“ + fotka a štítek v závěru. Přepis sedí na 393 slovech.

## v5 (2026-11-13) – render `out/kpz-brojleri-reel-v5.mp4`, hlas `vo-v5.json` → `assets-v5/` (2:39,3), scénář `scenar-v5.md`

„V posledních dnech“ místo týdnů (i v závěru a grafice), pojistka „A i když ano, ta stará zůstává pod ní.“ (Do v5 #4).
Přepis sedí na 401 slovech.

## v6 (2026-11-13) – render `out/kpz-brojleri-reel-v6.mp4`, hlas `vo-v6.json` → `assets-v6/` (2:40,0), scénář `scenar-v6.md`

„Z trusu se navíc…“, podpis „Kolektiv pro zvířata.“ jako konec + „Zdroje v popisku.“ jako tišší dovětek, vážnější úvodní otázka
(`eleven_multilingual_v2` místo `eleven_v3`). Přepis sedí na 402 slovech.

## v7 (2026-11-13) – render `out/kpz-brojleri-reel-v7.mp4`, hlas `vo-v7.json` → `assets-v7/` (2:39,3), scénář `scenar-v7.md`

Úvodní otázka: KPZ vybrali z ukázek dvojku (`eleven_multilingual_v2`, bez kontextu, seed 4). Jinak jako v6. Přepis sedí na 402 slovech.

## v8 (2026-12-03) – render `out/kpz-brojleri-reel-v8.mp4`, hlas `vo-v8.json` → `assets-v8/` (2:48,9), scénář `scenar-v8.md`

Konec jako u telat: „Kolektiv pro zvířata. Zdroje v popisku.“ jednou větou – stejná nahrávka z cache telat (kpz-telata v62,
tempo 1,0087 jen pro tuto větu). Nové věty po „…válí ve vlastních výkalech“: pes a kočka („ani den“), otázka „Proč by si to
zasloužila kuřata?“ (v renderu ukázka 3 = seed 2) a „Maso z takových hal přitom prodává většina obchodních řetězců.“ (odhad
MZe 95 %). Grafika: pes a kočka v pelíšku, „?“, regál s vaničkami. Přepis sedí na 427 slovech.

## v9 (2026-12-26) – render `out/kpz-brojleri-reel-v9.mp4`, hlas beze změny (`vo-v8.json` → `assets-v8/`, 2:48,9), scénář `scenar-v8.md`

Jen grafika (KPZ: „ikonky by měly být v našem KPZ grafickém stylu“, „kočku a psa dej realný“): pes a kočka (2:25) = utržené kusy
skutečných fotek místo kreslených (pelíšek je přímo na fotce psa); regál (2:31) = vanička „KUŘECÍ“ jako linoryt nálepka KPZ
s výstřižkem fotky syrového kuřete od KPZ, cenovky „Kč“ krémové s linorytem, police jako potištěné pruhy. Fotky psa a kočky
jsou provizorní (`assets/foto-provizorni/README.md`), kuře od KPZ (`assets/foto-kpz/README.md`).

## v10 (2026-12-27) – render `out/kpz-brojleri-reel-v10.mp4`, hlas beze změny (`vo-v8.json` → `assets-v8/`, 2:48,9)

KPZ: „1:19 – ten výkrm je 4 týdny cca nebo něco mezi 4 a 5ti.“ Kalendář „Výkrm · zhruba 5 týdnů“ (35 dní) → „Výkrm · 4–5 týdnů“
a odškrtá se 30 dní, „Jatka“ hned za posledním dnem. Sjednoceno i jinde: „DEN 35“ v úvodu (pruh podestýlky) a u růstu → „DEN 30“
(hlas říká „kolem 30 dní“, na obrazovce „ČR: 30–35 dní“).

## v11 (2026-12-27) – render `out/kpz-brojleri-reel-v11.mp4`, hlas `vo-v11.json` → `assets-v11/` (2:49,6), scénář `scenar-v11.md`

Úvodní otázka víc jako otázka: 24 nových verzí, ukázky 1–3 (seed 8 / 19 / 11) + současná se zvednutým koncem → KPZ: **1 (seed 8)**
(„dvojka taky není špatná, hodně podobná“). **„Výkaly“ místo „trus“** ve 4 větách hlasu (nově namluvené jen ty, přepis Scribe sedí),
v grafice, zdrojích a popisku; zákonný název „drůbeží trus s podestýlkou“ jen jako citace. Text hlasu `hlas-v11.txt`.

## Do v12 (sbírá se – nevyrábět, dokud KPZ neřekne)

| # | datum | úprava | stav |
|---|---|---|---|
| 1 | 2026-10-29 | **Fotky KPZ** místo provizorních (`assets/foto-provizorni/README.md`): (a) malá kuřátka v čisté hale – polaroid „Den 1“ a pointa, (b) hala na konci výkrmu – hook nebo „leží“ (zatím jen schéma), (c) kuře ležící v podestýlce – hook + „leží“ + závěr (v4), (d) dospělé kuře celé, vidět nohy – popáleniny. Přidat „Ilustrační záběr“. | čeká na fotky |
| 2 | 2026-10-29 | (z v1) Řečnická otázka „Měnit podestýlku zvířatům…?“ zní skoro oznamovacím tónem (z 9 verzí nejlepší původní). Když vadí: kratší otázka, např. „Proč ji měnit, když za pár týdnů jedou na jatka?“ – zeptat se KPZ. | v3: nový take stoupá +3,7 půltónu, výška jako okolí – čeká na poslech KPZ |
| 3 | 2026-10-29 | (z v2) KPZ vypustili „Kuře není jídlo. Je to někdo.“ – vrátit? | k rozhodnutí |
| 4 | 2026-11-13 | (z v3) Bezpečnější varianta přisypávání: „…nejspíše neděje. A i když ano, ta stará zůstává pod ní.“ – na námitku „přistýláme“ (viz `overeni-tvrzeni.md`). | hotovo ve v5 |
| 5 | 2026-11-13 | (z v6) Úvodní otázka zní „chcíple“, hlavně konec – vybrat z ukázek 1–4 (bez kontextu seed 3 / 4 / 1; nápověda „zeptal se vážně a důrazně“ seed 4), pak render v7. | hotovo ve v7 – vybrána 2 (seed 4) |
| 6 | 2026-12-03 | (z v8) Otázka „Proč by si to zasloužila kuřata?“ – ukázky 1–4 s větou před i po (1 = bez seedu, 2 = seed 1, 3 = seed 2, 4 = seed 3); v renderu 3. Když KPZ vyberou jinou, jen přepnout seed u `pet2` a přerenderovat. | čeká na výběr KPZ |
| 7 | 2026-12-17 | Jiný hlas? Zkoušen hlas `QQEK…` (ukázka 3 „nezní špatně“) a 4 výchozí ženské hlasy – KPZ: zůstat u původního hlasu (`ukazky-hlasu/`). Zpracování po odstavcích jde případně použít i se současným hlasem (ukázka 4). | rozhodnuto – hlas beze změny |
| 8 | 2026-12-26 | (z v9) Fotky psa a kočky (Unsplash přes dataset) a syrového kuřete (od KPZ) – před zveřejněním ověřit původ a licenci, případně nahradit fotkami KPZ. | k ověření |
| 9 | 2026-12-27 | (z v10) Trus „odhadem dvě kila“ je spočítaný z 35 dní (normativ vyhl. 377/2013 Sb.: 18,8 kg na místo za rok → 35 dní ≈ 1,8 kg). Při ~30 dnech vychází ≈ 1,5 kg (hala 30 000 kuřat ≈ 46 t, ne 54 t). Varianta: „Za celý výkrm odhadem kilo a půl – skoro tolik, kolik kuře samo váží.“ (namluvit jen tuto větu, na obrazovce „≈ 1,5 kg“, zdroj „≈ 46 t“). | rozhodnuto 2026-12-27 – KPZ: **nechat dvě kila** |
