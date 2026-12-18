// Rodinný kalendář a rituály — kostra 0.1.0, vlastní obsah CZ+SK.
// Citlivá data jen lokálně v zařízení. Sdílení mezi rodiči jen se souhlasem obou,
// výchozí vypnuté. Právní revize nutná před vydáním (NOT_VERIFIED).
export const PROJEKT = { id:"rodinny-kalendar-a-ritualy", verze:"0.1.0",
  nazev:{cs:"Rodinný kalendář a rituály",sk:"Rodinný kalendár a rituály"},
  soukromi:{ cs:"Data zůstávají jen v tomto zařízení. Sdílení je vypnuté a zapne se jen se souhlasem obou rodičů.",
              sk:"Dáta zostávajú len v tomto zariadení. Zdieľanie je vypnuté a zapne sa len so súhlasom oboch rodičov." },
  revize:{stav:"NOT_VERIFIED",cs:"Před vydáním je nutná právní revize.",sk:"Pred vydaním je nutná právna revízia."} };
export const TYPY_UDALOSTI = [
  {
    "id": "pece",
    "nazev": {
      "cs": "Péče o dítě",
      "sk": "Starostlivosť o dieťa"
    }
  },
  {
    "id": "predani",
    "nazev": {
      "cs": "Předání dítěte",
      "sk": "Odovzdanie dieťaťa"
    }
  },
  {
    "id": "lekar",
    "nazev": {
      "cs": "Lékař",
      "sk": "Lekár"
    }
  },
  {
    "id": "skola",
    "nazev": {
      "cs": "Škola",
      "sk": "Škola"
    }
  },
  {
    "id": "svatek",
    "nazev": {
      "cs": "Svátky a narozeniny",
      "sk": "Sviatky a narodeniny"
    }
  },
  {
    "id": "ritual",
    "nazev": {
      "cs": "Rodinný rituál",
      "sk": "Rodinný rituál"
    }
  },
  {
    "id": "jine",
    "nazev": {
      "cs": "Jiné",
      "sk": "Iné"
    }
  }
];
export const SABLONY_RITUALU = [
  {
    "id": "vecerni-cteni",
    "nazev": {
      "cs": "Večerní čtení",
      "sk": "Večerné čítanie"
    },
    "popis": {
      "cs": "Krátká pohádka před spaním, i po telefonu, když dítě spí u druhého rodiče.",
      "sk": "Krátka rozprávka pred spaním, aj po telefóne, keď dieťa spí u druhého rodiča."
    }
  },
  {
    "id": "vikendovy-vylet",
    "nazev": {
      "cs": "Víkendový výlet",
      "sk": "Víkendový výlet"
    },
    "popis": {
      "cs": "Malý společný plán na víkend podle toho, u koho dítě právě je.",
      "sk": "Malý spoločný plán na víkend podľa toho, u koho dieťa práve je."
    }
  },
  {
    "id": "narozeninova-tradice",
    "nazev": {
      "cs": "Narozeninová tradice",
      "sk": "Narodeninová tradícia"
    },
    "popis": {
      "cs": "Stejný malý rituál u obou rodičů — dítě má jistotu, že se slaví všude.",
      "sk": "Rovnaký malý rituál u oboch rodičov — dieťa má istotu, že sa oslavuje všade."
    }
  },
  {
    "id": "rozlouceni",
    "nazev": {
      "cs": "Klidné rozloučení při předání",
      "sk": "Pokojné rozlúčenie pri odovzdaní"
    },
    "popis": {
      "cs": "Krátké a předvídatelné rozloučení pomáhá dítěti i rodičům.",
      "sk": "Krátke a predvídateľné rozlúčenie pomáha dieťaťu aj rodičom."
    }
  },
  {
    "id": "spolecne-jidlo",
    "nazev": {
      "cs": "Společné jídlo",
      "sk": "Spoločné jedlo"
    },
    "popis": {
      "cs": "Jedno jídlo týdně bez telefonů, u stolu.",
      "sk": "Jedno jedlo týždenne bez telefónov, pri stole."
    }
  },
  {
    "id": "fotka-tydne",
    "nazev": {
      "cs": "Fotka týdne",
      "sk": "Fotka týždňa"
    },
    "popis": {
      "cs": "Jedna fotka týdně pro druhého rodiče — jen se souhlasem obou.",
      "sk": "Jedna fotka týždenne pre druhého rodiča — len so súhlasom oboch."
    }
  }
];
export const VYCHOZI_PREPINACE = { sdileniMeziRodici:false, synchronizace:false,
  pripominky:true, export:true };
