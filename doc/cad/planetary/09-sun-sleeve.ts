const P="Plaque moteur", MO="Moteur RX0086 (ref.)", PI="Pignon moteur 16T", H="Manchon solaire 16T";
timeline.delete({features:[...FEAT(P,(q:any)=>q.base&&q.operation==="cut"&&(dia(q,34.1)||dia(q,22)||near(Math.abs(q.base[1]),25.5))),...FEAT(MO,(q:any)=>q.operation==="join")]});
act(MO); timeline.edit({feature:FEAT(MO,(q:any)=>q.operation==="new_body")[0],set:{base:[0,0,-109]}});
add(MO,33.5,-9,-7); solid.cone({diameter:20.5,top_diameter:8.5,height:6,base:[0,0,-7],operation:"join",targets:[MO]});
for(const s of [1,-1]) add(MO,4.6,-9,7,0,25.5*s);
timeline.edit({feature:FEAT(PI,(q:any)=>!!q.height&&!!q.base)[0],set:{base:[0,0,-1],height:"1.5"}}); timeline.edit({feature:FEAT(PI,(q:any)=>!!q.translate)[0],set:{translate:["0","0","0.5"]}});
act(P); add(P,136,-9,0); cut(P,34.1,-9,-6.8); cut(P,27,-6.8,8);
for(const s of [1,-1]){ cut(P,5.2,-9,-4,0,25.5*s); cut(P,10.5,-4,8,0,25.5*s); }
for(let k=0;k<6;k++){const [x,y]=pol(62.5,60*k); cut(P,8,-9,0,x,y);}
act("root");
gear1("root",H,{module:M1,teeth:16,face_width:15.1},0,8.4,0);
add(H,25,0.7,8.4);
solid.combine({target:H,tools:[PI],operation:"cut",keep_tools:true,offset:0.12});
cut(H,20,0.7,0.9); cut(H,8.4,6.7,7.3); paint([H],"#f39c12");
act("root");
const L:any=component.list({}); const q=L.components[0].children.filter((c:any)=>c.name.indexOf("Manchon")===0)[0];
joint.rigid_group({occurrences:[OID(PI+":1"),q.id]});
const j:any=joint.list({});
({conf:j.conflicts,free:j.dof.filter((d:any)=>d.dof>1).length,
 b:inspect.measure({}).bodies.filter((b:any)=>[P,MO,PI,H].indexOf(b.name)>=0).map((b:any)=>[b.name,b.closed,b.volume_mm3,b.bbox.min[2],b.bbox.max[2]])})
