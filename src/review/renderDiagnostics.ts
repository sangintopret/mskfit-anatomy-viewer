// Local, opt-in measurements of actual render calls; no GPU completion claim.
export const RENDER_DIAGNOSTICS_CONTROL='mskfit:render-diagnostics-control';
export const RENDER_DIAGNOSTICS_FRAME='mskfit:render-diagnostics-frame';
export type RenderCounters={drawCalls:number;triangles:number;pixelRatio:number;bufferWidth:number;bufferHeight:number};
export type RenderDiagnostic=RenderCounters&{cpuRenderMs:number};
export function createRenderDiagnostics(target:EventTarget,render:()=>void,read:()=>RenderCounters,now:()=>number=()=>performance.now()){
  let enabled=false;
  const control=(event:Event)=>{enabled=(event as CustomEvent<unknown>).detail===true;};
  target.addEventListener(RENDER_DIAGNOSTICS_CONTROL,control);
  return {render(){
    if(!enabled){render();return;}
    const start=now();render();const cpuRenderMs=now()-start;
    target.dispatchEvent(new CustomEvent<RenderDiagnostic>(RENDER_DIAGNOSTICS_FRAME,{detail:{...read(),cpuRenderMs}}));
  },dispose(){enabled=false;target.removeEventListener(RENDER_DIAGNOSTICS_CONTROL,control);}};
}
