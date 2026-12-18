// Jednotná rodičovská sekce (5 kategorií, stejná struktura napříč projekty se Samem).
// PIN jen na chráněné věci; běžné věci a instalace aktualizací bez PINu.
// Účet rodiče (Synthesis ID) je prepared a vypnutý — bez přihlášení vše lokálně.
export const UCET_RODICE = { nazev: { cs: "Účet rodiče (Synthesis ID)", sk: "Účet rodiča (Synthesis ID)" },
  stav: "prepared", zapnuto: false,
  popis: { cs: "Připravujeme. Zatím vše funguje jen v tomto zařízení, bez účtu.",
           sk: "Pripravujeme. Zatiaľ všetko funguje len v tomto zariadení, bez účtu." } };
export const KATEGORIE_RODICU = [
 { id:"profily", nazev:{cs:"Profily",sk:"Profily"}, polozky:[
   {id:"profil-ditete",pin:true,nazev:{cs:"Profil dítěte",sk:"Profil dieťaťa"}},
   {id:"jazyk",pin:false,nazev:{cs:"Jazyk CZ / SK",sk:"Jazyk CZ / SK"}}]},
 { id:"nastaveni", nazev:{cs:"Nastavení",sk:"Nastavenia"}, polozky:[
   {id:"klidny-rezim",pin:false,nazev:{cs:"Klidný režim",sk:"Pokojný režim"}},
   {id:"velikost-pisma",pin:false,nazev:{cs:"Velikost písma",sk:"Veľkosť písma"}},
   {id:"zvuk",pin:false,nazev:{cs:"Zvuk",sk:"Zvuk"}}]},
 { id:"ucet-rodice", nazev:{cs:"Účet rodiče",sk:"Účet rodiča"}, polozky:[
   {id:"synthesis-id",pin:true,stav:"prepared",zapnuto:false,nazev:UCET_RODICE.nazev},
   {id:"synchronizace",pin:true,stav:"prepared",zapnuto:false,nazev:{cs:"Synchronizace mezi zařízeními",sk:"Synchronizácia medzi zariadeniami"}}]},
 { id:"soukromi-a-souhlasy", nazev:{cs:"Soukromí a souhlasy",sk:"Súkromie a súhlasy"}, polozky:[
   {id:"souhlasy",pin:true,nazev:{cs:"Souhlasy",sk:"Súhlasy"}},
   {id:"zaloha-a-mazani",pin:true,nazev:{cs:"Záloha a mazání dat",sk:"Záloha a mazanie dát"}},
   {id:"sdileni-mezi-rodici",pin:true,stav:"prepared",zapnuto:false,nazev:{cs:"Sdílení mezi rodiči (jen se souhlasem obou)",sk:"Zdieľanie medzi rodičmi (len so súhlasom oboch)"}},
   {id:"export-dat",pin:true,nazev:{cs:"Export a import dat",sk:"Export a import dát"}}]},
 { id:"aktualizace-a-napoveda", nazev:{cs:"Aktualizace a nápověda",sk:"Aktualizácie a pomoc"}, polozky:[
   {id:"aktualizace",pin:false,nazev:{cs:"Aktualizace aplikace",sk:"Aktualizácia aplikácie"}},
   {id:"napoveda",pin:false,nazev:{cs:"Nápověda",sk:"Pomoc"}},
   {id:"zdroje-a-revize",pin:false,nazev:{cs:"Zdroje a stav revize obsahu",sk:"Zdroje a stav revízie obsahu"}}]},
];
export function najdiPolozku(id){ for(const k of KATEGORIE_RODICU){ const p=k.polozky.find(x=>x.id===id); if(p) return {...p,kategorie:k.id}; } return null; }
export function vyzadujePin(id){ const p=najdiPolozku(id); if(!p) throw new Error("Neznámá položka: "+id); return p.pin===true; }
