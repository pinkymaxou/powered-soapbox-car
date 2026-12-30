joint.drive({joint:"Entree solaire",value:0,quiet:true});
const L:any=component.list({}); const kids:any={}; const nm:any={};
for(const c of L.components) for(const o of c.children){ (kids[c.id??c.component]=kids[c.id??c.component]||[]).push(o); nm[o.id]=o; }
const out:any[]=[];
for(const root of ["Carter:1","Porte-sat 1 + solaire 36T:1","Porte-sat 2 + arbre:1","Satellite 20T:1","Satellite 18T:1"].map(OID)){ const o=nm[root]; const ch=(kids[o.component]||[]).map((q:any)=>q.id);
 try{ joint.rigid_group({occurrences:[root,...ch]}); out.push([o.name,ch.length,"ok"]); }catch(e:any){ out.push([o.name,ch.length,e.error?e.error.message:String(e)]); } }
const mk=(n:string,to:number,st:number)=>motion.study({name:n,steps:st,keys:[{joint:"Entree solaire",points:[[0,0],[st,to]]}]});
mk("Tour complet sortie",4860,360); mk("Engrenement etage 1",360/16/(1-1/4.5),12); mk("Engrenement etage 2",67.5,12); mk("Tour complet grossier",4860,37);
const j:any=joint.list({}); 
({out,conf:j.conflicts,fl:j.floating,free:j.dof.filter((d:any)=>d.dof>1).length})
