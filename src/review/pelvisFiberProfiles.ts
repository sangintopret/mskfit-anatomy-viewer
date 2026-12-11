import type {FiberProfile} from './fiberReview.ts';
// Batch 3: mirrored native Y-up mm, area-weighted non-tendon face centres/PCA.
// Illustrative axial patterns only; complex sheets/bent/multipart patterns deferred.
const profiles:Record<string,Omit<FiberProfile,'side'>>={
  'Obturator externus':{mode:2,origin:[62.6,831.0,-10.2],axis:[0.889,0.057,-0.454],tilt:0,frequency:6,twist:0},
  'Superior gemellus muscle':{mode:2,origin:[82.6,860.2,-38.8],axis:[-0.854,0.244,-0.459],tilt:0,frequency:5,twist:0},
  'Inferior gemellus muscle':{mode:2,origin:[86.6,845.0,-45.8],axis:[0.797,0.14,0.587],tilt:0,frequency:5,twist:0},
  'Piriformis muscle':{mode:2,origin:[68.0,888.4,-45.4],axis:[-0.846,0.433,-0.31],tilt:0,frequency:6,twist:0},
  'Psoas major':{mode:2,origin:[43.4,1012.7,-3.5],axis:[-0.177,0.978,-0.111],tilt:0,frequency:11,twist:0},
  'Tensor fasciae latae':{mode:2,origin:[133.4,881.1,30.0],axis:[-0.094,0.995,0.044],tilt:0,frequency:8,twist:0},
  'Sartorius muscle':{mode:2,origin:[53.4,649.1,20.4],axis:[0.208,0.959,0.191],tilt:0,frequency:8,twist:0},
  'Pectineus muscle':{mode:2,origin:[63.6,805.7,30.2],axis:[-0.493,0.784,0.377],tilt:0,frequency:8,twist:0},
  'Adductor brevis':{mode:2,origin:[63.5,755.8,13.3],axis:[-0.379,0.894,0.24],tilt:0,frequency:7,twist:0},
  'Adductor longus':{mode:2,origin:[60.4,693.7,18.3],axis:[-0.167,0.969,0.182],tilt:0,frequency:10,twist:0},
  'Vastus intermedius muscle':{mode:2,origin:[108.0,630.9,15.7],axis:[0.073,0.997,0.007],tilt:0,frequency:13,twist:0},
  'Gracilis muscle':{mode:2,origin:[23.6,608.4,-13.4],axis:[-0.036,0.981,0.192],tilt:0,frequency:7,twist:0},
  '(Adductor minimus)':{mode:2,origin:[65.3,778.0,6.3],axis:[-0.656,0.698,0.287],tilt:0,frequency:5,twist:0},
};
export const pelvisFiberNames=Object.keys(profiles).flatMap(name=>[name+'.l',name+'.r']);
export function pelvisFiberProfile(name:string):FiberProfile|null{
  const side=name.slice(-2),key=name.slice(0,-2);
  if((side!=='.l'&&side!=='.r')||!Object.hasOwn(profiles,key))return null;
  const p=profiles[key];return {...p,origin:[...p.origin],axis:[...p.axis!],side:side==='.l'?1:-1};
}
