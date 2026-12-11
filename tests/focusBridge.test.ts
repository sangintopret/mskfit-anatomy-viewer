import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveFocusCommand,focusOpacity} from '../src/review/focusBridge.ts';
const a={name:'A.r',kind:'muscle',legacyId:'FMA1'},b={name:'B.r',kind:'muscle',legacyId:'FMA2'},bone={name:'Bone',kind:'bone',legacyId:null};
const items=[a,b,bone];
const command={schemaVersion:1,modelSha256:'model',regionId:'region',structures:[a,b],primary:a.name};
test('focus resolves exact loaded muscle identities and primary',()=>{
  const focus=resolveFocusCommand('model',items,command);assert.ok(focus);assert.deepEqual([...focus.names],['A.r','B.r']);assert.equal(focus.primary,a.name);
  assert.equal(resolveFocusCommand('model',items,{...command,primary:null})?.primary,null);
});
test('focus rejects stale model, missing, duplicated, wrong-kind and mismatched identities atomically',()=>{
  for(const bad of [{...command,modelSha256:'old'},{...command,structures:[]},{...command,structures:[a,a]},{...command,structures:[a,{...b,legacyId:'wrong'}]},{...command,structures:[a,{...b,name:'B.l'}]},{...command,structures:[bone]},{...command,primary:'missing'},{...command,regionId:''},{...command,schemaVersion:2},null])assert.equal(resolveFocusCommand('model',items,bad),null);
});
test('focus displays only requested muscles and preserves bone visibility preferences',()=>{
  const focus=resolveFocusCommand('model',items,command)!;const hidden=new Set([a.name,bone.name]);
  assert.equal(focusOpacity(a,focus,true,hidden),1);assert.equal(focusOpacity(b,focus,true,hidden),1);
  assert.equal(focusOpacity({name:'other',kind:'muscle'},focus,true,hidden),0);assert.equal(focusOpacity({name:'nerve',kind:'nerve'},focus,true,hidden),0);
  assert.equal(focusOpacity(bone,focus,true,hidden),0);assert.equal(focusOpacity(bone,focus,false,new Set()),0);assert.equal(focusOpacity(bone,focus,true,new Set()),1);assert.deepEqual([...hidden],[a.name,bone.name]);
});
