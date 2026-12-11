import test from 'node:test';
import assert from 'node:assert/strict';
import {torsoFiberNames,torsoFiberProfile} from '../src/review/torsoFiberProfiles.ts';
const cores=['Iliocostalis thoracis muscle','Longissimus capitis muscle','Longissimus colli muscle','Spinalis thoracis muscle','Semispinalis thoracis muscle','Semispinalis colli muscle','Pectoralis minor muscle','Subclavius muscle','Transversus abdominis muscle'];
test('batch 6 covers exactly 18 paired source meshes with independent axes',()=>{
  assert.deepEqual([...torsoFiberNames].sort(),cores.flatMap(n=>[n+'.l',n+'.r']).sort());
  for(const n of cores){const l=torsoFiberProfile(n+'.l')!,r=torsoFiberProfile(n+'.r')!;assert.equal(l.side,1);assert.deepEqual(r,{...l,side:-1});assert.ok(l.origin.every(Number.isFinite));assert.ok(Math.abs(Math.hypot(...l.axis!)-1)<.002);assert.ok(l.frequency>0);l.origin[0]=999;l.axis![1]=999;assert.notEqual(torsoFiberProfile(n+'.l')!.origin[0],999);assert.notEqual(torsoFiberProfile(n+'.l')!.axis![1],999);}
});
test('transversus uses transverse field and other new profiles are axial; no generic fallback',()=>{
  const p=torsoFiberProfile('Transversus abdominis muscle.l')!;assert.equal(p.mode,5);assert.deepEqual(p.axis,[0,1,0]);assert.equal(p.frequency,.5);
  for(const n of cores.slice(0,-1))assert.equal(torsoFiberProfile(n+'.l')!.mode,2);
  for(const n of ['Transversus abdominis muscle','Pectoralis minor muscle.x','Multifidus thoracis muscle.l','Rotatores.l','Pronator quadratus.l','Quadratus lumborum muscle.l','toString.l'])assert.equal(torsoFiberProfile(n),null);
});
