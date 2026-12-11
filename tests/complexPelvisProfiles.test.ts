import test from 'node:test';
import assert from 'node:assert/strict';
import {complexPelvisNames,complexPelvisProfile} from '../src/review/complexPelvisProfiles.ts';
const cores=['Iliacus muscle','Obturator internus','Quadratus femoris muscle','Adductor magnus'];
test('complex pelvis covers eight exact bilateral source names with independent profiles',()=>{
  assert.deepEqual([...complexPelvisNames].sort(),cores.flatMap(n=>[n+'.l',n+'.r']).sort());
  for(const n of cores){const l=complexPelvisProfile(n+'.l')!,r=complexPelvisProfile(n+'.r')!;assert.equal(l.side,1);assert.deepEqual(r,{...l,side:-1});assert.ok(l.origin.every(Number.isFinite));assert.ok(l.frequency>0);if(l.axis){assert.ok(Math.abs(Math.hypot(...l.axis)-1)<.002);l.axis[0]=0;assert.notEqual(complexPelvisProfile(n+'.l')!.axis![0],0);}l.origin[0]=0;assert.notEqual(complexPelvisProfile(n+'.l')!.origin[0],0);}
});
test('fan, transverse sheet and continuous magnus fields stay distinct; no unrelated names',()=>{
  const i=complexPelvisProfile('Iliacus muscle.l')!,o=complexPelvisProfile('Obturator internus.l')!,q=complexPelvisProfile('Quadratus femoris muscle.l')!,m=complexPelvisProfile('Adductor magnus.l')!;
  assert.equal(i.mode,4);assert.equal(o.mode,4);assert.notDeepEqual(i.axis,o.axis);assert.equal(q.mode,5);assert.equal(m.mode,6);assert.ok(m.tilt>0&&m.twist>0);assert.ok(q.frequency<1&&m.frequency<1);
  for(const n of ['Iliacus muscle','Iliacus muscle.x','Piriformis muscle.l','Adductor longus.l','Fascia lata.r','toString.l'])assert.equal(complexPelvisProfile(n),null);
});
