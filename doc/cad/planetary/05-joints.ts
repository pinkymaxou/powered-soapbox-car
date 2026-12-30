timeline.edit({feature:FEAT("Plaque moteur",(q:any)=>!!q.translate)[0],set:{angle:(180/56)+" deg"}});
timeline.edit({feature:FEAT("Corps",(q:any)=>!!q.translate)[0],set:{angle:"2.5 deg"}});
const B="Porte-sat 2 + arbre"; act(B);
for(let k=0;k<3;k++){const [x,y]=pol(R2,60+120*k); cut(B,4.4,43.5,48.5,x,y);}
act("root");
const ax=(o:string,x:number,y:number)=>({occurrence:o,point:[x,y,0],z:[0,0,1]});
const C="Carter:1",P="Pignon moteur 16T:1",A="Porte-sat 1 + solaire 36T:1",D=B+":1";
occurrence.ground({occurrence:C,grounded:true});
for(const o of [P,A,D]) try{ occurrence.ground({occurrence:o,grounded:false}); }catch(e){}
const j=(a:string,b:string,x:number,y:number,name:string)=>joint.as_built({type:"revolute",a,b,at:ax(a,x,y),name,quiet:true});
j(C,P,0,0,"Entree solaire"); j(C,A,0,0,"Porte-sat 1"); j(C,D,0,0,"Sortie");
joint.motion_link({a:"Entree solaire",b:"Porte-sat 1",ratio:1/4.5,quiet:true});
joint.motion_link({a:"Entree solaire",b:"Sortie",ratio:1/13.5,quiet:true});
for(let k=0;k<3;k++){ const [x,y]=pol(R1,120*k),[u,v]=pol(R2,120*k);
 j(A,"Satellite 20T:"+(k+1),x,y,"Sat1-"+(k+1)); j(D,"Satellite 18T:"+(k+1),u,v,"Sat2-"+(k+1));
 joint.motion_link({a:"Entree solaire",b:"Sat1-"+(k+1),ratio:-0.8*(1-1/4.5),quiet:true});
 joint.motion_link({a:"Entree solaire",b:"Sat2-"+(k+1),ratio:-2*(1/4.5-1/13.5),quiet:true}); }
const l:any=joint.list({});
({fixed:l.fixed,dof:l.dof,conf:l.conflicts,fl:l.floating,links:(l.links||[]).map((q:any)=>q.ratio)})
