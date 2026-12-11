// Optional atlas-mode control: filter the same native inventory, never reload geometry.
export type ReviewAtlasMode='mixed'|'skeleton';
export const VIEWER_ATLAS_MODE_EVENT='mskfit:anatomy-atlas-mode';
export function isReviewAtlasMode(value:unknown):value is ReviewAtlasMode{return value==='mixed'||value==='skeleton';}
export function reviewAtlasSubset<T extends {kind:string}>(items:readonly T[],includes:(item:T)=>boolean,mode:ReviewAtlasMode):T[]{
  return items.filter(item=>includes(item)&&(mode==='mixed'||item.kind==='bone'));
}
export function canChangeReviewAtlas(current:ReviewAtlasMode,next:unknown,focused:boolean):next is ReviewAtlasMode{
  return !focused&&isReviewAtlasMode(next)&&next!==current;
}
