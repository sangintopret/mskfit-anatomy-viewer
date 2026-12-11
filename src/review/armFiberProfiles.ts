import type {FiberProfile} from './fiberReview.ts';
// Batch 2: mirrored native Y-up mm, area-weighted non-tendon face centres/PCA.
// Illustrative long-axis patterns, not measured fascicles. Smaller radii use fewer bands.
const profiles:Record<string,Omit<FiberProfile,'side'>>={
  'Brachialis muscle':{mode:2,origin:[212,1186.8,-27.9],axis:[-0.06,0.998,-0.023],tilt:0,frequency:10,twist:0},
  'Coracobrachialis muscle':{mode:2,origin:[163.2,1320,-18.3],axis:[-0.328,0.92,0.217],tilt:0,frequency:5,twist:0},
  'Brachioradialis muscle':{mode:2,origin:[258.2,1061.5,-12],axis:[-0.164,0.972,-0.171],tilt:0,frequency:9,twist:0},
  'Flexor carpi radialis':{mode:2,origin:[227.5,1009.3,8],axis:[-0.272,0.935,-0.229],tilt:0,frequency:5,twist:0},
  'Palmaris longus muscle':{mode:2,origin:[203.7,1044.2,-2.9],axis:[-0.25,0.926,-0.284],tilt:0,frequency:5,twist:0},
  'Humeral head of flexor carpi ulnaris':{mode:2,origin:[200.7,1015.3,-17],axis:[-0.225,0.952,-0.206],tilt:0,frequency:5,twist:0},
  'Ulnar head of flexor carpi ulnaris':{mode:2,origin:[212.9,1020.6,-32.7],axis:[-0.108,0.963,-0.247],tilt:0,frequency:5,twist:0},
  'Humero-ulnar head of flexor digitorum superficialis':{mode:2,origin:[221.1,1001.4,-2.5],axis:[-0.234,0.935,-0.268],tilt:0,frequency:7,twist:0},
  'Radial head of flexor digitorum superficialis':{mode:2,origin:[250.7,969.8,5],axis:[-0.099,0.968,-0.231],tilt:0,frequency:5,twist:0},
  'Superficial head of pronator teres':{mode:2,origin:[238.8,1051.9,-8.1],axis:[-0.516,0.855,-0.057],tilt:0,frequency:5,twist:0},
  'Deep head of pronator teres':{mode:2,origin:[241.7,1041.1,-11.9],axis:[-0.552,0.821,-0.147],tilt:0,frequency:5,twist:0},
  'Extensor carpi radialis longus':{mode:2,origin:[263.8,1051.1,-32.5],axis:[-0.149,0.974,-0.172],tilt:0,frequency:5,twist:0},
  'Extensor carpi radialis brevis':{mode:2,origin:[257.8,1015.8,-31.3],axis:[-0.139,0.97,-0.199],tilt:0,frequency:5,twist:0},
  'Extensor digitorum':{mode:2,origin:[253.3,992.4,-36.9],axis:[-0.082,0.968,-0.237],tilt:0,frequency:5,twist:0},
  'Extensor digiti minimi':{mode:2,origin:[245.2,984.7,-29.7],axis:[-0.036,0.979,-0.198],tilt:0,frequency:5,twist:0},
  'Humeral head of extensor carpi ulnaris':{mode:2,origin:[235.2,998.4,-37.7],axis:[0.001,0.97,-0.243],tilt:0,frequency:5,twist:0},
  'Ulnar head of extensor carpi ulnaris':{mode:2,origin:[228.9,975.5,-16.2],axis:[-0.062,0.964,-0.26],tilt:0,frequency:5,twist:0},
};
export const armFiberNames=Object.keys(profiles).flatMap(name=>[name+'.l',name+'.r']);
export function armFiberProfile(name:string):FiberProfile|null{
  const side=name.slice(-2),key=name.slice(0,-2);
  if((side!=='.l'&&side!=='.r')||!Object.hasOwn(profiles,key))return null;
  const p=profiles[key];return {...p,origin:[...p.origin],axis:[...p.axis!],side:side==='.l'?1:-1};
}
