import type {FiberProfile} from './fiberReview.ts';
// Batch 5: native mirrored Y-up mm; non-tendon triangle centroid/PCA.
// Illustrative longitudinal fields, not measured fascicles.
const profiles:Record<string,Omit<FiberProfile,'side'>>={
  'Anconeus muscle':{mode:2,origin:[227.6,1068.7,-54.4],axis:[-0.007,0.989,-0.148],tilt:0,frequency:5,twist:0},
  'Flexor digitorum profundus':{mode:2,origin:[236.5,971.5,-3.3],axis:[-0.186,0.944,-0.272],tilt:0,frequency:7,twist:0},
  'Flexor pollicis longus':{mode:2,origin:[260.2,953.0,-2.9],axis:[-0.128,0.966,-0.223],tilt:0,frequency:5,twist:0},
  'Abductor pollicis longus':{mode:2,origin:[251.3,960.4,-18.4],axis:[-0.257,0.954,-0.154],tilt:0,frequency:5,twist:0},
  'Extensor pollicis brevis':{mode:2,origin:[258.0,913.0,-5.4],axis:[-0.405,0.912,-0.067],tilt:0,frequency:5,twist:0},
  'Extensor pollicis longus':{mode:2,origin:[244.9,927.7,-9.0],axis:[-0.259,0.945,-0.2],tilt:0,frequency:5,twist:0},
  'Extensor indicis':{mode:2,origin:[250.3,887.4,1.9],axis:[-0.392,0.907,-0.154],tilt:0,frequency:5,twist:0},
  'Abductor pollicis brevis':{mode:2,origin:[288.2,843.8,41.6],axis:[-0.637,0.629,-0.447],tilt:0,frequency:5,twist:0},
  'Opponens pollicis muscle':{mode:2,origin:[286.7,831.4,37.6],axis:[-0.762,0.452,-0.465],tilt:0,frequency:5,twist:0},
  'Abductor digiti minimi of hand':{mode:2,origin:[235.7,813.0,41.1],axis:[0.186,0.964,-0.189],tilt:0,frequency:5,twist:0},
  'Flexor digiti minimi of hand':{mode:2,origin:[240.2,808.3,41.6],axis:[0.233,0.945,-0.23],tilt:0,frequency:5,twist:0},
  'Opponens digiti minimi muscle of hand':{mode:2,origin:[243.3,816.5,35.7],axis:[0.276,0.937,-0.215],tilt:0,frequency:5,twist:0},
  'Oblique head of adductor pollicis':{mode:2,origin:[281.2,828.5,32.4],axis:[-0.83,0.443,-0.338],tilt:0,frequency:5,twist:0},
};
export const deepArmHandNames=Object.keys(profiles).flatMap(name=>[name+'.l',name+'.r']);
export function deepArmHandProfile(name:string):FiberProfile|null{
  const side=name.slice(-2),key=name.slice(0,-2);
  if((side!=='.l'&&side!=='.r')||!Object.hasOwn(profiles,key))return null;
  const p=profiles[key];return {...p,origin:[...p.origin],axis:[...p.axis!],side:side==='.l'?1:-1};
}
