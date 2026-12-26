# Provizorní fotky (jen náhled – nahradit fotkami KPZ)

Fotobanky jsou z prostředí blokované, proto fotky z veřejného datasetu na Hugging Face:
**`xiannovoa/poultry-weight-dataset`** (licence MIT; fotky brojlerů při vážení, zřejmě pokusný chov).
Nejsou z českých hal a neukazují konec výkrmu – slouží jen k tomu, aby bylo vidět rozvržení záběrů.

| soubor | zdroj (řádek datasetu) | úprava | kde ve videu | čím nahradit (fotka KPZ) |
|---|---|---|---|---|
| kuratko-stoji.jpg → `vystrizky/kuratko-stoji.png` | 87 | výstřižek | růst – Den 1 | jednodenní kuře celé (výstřižek) |
| kuratko-cista-podestylka.jpg → `vystrizky/kuratko-cista-podestylka.png` | 93 | utržený kus | „fotka z haly“ – Den 1 (polaroid), pointa | **(a) malá kuřátka v čisté hale** |
| kure-velke-vaha.jpg → `vystrizky/kure-velke-vaha.png` | 30 | výstřižek i s váhou | růst – „kolem dvou kil“ | dospělé kuře (váha může zůstat) |
| kure-velke-vaha.jpg → `vystrizky/kure-velke.png` | 30 | výstřižek, váha vymaskovaná | důsledky – šipky chodidla / hlezna / hruď | **(d) dospělé kuře celé, vidět nohy** |
| kure-sedi-podestylka.jpg → `-upr.jpg` → `vystrizky/kure-sedi-tvar.png` | 65 | váha přemalovaná slámou, nepravidelný kus | hook + „leží většinu dne“ (záměrná návaznost) | **(c) kuře ležící v podestýlce na konci výkrmu** |
| — | — | — | hala (schéma shora, kresba) | **(b) hala na konci výkrmu** (utržený kus) |

Postup výstřižků:

    python3 .claude/skills/vox-animation/scripts/cutout.py kuratko-stoji.jpg vystrizky/kuratko-stoji.png --largest
    python3 .claude/skills/vox-animation/scripts/cutout.py kuratko-cista-podestylka.jpg vystrizky/kuratko-cista-podestylka.png --piece --crop 0,330,722,1330 --seed 3
    python3 .claude/skills/vox-animation/scripts/cutout.py kure-velke-vaha.jpg vystrizky/kure-velke-vaha.png --largest
    python3 .claude/skills/vox-animation/scripts/cutout.py kure-sedi-podestylka-upr.jpg vystrizky/kure-sedi-tvar.png --piece --shape blob --crop 470,110,1185,722 --seed 5

(`kure-velke.png`: matte z `cutout.py` s vymaskovanou plošinou váhy – nohy a kroužek ponechané podle barvy.)

## Pes a kočka (v9, 2026-12-26)

Z datasetu **`wtcherr/unsplash_20k`** (fotky z Unsplash, 512 px) – `hf_photos.py "cat|cats|kitten|dog|dogs|puppy" …`.
Unsplash licence volné použití dovoluje, ale autora z datasetu dohledat nejde – před zveřejněním ověřit nebo nahradit.

| soubor | zdroj (soubor z datasetu) | úprava | kde ve videu |
|---|---|---|---|
| kote-deka.jpg → `vystrizky/kote-deka-tvar.png` | `01_2_0570` | utržený kus | „Svého psa nebo *kočku*…“ (2:25) |
| pes-pelisek.jpg → `vystrizky/pes-pelisek-tvar.png` | `01_0_0758` | utržený kus, **štítek výrobce na pelíšku rozmazaný** (měkká maska) | „Svého *psa*…“ (2:25) |

    python3 .claude/skills/vox-animation/scripts/cutout.py kote-deka.jpg vystrizky/kote-deka-tvar.png --piece --shape blob --crop 50,80,470,740 --seed 6
    python3 .claude/skills/vox-animation/scripts/cutout.py pes-pelisek.jpg vystrizky/pes-pelisek-tvar.png --piece --shape blob --crop 30,250,512,683 --seed 4
    # pak rozmazat štítek: GaussianBlur(9) přes zaoblený obdélník (200,312)–(300,362) s maskou rozmazanou o 7 px
