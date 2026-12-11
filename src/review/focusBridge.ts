import type {ViewerStructureRef} from './selectionBridge.ts';
export const VIEWER_READY_EVENT='mskfit:anatomy-ready';
export type FocusCommand={schemaVersion:1;modelSha256:string;regionId:string;structures:readonly ViewerStructureRef[];primary:string|null};
export type ResolvedFocus={regionId:string;names:Set<string>;primary:string|null};
export type ViewerFocusSession={modelSha256:string;structures:readonly ViewerStructureRef[];focus:(command:unknown)=>boolean;clear:()=>void};
// Local UI contract: resolve exact loaded identities, never infer by name or side.
export function resolveFocusCommand(model:string,items:readonly ViewerStructureRef[],value:unknown):ResolvedFocus|null{
  if(!value||typeof value!=='object')return null;
  const c=value as Record<string,unknown>;
  if(c.schemaVersion!==1||c.modelSha256!==model||typeof c.regionId!=='string'||!c.regionId||!Array.isArray(c.structures)||!c.structures.length||c.structures.length>64)return null;
  const names=new Set<string>();
  for(const entry of c.structures){
    if(!entry||typeof entry!=='object'||typeof entry.name!=='string'||entry.kind!=='muscle'||names.has(entry.name))return null;
    const found=items.filter(item=>item.name===entry.name&&item.kind==='muscle'&&item.legacyId===entry.legacyId);
    if(found.length!==1)return null;
    names.add(entry.name);
  }
  if(c.primary!==null&&(typeof c.primary!=='string'||!names.has(c.primary)))return null;
  return {regionId:c.regionId,names,primary:c.primary as string|null};
}
export function focusOpacity(item:Pick<ViewerStructureRef,'name'|'kind'>,focus:ResolvedFocus,bonesVisible:boolean,hidden:ReadonlySet<string>):number{
  if(item.kind==='bone')return bonesVisible&&!hidden.has(item.name)?1:0;
  return item.kind==='muscle'&&focus.names.has(item.name)?1:0;
}
