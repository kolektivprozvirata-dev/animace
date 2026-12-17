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
