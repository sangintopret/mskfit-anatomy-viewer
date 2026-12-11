import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewScope} from '../src/review/reviewScope.ts';
test('exclude only bilateral fascia lata, preserving IT band and other anatomy',()=>{
  const items=[{kind:'fascia',name:'Fascia lata.l'},{kind:'fascia',name:'Fascia lata.r'},{kind:'fascia',name:'Iliotibial tract.l'},{kind:'fascia',name:'Iliotibial tract.r'},{kind:'fascia',name:'Plantar aponeurosis.l'},{kind:'muscle',name:'Tensor fasciae latae.l'},{kind:'muscle',name:'Tensor fasciae latae.r'},{kind:'muscle',name:'Vastus lateralis muscle.l'}];
  const result=reviewScope(items);
  assert.deepEqual(result,items.slice(2));
  assert.equal(items.length,8);
  assert.equal(result[0],items[2]);
  assert.deepEqual(reviewScope(result),result);
});
test('review scope uses exact source identities, not broad substring matching',()=>{
  const items=[{kind:'muscle',name:'Fascia lata.l'},{kind:'fascia',name:'Fascia lata candidate.l'},{kind:'bone',name:'Femur.r'}];
  assert.deepEqual(reviewScope(items),items);
  assert.deepEqual(reviewScope([]),[]);
});
