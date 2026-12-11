import test from 'node:test';
import assert from 'node:assert/strict';
import {deepArmHandNames,deepArmHandProfile} from '../src/review/deepArmHandProfiles.ts';
const cores=["Anconeus muscle","Flexor digitorum profundus","Flexor pollicis longus","Abductor pollicis longus","Extensor pollicis brevis","Extensor pollicis longus","Extensor indicis","Abductor pollicis brevis","Opponens pollicis muscle","Abductor digiti minimi of hand","Flexor digiti minimi of hand","Opponens digiti minimi muscle of hand","Oblique head of adductor pollicis"];
test('batch 5 covers 26 exact bilateral source names with independent axes',()=>{
  assert.deepEqual([...deepArmHandNames].sort(),cores.flatMap(n=>[n+'.l',n+'.r']).sort());
  for(const n of cores){const l=deepArmHandProfile(n+'.l')!,r=deepArmHandProfile(n+'.r')!;assert.equal(l.mode,2);assert.equal(l.side,1);assert.deepEqual(r,{...l,side:-1});assert.ok(l.origin.every(Number.isFinite));assert.ok(Math.abs(Math.hypot(...l.axis!)-1)<.002);assert.ok(Number.isInteger(l.frequency)&&l.frequency>=5&&l.frequency<=14);l.origin[0]=0;l.axis![1]=0;assert.notEqual(deepArmHandProfile(n+'.l')!.origin[0],0);assert.notEqual(deepArmHandProfile(n+'.l')!.axis![1],0);}
});
test('batch 5 excludes deferred, already-profiled and unrelated names',()=>{
  for(const n of ['Anconeus muscle','Anconeus muscle.x','Subscapularis muscle.l','Pronator quadratus.l','Supinator.l','Transverse head of adductor pollicis.l','Lumbrical muscles of hand.l','Palmar interossei muscles.l','Dorsal interossei muscles of hand.l','Brachialis muscle.l','Platysma.l','Iliotibial tract.l','toString.l'])assert.equal(deepArmHandProfile(n),null);
  assert.ok(deepArmHandProfile('Flexor digitorum profundus.l')!.frequency>deepArmHandProfile('Flexor digiti minimi of hand.l')!.frequency);
});
