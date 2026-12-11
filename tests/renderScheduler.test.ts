import test from 'node:test';
import assert from 'node:assert/strict';
import {createFrameScheduler,type FrameSize} from '../src/review/renderScheduler.ts';

function fixture(){
  let size:FrameSize={width:800,height:600,pixelRatio:1.5};
  const pending:(()=>void)[]=[],events:string[]=[];
  const scheduler=createFrameScheduler(cb=>pending.push(cb),()=>({...size}),next=>events.push(`size:${next.width}x${next.height}@${next.pixelRatio}`),()=>events.push('render'));
  return {...scheduler,pending,events,set:(next:Partial<FrameSize>)=>{size={...size,...next};},flush:()=>pending.shift()?.()};
}
test('coalesces drag events; drawing buffer resize and render are in the same frame',()=>{
  const f=fixture();f.draw();f.set({width:700});f.draw();f.set({width:650});f.draw();
  assert.equal(f.pending.length,1);assert.deepEqual(f.events,[]);
  f.flush();assert.deepEqual(f.events,['size:650x600@1.5','render']);
  f.set({width:620});f.draw();f.flush();assert.deepEqual(f.events.slice(-2),['size:620x600@1.5','render']);
});
test('ordinary draws do not reset the drawing buffer; pixel ratio changes draw immediately after resize',()=>{
  const f=fixture();f.draw();f.flush();f.draw();f.flush();
  assert.deepEqual(f.events,['size:800x600@1.5','render','render']);
  f.set({pixelRatio:.85});f.draw();f.flush();assert.deepEqual(f.events.slice(-2),['size:800x600@0.85','render']);
  f.set({pixelRatio:1.5});f.draw();f.flush();assert.deepEqual(f.events.slice(-2),['size:800x600@1.5','render']);
});
test('zero-size hosts and disposed pending frames never clear or render the canvas',()=>{
  const f=fixture();f.set({width:0});f.draw();f.flush();assert.deepEqual(f.events,[]);
  f.set({width:800});f.draw();f.flush();assert.deepEqual(f.events,['size:800x600@1.5','render']);
  f.set({width:700});f.draw();f.dispose();f.flush();f.draw();assert.equal(f.pending.length,0);assert.equal(f.events.length,2);
});
