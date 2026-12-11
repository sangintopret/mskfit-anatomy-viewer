import test from 'node:test';
import assert from 'node:assert/strict';
import {anteriorNeckNames,anteriorNeckProfile} from '../src/review/anteriorNeckProfiles.ts';
import {fiberPilotNames,fiberProfile,fiberUniforms} from '../src/review/fiberReview.ts';
test('anterior neck adds four exact native names without overriding existing profiles',()=>{
  assert.equal(anteriorNeckNames.length,4);
  assert.equal(new Set([...fiberPilotNames,...anteriorNeckNames]).size,94);
  for(const n of anteriorNeckNames){assert.equal(fiberProfile(n),null);const p=anteriorNeckProfile(n)!;assert.ok(p.origin.every(Number.isFinite));assert.ok(p.frequency>0);const opposite=anteriorNeckProfile(n.slice(0,-2)+(p.side===1?'.r':'.l'));assert.deepEqual(opposite,{...p,side:-p.side});}
  for(const n of ['Platysma','Platysma.x','Sternocleidomastoid muscle','Fascia lata.l','toString.l'])assert.equal(anteriorNeckProfile(n),null);
});
test('platysma wraps the neck and SCM has a normalized independent 3D axis',()=>{
  const p=anteriorNeckProfile('Platysma.l')!,s=anteriorNeckProfile('Sternocleidomastoid muscle.l')!;
  assert.equal(p.mode,3);assert.equal(s.mode,2);assert.ok(p.twist<0);assert.ok(Math.abs(Math.hypot(...s.axis!)-1)<.002);
  const u=fiberUniforms(s);u.mskFiberAxis.value[0]=99;s.axis![0]=99;s.origin[0]=99;
  const fresh=anteriorNeckProfile('Sternocleidomastoid muscle.l')!;assert.notEqual(fresh.axis![0],99);assert.notEqual(fresh.origin[0],99);
});
