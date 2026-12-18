import { test } from "node:test"; import assert from "node:assert/strict";
import { PROJEKT, TYPY_UDALOSTI, SABLONY_RITUALU } from "../src/obsah.mjs";
import { vytvorStav, pridejUdalost, upravUdalost, smazUdalost, udalostiVRozsahu,
  bliziciSePripominky, exportujJSON, importujJSON, muzeSdilet, uloz, nacti } from "../src/aplikace.mjs";
import { KATEGORIE_RODICU, vyzadujePin, UCET_RODICE } from "../src/rodice.mjs";
import { readFileSync } from "node:fs";
const vzor={typ:"predani",nazev:"Předání u školy",zacatek:"2026-12-20T17:00:00",pripomenoutMinutPred:60};
test("typy událostí a šablony rituálů CZ+SK",()=>{ assert.ok(TYPY_UDALOSTI.length>=6);
  assert.ok(SABLONY_RITUALU.length>=5);
  for(const t of [...TYPY_UDALOSTI,...SABLONY_RITUALU]) assert.ok(t.nazev.cs&&t.nazev.sk,t.id); });
test("CRUD událostí",()=>{ let s=pridejUdalost(vytvorStav(),vzor); const id=s.udalosti[0].id;
  s=upravUdalost(s,id,{nazev:"Předání u babičky"}); assert.equal(s.udalosti[0].nazev,"Předání u babičky");
  s=smazUdalost(s,id); assert.equal(s.udalosti.length,0);
  assert.throws(()=>smazUdalost(s,id)); });
test("validace: typ, název, konec před začátkem",()=>{
  assert.throws(()=>pridejUdalost(vytvorStav(),{...vzor,typ:"neznamy"}));
  assert.throws(()=>pridejUdalost(vytvorStav(),{...vzor,nazev:"  "}));
  assert.throws(()=>pridejUdalost(vytvorStav(),{...vzor,konec:"2026-12-20T16:00:00"})); });
test("rozsah a připomínky",()=>{ let s=pridejUdalost(vytvorStav(),vzor);
  assert.equal(udalostiVRozsahu(s,"2026-12-20T00:00:00","2026-12-20T23:59:59").length,1);
  assert.equal(udalostiVRozsahu(s,"2026-12-21T00:00:00","2026-12-21T23:59:59").length,0);
  assert.equal(bliziciSePripominky(s,new Date("2026-12-20T16:30:00")).length,1);
  assert.equal(bliziciSePripominky(s,new Date("2026-12-20T10:00:00")).length,0); });
test("export/import jen s PINem, roundtrip",()=>{ const s=pridejUdalost(vytvorStav(),vzor);
  assert.throws(()=>exportujJSON(s),/PIN/); assert.throws(()=>importujJSON(s,"{}",{}),/PIN/);
  const text=exportujJSON(s,{pinOveren:true});
  const s2=importujJSON(vytvorStav(),text,{pinOveren:true});
  assert.equal(s2.udalosti.length,1); assert.equal(s2.udalosti[0].nazev,vzor.nazev); });
test("sdílení výchozí off, jen se souhlasem obou",()=>{ let s=vytvorStav();
  assert.equal(muzeSdilet(s),false);
  s={...s,prepinace:{...s.prepinace,sdileniMeziRodici:true},
     souhlasSeSdilenim:{rodicA:true,rodicB:false}};
  assert.equal(muzeSdilet(s),false);
  s={...s,souhlasSeSdilenim:{rodicA:true,rodicB:true}}; assert.equal(muzeSdilet(s),true); });
test("lokální uložení",()=>{ const m=new Map();
  const ul={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};
  uloz(pridejUdalost(vytvorStav(),vzor),ul); assert.equal(nacti(ul).udalosti.length,1); });
test("rodiče: 5 kategorií, PIN na sdílení a export, aktualizace bez PINu",()=>{
  assert.equal(KATEGORIE_RODICU.length,5);
  assert.equal(vyzadujePin("sdileni-mezi-rodici"),true);
  assert.equal(vyzadujePin("export-dat"),true);
  assert.equal(vyzadujePin("aktualizace"),false); assert.equal(UCET_RODICE.zapnuto,false); });
test("Control prepared/hidden/off a revize NOT_VERIFIED",()=>{ const c=JSON.parse(
  readFileSync(new URL("../control-registrace.json",import.meta.url),"utf8"));
  assert.equal(c.stav,"prepared"); assert.equal(c.rozcestnik.viditelnost,"hidden");
  assert.ok(Object.values(c.prepinace).every(v=>v===false));
  assert.equal(PROJEKT.revize.stav,"NOT_VERIFIED"); });
