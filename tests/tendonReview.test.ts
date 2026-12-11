import test from 'node:test';
import assert from 'node:assert/strict';
import {validateRanges,groupTriangles} from '../src/review/tendonReview.ts';
const i=new Uint32Array([0,1,2,3,4,5,6,7,8,9,10,11]);
test('source tendon grouping preserves all triangles and winding',()=>{const r=groupTriangles(i,[[0,1],[2,1]]);assert.deepEqual([...r.indices],[3,4,5,9,10,11,0,1,2,6,7,8]);assert.equal(r.muscleIndices,6);assert.equal(r.tendonIndices,6);});
test('unmarked and fully marked meshes are supported',()=>{assert.deepEqual([...groupTriangles(i,[]).indices],[...i]);assert.equal(groupTriangles(i,[[0,4]]).muscleIndices,0);});
test('reject overlapping, out-of-bounds, fractional or malformed ranges',()=>{for(const bad of [[[0,2],[1,1]],[[3,2]],[[0,0]],[[-1,1]],[[0,.5]],null])assert.throws(()=>validateRanges(bad,4));});
