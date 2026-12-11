import type {FiberProfile} from './fiberReview.ts';
// Batch 6: audited mirrored native Y-up mm; illustrative surface fields.
// Long-axis approximations for dominant elongated meshes; transverse abdomen.
const profiles:Record<string,Omit<FiberProfile,'side'>>={
  'Iliocostalis thoracis muscle':{mode:2,origin:[71.4,1281.4,-86.1],axis:[.055,.995,.083],tilt:0,frequency:8,twist:0},
  'Longissimus capitis muscle':{mode:2,origin:[33,1489.3,-32.9],axis:[.127,.958,.258],tilt:0,frequency:5,twist:0},
  'Longissimus colli muscle':{mode:2,origin:[33.9,1421.1,-57.5],axis:[-.011,.888,.46],tilt:0,frequency:5,twist:0},
  'Spinalis thoracis muscle':{mode:2,origin:[5.8,1233.7,-86.5],axis:[-.001,.993,-.116],tilt:0,frequency:5,twist:0},
  'Semispinalis thoracis muscle':{mode:2,origin:[16.3,1300.4,-87.9],axis:[-.038,.999,-.037],tilt:0,frequency:6,twist:0},
  'Semispinalis colli muscle':{mode:2,origin:[17.8,1438.5,-60.1],axis:[-.12,.923,.365],tilt:0,frequency:5,twist:0},
  'Pectoralis minor muscle':{mode:2,origin:[112.3,1332.6,36.7],axis:[.126,.834,-.537],tilt:0,frequency:6,twist:0},
  'Subclavius muscle':{mode:2,origin:[67.4,1398.3,23.1],axis:[.716,.235,-.657],tilt:0,frequency:5,twist:0},
  'Transversus abdominis muscle':{mode:5,origin:[80.6,1072.6,36.4],axis:[0,1,0],tilt:0,frequency:.5,twist:0},
};
export const torsoFiberNames=Object.keys(profiles).flatMap(n=>[n+'.l',n+'.r']);
export function torsoFiberProfile(name:string):FiberProfile|null{
  const side=name.slice(-2),key=name.slice(0,-2);
  if((side!=='.l'&&side!=='.r')||!Object.hasOwn(profiles,key))return null;
  const p=profiles[key];return {...p,origin:[...p.origin],axis:[...p.axis!],side:side==='.l'?1:-1};
}
