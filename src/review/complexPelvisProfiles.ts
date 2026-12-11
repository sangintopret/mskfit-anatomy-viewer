import type {FiberProfile} from './fiberReview.ts';
// Illustrative patterns on the audited native mirrored Y-up mm geometry.
// Fan anchors use source material interfaces; normals use surface PCA.
// QF uses the second in-plane PCA axis; magnus has a continuous slope field.
const profiles:Record<string,Omit<FiberProfile,'side'>>={
  'Iliacus muscle':{mode:4,origin:[82.7,811.6,7.7],axis:[.808,-.206,-.552],tilt:0,frequency:34,twist:0},
  'Obturator internus':{mode:4,origin:[47.4,851,-51.5],axis:[.908,-.351,.227],tilt:0,frequency:16,twist:0},
  'Quadratus femoris muscle':{mode:5,origin:[90.4,814.9,-33.6],axis:[-.362,.932,-.027],tilt:0,frequency:.45,twist:0},
  'Adductor magnus':{mode:6,origin:[54,688.8,-11.9],tilt:.15,frequency:.30,twist:.015},
};
export const complexPelvisNames=Object.keys(profiles).flatMap(name=>[name+'.l',name+'.r']);
export function complexPelvisProfile(name:string):FiberProfile|null{
  const side=name.slice(-2),key=name.slice(0,-2);
  if((side!=='.l'&&side!=='.r')||!Object.hasOwn(profiles,key))return null;
  const p=profiles[key];const result:FiberProfile={...p,origin:[...p.origin],side:side==='.l'?1:-1};
  if(p.axis)result.axis=[...p.axis];return result;
}
