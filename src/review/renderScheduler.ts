export type FrameSize={width:number;height:number;pixelRatio:number};

// Resize the drawing buffer only inside the callback that draws its replacement frame.
export function createFrameScheduler(
  schedule:(callback:()=>void)=>void,
  measure:()=>FrameSize,
  applySize:(next:FrameSize,previous:FrameSize|null)=>void,
  render:()=>void,
){
  let queued=false,disposed=false,last:FrameSize|null=null;
  const draw=()=>{
    if(queued||disposed)return;
    queued=true;
    schedule(()=>{
      queued=false;
      if(disposed)return;
      const next=measure();
      if(next.width<=0||next.height<=0)return;
      if(!last||next.width!==last.width||next.height!==last.height||next.pixelRatio!==last.pixelRatio){
        applySize(next,last);
        last=next;
      }
      render();
    });
  };
  return {draw,dispose:()=>{disposed=true;}};
}
