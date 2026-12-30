const cp=(c:string,m:any)=>{ const r:any=occurrence.copy({component:c}); const o=r.occurrence??r.id; occurrence.move({occurrence:o,to_matrix:m}); return o; };
const T=(x:number,y:number,z:number)=>[1,0,0,x,0,1,0,y,0,0,1,z];
const orb=(R:number,th:number,be:number)=>{const [px,py]=pol(R,th),c=Math.cos(be*Math.PI/180),s=Math.sin(be*Math.PI/180); return [c,-s,0,px-c*R,s,c,0,py-s*R,0,0,1,0];};
cp("6904",T(0,0,9)); cp("6905",T(0,0,14)); cp("MR115",T(0,0,4)); cp("688ZZ",T(0,0,11));
const ids:any={s1:[],s2:[]};
for(const k of [1,2]){ cp("Axe 5 mm",orb(R1,120*k,120*k)); ids.s1.push(cp("Satellite 20T",orb(R1,120*k,216*k))); ids.s2.push(cp("Satellite 18T",orb(R2,120*k,360*k))); }
// inserts
const ins=(par:string,nm:string,pts:any[])=>{ comp(nm,par); const [x,y,z]=pts[0]; cyl(5.6,z,z+8,{n:nm,x,y}); cut(nm,4,z,z+8,x,y); paint([nm],"#c9a227"); act("root");
 for(const q of pts.slice(1)) cp(nm,T(q[0]-x,q[1]-y,q[2]-z)); };
const h:any[]=[]; for(const z of [8,54]) for(let k=0;k<6;k++) h.push([...pol(62.5,60*k),z]);
ins("Carter","Insert M4 carter",h);
const g=[0,1,2].map(k=>pol(R2,60+120*k)); ins("Porte-sat 2 + arbre","Insert M4 porte-sat",g.map(q=>[...q,33.5]));
// visserie normalisee
const up=[0,0,1],dn=[0,0,-1];
const six=[0,1,2,3,4,5].map(k=>pol(62.5,60*k));
const ps=(family:string,size:string,length:any,parent:string,pl:any[],name:string)=>{const p:any={family,size,parent,placements:pl,name}; if(length)p.length=length; return parts.insert(p);};
ps("socket_head_cap_screw","M4",12,"Carter",[...six.map(q=>({point:[...q,65.6],direction:up})),...six.map(q=>({point:[...q,4.4],direction:dn}))],"Vis M4x12 carter");
ps("socket_head_cap_screw","M4",10,"Carter",[1,-1].map(s=>({point:[0,12.5*s,3.6],direction:up})),"Vis M4x10 moteur");
const B="Porte-sat 2 + arbre";
ps("countersunk_socket_screw","M4",20,B,g.map(q=>({point:[...q,27.5],direction:dn})),"Vis FHC M4x20");
ps("dowel_pin","8",30,B,[0,1,2].map(k=>({point:[...pol(R2,120*k),58.5],direction:up})),"Axe 8x30");
ps("socket_head_cap_screw","M8",90,B,[{point:[0,0,29.5],direction:dn}],"Vis M8x90");
ps("hex_nut","M8",0,B,[{point:[0,0,103.32],direction:up}],"Ecrou M8");
ids
