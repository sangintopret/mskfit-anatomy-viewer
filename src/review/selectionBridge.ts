// Local UI contract only. A candidate identity is not an approved clinical ID.
export const VIEWER_SELECTION_EVENT = 'mskfit:anatomy-selection';
export type ViewerStructureRef = Readonly<{name:string;kind:string;legacyId:string|null}>;
export type ViewerSelection = Readonly<{
  schemaVersion:1;
  modelSha256:string;
  sourceName:string;
  kind:string;
  candidateLegacyId:string|null;
}>;
export function selectionDetail(modelSha256:string,item:ViewerStructureRef|null):ViewerSelection|null {
  if(!item)return null;
  return Object.freeze({schemaVersion:1,modelSha256,sourceName:item.name,kind:item.kind,candidateLegacyId:item.legacyId});
}
export function emitViewerSelection(target:EventTarget,modelSha256:string,item:ViewerStructureRef|null):void {
  target.dispatchEvent(new CustomEvent<ViewerSelection|null>(VIEWER_SELECTION_EVENT,{detail:selectionDetail(modelSha256,item)}));
}
