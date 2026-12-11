// Candidate crosswalk for the pinned private review catalog only.
// Never use these relations as accepted migration IDs or clinical validation.
export type IdentityRelation='display-alias'|'split'|'grouped'|'missing';
export type IdentityCandidate={legacyId:string;relation:IdentityRelation;sourceNames:readonly string[]};
const pair=(ids:readonly [string,string],relation:IdentityRelation,cores:readonly string[]):IdentityCandidate[]=>ids.map((legacyId,i)=>({legacyId,relation,sourceNames:cores.map(n=>n+(i===0?'.r':'.l'))}));
const rows:IdentityCandidate[]=[
  ...pair(['FMA33581','FMA33583'],'display-alias',['Descending part of trapezius muscle']),
  ...pair(['FMA33586','FMA33587'],'display-alias',['Ascending part of trapezius muscle']),
  ...pair(['FMA38470','FMA38471'],'split',['Humero-ulnar head of flexor digitorum superficialis','Radial head of flexor digitorum superficialis']),
  ...pair(['FMA38507','FMA38508'],'split',['Humeral head of extensor carpi ulnaris','Ulnar head of extensor carpi ulnaris']),
  ...pair(['FMA23089','FMA23090'],'grouped',['Rotatores']),
  ...pair(['FMA81752','FMA81753'],'grouped',['Rotatores']),
  ...pair(['FMA37483','FMA37484'],'grouped',['Lumbrical muscles of foot']),
  ...pair(['FMA37485','FMA37486'],'grouped',['Lumbrical muscles of foot']),
  ...pair(['FMA37717','FMA37718'],'grouped',['Lumbrical muscles of foot']),
  ...pair(['FMA37719','FMA37720'],'grouped',['Lumbrical muscles of foot']),
  ...pair(['FMA37741','FMA37742'],'grouped',['Plantar interossei muscles']),
  ...pair(['FMA37743','FMA37744'],'grouped',['Plantar interossei muscles']),
  ...pair(['FMA37745','FMA37746'],'grouped',['Plantar interossei muscles']),
  ...['FMA22745','FMA22876','FMA22877'].map(legacyId=>({legacyId,relation:'missing' as const,sourceNames:[]})),
];
const clone=(r:IdentityCandidate):IdentityCandidate=>({...r,sourceNames:[...r.sourceNames]});
export function identityCandidates():IdentityCandidate[]{return rows.map(clone);}
export function candidatesForSource(name:string):IdentityCandidate[]{return rows.filter(r=>r.sourceNames.includes(name)).map(clone);}
function anatomicalSourceLabel(name:string):string{
  // Swap only the four audited raw names. Preserve exact source keys elsewhere.
  const match=/^(Ascending|Descending) part of trapezius muscle(\.[lr])$/.exec(name);
  return match?(match[1]==='Ascending'?'Descending':'Ascending')+' part of trapezius muscle'+match[2]:name;
}
export function correctedSourceLabel(name:string):string{
  const label=anatomicalSourceLabel(name);
  const match=/^(Ascending|Transverse|Descending) part of trapezius muscle(\.[lr])$/.exec(label);
  if(!match)return label;
  const part=match[1]==='Descending'?'Upper':match[1]==='Ascending'?'Lower':'Middle';
  return part+' trapezius'+match[2];
}
export function reviewIdentityText(name:string,legacyId:string|null):string{
  const candidates=candidatesForSource(name);
  if(!candidates.length)return legacyId?'Kandidat '+legacyId:'ID sumber: '+name;
  const relation=candidates[0].relation;
  const label=relation==='display-alias'?'Kandidat alias':relation==='split'?'Bagian dari kandidat':'Kelompok kandidat (bukan identitas individual)';
  return label+' '+candidates.map(r=>r.legacyId).join(', ')+' | ID sumber: '+name;
}
export function reviewSearchText(name:string,legacyId:string|null):string{
  // Search the short display label and corrected anatomical term, never the contradictory raw label.
  return [correctedSourceLabel(name).replace(/\.l$/,' Kiri').replace(/\.r$/,' Kanan'),anatomicalSourceLabel(name).replace(/\.l$/,' Kiri').replace(/\.r$/,' Kanan'),legacyId??'',...candidatesForSource(name).map(r=>r.legacyId)].join(' ').toLowerCase();
}
