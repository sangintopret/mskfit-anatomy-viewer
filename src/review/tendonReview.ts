export type TendonRange=[number,number];
export function validateRanges(value:unknown,triangles:number):TendonRange[]{
  if(!Array.isArray(value)||value.length>triangles)throw Error('Data tendon tidak valid.');
  let end=0;return value.map(r=>{if(!Array.isArray(r)||r.length!==2||!Number.isSafeInteger(r[0])||!Number.isSafeInteger(r[1])||r[0]<end||r[1]<=0||r[0]+r[1]>triangles)throw Error('Rentang tendon tidak valid.');end=r[0]+r[1];return [r[0],r[1]];});
}
export function groupTriangles(indices:Uint32Array,ranges:TendonRange[]){
  if(indices.length%3)throw Error('Indeks segitiga tidak valid.');
  const n=indices.length/3,checked=validateRanges(ranges,n),mask=new Uint8Array(n);for(const [start,count] of checked)mask.fill(1,start,start+count);
  const tendonCount=checked.reduce((sum,r)=>sum+r[1],0),split=(n-tendonCount)*3,ordered=new Uint32Array(indices.length);let a=0,b=split;
  for(let i=0;i<n;i++){if(mask[i]){ordered.set(indices.subarray(i*3,i*3+3),b);b+=3;}else{ordered.set(indices.subarray(i*3,i*3+3),a);a+=3;}}
  return {indices:ordered,muscleIndices:split,tendonIndices:indices.length-split};
}
