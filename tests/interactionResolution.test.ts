import test from 'node:test';
import assert from 'node:assert/strict';
import {interactionPixelRatio} from '../src/review/interactionResolution.ts';
test('light region keeps its existing interaction resolution',()=>{
  assert.equal(interactionPixelRatio(1.25,71,300000),null);
  assert.equal(interactionPixelRatio(3,249,999999),null);
});
test('heavy count or triangle threshold uses the lower interaction cap',()=>{
  assert.equal(interactionPixelRatio(1.25,556,1950000),.65);
  assert.equal(interactionPixelRatio(2,250,100),.65);
  assert.equal(interactionPixelRatio(1,71,1000000),.65);
});
test('heavy interaction never exceeds device pixel ratio',()=>{
  assert.equal(interactionPixelRatio(.5,556,1950000),.5);
  assert.equal(interactionPixelRatio(.65,556,1950000),.65);
});
