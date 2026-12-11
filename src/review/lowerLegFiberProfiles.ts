import type {FiberProfile} from './fiberReview.ts';
// Batch 4: mirrored native Y-up mm; area-weighted non-tendon triangle centres/PCA.
// Illustrative axial fields; source labels retained, not anatomical validation.
const profiles:Record<string,Omit<FiberProfile,'side'>>={
  'Extensor hallucis longus':{mode:2,origin:[103.5,223.3,-35.5],axis:[0.078,0.996,0.035],tilt:0,frequency:5,twist:0},
  'Extensor digitorum longus':{mode:2,origin:[111.3,290.1,-32.7],axis:[0.025,0.999,0.044],tilt:0,frequency:5,twist:0},
  'Fibularis tertius muscle':{mode:2,origin:[98.5,125.7,-36.0],axis:[0.162,0.946,-0.281],tilt:0,frequency:5,twist:0},
  'Fibularis longus muscle':{mode:2,origin:[121.4,291.7,-49.0],axis:[0.035,0.997,0.071],tilt:0,frequency:6,twist:0},
  'Fibularis brevis muscle':{mode:2,origin:[107.7,184.9,-52.2],axis:[0.116,0.989,0.089],tilt:0,frequency:5,twist:0},
  'Plantaris muscle':{mode:2,origin:[92.5,448.5,-54.7],axis:[0.02,0.934,0.356],tilt:0,frequency:8,twist:0},
  'Popliteus muscle':{mode:2,origin:[85.2,399.3,-52.1],axis:[0.532,0.82,-0.21],tilt:0,frequency:6,twist:0},
  'Flexor hallucis longus':{mode:2,origin:[95.6,206.9,-52.1],axis:[0.115,0.993,0.03],tilt:0,frequency:7,twist:0},
  'Flexor digitorum longus':{mode:2,origin:[71.9,218.7,-44.0],axis:[0.045,0.994,0.104],tilt:0,frequency:6,twist:0},
  'Tibialis posterior muscle':{mode:2,origin:[89.8,268.1,-39.7],axis:[0.085,0.995,0.048],tilt:0,frequency:6,twist:0},
  'Abductor hallucis':{mode:2,origin:[64.6,31.2,-18.8],axis:[-0.041,0.157,0.987],tilt:0,frequency:5,twist:0},
  'Flexor digitorum brevis':{mode:2,origin:[89.9,17.6,5.7],axis:[-0.26,0.099,-0.96],tilt:0,frequency:5,twist:0},
  'Abductor digiti minimi of foot':{mode:2,origin:[103.5,19.2,-18.8],axis:[-0.457,0.04,-0.888],tilt:0,frequency:5,twist:0},
  'Quadratus plantae muscle':{mode:2,origin:[85.3,25.0,-23.9],axis:[0.309,0.058,0.949],tilt:0,frequency:5,twist:0},
  'Flexor digiti minimi of foot':{mode:2,origin:[120.3,17.1,26.6],axis:[-0.408,0.215,-0.887],tilt:0,frequency:5,twist:0},
  'Medial head of flexor hallucis brevis':{mode:2,origin:[64.9,28.3,49.2],axis:[-0.051,0.451,-0.891],tilt:0,frequency:5,twist:0},
  'Lateral head of flexor hallucis brevis':{mode:2,origin:[72.2,27.3,41.6],axis:[-0.139,0.396,-0.908],tilt:0,frequency:5,twist:0},
  'Oblique head of adductor hallucis':{mode:2,origin:[89.7,30.9,33.4],axis:[0.233,0.305,-0.924],tilt:0,frequency:5,twist:0},
  'Transverse head of adductor hallucis':{mode:2,origin:[101.4,17.5,61.9],axis:[0.922,0.019,-0.388],tilt:0,frequency:5,twist:0},
  'Extensor hallucis brevis':{mode:2,origin:[91.8,65.3,-1.0],axis:[-0.222,0.16,0.962],tilt:0,frequency:5,twist:0},
  '(Opponens digiti minimi muscle of foot)':{mode:2,origin:[118.8,21.4,16.2],axis:[-0.468,0.162,-0.868],tilt:0,frequency:5,twist:0},
};
export const lowerLegFiberNames=Object.keys(profiles).flatMap(name=>[name+'.l',name+'.r']);
export function lowerLegFiberProfile(name:string):FiberProfile|null{
  const side=name.slice(-2),key=name.slice(0,-2);
  if((side!=='.l'&&side!=='.r')||!Object.hasOwn(profiles,key))return null;
  const p=profiles[key];return {...p,origin:[...p.origin],axis:[...p.axis!],side:side==='.l'?1:-1};
}
