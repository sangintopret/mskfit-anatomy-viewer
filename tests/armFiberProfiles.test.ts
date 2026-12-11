import test from 'node:test';
import assert from 'node:assert/strict';
import {armFiberNames,armFiberProfile} from '../src/review/armFiberProfiles.ts';
const cores=['Brachialis muscle','Coracobrachialis muscle','Brachioradialis muscle','Flexor carpi radialis','Palmaris longus muscle','Humeral head of flexor carpi ulnaris','Ulnar head of flexor carpi ulnaris','Humero-ulnar head of flexor digitorum superficialis','Radial head of flexor digitorum superficialis','Superficial head of pronator teres','Deep head of pronator teres','Extensor carpi radialis longus','Extensor carpi radialis brevis','Extensor digitorum','Extensor digiti minimi','Humeral head of extensor carpi ulnaris','Ulnar head of extensor carpi ulnaris'];
test('batch 2 contains exactly 34 native arm names and mirrors independent profiles',()=>{
  assert.deepEqual([...armFiberNames].sort(),cores.flatMap(n=>[n+'.l',n+'.r']).sort());
  for(const n of cores){const l=armFiberProfile(n+'.l')!,r=armFiberProfile(n+'.r')!;assert.equal(l.mode,2);assert.equal(l.side,1);assert.deepEqual(r,{...l,side:-1});assert.ok(l.origin.every(Number.isFinite));assert.ok(Math.abs(Math.hypot(...l.axis!)-1)<.002);assert.ok(Number.isInteger(l.frequency)&&l.frequency>=5&&l.frequency<=14);l.origin[0]=0;l.axis![1]=0;assert.notEqual(armFiberProfile(n+'.l')!.origin[0],0);assert.notEqual(armFiberProfile(n+'.l')!.axis![1],0);}
});
test('batch 2 uses exact names and leaves existing or unrelated structures alone',()=>{
  for(const n of ['Brachialis muscle','Brachialis muscle.x','Long head of biceps brachii.l','Platysma.l','Calcaneal tendon.l','toString.l','Fascia lata.r'])assert.equal(armFiberProfile(n),null);
  assert.ok(armFiberProfile('Brachialis muscle.l')!.frequency>armFiberProfile('Extensor digiti minimi.l')!.frequency);
});
