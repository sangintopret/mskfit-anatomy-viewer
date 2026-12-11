import test from 'node:test';
import assert from 'node:assert/strict';
import {lowerLegFiberNames,lowerLegFiberProfile} from '../src/review/lowerLegFiberProfiles.ts';
const cores=["Extensor hallucis longus","Extensor digitorum longus","Fibularis tertius muscle","Fibularis longus muscle","Fibularis brevis muscle","Plantaris muscle","Popliteus muscle","Flexor hallucis longus","Flexor digitorum longus","Tibialis posterior muscle","Abductor hallucis","Flexor digitorum brevis","Abductor digiti minimi of foot","Quadratus plantae muscle","Flexor digiti minimi of foot","Medial head of flexor hallucis brevis","Lateral head of flexor hallucis brevis","Oblique head of adductor hallucis","Transverse head of adductor hallucis","Extensor hallucis brevis","(Opponens digiti minimi muscle of foot)"];
test('batch 4 covers exactly 42 native lower leg and foot meshes with mirrored independent profiles',()=>{
  assert.deepEqual([...lowerLegFiberNames].sort(),cores.flatMap(n=>[n+'.l',n+'.r']).sort());
  for(const n of cores){const l=lowerLegFiberProfile(n+'.l')!,r=lowerLegFiberProfile(n+'.r')!;assert.equal(l.mode,2);assert.equal(l.side,1);assert.deepEqual(r,{...l,side:-1});assert.ok(l.origin.every(Number.isFinite));assert.ok(Math.abs(Math.hypot(...l.axis!)-1)<.002);assert.ok(Number.isInteger(l.frequency)&&l.frequency>=5&&l.frequency<=14);l.origin[0]=0;l.axis![1]=0;assert.notEqual(lowerLegFiberProfile(n+'.l')!.origin[0],0);assert.notEqual(lowerLegFiberProfile(n+'.l')!.axis![1],0);}
});
test('batch 4 uses exact source names and does not override existing or grouped structures',()=>{
  for(const n of ['Plantaris muscle','Plantaris muscle.x','Tibialis anterior muscle.l','Soleus muscle.r','Calcaneal tendon.l','Lumbrical muscles of foot.l','Plantar interossei muscles.r','Fascia lata.r','toString.l'])assert.equal(lowerLegFiberProfile(n),null);
  assert.ok(lowerLegFiberProfile('Plantaris muscle.l')!.frequency>lowerLegFiberProfile('Fibularis tertius muscle.l')!.frequency);
});
