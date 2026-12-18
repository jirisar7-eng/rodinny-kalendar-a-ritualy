# Rodinný kalendář a rituály — kostra 0.1.0

Schválená Jiřím 18. 12. 2026, zdroj v tomto repu; žádný deploy ani publikování.

Kalendář péče (střídání, předání, lékař, škola, svátky), připomínky, šablony rodinných
rituálů a export/import JSON. CZ+SK, 7 typů událostí, 6 šablon rituálů.

**Citlivá data jen lokálně v zařízení.** Sdílení mezi rodiči je výchozí vypnuté a zapne se
jen se souhlasem obou rodičů; export, import i sdílení jsou za rodičovským PINem.
Před vydáním je nutná právní revize (NOT_VERIFIED). Nic není pushnuté, nasazené ani publikované.

## Struktura
- `src/obsah.mjs` — typy událostí, šablony rituálů CZ+SK, výchozí přepínače
- `src/aplikace.mjs` — CRUD událostí, rozsahy, připomínky, export/import JSON (s PINem),
  podmínka sdílení (přepínač + souhlas obou), lokální uložení
- `src/rodice.mjs` — jednotná rodičovská sekce (5 kategorií, PIN jen na chráněné vč.
  sdílení a exportu, aktualizace bez PINu, Účet rodiče / Synthesis ID prepared a vypnutý)
- `control-registrace.json` — prepared, hidden, přepínače off
- `nahled.html` — mobilní náhled 390 px (noindex); `screenshoty/`
- `testy/` — `node --test "testy/*.test.mjs"`
