import test from 'node:test';
import assert from 'node:assert/strict';
import {complexArmHandNames,complexArmHandProfile,componentFiberPositions,patchComponentFiberVertex} from '../src/review/complexArmHandProfiles.ts';
const cores=['Subscapularis muscle','Pronator quadratus','Supinator','Transverse head of adductor pollicis','Palmar interossei muscles','Lumbrical muscles of hand','Dorsal interossei muscles of hand'];
test('complex arm and hand adds exactly fourteen native identities and independent profiles',()=>{
  assert.deepEqual([...complexArmHandNames].sort(),cores.flatMap(n=>[n+'.l',n+'.r']).sort());
  for(const n of cores){const l=complexArmHandProfile(n+'.l')!,r=complexArmHandProfile(n+'.r')!;assert.equal(l.side,1);assert.deepEqual(r,{...l,side:n.startsWith('Lumbrical')||n.startsWith('Dorsal')?1:-1});assert.ok(Math.abs(Math.hypot(...l.axis!)-1)<.002);assert.ok(l.frequency>0);l.origin[0]=999;assert.notEqual(complexArmHandProfile(n+'.l')!.origin[0],999);}
  for(const n of ['Subscapularis muscle','Supinator.x','Anconeus muscle.l','toString.l'])assert.equal(complexArmHandProfile(n),null);
  assert.equal(complexArmHandProfile('Subscapularis muscle.l')!.mode,4);assert.equal(complexArmHandProfile('Pronator quadratus.l')!.mode,5);assert.ok(complexArmHandProfile('Supinator.l')!.twist>0);
});
test('component fields are mirrored without changing input or permitting cross-component triangles',()=>{
  const p=new Float32Array(692*3);for(let i=0;i<p.length;i+=3){p[i]=.25;p[i+1]=.8;p[i+2]=.04;}
  const r=p.slice();for(let i=0;i<r.length;i+=3)r[i]*=-1;
  const ix=new Uint32Array([0,1,2,126,127,128]);const before=p.slice();const l=componentFiberPositions('Lumbrical muscles of hand.l',p,ix)!;
  assert.deepEqual(l,componentFiberPositions('Lumbrical muscles of hand.r',r,ix));assert.deepEqual(p,before);assert.notDeepEqual(l.slice(0,3),l.slice(126*3,127*3));
  assert.throws(()=>componentFiberPositions('Lumbrical muscles of hand.l',p,new Uint32Array([0,1,126])));assert.throws(()=>componentFiberPositions('Lumbrical muscles of hand.l',p.slice(3),ix));assert.throws(()=>componentFiberPositions('Lumbrical muscles of hand.l',p,new Uint32Array([0,1,692])));assert.equal(componentFiberPositions('Supinator.l',p,ix),null);
});
test('component vertex patch replaces only the sampling position, preserving rendered position',()=>{
 const v='varying vec3 mskFiberPosition;\nmskFiberPosition = position;\ngl_Position = vec4(position,1.0);';const p=patchComponentFiberVertex(v);assert.ok(p.includes('attribute vec3 mskComponentPosition;'));assert.ok(p.includes('mskFiberPosition = mskComponentPosition;'));assert.ok(p.includes('gl_Position = vec4(position,1.0);'));assert.throws(()=>patchComponentFiberVertex(''));
});
