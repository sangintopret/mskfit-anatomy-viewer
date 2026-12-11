import type {FiberProfile} from './fiberReview.ts';
type Vec3=[number,number,number];
// Illustrative fields fitted to audited native geometry, not measured fascicles.
const profiles:Record<string,Omit<FiberProfile,'side'>>={
  'Scalenus posterior muscle':{mode:2,origin:[46.3,1448.5,-23.7],axis:[-.569,.741,.356],tilt:0,frequency:4,twist:0},
  'Scalenus medius muscle':{mode:2,origin:[37.4,1464,-10.2],axis:[-.227,.973,-.039],tilt:0,frequency:4,twist:0},
  'Scalenus anterior muscle':{mode:2,origin:[35,1453.4,.4],axis:[-.336,.924,-.181],tilt:0,frequency:4,twist:0},
  'Rectus posterior major capitis muscle':{mode:2,origin:[20.4,1541.9,-49.4],axis:[.582,.813,-.006],tilt:0,frequency:4,twist:0},
  'Rectus posterior minor capitis muscle':{mode:2,origin:[9.9,1552.1,-57.4],axis:[.346,.687,-.639],tilt:0,frequency:4,twist:0},
  'Obliquus superior capitis muscle':{mode:2,origin:[37.6,1554.7,-40.3],axis:[-.160,.340,-.927],tilt:0,frequency:4,twist:0},
  'Obliquus inferior capitis muscle':{mode:2,origin:[22.5,1526.6,-33.5],axis:[.650,.472,.596],tilt:0,frequency:4,twist:0},
  'Longus capitis muscle':{mode:2,origin:[16.7,1517.5,.2],axis:[-.174,.980,.099],tilt:0,frequency:4,twist:0},
  'Rectus anterior capitis muscle':{mode:2,origin:[14.9,1555.2,-2.3],axis:[-.774,.625,.103],tilt:0,frequency:4,twist:0},
  'Rectus lateralis capitis muscle':{mode:2,origin:[36.3,1551.3,-14.7],axis:[.088,.841,-.534],tilt:0,frequency:4,twist:0},
  'Interspinales thoracis muscles':{mode:2,origin:[0,0,0],axis:[0,1,0],tilt:0,frequency:4,twist:0},
  'Levatores breves costarum':{mode:2,origin:[0,0,0],axis:[0,1,0],tilt:0,frequency:4,twist:0},
  'Multifidus lumborum muscle':{mode:2,origin:[0,0,0],axis:[0,1,0],tilt:0,frequency:6,twist:0},
  'Plantar interossei muscles':{mode:2,origin:[0,0,0],axis:[0,1,0],tilt:0,frequency:4,twist:0},
  // Final batch: joined sheets retain illustrative fields; no invented anatomical segments.
  'Transversus thoracis muscle':{mode:4,origin:[5,1208,94],axis:[.056,.286,.957],tilt:0,frequency:24,twist:0},
  'Serratus posterior superior muscle':{mode:5,origin:[57.9,1399.6,-74],axis:[.608,.443,.659],tilt:0,frequency:.60,twist:0},
  'Serratus posterior inferior muscle':{mode:5,origin:[55.8,1119.8,-82.6],axis:[-.901,.377,-.216],tilt:0,frequency:.60,twist:0},
  'Levatores longi costarum':{mode:2,origin:[0,0,0],axis:[0,1,0],tilt:0,frequency:4,twist:0},
  'Multifidus colli muscle':{mode:5,origin:[15,1492.2,-34.8],axis:[.687,.448,.573],tilt:0,frequency:.55,twist:0},
  'Multifidus thoracis muscle':{mode:2,origin:[0,0,0],axis:[0,1,0],tilt:0,frequency:4,twist:0},
  'Rotatores':{mode:5,origin:[14.9,1194.9,-68.1],axis:[0,.55,.835],tilt:0,frequency:.60,twist:0},
  'Lumbrical muscles of foot':{mode:2,origin:[79.8,22.5,41],axis:[-.120,.212,-.970],tilt:0,frequency:4,twist:0},
  'Iliocostalis colli muscle':{mode:2,origin:[54.8,1406.7,-61.8],axis:[-.222,.863,.454],tilt:0,frequency:5,twist:0},
};
type Frame=[root:number,count:number,origin:Vec3,axis:Vec3];
type Group={vertices:number;triangles:number;frames:Frame[]};
// Root is the lowest indexed vertex of each connected component in the pinned GLB.
const groups:Record<string,Group>={
  'Interspinales thoracis muscles':{vertices:103,triangles:198,frames:[
    [0,47,[4.032,1418.006,-85.155],[.02993,.9474,.31865]],
    [13,56,[2.917,1395.282,-93.535],[-.00701,.93836,.3456]],
  ]},
  'Levatores breves costarum':{vertices:1360,triangles:2690,frames:[
    [0,164,[53.675,1271.149,-91.495],[-.62774,.76391,.14961]],
    [5,104,[53.196,1303.722,-91.743],[-.67283,.73164,.10951]],
    [9,191,[50.978,1205.291,-85.29],[-.56597,.82442,.0035]],
    [34,102,[49.857,1365.178,-78.102],[-.74502,.64267,.17866]],
    [41,107,[50.045,1338.539,-87.469],[-.68769,.68822,.23116]],
    [93,124,[46.95,1174.672,-77.56],[-.51394,.85626,.05184]],
    [114,127,[47.182,1241.131,-87.642],[-.59354,.79374,.13303]],
    [120,68,[43.75,1436.071,-40.525],[-.67062,.71637,.19258]],
    [133,85,[46.994,1417.174,-57.079],[-.75197,.62566,.20759]],
    [216,118,[44.435,1395.396,-69.24],[-.78079,.59415,.19324]],
    [696,133,[34.933,1149.886,-64.073],[-.34086,.9345,-.10262]],
    [749,37,[38.722,1446.213,-27.018],[-.71747,.68589,-.12163]],
  ]},
  'Multifidus lumborum muscle':{vertices:1413,triangles:2820,frames:[
    [0,1093,[21.873,1064.717,-43.213],[-.12899,.98347,-.12707]],
    [25,173,[24.84,1004.907,-40.588],[-.87205,.32775,-.36348]],
    [201,147,[18.946,1133.024,-55.889],[-.48581,.79232,-.36908]],
  ]},
  'Plantar interossei muscles':{vertices:627,triangles:1242,frames:[
    [0,223,[98.144,31.356,55.137],[-.10493,.40829,-.9068]],
    [223,187,[117.044,23.403,37.582],[-.34804,.21246,-.91309]],
    [410,217,[108.131,29.053,47.236],[-.19375,.31705,-.92841]],
  ]},
  'Levatores longi costarum':{vertices:2993,triangles:5930,frames:[
    [0,372,[53.661,1283.418,-93.114],[-0.41315,0.907,0.08157]],
    [1,318,[54.195,1313.961,-92.403],[-0.45738,0.87905,0.13447]],
    [44,243,[50.17,1374.142,-77.548],[-0.50183,0.83307,0.23271]],
    [53,266,[50.044,1216.819,-86.964],[-0.37695,0.92614,-0.01288]],
    [139,225,[47.517,1404.128,-66.734],[-0.50215,0.79684,0.336]],
    [165,271,[50.148,1253.455,-90.55],[-0.3551,0.93405,0.03809]],
    [172,206,[49.636,1347.923,-86.518],[-0.43828,0.86056,0.25952]],
    [215,341,[48.677,1423.851,-53.877],[-0.46416,0.78099,0.41786]],
    [229,280,[47.334,1185.563,-82.096],[-0.31507,0.9455,-0.08221]],
    [767,165,[44.638,1439.575,-37.55],[-0.52205,0.72142,0.455]],
    [1640,275,[36.083,1157.525,-69.484],[-0.13095,0.97303,-0.1899]],
    [2012,7,[42.875,1271.195,-91.387],[-0.29136,0.95367,0.07499]],
    [2025,3,[43.154,1269.372,-91.565],[-0.3551,0.93405,0.03809]],
    [2158,18,[41.965,1274.983,-91.131],[-0.29432,0.95251,0.07811]],
    [2931,3,[32.202,1186.235,-74.628],[-0.31507,0.9455,-0.08221]],
  ]},
  'Multifidus thoracis muscle':{vertices:1987,triangles:3902,frames:[
    [0,48,[11.901,1150.568,-62.529],[-0.47338,0.48388,-0.73605]],
    [48,86,[16.622,1446.48,-48.248],[-0.83303,0.35742,-0.42227]],
    [134,144,[16.54,1434.226,-55.547],[-0.71184,0.70154,-0.03357]],
    [278,56,[15.552,1416.656,-66.212],[-0.50235,0.86072,0.08242]],
    [334,93,[12.517,1409.186,-67.448],[-0.73581,0.5829,-0.34469]],
    [427,147,[14.224,1391.587,-73.357],[-0.49546,0.86226,0.10499]],
    [574,98,[15.38,1369.577,-79.946],[-0.45451,0.88211,0.12374]],
    [672,148,[13.304,1361.176,-83.09],[-0.65955,0.6904,-0.29724]],
    [820,121,[14.505,1343.342,-86.159],[-0.39256,0.91968,0.00939]],
    [941,50,[11.689,1331.658,-88.286],[-0.79236,0.47619,-0.38132]],
    [991,99,[14.121,1310.543,-88.286],[-0.49642,0.85196,-0.16653]],
    [1090,71,[13.509,1297.726,-87.124],[-0.81684,0.49773,-0.29161]],
    [1161,94,[14.774,1281.284,-87.078],[-0.42668,0.9013,-0.07486]],
    [1255,70,[12.228,1268.156,-87.577],[-0.737,0.58152,-0.34448]],
    [1325,112,[14.823,1252.805,-85.389],[-0.47812,0.86995,-0.12084]],
    [1437,61,[11.419,1239.799,-83.71],[-0.69125,0.61069,-0.3863]],
    [1498,102,[15.7,1226.551,-80.537],[-0.45367,0.86133,-0.2287]],
    [1600,82,[15.219,1213.193,-76.971],[-0.60802,0.69511,-0.38358]],
    [1682,109,[12.9,1197.175,-75.22],[-0.24885,0.90905,-0.33422]],
    [1791,89,[11.918,1183.939,-70.145],[-0.47762,0.57646,-0.66301]],
    [1880,107,[12.212,1167.866,-67.49],[-0.2639,0.89558,-0.35818]],
  ]},
};
function identity(name:string){const side=name.slice(-2),key=name.slice(0,-2);return side==='.l'||side==='.r'?{key,side:side==='.l'?1 as const:-1 as const}:null;}
export const segmentalFiberNames=Object.keys(profiles).flatMap(n=>n==='Iliocostalis colli muscle'?[n+'.r']:[n+'.l',n+'.r']);
export function segmentalFiberProfile(name:string):FiberProfile|null{
  const id=identity(name);if(!id||!Object.hasOwn(profiles,id.key)||(id.key==='Iliocostalis colli muscle'&&id.side===1))return null;
  const p=profiles[id.key];return {...p,origin:[...p.origin],axis:[...p.axis!],side:Object.hasOwn(groups,id.key)?1:id.side};
}
export function componentRoots(vertices:number,indices:Uint32Array):Uint32Array{
  if(!Number.isSafeInteger(vertices)||vertices<=0||indices.length%3)throw Error('Invalid component topology');
  const roots=Uint32Array.from({length:vertices},(_,i)=>i);
  function find(i:number):number{while(roots[i]!==i){roots[i]=roots[roots[i]];i=roots[i];}return i;}
  function join(a:number,b:number){const x=find(a),y=find(b);if(x!==y)roots[Math.max(x,y)]=Math.min(x,y);}
  for(let i=0;i<indices.length;i+=3){const a=indices[i],b=indices[i+1],c=indices[i+2];if(a>=vertices||b>=vertices||c>=vertices)throw Error('Invalid component index');join(a,b);join(a,c);}
  return roots.map((_,i)=>find(i));
}
const dot=(a:Vec3,b:Vec3)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a:Vec3,b:Vec3):Vec3=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=(a:Vec3):Vec3=>{const n=Math.hypot(...a);return [a[0]/n,a[1]/n,a[2]/n];};
export function segmentalComponentPositions(name:string,positions:Float32Array,indices:Uint32Array):Float32Array|null{
  const id=identity(name);if(!id||!Object.hasOwn(groups,id.key))return null;
  const g=groups[id.key];if(positions.length!==g.vertices*3||indices.length!==g.triangles*3)throw Error('Segmental fiber size mismatch: '+name);
  const roots=componentRoots(g.vertices,indices),counts=new Map<number,number>();for(const root of roots)counts.set(root,(counts.get(root)??0)+1);
  if(counts.size!==g.frames.length||g.frames.some(([r,n])=>counts.get(r)!==n))throw Error('Segmental fiber component mismatch: '+name);
  const frames=new Map(g.frames.map(([root,,origin,axis])=>{const a=unit(axis),u=unit(cross(Math.abs(a[1])<.9?[0,1,0]:[0,0,1],a));return [root,{origin,a,u,v:cross(a,u)}] as const;}));
  const out=new Float32Array(positions.length);
  for(let i=0;i<roots.length;i++){const {origin,a,u,v}=frames.get(roots[i])!,j=i*3;const d:Vec3=[positions[j]*1000*id.side-origin[0],positions[j+1]*1000-origin[1],positions[j+2]*1000-origin[2]];if(!d.every(Number.isFinite))throw Error('Invalid segmental fiber position: '+name);out[j]=dot(d,u);out[j+1]=dot(d,a);out[j+2]=dot(d,v);}
  return out;
}
