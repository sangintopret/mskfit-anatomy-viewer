import type {FiberProfile} from './fiberReview.ts';
// Illustrative profiles fitted to audited native non-tendon surface triangles.
// Platysma is a curved sheet, SCM has a dominant 3D longitudinal axis.
const profiles:Record<string,Omit<FiberProfile,'side'>>={
  'Platysma':{mode:3,origin:[0,1452.2,-48.3],tilt:0,frequency:22,twist:-.125},
  'Sternocleidomastoid muscle':{mode:2,origin:[36.8,1479.2,12.7],axis:[.160,.914,-.372],tilt:0,frequency:8,twist:0},
};
export const anteriorNeckNames=Object.keys(profiles).flatMap(name=>[name+'.l',name+'.r']);
export function anteriorNeckProfile(name:string):FiberProfile|null{
  const side=name.slice(-2),key=name.slice(0,-2);
  if((side!=='.l'&&side!=='.r')||!Object.hasOwn(profiles,key))return null;
  const p=profiles[key];const result:FiberProfile={...p,origin:[...p.origin],side:side==='.l'?1:-1};
  if(p.axis)result.axis=[...p.axis];return result;
}
