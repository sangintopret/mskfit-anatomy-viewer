// Only heavy interactive views use a lower drawing-buffer resolution.
// Keep geometry, material profiles and idle resolution unchanged.
export function interactionPixelRatio(deviceRatio:number,structureCount:number,triangles:number):number|null{
  if(structureCount<250&&triangles<1000000)return null;
  return Math.min(deviceRatio,.65);
}
