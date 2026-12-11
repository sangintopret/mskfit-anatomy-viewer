import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {createBoneMaterial} from '../viewer/boneMaterial';
import {hashes,kinds,regions,initial,select,isolate,opacity,inRegion,displayName,decodeReference,verifyBytes,type Item,type Kind,type Region} from './nativeReview';
import {groupTriangles,validateRanges,type TendonRange} from './tendonReview';
import {fiberProfile,fiberUniforms,patchFiberShader} from './fiberReview';
import {reviewScope} from './reviewScope';
import {reviewIdentityText,reviewSearchText} from './identityReview';
import {anteriorNeckProfile} from './anteriorNeckProfiles';
import {armFiberProfile} from './armFiberProfiles';
import {pelvisFiberProfile} from './pelvisFiberProfiles';
import {complexPelvisProfile} from './complexPelvisProfiles';
import {lowerLegFiberProfile} from './lowerLegFiberProfiles';
import {deepArmHandProfile} from './deepArmHandProfiles';
import {complexArmHandProfile,componentFiberPositions,patchComponentFiberVertex} from './complexArmHandProfiles';
import {torsoFiberProfile} from './torsoFiberProfiles';
import {segmentalFiberProfile,segmentalComponentPositions} from './segmentalFiberProfiles';
import {emitViewerSelection} from './selectionBridge';
import {createFrameScheduler} from './renderScheduler';
import {createRenderDiagnostics} from './renderDiagnostics';
import {canChangeReviewAtlas,reviewAtlasSubset,VIEWER_ATLAS_MODE_EVENT,type ReviewAtlasMode} from './atlasMode';
import {VIEWER_READY_EVENT,resolveFocusCommand,focusOpacity,type ResolvedFocus,type ViewerFocusSession} from './focusBridge';
import './review.css';
const el=<T extends HTMLElement>(id:string)=>document.getElementById(id) as T;
const button=(id:string)=>el<HTMLButtonElement>(id),input=(id:string)=>el<HTMLInputElement>(id);
const labels:Record<Kind,string>={bone:'Tulang',muscle:'Otot',tendon:'Tendon',ligament:'Ligamen',fascia:'Fascia',nerve:'Saraf'};
const colors:Record<Kind,string>={bone:'#B7A17E',muscle:'#A64A42',tendon:'#edebe4',ligament:'#C6D4D9',fascia:'#D3C3B3',nerve:'#E3C34C'};
const regionLabels:Record<Region,string>={all:'Seluruh tubuh',head:'Kepala & leher',spine:'Tulang belakang',chest:'Dada',arm:'Lengan',hand:'Telapak tangan',pelvis:'Panggul',leg:'Tungkai',foot:'Kaki'};
export type ReviewRegionOption={id:string;label:string;includes:(item:Pick<Item,'name'|'kind'|'region'>)=>boolean};
export const defaultReviewRegionOptions:readonly ReviewRegionOption[]=regions.map(id=>({id,label:regionLabels[id],includes:item=>inRegion(item,id)}));
let regionOptions=defaultReviewRegionOptions;
// Host may supply local region choices before the model is loaded. No content travels through this API.
export function configureReviewRegions(options:readonly ReviewRegionOption[]){regionOptions=[...options];}
const status=el('status'),progress=el<HTMLProgressElement>('progress');
function phase(text:string,value?:number){status.textContent=text;progress.hidden=false;if(value===undefined)progress.removeAttribute('value');else progress.value=value;}
function read(file:File,model=false):Promise<ArrayBuffer>{return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=()=>reject(Error('File tidak dapat dibaca.'));reader.onabort=()=>reject(Error('Pembacaan dibatalkan.'));reader.onprogress=e=>{if(model&&e.lengthComputable)phase('Membaca file GLB lokal...',100*e.loaded/e.total);};reader.onload=()=>resolve(reader.result as ArrayBuffer);reader.readAsArrayBuffer(file);});}
function frame(){return new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));}
// Dev-only, loopback-only. No file uploads or URLs supplied to a loader.
if(!import.meta.env.DEV||!['localhost','127.0.0.1','[::1]'].includes(location.hostname)){el('inputs').textContent='Review ini hanya tersedia melalui server development lokal (loopback).';}
else button('load').onclick=async()=>{
  const model=input('model').files?.[0],report=input('report').files?.[0],catalog=input('catalog').files?.[0];
  if(!model||!report||!catalog){status.textContent='Pilih ketiga file terlebih dahulu.';return;}
  if(model.size!==35594504||report.size>1000000||catalog.size>1000000){status.textContent='Ukuran file tidak sesuai hasil audit.';return;}
  button('load').disabled=true;
  try{
    phase('Membaca file lokal...');const [m,r,c]=await Promise.all([read(model,true),read(report),read(catalog)]);
    phase('Memeriksa SHA-256 ketiga file...');await Promise.all([verifyBytes(m,hashes.model),verifyBytes(r,hashes.report),verifyBytes(c,hashes.catalog)]);
    const items=decodeReference(m,new TextDecoder().decode(r),new TextDecoder().decode(c));
    const materialFile=input('tendon-materials').files?.[0];
    const masks=new Map<string,TendonRange[]>();
    if(materialFile){
      if(materialFile.size>20000000)throw Error('File material terlalu besar.');
      const data=JSON.parse(new TextDecoder().decode(await read(materialFile)));
      const muscles=new Map(items.filter(i=>i.kind==='muscle').map(i=>[i.name,i]));
      if(data.status!=='SOURCE_MATERIAL_REVIEW_ONLY'||data.sourceSha256!=='e029688545627bd0214b269e1063143abb580aad72b2c2445d6d8a9a0d9da736'||data.modelSha256!==hashes.model||data.catalogSha256!==hashes.catalog||!Array.isArray(data.muscles)||data.muscles.length!==muscles.size)throw Error('Material tendon bukan untuk model ini.');
      for(const row of data.muscles){const item=muscles.get(row.name);if(!item||masks.has(row.name)||row.triangles!==item.triangles)throw Error('Identitas material tendon tidak cocok.');masks.set(row.name,validateRanges(row.ranges,item.triangles));}
    }
    const reviewItems=reviewScope(items);
    await setup(reviewItems,masks);progress.hidden=true;status.textContent=items.length+' objek tervalidasi; '+reviewItems.length+' objek dimuat untuk review. Hash cocok.';el('inputs').hidden=true;
  }catch(e){progress.hidden=true;status.textContent=e instanceof Error?e.message:String(e);button('load').disabled=false;el('review').hidden=true;}
};
async function setup(items:Item[],masks:Map<string,TendonRange[]>){
  const host=el('viewport'),scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,1,.001,100);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setClearColor('#18232e');host.replaceChildren(renderer.domElement);
  const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.screenSpacePanning=true;
  const ambient=new THREE.AmbientLight(0xffffff,1.8),light=new THREE.DirectionalLight(0xffffff,2.2),back=new THREE.DirectionalLight(0xffffff,1.5);light.position.set(2,3,4);back.position.set(-2,1,-3);scene.add(ambient,light,back);
  let pixelRatio=Math.min(devicePixelRatio,1.5);
  const diagnostics=createRenderDiagnostics(window,()=>renderer.render(scene,camera),()=>({
    drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,pixelRatio:renderer.getPixelRatio(),
    bufferWidth:renderer.domElement.width,bufferHeight:renderer.domElement.height,
  }));
  const scheduler=createFrameScheduler(
    callback=>requestAnimationFrame(callback),
    ()=>({width:host.clientWidth,height:host.clientHeight,pixelRatio}),
    (next,previous)=>{
      const changedSize=!previous||next.width!==previous.width||next.height!==previous.height;
      if(!previous||next.pixelRatio!==previous.pixelRatio)renderer.setPixelRatio(next.pixelRatio);
      if(changedSize){camera.aspect=next.width/next.height;camera.updateProjectionMatrix();renderer.setSize(next.width,next.height,false);}
    },
    diagnostics.render,
  );
  const draw=scheduler.draw;
  const meshes=new Map<string,THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial[]>>();
  const pilotMaterials=new Map<string,{plain:THREE.MeshStandardMaterial;detail:THREE.MeshStandardMaterial}>();
  let observer:ResizeObserver|undefined,sessionAlive=true;
  const cleanup=()=>{sessionAlive=false;diagnostics.dispose();scheduler.dispose();observer?.disconnect();controls.dispose();const materials=new Set<THREE.Material>();for(const mesh of meshes.values()){mesh.geometry.dispose();mesh.material.forEach(m=>materials.add(m));}for(const pair of pilotMaterials.values()){materials.add(pair.plain);materials.add(pair.detail);}materials.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove();};
  try{
    for(let i=0;i<items.length;i++){
      const item=items[i],geometry=new THREE.BufferGeometry();
      // Source GLB is already Y-up in metres. Millimetre display vertices retain the existing procedural bone shader scale.
      geometry.setAttribute('position',new THREE.BufferAttribute(item.positions.map(x=>x*1000),3));geometry.setIndex(new THREE.BufferAttribute(item.indices,1));geometry.computeVertexNormals();geometry.computeBoundingBox();
      const material=item.kind==='bone'?createBoneMaterial():new THREE.MeshStandardMaterial({color:colors[item.kind],roughness:.85,side:THREE.DoubleSide});
      const materials=[material];const ranges=masks.get(item.name);
      const profile=item.kind==='muscle'?(fiberProfile(item.name)??anteriorNeckProfile(item.name)??armFiberProfile(item.name)??pelvisFiberProfile(item.name)??complexPelvisProfile(item.name)??lowerLegFiberProfile(item.name)??deepArmHandProfile(item.name)??complexArmHandProfile(item.name)??torsoFiberProfile(item.name)??segmentalFiberProfile(item.name)):null;
      if(profile){
        const componentPosition=componentFiberPositions(item.name,item.positions,item.indices)??segmentalComponentPositions(item.name,item.positions,item.indices);
        if(componentPosition)geometry.setAttribute('mskComponentPosition',new THREE.BufferAttribute(componentPosition,3));
        const detail=material.clone(),uniforms=fiberUniforms(profile);
        detail.onBeforeCompile=shader=>{const patched=patchFiberShader(shader.vertexShader,shader.fragmentShader,'natural');shader.vertexShader=componentPosition?patchComponentFiberVertex(patched.vertex):patched.vertex;shader.fragmentShader=patched.fragment;Object.assign(shader.uniforms,uniforms);};
        detail.customProgramCacheKey=()=> componentPosition?'msk-native-fiber-v4-component-natural':'msk-native-fiber-v4-batch1-natural';
        pilotMaterials.set(item.name,{plain:material,detail});
      }
      if(ranges?.length){const grouped=groupTriangles(item.indices,ranges);geometry.setIndex(new THREE.BufferAttribute(grouped.indices,1));if(grouped.muscleIndices)geometry.addGroup(0,grouped.muscleIndices,0);geometry.addGroup(grouped.muscleIndices,grouped.tendonIndices,1);materials.push(new THREE.MeshStandardMaterial({color:colors.tendon,roughness:.85,side:THREE.DoubleSide}));}
      else geometry.addGroup(0,item.indices.length,0);
      const mesh=new THREE.Mesh(geometry,materials);mesh.scale.setScalar(.001);mesh.name=item.name;scene.add(mesh);meshes.set(item.name,mesh);
      if(i%16===0||i===items.length-1){phase('Menyiapkan geometri '+(i+1)+' / '+items.length,100*(i+1)/items.length);await frame();}
    }
    let state=initial(),subset=items,view='front',panning=false;
    let atlasMode:ReviewAtlasMode='mixed';
    const atlasSelect=document.getElementById('atlas-mode') as HTMLSelectElement|null;
    if(atlasSelect)atlasSelect.value=atlasMode;
    const byName=new Map(items.map(i=>[i.name,i]));
    let focused:ResolvedFocus|null=null,focusContext:Item[]=[];
    let savedCamera:{position:THREE.Vector3;target:THREE.Vector3;min:number;max:number;view:string;regionId:string}|null=null;
    const selectedName=()=>focused?focused.primary:state.selected;
    const shownSubset=()=>focused?focusContext:subset;
    const notifySelection=()=>{const name=selectedName();emitViewerSelection(window,hashes.model,name?byName.get(name)!:null);};
    const focusChanged=()=>window.dispatchEvent(new CustomEvent('mskfit:anatomy-focus',{detail:!!focused}));

    const resize=draw;
    const fit=()=>{const box=new THREE.Box3();for(const i of (focused?items.filter(i=>focused!.names.has(i.name)):subset)){const m=meshes.get(i.name)!;m.updateMatrixWorld(true);box.union(m.geometry.boundingBox!.clone().applyMatrix4(m.matrixWorld));}const center=box.getCenter(new THREE.Vector3()),radius=box.getSize(new THREE.Vector3()).length()/2;const vectors:Record<string,THREE.Vector3>={front:new THREE.Vector3(0,0,1),back:new THREE.Vector3(0,0,-1),left:new THREE.Vector3(1,0,0),right:new THREE.Vector3(-1,0,0)};const aspect=host.clientWidth>0&&host.clientHeight>0?host.clientWidth/host.clientHeight:camera.aspect;const fov=Math.min(THREE.MathUtils.degToRad(40),2*Math.atan(Math.tan(THREE.MathUtils.degToRad(20))*aspect));camera.position.copy(center).addScaledVector(vectors[view],radius/Math.sin(fov/2)*1.08);controls.target.copy(center);controls.minDistance=radius*.12;controls.maxDistance=radius*12;controls.update();draw();};
    const layerHost=el('layers');
    for(const kind of kinds){const l=document.createElement('label'),check=document.createElement('input'),swatch=document.createElement('span'),caption=document.createElement('span');check.type='checkbox';check.checked=true;check.id='layer-'+kind;swatch.style.background=colors[kind];caption.style.width='auto';caption.id='count-'+kind;l.append(check,swatch,caption);layerHost.append(l);check.onchange=()=>{if(focused||atlasMode==='skeleton')return;if(check.checked)state.layers.add(kind);else state.layers.delete(kind);refresh();};}
    const regionSelect=el<HTMLSelectElement>('region');for(const option of regionOptions){const opt=document.createElement('option');opt.value=option.id;opt.textContent=option.label;regionSelect.append(opt);}
    function pick(name:string|null){
      if(focused){if(name&&!focused.names.has(name))return;focused={...focused,primary:name};}
      else state=select(state,name,name?byName.get(name)!.kind:null);
      refresh();notifySelection();
    }
    function toggle(name:string){if(focused)return;if(state.hidden.has(name))state.hidden.delete(name);else state.hidden.add(name);refresh();}
    const restoreLabel=button('restore').textContent;
    function refresh(updateList=true){
      const visibleSubset=shownSubset(),chosenName=selectedName();
      const active=new Set(visibleSubset.map(i=>i.name));for(const item of items){const m=meshes.get(item.name)!,alpha=active.has(item.name)?(focused?focusOpacity(item,focused,state.layers.has('bone'),state.hidden):opacity(item,state)):0;m.visible=alpha>0;for(const [index,mat] of m.material.entries()){mat.opacity=alpha;mat.color.set(index===1?colors.tendon:chosenName===item.name?'#ffcb50':focused?.names.has(item.name)?'#4bb8b0':colors[item.kind]);const transparent=alpha>0&&alpha<1;if(mat.transparent!==transparent){mat.transparent=transparent;mat.depthWrite=!transparent;mat.needsUpdate=true;}}}
      for(const k of kinds){const layer=input('layer-'+k);layer.checked=focused?(k==='muscle'||k==='bone'&&state.layers.has(k)):state.layers.has(k);layer.disabled=!!focused||atlasMode==='skeleton';el('count-'+k).textContent=labels[k]+' ('+visibleSubset.filter(i=>i.kind===k).length+')';}
      const chosen=chosenName?byName.get(chosenName):undefined;el('selection').textContent=chosen?displayName(chosen.name):'Pilih struktur';el('detail').textContent=chosen?labels[chosen.kind]+' | '+reviewIdentityText(chosen.name,chosen.legacyId)+' | '+(meshes.get(chosen.name)!.visible?'Terlihat':'Tidak terlihat'):'';
      el('fiber-status').textContent=chosen?(pilotMaterials.has(chosen.name)?'Otot ini termasuk uji serat visual.':'Otot/struktur ini belum memakai material serat uji.'):'Uji pada '+pilotMaterials.size+' mesh otot kanan/kiri.';
      button('isolate').disabled=!!focused||!chosen;button('hide').disabled=!!focused||!chosen;regionSelect.disabled=!!focused;if(atlasSelect)atlasSelect.disabled=!!focused;input('search').disabled=!!focused;input('opacity').disabled=!!focused||atlasMode==='skeleton';button('restore').textContent=focused?'Keluar mode visual':restoreLabel;button('isolate').textContent=state.isolated?'Keluar isolasi':'Isolasi';button('hide').textContent=chosen&&state.hidden.has(chosen.name)?'Show':'Hide';el('percent').textContent=state.transparency+'%';input('opacity').value=String(state.transparency);
      if(updateList)renderList();draw();
    }
    function renderList(){const q=focused?[]:input('search').value.toLowerCase().trim().split(/\s+/).filter(Boolean);const visibleSubset=shownSubset();const filtered=visibleSubset.filter(i=>q.every(w=>reviewSearchText(i.name,i.legacyId).includes(w))).sort((a,b)=>kinds.indexOf(a.kind)-kinds.indexOf(b.kind)||displayName(a.name).localeCompare(displayName(b.name)));el('count').textContent=filtered.length+' / '+visibleSubset.length+' struktur';const list=el('list'),scroll=list.scrollTop,fragment=document.createDocumentFragment();for(const i of filtered){const row=document.createElement('div'),name=document.createElement('button'),hide=document.createElement('button');name.textContent=displayName(i.name);name.classList.toggle('selected',selectedName()===i.name);name.disabled=!!focused&&i.kind!=='muscle';name.onclick=()=>pick(i.name);hide.textContent=focused?(meshes.get(i.name)!.visible?'Hide':'Show'):state.hidden.has(i.name)?'Show':'Hide';hide.disabled=!!focused;hide.onclick=()=>toggle(i.name);row.append(name,hide);fragment.append(row);}list.replaceChildren(fragment);list.scrollTop=scroll;}
    function clearFocus(){
      if(!sessionAlive||!savedCamera)return;
      const saved=savedCamera;focused=null;focusContext=[];savedCamera=null;regionSelect.value=saved.regionId;view=saved.view;
      camera.position.copy(saved.position);controls.target.copy(saved.target);controls.minDistance=saved.min;controls.maxDistance=saved.max;controls.update();
      refresh();notifySelection();focusChanged();
    }
    const refs=Object.freeze(items.map(({name,kind,legacyId})=>Object.freeze({name,kind,legacyId})));
    const session:ViewerFocusSession=Object.freeze({modelSha256:hashes.model,structures:refs,focus(command:unknown){
      if(!sessionAlive||atlasMode==='skeleton')return false;
      const next=resolveFocusCommand(hashes.model,refs,command);
      const option=next&&regionOptions.find(r=>r.id===next.regionId);
      if(!next||!option)return false;
      const context=items.filter(option.includes);
      if([...next.names].some(name=>!context.some(i=>i.name===name)))return false;
      if(!savedCamera)savedCamera={position:camera.position.clone(),target:controls.target.clone(),min:controls.minDistance,max:controls.maxDistance,view,regionId:regionSelect.value};
      focused=next;focusContext=context.filter(i=>i.kind==='bone'||next.names.has(i.name));regionSelect.value=next.regionId;
      refresh();fit();notifySelection();focusChanged();return true;
    },clear:clearFocus});
    regionSelect.onchange=()=>{if(focused)return;const option=regionOptions.find(r=>r.id===regionSelect.value);if(!option)return;subset=reviewAtlasSubset(items,option.includes,atlasMode);state=select(state,null);input('search').value='';refresh();fit();notifySelection();};
    if(atlasSelect)atlasSelect.onchange=()=>{
      const next=atlasSelect.value,option=regionOptions.find(r=>r.id===regionSelect.value);
      if(!sessionAlive||!option||!canChangeReviewAtlas(atlasMode,next,!!focused)){atlasSelect.value=atlasMode;return;}
      const nextSubset=reviewAtlasSubset(items,option.includes,next);
      if(!nextSubset.length){atlasSelect.value=atlasMode;return;}
      atlasMode=next;subset=nextSubset;state=initial();input('search').value='';
      el('review').dataset.atlasMode=atlasMode;
      refresh();fit();notifySelection();
      window.dispatchEvent(new CustomEvent(VIEWER_ATLAS_MODE_EVENT,{detail:atlasMode}));
    };
    input('fiber-detail').checked=false;
    const updateFiber=()=>{const enabled=input('fiber-detail').checked;for(const [name,pair] of pilotMaterials){meshes.get(name)!.material[0]=enabled?pair.detail:pair.plain;}refresh(false);};
    input('fiber-detail').onchange=updateFiber;
    input('search').oninput=renderList;input('opacity').oninput=()=>{if(focused||atlasMode==='skeleton')return;state.transparency=Number(input('opacity').value);refresh(false);};
    button('hide').onclick=()=>{if(state.selected)toggle(state.selected);};button('isolate').onclick=()=>{if(!focused&&state.selected){state=isolate(state,state.isolated?null:state.selected,byName.get(state.selected)!.kind);refresh();}};
    button('restore').onclick=()=>{if(focused){clearFocus();return;}state=initial();refresh();notifySelection();};button('reset').onclick=fit;
    for(const b of document.querySelectorAll<HTMLButtonElement>('[data-view]'))b.onclick=()=>{view=b.dataset.view!;fit();};
    button('pan').onclick=()=>{panning=!panning;button('pan').setAttribute('aria-pressed',String(panning));controls.mouseButtons.LEFT=panning?THREE.MOUSE.PAN:THREE.MOUSE.ROTATE;controls.touches.ONE=panning?THREE.TOUCH.PAN:THREE.TOUCH.ROTATE;};
    controls.addEventListener('change',draw);controls.addEventListener('start',()=>{if(subset.length>=250||subset.reduce((n,i)=>n+i.triangles,0)>=1000000){pixelRatio=Math.min(devicePixelRatio,.85);draw();}});controls.addEventListener('end',()=>{pixelRatio=Math.min(devicePixelRatio,1.5);draw();});
    const ray=new THREE.Raycaster();let down:{x:number;y:number;id:number}|null=null;renderer.domElement.addEventListener('pointerdown',e=>{down=e.isPrimary&&e.button===0?{x:e.clientX,y:e.clientY,id:e.pointerId}:null;});renderer.domElement.addEventListener('pointermove',e=>{if(down&&e.pointerId===down.id&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)down=null;});renderer.domElement.addEventListener('pointercancel',()=>{down=null;});renderer.domElement.addEventListener('pointerup',e=>{if(!down||e.pointerId!==down.id||Math.hypot(e.clientX-down.x,e.clientY-down.y)>5||panning||e.button!==0){down=null;return;}down=null;const b=renderer.domElement.getBoundingClientRect();scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);ray.setFromCamera(new THREE.Vector2(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height),camera);const hit=ray.intersectObjects([...meshes.values()].filter(m=>m.visible),false)[0];if(hit)pick(hit.object.name);});
    renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();alert('Konteks WebGL hilang. Muat ulang halaman untuk mencoba lagi.');});
    el('review').hidden=false;el('inputs').hidden=true;observer=new ResizeObserver(resize);observer.observe(host);resize();refresh();fit();notifySelection();window.dispatchEvent(new CustomEvent<ViewerFocusSession>(VIEWER_READY_EVENT,{detail:session}));window.addEventListener('pagehide',e=>{if(!e.persisted)cleanup();});
  }catch(e){cleanup();layerCleanup();el('inputs').hidden=false;throw e;}
}
function layerCleanup(){el('layers').replaceChildren();el('region').replaceChildren();}
