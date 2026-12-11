import type {FiberProfile} from './fiberReview.ts';
type Vec3=[number,number,number];
// Native, mirrored Y-up mm. Illustrative fields, not validated fascicles.
const profiles:Record<string,Omit<FiberProfile,'side'>>={
  'Subscapularis muscle':{mode:4,origin:[168.4,1376.1,-4.5],axis:[-.665,-.262,.700],tilt:0,frequency:26,twist:0},
  'Pronator quadratus':{mode:5,origin:[255.1,896.4,13.4],axis:[.293,.892,-.345],tilt:0,frequency:.45,twist:0},
  'Supinator':{mode:2,origin:[247.6,1053.3,-30.2],axis:[-.118,.969,-.218],tilt:0,frequency:2,twist:.40},
  'Transverse head of adductor pollicis':{mode:5,origin:[286.2,809.5,31.9],axis:[-.110,-.987,.120],tilt:0,frequency:.55,twist:0},
  'Palmar interossei muscles':{mode:2,origin:[245,797.9,36.5],axis:[.026,.916,-.401],tilt:0,frequency:4,twist:0},
  'Lumbrical muscles of hand':{mode:2,origin:[0,0,0],axis:[0,1,0],tilt:0,frequency:3,twist:0},
  'Dorsal interossei muscles of hand':{mode:2,origin:[0,0,0],axis:[0,1,0],tilt:0,frequency:4,twist:0},
};
type Group={vertices:number;runs:readonly (readonly [number,number])[];frames:readonly {origin:Vec3;axis:Vec3}[]};
// Exact connected-component vertex runs from the hash-pinned GLB; identical on both sides.
const groups:Record<string,Group>={
  'Lumbrical muscles of hand':{vertices:692,runs:[[0,0],[126,1],[149,0],[155,1],[182,0],[185,1],[219,0],[220,1],[222,0],[226,1],[247,0],[248,1],[320,2],[504,3],[521,2],[527,3],[559,2],[563,3]],frames:[
    {origin:[246.486,799.522,38.741],axis:[.03051,.96279,-.26852]},
    {origin:[260.933,795.758,34.376],axis:[-.12639,.92437,-.35994]},
    {origin:[276.430,797.145,36.414],axis:[-.27198,.89036,-.36508]},
    {origin:[292.059,796.764,36.648],axis:[-.47741,.86646,-.14607]},
  ]},
  'Dorsal interossei muscles of hand':{vertices:690,runs:[[0,0],[126,1],[296,2],[347,3],[352,2],[385,3],[391,2],[432,3],[441,2],[459,3],[481,2],[490,3],[510,2],[516,3],[551,2],[552,3]],frames:[
    {origin:[248.222,797.268,27.043],axis:[.036,.94878,-.31387]},
    {origin:[264.024,794.227,24.164],axis:[-.08445,.94281,-.32246]},
    {origin:[280.809,795.953,23.827],axis:[-.18194,.93182,-.31403]},
    {origin:[295.462,808.001,27.538],axis:[-.16792,.97784,-.12501]},
  ]},
};
function identity(name:string){const side=name.slice(-2),key=name.slice(0,-2);return side==='.l'||side==='.r'?{key,side:side==='.l'?1 as const:-1 as const}:null;}
export const complexArmHandNames=Object.keys(profiles).flatMap(n=>[n+'.l',n+'.r']);
export function complexArmHandProfile(name:string):FiberProfile|null{
  const id=identity(name);if(!id||!Object.hasOwn(profiles,id.key))return null;
  const p=profiles[id.key];const result:FiberProfile={...p,origin:[...p.origin],side:Object.hasOwn(groups,id.key)?1:id.side};
  if(p.axis)result.axis=[...p.axis];return result;
}
const dot=(a:Vec3,b:Vec3)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a:Vec3,b:Vec3):Vec3=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=(a:Vec3):Vec3=>{const n=Math.hypot(...a);return [a[0]/n,a[1]/n,a[2]/n];};
export function componentFiberPositions(name:string,positions:Float32Array,indices:Uint32Array):Float32Array|null{
  const id=identity(name);if(!id||!Object.hasOwn(groups,id.key))return null;
  const g=groups[id.key];if(positions.length!==g.vertices*3||indices.length%3)throw Error('Component fiber topology mismatch: '+name);
  const labels=new Uint8Array(g.vertices);
  g.runs.forEach(([start,k],i)=>labels.fill(k,start,g.runs[i+1]?.[0]??g.vertices));
  for(let i=0;i<indices.length;i+=3){const a=indices[i],b=indices[i+1],c=indices[i+2];if(a>=g.vertices||b>=g.vertices||c>=g.vertices||labels[a]!==labels[b]||labels[a]!==labels[c])throw Error('Component fiber triangle mismatch: '+name);}
  const frames=g.frames.map(({origin,axis})=>{const a=unit(axis),u=unit(cross(Math.abs(a[1])<.9?[0,1,0]:[0,0,1],a));return {origin,a,u,v:cross(a,u)};});
  const out=new Float32Array(positions.length);
  for(let i=0;i<g.vertices;i++){const {origin,a,u,v}=frames[labels[i]],j=i*3;const d:Vec3=[positions[j]*1000*id.side-origin[0],positions[j+1]*1000-origin[1],positions[j+2]*1000-origin[2]];out[j]=dot(d,u);out[j+1]=dot(d,a);out[j+2]=dot(d,v);}
  return out;
}
export function patchComponentFiberVertex(vertex:string):string{
  const declaration='varying vec3 mskFiberPosition;',assignment='mskFiberPosition = position;';
  if(vertex.split(declaration).length!==2||vertex.split(assignment).length!==2)throw Error('Component fiber shader anchor mismatch');
  return vertex.replace(declaration,'attribute vec3 mskComponentPosition;\n'+declaration).replace(assignment,'mskFiberPosition = mskComponentPosition;');
}
