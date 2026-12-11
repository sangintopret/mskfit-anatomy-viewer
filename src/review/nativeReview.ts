import {correctedSourceLabel} from './identityReview.ts';
export const hashes={model:'ec61f21622598439b3e650ba76e7bc7fb751ba97a155c92b144480a925d6d47f',report:'ba1892e3a87272b754e95a624c5462b7eee203171065c6b071d2257cf6fb4b8f',catalog:'874d13fe4fb4f02438734fea1673d81fcd2638ba2d288e3aed494b8fc5a5748c'};
export const kinds=['muscle','tendon','ligament','fascia','nerve','bone'] as const;
export type Kind=typeof kinds[number];
export const regions=['all','head','spine','chest','arm','hand','pelvis','leg','foot'] as const;
export type Region=typeof regions[number];
export type Item={name:string;kind:Kind;legacyId:string|null;region:string|null;vertices:number;triangles:number;positions:Float32Array;indices:Uint32Array};
export type State={selected:string|null;isolated:string|null;isolatedKind:Kind|null;hidden:Set<string>;layers:Set<Kind>;transparency:number};
export function initial():State{return {selected:null,isolated:null,isolatedKind:null,hidden:new Set(),layers:new Set(kinds),transparency:0};}
export function select(s:State,name:string|null,kind:Kind|null=null):State{const next={...s,selected:name};return s.isolated&&name?isolate(next,name,kind):{...next,isolated:null,isolatedKind:null};}
export function isolate(s:State,name:string|null,kind:Kind|null):State{const hidden=new Set(s.hidden);if(name)hidden.delete(name);return {...s,isolated:name,isolatedKind:name?kind:null,hidden};}
export function displayName(name:string){return correctedSourceLabel(name).replace(/\.l$/,' Kiri').replace(/\.r$/,' Kanan');}
export function related(muscle:string|null,tendon:string){if(!muscle)return false;const side=muscle.slice(-2);if(!['.l','.r'].includes(side))return false;return (['Soleus muscle','Medial head of gastrocnemius','Lateral head of gastrocnemius'].some(n=>muscle===n+side)&&tendon==='Calcaneal tendon'+side)||(muscle==='Extensor digitorum longus'+side&&tendon==='Tendon of extensor digitorum longus'+side);}
export function opacity(item:Pick<Item,'name'|'kind'>,s:State):number{
  const {name,kind}=item;
  if(s.hidden.has(name)||(!s.layers.has(kind)&&s.isolated!==name))return 0;
  if(kind==='bone')return s.isolatedKind==='bone'&&s.isolated!==name?0:1;
  const linked=kind==='tendon'&&related(s.selected,name);
  if(kind==='tendon'&&(linked?s.hidden.has(s.selected!):[...s.hidden].some(n=>related(n,name))))return 0;
  if(s.isolated)return name===s.isolated||kind==='tendon'&&related(s.isolated,name)?1:0;
  return name===s.selected||linked?1:1-s.transparency/100;
}
export function inRegion(item:Pick<Item,'name'|'kind'|'region'>,region:Region):boolean{
  if(region==='all'||item.region===region)return true;
  const n=item.name.toLowerCase();
  if(item.kind==='bone'){
    if(region==='spine')return /rib|hip bone|occipital bone|scapula/.test(n);
    if(region==='pelvis')return /hip bone|sacrum|vertebra l|femur|twelfth rib/.test(n);
    if(region==='chest')return /vertebra t|clavicle|scapula/.test(n);
    if(region==='arm')return /clavicle|scapula|humerus|radius|ulna/.test(n);
    if(region==='hand')return /radius|ulna/.test(n);
    if(region==='leg')return /hip bone|femur|tibia|fibula|patella|talus|calcaneus/.test(n);
    if(region==='foot')return /tibia|fibula/.test(n);
    if(region==='head')return /atlas \(c1\)|axis \(c2\)|vertebra c/.test(n);
  }
  if(item.kind==='nerve')return /sciatic|femoral|tibial/.test(n)?['pelvis','leg','foot'].includes(region):['arm','hand'].includes(region);
  if(/quadratus lumborum|thoracolumbar fascia|multifidus|rotatores/.test(n))return ['spine','pelvis'].includes(region);
  if(/latissimus|trapezius/.test(n))return ['spine','chest','arm'].includes(region);
  if(/abdominis|abdominal oblique/.test(n))return ['chest','pelvis'].includes(region);
  if(/iliotibial|fascia lata/.test(n))return ['pelvis','leg'].includes(region);
  if(/calcaneal tendon|extensor digitorum longus|talofibular|calcaneofibular|plantar|lumbrical muscles of foot/.test(n))return ['leg','foot'].includes(region);
  if(/cruciate|collateral ligament/.test(n))return region==='leg';
  if(/acromioclavicular|coracohumeral|flexor digitorum superficialis|extensor carpi ulnaris/.test(n))return ['arm','hand'].includes(region);
  return false;
}
export async function verifyBytes(bytes:ArrayBuffer,expected:string){const actual=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');if(actual!==expected)throw Error('Hash file tidak cocok dengan hasil audit.');}
// Exact audited exporter format only: no external URIs, transforms or general glTF import.
export function decodeReference(bytes:ArrayBuffer,reportText:string,catalogText:string):Item[]{
  const report=JSON.parse(reportText),catalog=JSON.parse(catalogText),v=new DataView(bytes);
  if(bytes.byteLength!==35594504||v.getUint32(0,true)!==0x46546c67||v.getUint32(4,true)!==2||v.getUint32(8,true)!==bytes.byteLength)throw Error('Header GLB tidak valid.');
  const j=v.getUint32(12,true),start=28+j;
  if(start>bytes.byteLength||v.getUint32(16,true)!==0x4e4f534a||v.getUint32(24+j,true)!==0x004e4942||v.getUint32(20+j,true)!==bytes.byteLength-start)throw Error('Chunk GLB tidak valid.');
  const g=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,j)));
  if(report.extracted!==558||report.errors.length||report.glbSha256!==hashes.model||report.catalogSha256!==hashes.catalog||catalog.status!=='PRIVATE_REVIEW_ONLY'||g.nodes.length!==558||report.structures.length!==558||catalog.structures.length!==558||g.buffers.length!==1||g.buffers[0].uri||g.buffers[0].byteLength!==bytes.byteLength-start)throw Error('Referensi bukan katalog review yang diaudit.');
  function offset(i:number,component:number,type:string,count:number){const a=g.accessors[i],b=g.bufferViews[a.bufferView];if(a.componentType!==component||a.type!==type||a.count!==count||a.byteOffset||a.sparse||b.buffer!==0||b.byteStride||b.byteLength!==count*4*(type==='VEC3'?3:1)||!Number.isInteger(b.byteOffset)||b.byteOffset<0||start+b.byteOffset+b.byteLength>bytes.byteLength)throw Error('Buffer geometri tidak valid.');return start+b.byteOffset;}
  const names=new Set<string>();
  return g.nodes.map((n:{name:string;mesh:number;extras:{kind:Kind}},i:number)=>{const r=report.structures[i],c=catalog.structures[i],p=g.meshes[n.mesh].primitives[0];if(n.name!==r.name||n.name!==c.name||n.extras.kind!==r.kind||r.kind!==c.kind||!kinds.includes(r.kind)||names.has(n.name)||p.mode!==4)throw Error('Identitas struktur tidak cocok.');names.add(n.name);return {name:n.name,kind:r.kind,legacyId:c.legacyId,region:c.region,vertices:r.vertices,triangles:r.triangles,positions:new Float32Array(bytes,offset(p.attributes.POSITION,5126,'VEC3',r.vertices),r.vertices*3),indices:new Uint32Array(bytes,offset(p.indices,5125,'SCALAR',r.triangles*3),r.triangles*3)};});
}
