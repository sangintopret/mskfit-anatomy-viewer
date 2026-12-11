import test from 'node:test';
import assert from 'node:assert/strict';
import {identityCandidates,candidatesForSource,correctedSourceLabel,reviewIdentityText,reviewSearchText} from '../src/review/identityReview.ts';
test('trapezius aliases swap exact bilateral names only and retain raw identity evidence',()=>{
  for(const side of ['.l','.r']){
    const upper='Ascending part of trapezius muscle'+side,lower='Descending part of trapezius muscle'+side;
    assert.equal(correctedSourceLabel(upper),'Upper trapezius'+side);assert.equal(correctedSourceLabel(lower),'Lower trapezius'+side);
    assert.equal(correctedSourceLabel('Transverse part of trapezius muscle'+side),'Middle trapezius'+side);
    assert.ok(reviewIdentityText(upper,null).includes('ID sumber: '+upper));
    assert.ok(reviewSearchText(upper,null).includes('descending'));assert.ok(!reviewSearchText(upper,null).includes('ascending'));
  }
  assert.equal(correctedSourceLabel('Ascending part of trapezius muscle'),'Ascending part of trapezius muscle');
  assert.equal(correctedSourceLabel('Soleus muscle.l'),'Soleus muscle.l');
});
test('29 unresolved legacy concepts remain explicit with distinct relation semantics',()=>{
  const rows=identityCandidates();assert.equal(rows.length,29);assert.equal(new Set(rows.map(r=>r.legacyId)).size,29);
  assert.deepEqual(['display-alias','split','grouped','missing'].map(k=>rows.filter(r=>r.relation===k).length),[4,4,18,3]);
  assert.ok(rows.filter(r=>r.relation==='split').every(r=>r.sourceNames.length===2));assert.ok(rows.filter(r=>r.relation==='missing').every(r=>r.sourceNames.length===0));
  assert.equal(candidatesForSource('Rotatores.r').length,2);assert.equal(candidatesForSource('Lumbrical muscles of foot.l').length,4);assert.equal(candidatesForSource('Plantar interossei muscles.r').length,3);
  assert.equal(candidatesForSource('Iliocostalis colli muscle.l').length,0);assert.equal(candidatesForSource('toString').length,0);
  assert.ok(reviewIdentityText('Rotatores.r',null).includes('bukan identitas individual'));
  assert.equal(reviewIdentityText('Soleus muscle.l','FMA123'),'Kandidat FMA123');
  assert.ok(reviewSearchText('Radial head of flexor digitorum superficialis.r',null).includes('fma38470'));
  (rows[0].sourceNames as string[]).push('fake');assert.equal(identityCandidates()[0].sourceNames.length,1);
});
test('short and corrected anatomical trapezius queries resolve the same bilateral mesh without raw-label collisions',()=>{
  const names=['Ascending','Transverse','Descending'].flatMap(part=>['.l','.r'].map(side=>part+' part of trapezius muscle'+side));
  const find=(query:string)=>names.filter(n=>query.split(/\s+/).every(w=>reviewSearchText(n,null).includes(w)));
  for(const [short,anatomical,raw] of [['upper','descending','Ascending'],['middle','transverse','Transverse'],['lower','ascending','Descending']]){
    const expected=['.l','.r'].map(side=>raw+' part of trapezius muscle'+side);
    assert.deepEqual(find(short+' trapezius'),expected);assert.deepEqual(find(anatomical+' part of trapezius'),expected);
    assert.deepEqual(find(short+' trapezius kanan'),[expected[1]]);assert.deepEqual(find(short+' trapezius kiri'),[expected[0]]);
  }
  assert.equal(correctedSourceLabel('Ascending part of trapezius muscle.x'),'Ascending part of trapezius muscle.x');
});
