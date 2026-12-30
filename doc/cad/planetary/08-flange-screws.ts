const pt=[90,210,330].map(a=>[6.5*Math.cos(a*Math.PI/180),6.5*Math.sin(a*Math.PI/180),95.32]);
const B="Porte-sat 2 + arbre";
parts.insert({family:"socket_head_cap_screw",size:"M4",length:25,parent:B,placements:pt.map(q=>({point:q,direction:[0,0,1]})),name:"Vis M4x25 flasque"});
parts.insert({family:"socket_head_cap_screw",size:"M5",length:16,parent:B,placements:[{point:[0,0,29.5],direction:[0,0,-1]}],name:"Vis M5x16 bout arbre"});
const grp:any[]=[]; for(const c of (component.list({}) as any).components) if(c.name===B) for(const o of c.children) if(/flasque|bout arbre/.test(o.name)) grp.push(o.id);
joint.rigid_group({occurrences:[OID(B+":1"),...grp]});
