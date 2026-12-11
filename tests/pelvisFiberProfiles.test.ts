import test from 'node:test';
import assert from 'node:assert/strict';
import {pelvisFiberNames,pelvisFiberProfile} from '../src/review/pelvisFiberProfiles.ts';
const cores=['Obturator externus','Superior gemellus muscle','Inferior gemellus muscle','Piriformis muscle','Psoas major','Tensor fasciae latae','Sartorius muscle','Pectineus muscle','Adductor brevis','Adductor longus','Vastus intermedius muscle','Gracilis muscle','(Adductor minimus)'];
test('batch 3 covers exactly 26 native pelvic and thigh names with independent mirrored axes',()=>{
  assert.deepEqual([...pelvisFiberNames].sort(),cores.flatMap(n=>[n+'.l',n+'.r']).sort());
  for(const n of cores){const l=pelvisFiberProfile(n+'.l')!,r=pelvisFiberProfile(n+'.r')!;assert.equal(l.mode,2);assert.equal(l.side,1);assert.deepEqual(r,{...l,side:-1});assert.ok(l.origin.every(Number.isFinite));assert.ok(Math.abs(Math.hypot(...l.axis!)-1)<.002);assert.ok(Number.isInteger(l.frequency)&&l.frequency>=5&&l.frequency<=14);l.origin[0]=0;l.axis![1]=0;assert.notEqual(pelvisFiberProfile(n+'.l')!.origin[0],0);assert.notEqual(pelvisFiberProfile(n+'.l')!.axis![1],0);}
});
test('batch 3 preserves existing profiles and excludes deferred or unrelated source names',()=>{
  for(const n of ['Piriformis muscle','Piriformis muscle.x','Iliacus muscle.l','Obturator internus.l','Quadratus femoris muscle.l','Adductor magnus.r','Gluteus maximus muscle.l','Platysma.l','Brachialis muscle.l','Fascia lata.r','Iliotibial tract.l','toString.l'])assert.equal(pelvisFiberProfile(n),null);
  assert.ok(pelvisFiberProfile('Vastus intermedius muscle.l')!.frequency>pelvisFiberProfile('Superior gemellus muscle.l')!.frequency);
});
