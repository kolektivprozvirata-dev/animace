# Ukázky hlasu (2026-12-17)

KPZ: současný hlas (`dSByRdUbTGloB7TFA1qD`) zní „moc strojově – je to profi dabér a zároveň AI“. Srovnání na stejném textu
(úvod reelu + pes/kočka a otázka), 321 znaků:

| ukázka | hlas | zpracování |
|---|---|---|
| 1 | současný | jako reel v8 (cut z `assets-v8`): po větách, speed 0.9 + tempo 1.05, bez nádechů |
| 2 | `QQEKqkfC43uPPOnuPhjI` (poslal KPZ) | jako reel (`B-novy-jako-reel.json`) |
| 3 | `QQEKqkfC43uPPOnuPhjI` | přirozeněji (`C-novy-prirozene.json`): odstavec jedním požadavkem, nádechy ponechané, speed 0.95 bez tempa, stability 0.4 |
| 4 | současný | přirozeněji (`D-soucasny-prirozene.json`) |

Znovu sestavit (z cache, nic se neplatí):

    python3 .claude/skills/vox-animation/scripts/tts.py scenes/kpz-brojleri/ukazky-hlasu/C-novy-prirozene.json --out-dir /tmp/ukazka-c

Nový hlas mluví při stejném nastavení zhruba o 19 % pomaleji (ukázka 26,3 s proti 22,1 s) – celý reel by vyšel ~3:20, tj. nad limitem
2:59; při výběru doladit `speed` / `tempo`. Přepis (Scribe) ukázek 2–4 sedí slovo od slova.

## Ženské hlasy (2026-12-17)

KPZ: „Ukázka 3 nezní špatně. Co nějakej ženskej hlas? … Nepošlu ID, vyber nějaký.“ Klíč v prostředí nemá `voices_read`
(knihovna) ani `voice_generation` (návrh hlasu podle popisu), takže rodilé české hlasy vybrat nejde. Zkoušeny výchozí ženské
hlasy ElevenLabs (anglické, česky přes `eleven_multilingual_v2`) se stejným textem a zpracováním jako ukázka 3:

| ukázka | hlas | voice_id | délka |
|---|---|---|---|
| E | Sarah | `EXAVITQu4vr4xnSDxMaL` | 22 s |
| F | Matilda | `XrExE9yKIg1WjnnlVkGX` | 24 s |
| G | Jessica | `cgSgspJ2msm6clMCkdW9` | 22 s |
| H | Alice | `Xb7hH8MSUJpSbSDYk0k2` | 26 s |

Přepis (Scribe) sedí u všech, přízvuk ale přepis nezachytí – posoudit poslechem. Rodilé české ženské hlasy: KPZ pošle ID
z knihovny, nebo klíči přidá právo Voices: Read.

**Výsledek (2026-12-17):** ženské hlasy KPZ odmítli („zní to vše na kokot“), zůstává původní hlas `dSByRdUbTGloB7TFA1qD` – reel v8 beze změny.
