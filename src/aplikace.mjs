// Stav a logika: CRUD událostí, připomínky, export/import JSON.
// Data jen lokálně. Export a sdílení vyžadují ověřený PIN (viz rodice.mjs);
// sdílení navíc výslovný souhlas obou rodičů a je výchozí vypnuté.
import { TYPY_UDALOSTI, VYCHOZI_PREPINACE } from "./obsah.mjs";
let citac = 0;
export function vytvorStav(){ return { verze:"0.1.0", jazyk:"cs", udalosti:[],
  prepinace:{...VYCHOZI_PREPINACE}, souhlasSeSdilenim:{ rodicA:false, rodicB:false } }; }
function overUdalost(u){ if(!u || typeof u.nazev!=="string" || !u.nazev.trim())
    throw new Error("Událost musí mít název.");
  if(!TYPY_UDALOSTI.some(t=>t.id===u.typ)) throw new Error("Neznámý typ události: "+u.typ);
  if(Number.isNaN(Date.parse(u.zacatek))) throw new Error("Neplatný začátek události.");
  if(u.konec && Date.parse(u.konec) < Date.parse(u.zacatek))
    throw new Error("Konec nesmí být před začátkem."); }
export function pridejUdalost(stav, udalost){ overUdalost(udalost);
  const nova = { id: udalost.id ?? `u-${++citac}-${Date.parse(udalost.zacatek)}`,
    typ:udalost.typ, nazev:udalost.nazev.trim(), zacatek:udalost.zacatek,
    konec:udalost.konec ?? null, poznamka:udalost.poznamka ?? "",
    pripomenoutMinutPred: udalost.pripomenoutMinutPred ?? 60, uKoho: udalost.uKoho ?? null };
  if(stav.udalosti.some(u=>u.id===nova.id)) throw new Error("Duplicitní id události.");
  return { ...stav, udalosti:[...stav.udalosti,nova].sort((a,b)=>Date.parse(a.zacatek)-Date.parse(b.zacatek)) }; }
export function upravUdalost(stav, id, zmeny){ const puvodni=stav.udalosti.find(u=>u.id===id);
  if(!puvodni) throw new Error("Událost nenalezena: "+id);
  const upravena={...puvodni,...zmeny,id}; overUdalost(upravena);
  return { ...stav, udalosti:stav.udalosti.map(u=>u.id===id?upravena:u)
    .sort((a,b)=>Date.parse(a.zacatek)-Date.parse(b.zacatek)) }; }
export function smazUdalost(stav, id){ if(!stav.udalosti.some(u=>u.id===id))
    throw new Error("Událost nenalezena: "+id);
  return { ...stav, udalosti:stav.udalosti.filter(u=>u.id!==id) }; }
export function udalostiVRozsahu(stav, od, do_){ return stav.udalosti.filter(u=>{
  const z=Date.parse(u.zacatek); return z>=Date.parse(od) && z<=Date.parse(do_); }); }
export function bliziciSePripominky(stav, ted=new Date()){ if(!stav.prepinace.pripominky) return [];
  const t=ted.getTime();
  return stav.udalosti.filter(u=>{ const cas=Date.parse(u.zacatek)-u.pripomenoutMinutPred*60000;
    return cas<=t && Date.parse(u.zacatek)>=t; }); }
export function exportujJSON(stav, { pinOveren=false }={}){ if(!pinOveren)
    throw new Error("Export vyžaduje ověření PINem.");
  return JSON.stringify({ format:"rodinny-kalendar-a-ritualy", verze:stav.verze,
    exportovano:new Date().toISOString(), udalosti:stav.udalosti }, null, 2); }
export function importujJSON(stav, text, { pinOveren=false }={}){ if(!pinOveren)
    throw new Error("Import vyžaduje ověření PINem.");
  const data=JSON.parse(text);
  if(data.format!=="rodinny-kalendar-a-ritualy" || !Array.isArray(data.udalosti))
    throw new Error("Neznámý formát importu.");
  let novy={...stav,udalosti:[]};
  for(const u of data.udalosti) novy=pridejUdalost(novy,u);
  return novy; }
export function muzeSdilet(stav){ return stav.prepinace.sdileniMeziRodici===true
  && stav.souhlasSeSdilenim.rodicA===true && stav.souhlasSeSdilenim.rodicB===true; }
export function uloz(stav, uloziste){ uloziste.setItem("rodinny-kalendar:stav", JSON.stringify(stav)); }
export function nacti(uloziste){ const s=uloziste.getItem("rodinny-kalendar:stav");
  return s ? { ...vytvorStav(), ...JSON.parse(s) } : vytvorStav(); }
