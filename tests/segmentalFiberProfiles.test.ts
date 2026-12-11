import test from 'node:test';
import assert from 'node:assert/strict';
import {segmentalFiberNames,segmentalFiberProfile,componentRoots,segmentalComponentPositions} from '../src/review/segmentalFiberProfiles.ts';
test('segmental and final batch have 45 exact names and independent profiles',()=>{
  assert.equal(segmentalFiberNames.length,45);assert.equal(new Set(segmentalFiberNames).size,45);
  for(const n of segmentalFiberNames.filter(n=>n.endsWith('.l'))){const l=segmentalFiberProfile(n)!,r=segmentalFiberProfile(n.slice(0,-2)+'.r')!;assert.equal(l.side,1);assert.deepEqual(r,{...l,side:r.side});assert.ok(Math.abs(Math.hypot(...l.axis!)-1)<.002);l.origin[0]=999;assert.notEqual(segmentalFiberProfile(n)!.origin[0],999);}
  for(const n of ['Scalenus anterior muscle','Scalenus anterior muscle.x','Iliocostalis colli muscle.l','toString.l','Fascia lata.l'])assert.equal(segmentalFiberProfile(n),null);
});
test('component roots use minimum index regardless of triangle order; reject invalid topology',()=>{
  const a=new Uint32Array([4,3,1,2,0,5,1,6,4]);assert.deepEqual([...componentRoots(7,a)],[0,1,0,1,1,0,1]);
  assert.deepEqual(componentRoots(7,a),componentRoots(7,a.slice().reverse()));assert.throws(()=>componentRoots(3,new Uint32Array([0,1,3])));assert.throws(()=>componentRoots(3,new Uint32Array([0,1])));
});
test('grouped sampler rejects incorrect sizes or component counts and leaves unrelated names alone',()=>{
  const p=new Float32Array(103*3),ix=new Uint32Array(198*3);assert.throws(()=>segmentalComponentPositions('Interspinales thoracis muscles.l',p,ix));assert.throws(()=>segmentalComponentPositions('Interspinales thoracis muscles.l',p.slice(3),ix));assert.equal(segmentalComponentPositions('Scalenus anterior muscle.l',p,ix),null);
});
test('final batch preserves single right-side identity and uses distinct sheet and grouped fields',()=>{
  const cores=['Transversus thoracis muscle','Serratus posterior superior muscle','Serratus posterior inferior muscle','Levatores longi costarum','Multifidus colli muscle','Multifidus thoracis muscle','Rotatores','Lumbrical muscles of foot'];
  const names=cores.flatMap(n=>[n+'.l',n+'.r']).concat('Iliocostalis colli muscle.r');
  for(const n of names)assert.ok(segmentalFiberNames.includes(n));
  const only=segmentalFiberProfile('Iliocostalis colli muscle.r')!;assert.equal(only.side,-1);assert.ok(Math.abs(Math.hypot(...only.axis!)-1)<.002);assert.equal(segmentalFiberProfile('Iliocostalis colli muscle.l'),null);
  assert.equal(segmentalFiberProfile('Transversus thoracis muscle.l')!.mode,4);
  for(const n of ['Serratus posterior superior muscle','Serratus posterior inferior muscle','Multifidus colli muscle','Rotatores'])assert.equal(segmentalFiberProfile(n+'.l')!.mode,5);
  for(const n of ['Levatores longi costarum','Multifidus thoracis muscle']){assert.equal(segmentalFiberProfile(n+'.r')!.side,1);assert.throws(()=>segmentalComponentPositions(n+'.r',new Float32Array(3),new Uint32Array(3)));}
});
