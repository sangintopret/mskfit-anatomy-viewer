import test from 'node:test';
import assert from 'node:assert/strict';
import {canChangeReviewAtlas,isReviewAtlasMode,reviewAtlasSubset} from '../src/review/atlasMode.ts';
const items=[{name:'Femur.r',kind:'bone',region:'pelvis'},{name:'Gluteus maximus muscle.r',kind:'muscle',region:'pelvis'},{name:'Sacrum',kind:'bone',region:'pelvis'},{name:'Radius.r',kind:'bone',region:'arm'},{name:'Iliotibial tract.r',kind:'fascia',region:'pelvis'},{name:'Sciatic nerve.r',kind:'nerve',region:'pelvis'}];
test('mixed mode keeps exact regional membership and source object identity',()=>{
  const result=reviewAtlasSubset(items,i=>i.region==='pelvis','mixed');assert.deepEqual(result,[items[0],items[1],items[2],items[4],items[5]]);assert.equal(result[0],items[0]);
});
test('skeleton mode keeps only bones in the chosen region, and all bones in whole body',()=>{
  assert.deepEqual(reviewAtlasSubset(items,i=>i.region==='pelvis','skeleton'),[items[0],items[2]]);
  assert.deepEqual(reviewAtlasSubset(items,()=>true,'skeleton'),[items[0],items[2],items[3]]);
  assert.deepEqual(reviewAtlasSubset(items,i=>i.region==='arm','skeleton'),[items[3]]);
});
test('switching back does not mutate inventory or drop regional soft tissues',()=>{
  const before=JSON.stringify(items);reviewAtlasSubset(items,()=>true,'skeleton');assert.deepEqual(reviewAtlasSubset(items,()=>true,'mixed'),items);assert.equal(JSON.stringify(items),before);
});
test('reject invalid, redundant or focused atlas switches',()=>{
  assert.equal(canChangeReviewAtlas('mixed','skeleton',false),true);assert.equal(canChangeReviewAtlas('skeleton','mixed',false),true);
  for(const next of ['mixed','constructor',null,{},1])assert.equal(canChangeReviewAtlas('mixed',next,false),false);
  assert.equal(canChangeReviewAtlas('mixed','skeleton',true),false);assert.equal(isReviewAtlasMode('skeleton'),true);assert.equal(isReviewAtlasMode('other'),false);
});
