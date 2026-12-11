export type FiberProfile={mode:0|1|2|3|4|5|6;axis?:[number,number,number];side:1|-1;origin:[number,number,number];tilt:number;frequency:number;twist:number};
// Illustrative surface patterns, not validated fascicle data. All anchors refer
// to the native, mirrored Y-up millimetre geometry, never the old atlas.
// Frequency is the coarse angular band count; the shader adds finer detail.
const profiles:Record<string,Omit<FiberProfile,'side'>>={
  'Long head of biceps brachii':{mode:0,origin:[205,1228,-13.5],tilt:-.24,frequency:12,twist:.004},
  'Short head of biceps brachii':{mode:0,origin:[184,1251,-10.6],tilt:-.24,frequency:11,twist:.003},
  'Tibialis anterior muscle':{mode:0,origin:[91,229,-8.6],tilt:-.07,frequency:12,twist:.026},
  'Infraspinatus muscle':{mode:1,origin:[191,1389,-43],tilt:0,frequency:36,twist:0},
  'Latissimus dorsi muscle':{mode:1,origin:[190,1342,-18],tilt:0,frequency:56,twist:0},
  // Source trapezius labels are retained, not resolved to clinical identities.
  'Ascending part of trapezius muscle':{mode:1,origin:[130,1425,-55],tilt:0,frequency:32,twist:0},
  'Transverse part of trapezius muscle':{mode:1,origin:[165,1410,-48],tilt:0,frequency:36,twist:0},
  'Descending part of trapezius muscle':{mode:1,origin:[138,1410,-75],tilt:0,frequency:42,twist:0},
  'Clavicular part of deltoid muscle':{mode:1,origin:[211,1274,-12],tilt:0,frequency:30,twist:0},
  'Acromial part of deltoid muscle':{mode:0,origin:[202,1355,-30],tilt:-.08,frequency:13,twist:.008},
  'Scapular spinal part of deltoid muscle':{mode:1,origin:[215,1265,-38],tilt:0,frequency:32,twist:0},
  'Gluteus maximus muscle':{mode:1,origin:[148,752,-43],tilt:0,frequency:38,twist:0},
  'Gluteus medius muscle':{mode:1,origin:[136,857,-36],tilt:0,frequency:30,twist:0},
  'Gluteus minimus muscle':{mode:1,origin:[145,844,-12],tilt:0,frequency:28,twist:0},
  'Soleus muscle':{mode:0,origin:[86,296,-57.5],tilt:.03,frequency:15,twist:.018},
  'Medial head of gastrocnemius':{mode:0,origin:[58,326,-73],tilt:-.02,frequency:13,twist:.013},
  'Lateral head of gastrocnemius':{mode:0,origin:[105,340,-80],tilt:.08,frequency:13,twist:.013},
  'Quadratus lumborum muscle':{mode:0,origin:[38,1057,-53],tilt:-.06,frequency:10,twist:.012},
  'Clavicular head of pectoralis major muscle':{mode:1,origin:[184,1340,2],tilt:0,frequency:32,twist:0},
  'Sternocostal head of pectoralis major muscle':{mode:1,origin:[188,1340,6],tilt:0,frequency:44,twist:0},
  '(Abdominal part of pectoralis major muscle)':{mode:1,origin:[183,1340,5],tilt:0,frequency:32,twist:0},
  'Long head of triceps brachii':{mode:0,origin:[181,1241,-63.5],tilt:-.22,frequency:12,twist:.006},
  'Medial head of triceps brachii':{mode:0,origin:[187,1186,-46.5],tilt:-.22,frequency:11,twist:.006},
  'Lateral head of triceps brachii':{mode:0,origin:[212,1231,-63],tilt:-.22,frequency:12,twist:.006},
  'Semitendinosus muscle':{mode:0,origin:[49,625,-61],tilt:.01,frequency:10,twist:.008},
  'Semimembranosus muscle':{mode:0,origin:[45,587,-45],tilt:.04,frequency:12,twist:.008},
  'Long head of biceps femoris':{mode:0,origin:[93,638,-47],tilt:-.10,frequency:13,twist:.008},
  'Short head of biceps femoris':{mode:0,origin:[105,543,-33],tilt:-.10,frequency:11,twist:.01},
  'Rectus femoris muscle':{mode:0,origin:[108,704,35],tilt:.08,frequency:14,twist:.009},
  'Vastus lateralis muscle':{mode:0,origin:[126,604,5],tilt:.10,frequency:15,twist:.022},
  'Vastus medialis muscle':{mode:0,origin:[74,566,18],tilt:.07,frequency:14,twist:.025},
  // Batch 1: surface-area weighted belly centres/axes from the pinned native GLB.
  // Mode 2 follows an illustrative 3D axis; mode 3 wraps curved torso sheets.
  'Rhomboid major muscle':{mode:2,origin:[40.4,1341.5,-101.9],axis:[-.398,.908,.131],tilt:0,frequency:12,twist:0},
  'Rhomboid minor muscle':{mode:2,origin:[38.6,1400.2,-92],axis:[-.571,.801,.181],tilt:0,frequency:10,twist:0},
  'Levator scapulae':{mode:2,origin:[50,1443.4,-54.7],axis:[-.294,.771,.565],tilt:0,frequency:14,twist:.010},
  'Supraspinatus muscle':{mode:2,origin:[134.6,1396.7,-54.7],axis:[.829,.121,.546],tilt:0,frequency:12,twist:0},
  'Teres major muscle':{mode:2,origin:[146,1299.9,-58.1],axis:[.58,.507,.638],tilt:0,frequency:10,twist:0},
  'Teres minor muscle':{mode:2,origin:[151.5,1346.8,-65.6],axis:[.692,.557,.459],tilt:0,frequency:12,twist:0},
  'Splenius capitis muscle':{mode:2,origin:[24.9,1480.4,-53.3],axis:[.177,.913,.367],tilt:0,frequency:16,twist:.012},
  'Splenius colli muscle':{mode:2,origin:[23,1401.8,-74.2],axis:[.143,.904,.402],tilt:0,frequency:16,twist:.014},
  'Iliocostalis lumborum muscle':{mode:2,origin:[52.2,1060.2,-74.8],axis:[.209,.977,-.038],tilt:0,frequency:15,twist:0},
  'Longissimus thoracis muscle':{mode:2,origin:[31.9,1171.4,-77.3],axis:[.092,.994,-.05],tilt:0,frequency:16,twist:0},
  'Rectus abdominis muscle':{mode:2,origin:[39,1064.5,94.3],axis:[.051,.989,.137],tilt:0,frequency:18,twist:0},
  // Approximate opposing oblique directions and shallow serratus wrap; not measured fascicles.
  'External abdominal oblique muscle':{mode:3,origin:[0,1092,8],tilt:0,frequency:40,twist:1.05},
  'Internal abdominal oblique muscle':{mode:3,origin:[0,1048,-4],tilt:0,frequency:42,twist:-.98},
  'Serratus anterior muscle':{mode:3,origin:[0,1306,10],tilt:0,frequency:16,twist:.92},
};
export const fiberPilotNames=Object.keys(profiles).flatMap(name=>[name+'.l',name+'.r']);
export function fiberProfile(name:string):FiberProfile|null{
  const suffix=name.slice(-2),key=name.slice(0,-2);
  if((suffix!=='.l'&&suffix!=='.r')||!Object.hasOwn(profiles,key))return null;
  const p=profiles[key];const result:FiberProfile={...p,origin:[...p.origin],side:suffix==='.l'?1:-1};
  if(p.axis)result.axis=[...p.axis];return result;
}
export type FiberUniforms={mskFiberEnabled:{value:number};mskFiberMode:{value:number};mskFiberSide:{value:number};mskFiberOrigin:{value:[number,number,number]};mskFiberAxis:{value:[number,number,number]};mskFiberTilt:{value:number};mskFiberFrequency:{value:number};mskFiberTwist:{value:number}};
export function fiberUniforms(p:FiberProfile):FiberUniforms{return {mskFiberEnabled:{value:1},mskFiberMode:{value:p.mode},mskFiberSide:{value:p.side},mskFiberOrigin:{value:[...p.origin]},mskFiberAxis:{value:p.axis?[...p.axis]:[0,1,0]},mskFiberTilt:{value:p.tilt},mskFiberFrequency:{value:p.frequency},mskFiberTwist:{value:p.twist}};}
export const fiberSource=`
varying vec3 mskFiberPosition;
uniform float mskFiberEnabled, mskFiberMode, mskFiberSide, mskFiberTilt, mskFiberFrequency, mskFiberTwist;
uniform vec3 mskFiberOrigin;
uniform vec3 mskFiberAxis;
float mskCross2(vec2 a, vec2 b) { return a.x*b.y-a.y*b.x; }
vec2 mskFiberField(vec3 positionMm) {
  vec3 p = vec3(positionMm.x * mskFiberSide, positionMm.yz) - mskFiberOrigin;
  // Complex pelvic sheets: projected fan, transverse stripes, curved slope.
  if (mskFiberMode >= 3.5) {
    if (mskFiberMode < 4.5) {
      vec3 n = normalize(mskFiberAxis);
      vec3 ref = abs(n.y) < 0.9 ? vec3(0.0,1.0,0.0) : vec3(0.0,0.0,1.0);
      vec3 u = normalize(cross(ref,n));
      vec3 v = cross(n,u);
      vec2 q = vec2(dot(p,u),dot(p,v));
      float footprint = (abs(mskCross2(q,dFdx(q)))+abs(mskCross2(q,dFdy(q))))/max(dot(q,q),0.25)*mskFiberFrequency;
      return vec2(atan(q.y,q.x + 0.0001)*mskFiberFrequency,footprint);
    }
    float phase;
    if (mskFiberMode < 5.5) {
      phase = dot(p,normalize(mskFiberAxis))*mskFiberFrequency;
    } else {
      float upper = max(p.y,0.0);
      phase = (p.x + mskFiberTilt*p.y + 0.5*mskFiberTwist*upper*upper)*mskFiberFrequency;
    }
    return vec2(phase,fwidth(phase));
  }
  if (mskFiberMode >= 1.5) {
    vec2 q = p.xz;
    float drift = p.y * mskFiberTwist;
    if (mskFiberMode < 2.5) {
      vec3 axis3 = normalize(mskFiberAxis);
      vec3 ref = abs(axis3.y) < 0.9 ? vec3(0.0,1.0,0.0) : vec3(0.0,0.0,1.0);
      vec3 u = normalize(cross(ref,axis3));
      vec3 v = cross(axis3,u);
      q = vec2(dot(p,u),dot(p,v));
      drift = dot(p,axis3) * mskFiberTwist;
    }
    // Same analytic filtering as V4; uniform mode selection keeps derivatives coherent.
    float footprint = (abs(mskCross2(q,dFdx(q)))+abs(mskCross2(q,dFdy(q))))/max(dot(q,q),0.25)*mskFiberFrequency + fwidth(drift);
    return vec2(atan(q.y,q.x + 0.0001)*mskFiberFrequency+drift,footprint);
  }
  vec2 axis = normalize(vec2(mskFiberTilt,1.0));
  float along = dot(p.xy,axis);
  vec2 q = mskFiberMode < 0.5 ? vec2(dot(p.xy,vec2(axis.y,-axis.x)),p.z) : p.xy;
  float drift = mskFiberMode < 0.5 ? along * mskFiberTwist : p.z * 0.025;
  float angle = atan(q.y, q.x + 0.0001);
  // Analytic angular footprint avoids an artificial fade seam at atan's branch cut.
  float footprint = (abs(mskCross2(q,dFdx(q)))+abs(mskCross2(q,dFdy(q))))/max(dot(q,q),0.25)*mskFiberFrequency + fwidth(drift);
  return vec2(angle*mskFiberFrequency+drift,footprint);
}
`;
export const fiberColor=`
  vec2 mskField = mskFiberField(mskFiberPosition);
  float mskPhase = mskField.x;
  // V4: double the V3 striation frequency; fade subpixel detail rather than alias.
  float mskDistant = mskFiberEnabled * (1.0-smoothstep(1.0,3.1,mskField.y*2.0));
  float mskCoarse = mskFiberEnabled * (1.0-smoothstep(0.9,3.0,mskField.y*4.0));
  float mskFine = mskFiberEnabled * (1.0-smoothstep(0.75,2.6,mskField.y*8.0));
  float mskRidge = pow(0.5 + 0.5*sin(4.0*mskPhase), 1.6);
  float mskFineRidge = pow(0.5 + 0.5*sin(8.0*mskPhase+0.16*sin(4.0*mskPhase)), 1.6);
  float mskDistantTone = mix(0.94,1.045,0.5+0.5*sin(2.0*mskPhase));
  float mskTone = mix(0.86,1.10,mskRidge);
  float mskFineTone = mix(0.92,1.075,mskFineRidge);
  diffuseColor.rgb *= mix(1.0,mskDistantTone,mskDistant*(1.0-mskCoarse))*mix(1.0,mskTone,mskCoarse)*mix(1.0,mskFineTone,mskFine);
  float mskFiberHeight = (mskRidge-0.5)*0.000025*mskCoarse + (mskFineRidge-0.5)*0.0000125*mskFine;
`;
export const fiberRoughness=`
  // Glossier ridges and matte grooves make light follow the visible striations.
  roughnessFactor *= mix(1.0,mix(1.0,0.90,mskRidge),mskCoarse);
`;
export const fiberNormal=`
  vec3 mskFiberDx = dFdx(-vViewPosition);
  vec3 mskFiberDy = dFdy(-vViewPosition);
  vec3 mskFiberR1 = cross(mskFiberDy, normal);
  vec3 mskFiberR2 = cross(normal, mskFiberDx);
  float mskFiberDet = dot(mskFiberDx, mskFiberR1) * faceDirection;
  vec2 mskFiberGradient = vec2(dFdx(mskFiberHeight), dFdy(mskFiberHeight));
  if (mskCoarse > 0.0 && abs(mskFiberDet) > 1e-14) {
    vec3 grad = sign(mskFiberDet) * (mskFiberGradient.x * mskFiberR1 + mskFiberGradient.y * mskFiberR2);
    normal = normalize(abs(mskFiberDet) * normal - grad);
  }
  // Subtle grazing-angle separation, not an outline or a change to anatomy.
  float mskEdge = pow(1.0-clamp(abs(dot(normal,normalize(vViewPosition))),0.0,1.0),3.0);
  diffuseColor.rgb *= 1.0 - 0.06 * mskFiberEnabled * mskEdge;
`;
const boldFiberColor=`
  vec2 mskField = mskFiberField(mskFiberPosition);
  float mskPhase = mskField.x;
  float mskCoarse = mskFiberEnabled * (1.0-smoothstep(1.0,3.1,mskField.y));
  float mskFine = mskFiberEnabled * (1.0-smoothstep(0.75,2.6,mskField.y*3.4));
  float mskRidge = 0.5 + 0.5*sin(mskPhase);
  float mskFineRidge = 0.5 + 0.5*sin(3.0*mskPhase+0.35*sin(mskPhase));
  float mskTone = mix(0.40,1.23,smoothstep(0.10,0.95,mskRidge));
  float mskFineTone = mix(0.68,1.12,smoothstep(0.15,0.9,mskFineRidge));
  diffuseColor.rgb *= mix(1.0,mskTone,mskCoarse)*mix(1.0,mskFineTone,mskFine);
  float mskFiberHeight = (mskRidge-0.5)*0.00040*mskCoarse + (mskFineRidge-0.5)*0.00016*mskFine;
`;
const boldFiberRoughness=`
  // Glossier ridges and matte grooves make light follow the visible striations.
  roughnessFactor *= mix(1.0,mix(1.0,0.48,mskRidge),mskCoarse);
`;
const boldFiberNormal=`
  vec3 mskFiberDx = dFdx(-vViewPosition);
  vec3 mskFiberDy = dFdy(-vViewPosition);
  vec3 mskFiberR1 = cross(mskFiberDy, normal);
  vec3 mskFiberR2 = cross(normal, mskFiberDx);
  float mskFiberDet = dot(mskFiberDx, mskFiberR1) * faceDirection;
  vec2 mskFiberGradient = vec2(dFdx(mskFiberHeight), dFdy(mskFiberHeight));
  if (mskCoarse > 0.0 && abs(mskFiberDet) > 1e-14) {
    vec3 grad = sign(mskFiberDet) * (mskFiberGradient.x * mskFiberR1 + mskFiberGradient.y * mskFiberR2);
    normal = normalize(abs(mskFiberDet) * normal - grad);
  }
  // Subtle grazing-angle separation, not an outline or a change to anatomy.
  float mskEdge = pow(1.0-clamp(abs(dot(normal,normalize(vViewPosition))),0.0,1.0),3.0);
  diffuseColor.rgb *= 1.0 - 0.22 * mskFiberEnabled * mskEdge;
`;
export type FiberStyle='natural'|'bold';
export function patchFiberShader(vertex:string,fragment:string,style:FiberStyle='natural'){
  const after=(s:string,anchor:string,addition:string)=>{if(s.split(anchor).length!==2)throw Error('Muscle shader anchor mismatch: '+anchor);return s.replace(anchor,anchor+'\n'+addition);};
  vertex=after(vertex,'#include <common>','varying vec3 mskFiberPosition;');
  vertex=after(vertex,'#include <begin_vertex>','mskFiberPosition = position;');
  fragment=after(fragment,'#include <common>',fiberSource);
  fragment=after(fragment,'#include <color_fragment>',style==='bold'?boldFiberColor:fiberColor);
  fragment=after(fragment,'#include <roughnessmap_fragment>',style==='bold'?boldFiberRoughness:fiberRoughness);
  fragment=after(fragment,'#include <normal_fragment_maps>',style==='bold'?boldFiberNormal:fiberNormal);
  return {vertex,fragment};
}
