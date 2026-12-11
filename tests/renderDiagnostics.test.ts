import test from 'node:test';
import assert from 'node:assert/strict';
import {createRenderDiagnostics,RENDER_DIAGNOSTICS_CONTROL,RENDER_DIAGNOSTICS_FRAME,type RenderDiagnostic} from '../src/review/renderDiagnostics.ts';
test('inactive diagnostics draw once without reading timing or counters',()=>{
  const target=new EventTarget();let draws=0;
  const d=createRenderDiagnostics(target,()=>{draws++;},()=>{throw Error('inactive read');},()=>{throw Error('inactive clock');});
  d.render();assert.equal(draws,1);d.dispose();
});
test('enabled diagnostics emit actual post-render counters and synchronous elapsed time',()=>{
  const target=new EventTarget();let clock=0,draws=0;
  const records:RenderDiagnostic[]=[];target.addEventListener(RENDER_DIAGNOSTICS_FRAME,e=>records.push((e as CustomEvent<RenderDiagnostic>).detail));
  const d=createRenderDiagnostics(target,()=>{draws++;clock+=7;},()=>({drawCalls:draws*3,triangles:120,pixelRatio:.85,bufferWidth:200,bufferHeight:300}),()=>clock);
  target.dispatchEvent(new CustomEvent(RENDER_DIAGNOSTICS_CONTROL,{detail:true}));d.render();d.render();
  assert.deepEqual(records,[{drawCalls:3,triangles:120,pixelRatio:.85,bufferWidth:200,bufferHeight:300,cpuRenderMs:7},{drawCalls:6,triangles:120,pixelRatio:.85,bufferWidth:200,bufferHeight:300,cpuRenderMs:7}]);
  target.dispatchEvent(new CustomEvent(RENDER_DIAGNOSTICS_CONTROL,{detail:false}));d.render();assert.equal(records.length,2);
  d.dispose();target.dispatchEvent(new CustomEvent(RENDER_DIAGNOSTICS_CONTROL,{detail:true}));d.render();assert.equal(records.length,2);assert.equal(draws,4);
});
test('render errors propagate without reporting a successful frame',()=>{
  const target=new EventTarget();let count=0;target.addEventListener(RENDER_DIAGNOSTICS_FRAME,()=>count++);
  const d=createRenderDiagnostics(target,()=>{throw Error('render failed');},()=>{throw Error('read must not run');},()=>0);
  target.dispatchEvent(new CustomEvent(RENDER_DIAGNOSTICS_CONTROL,{detail:true}));assert.throws(()=>d.render(),/render failed/);assert.equal(count,0);d.dispose();
});
