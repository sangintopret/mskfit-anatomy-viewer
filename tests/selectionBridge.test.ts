import test from 'node:test';
import assert from 'node:assert/strict';
import {VIEWER_SELECTION_EVENT,selectionDetail,emitViewerSelection,type ViewerSelection} from '../src/review/selectionBridge.ts';
const hash='a'.repeat(64);
const item={name:'Gluteus minimus muscle.l',kind:'muscle',legacyId:'FMA22333',positions:new Float32Array([1,2,3]),privateContent:'not exported'};
test('selection exposes only versioned source identity and candidate ID',()=>{
  const detail=selectionDetail(hash,item);
  assert.deepEqual(detail,{schemaVersion:1,modelSha256:hash,sourceName:item.name,kind:item.kind,candidateLegacyId:item.legacyId});
  assert.ok(Object.isFrozen(detail));
  assert.equal(selectionDetail(hash,{...item,legacyId:null})?.candidateLegacyId,null);
  assert.equal(selectionDetail(hash,null),null);
});
test('local selection event and clear signal carry no geometry or content',()=>{
  const target=new EventTarget(),seen:(ViewerSelection|null)[]=[];
  target.addEventListener(VIEWER_SELECTION_EVENT,e=>seen.push((e as CustomEvent<ViewerSelection|null>).detail));
  emitViewerSelection(target,hash,item);
  emitViewerSelection(target,hash,null);
  assert.deepEqual(seen,[selectionDetail(hash,item),null]);
});
