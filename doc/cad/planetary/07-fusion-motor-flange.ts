const T3=(x:number,y:number,z:number)=>[1,0,0,x,0,1,0,y,0,0,1,z];
const vis=(inspect as any).measure({}).bodies.map((b:any)=>b.name); browser.visibility({visible:true,items:vis});
// --- interface moteur (cotes gearbox-3.step)
component.delete({components:["Rondelle de bout","Pignon chaine 35 18T","Vis M8x90","Ecrou M8","Vis M4x10 moteur"]});
timeline.delete({features:[...FEAT("Plaque moteur",(q:any)=>q.base&&near(Math.abs(q.base[1]),12.5)),...FEAT("Moteur RX0086 (ref.)",(q:any)=>q.operation==="cut"),...FEAT("Porte-sat 2 + arbre",(q:any)=>q.base&&dia(q,8.4)),"Hexagone arbre"]});
const P="Plaque moteur", MO="Moteur RX0086 (ref.)";
act(P); cut(P,34.1,0,2.2); cut(P,22,2.2,8);
for(const s of [1,-1]){ cut(P,5.2,0,8,0,25.5*s); cut(P,10.5,4,8,0,25.5*s); }
act(MO); add(MO,33.5,0,2); solid.cone({diameter:20.5,top_diameter:8.5,height:6,base:[0,0,2],operation:"join",targets:[MO]});
for(const s of [1,-1]) add(MO,4.6,0,8,0,25.5*s);
timeline.edit({feature:FEAT("Pignon moteur 16T",(q:any)=>!!q.translate)[0],set:{translate:["0","0","9.5"]}});
timeline.edit({feature:FEAT("Pignon moteur 16T",(q:any)=>!!q.height&&!!q.base)[0],set:{base:[0,0,8],height:"1.5"}});
// --- sortie
const B="Porte-sat 2 + arbre"; timeline.edit({feature:FEAT("Porte-sat 2 + arbre",(q:any)=>q.base&&dia(q,25))[0],set:{height:"19.9"}});
act(B); const f=[90,210,330].map(a=>pol(6.5,a));
for(const [x,y] of f){ cut(B,5.6,73.9,81.9,x,y); cut(B,4.4,69,73.9,x,y); }
cut(B,7,31.5,41.5); cut(B,5.3,41.5,46.5);
timeline.edit({feature:FEAT("Rondelle interieure",(q:any)=>q.operation==="cut")[0],set:{radius:"(5.5 mm) / 2"}});
const K="Pignon 35-18T a flasque"; comp(K,B);
const N=18,p=9.525,rp=p/2/Math.sin(Math.PI/N),ro=p*(0.6+1/Math.tan(Math.PI/N))/2,rs=2.565,al=62*Math.PI/180; const pts:any[]=[];
for(let i=0;i<N;i++){ const c=2*Math.PI*i/N, loc:any[]=[]; const ex=rp-rs*Math.cos(al), ey=rs*Math.sin(al); let t=0;
 for(let q=0;q<60;q++){const xx=ex+t*Math.sin(al),yy=ey+t*Math.cos(al); t+=(ro-Math.sqrt(xx*xx+yy*yy));}
 const ox=ex+t*Math.sin(al),oy=ey+t*Math.cos(al); loc.push([ox,-oy]); for(let j=-5;j<=5;j++){const a=al*j/5; loc.push([rp-rs*Math.cos(a),rs*Math.sin(a)]);} loc.push([ox,oy]);
 for(const [x,y] of loc) pts.push([x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c)]); }
sketch.create({plane:"XY",offset:97,name:"Denture 35-18T"}); sketch.line({points:pts,closed:true}); sketch.finish({});
solid.extrude({sketch:"Denture 35-18T",distance:4.32,operation:"new",body_name:K});
const cone=(a:number,b:number,z0:number,z1:number)=>solid.cone({diameter:a,top_diameter:b,height:z1-z0,base:[0,0,z0],operation:"join",targets:[K]});
cone(32.9,43.2,93,97); cone(28.9,32.9,87,93); add(K,28.9,85,87); add(K,24.9,82,85);
for(const [x,y] of f){ cut(K,4.6,82,95.32,x,y); cut(K,8.5,95.32,101.32,x,y); }
paint([K],"#c0392b");
const I="Insert M4 flasque"; comp(I,B); cyl(5.6,73.9,81.9,{n:I,x:f[0][0],y:f[0][1]}); cut(I,4,73.9,81.9,f[0][0],f[0][1]); paint([I],"#c9a227"); act("root");
for(const q of f.slice(1)){ const r:any=occurrence.copy({component:I}); occurrence.move({occurrence:r.occurrence,to_matrix:T3(q[0]-f[0][0],q[1]-f[0][1],0)}); }
const J="Insert M5 bout arbre"; comp(J,B); cyl(7,31.5,41.5,{n:J}); cut(J,5,31.5,41.5); paint([J],"#c9a227"); act("root");
1
