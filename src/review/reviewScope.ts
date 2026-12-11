// Exclude only the two source fascia lata meshes from the private review.
// Keep the audited source and its iliotibial tract meshes unchanged.
export function reviewScope<T extends {name:string;kind:string}>(items:readonly T[]):T[]{
  return items.filter(item=>!(item.kind==='fascia'&&(item.name==='Fascia lata.l'||item.name==='Fascia lata.r')));
}
