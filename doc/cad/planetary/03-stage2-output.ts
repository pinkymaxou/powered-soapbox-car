const B="Porte-sat 2 + arbre"; comp(B,"root");
cyl(103,50.5,60.5,{n:B}); add(B,24,49.5,50.5); add(B,20,31.5,49.5); add(B,29,60.5,62); add(B,25,62,85);
for(let k=0;k<3;k++){const [x,y]=pol(R2,60+120*k); add(B,20,33.5,50.5,x,y); cut(B,5.6,33.5,43.5,x,y);
 const [u,v]=pol(R2,120*k); add(B,10,50,50.5,u,v); cut(B,8,50,58.5,u,v);}
const hexa=(af:number)=>[0,1,2,3,4,5].map(i=>pol(af/2/Math.cos(Math.PI/6),60*i));
sketch.create({plane:"XY",offset:85,name:"Hexagone arbre"}); sketch.line({points:hexa(21),closed:true}); sketch.finish({});
solid.extrude({sketch:"Hexagone arbre",distance:14.8,operation:"join",targets:[B]});
cut(B,8.4,31.5,99.8); paint([B],"#5b7fc7");
const L="Flasque porte-sat 2"; comp(L,B); cyl(103,27.5,33.5,{n:L}); cut(L,59,27.5,33.5);
for(let k=0;k<3;k++){const [u,v]=pol(R2,120*k); add(L,10,33.5,34,u,v); cut(L,8,28.5,34,u,v);
 const [x,y]=pol(R2,60+120*k); cut(L,4.5,27.5,33.5,x,y); solid.cone({diameter:9.4,top_diameter:4.4,height:2.5,base:[x,y,27.5],operation:"cut",targets:[L]});}
paint([L],"#5b7fc7");
// satellite etage 2
const S2="Satellite 18T"; gear1("root",S2,{module:1.5,teeth:18,face_width:16,backlash:0.1},0,34,10);
solid.move({bodies:[S2],translate:[R2,0,0]});
cut(S2,14,34,50,R2); cut(S2,16,34,39,R2); cut(S2,16,45,50,R2); paint([S2],"#3f8f6b");
bearing("688ZZ",S2,8,16,5,2.2,10,R2,34);
bearing("6905","Carter",25,42,9,5,11,0,62);
// entretoises, rondelles
const E1="Entretoise 6905"; comp(E1,B); cyl(29,71,76,{n:E1}); cut(E1,25,71,76);
const W1="Rondelle interieure"; comp(W1,B); cyl(23.5,29.5,31.5,{n:W1}); cut(W1,8.4,29.5,31.5);
const W2="Rondelle de bout"; comp(W2,B); cyl(32,100.32,103.32,{n:W2}); cut(W2,8.4,100.32,103.32);
paint([E1,W1,W2],"#b8bcc2");
// pignon chaine #35 18T
const K="Pignon chaine 35 18T"; comp(K,B);
const N=18,p=9.525,rp=p/2/Math.sin(Math.PI/N),ro=p*(0.6+1/Math.tan(Math.PI/N))/2,rs=2.59;
const pts:any[]=[]; const al=62*Math.PI/180;
for(let i=0;i<N;i++){ const c=2*Math.PI*i/N; const loc:any[]=[];
 const ex=rp-rs*Math.cos(al), ey=rs*Math.sin(al);
 let t=0; for(let q=0;q<60;q++){const xx=ex+t*Math.sin(al),yy=ey+t*Math.cos(al); t+=(ro-Math.sqrt(xx*xx+yy*yy));}
 const ox=ex+t*Math.sin(al),oy=ey+t*Math.cos(al);
 loc.push([ox,-oy]); for(let j=-5;j<=5;j++){const a=al*j/5; loc.push([rp-rs*Math.cos(a),rs*Math.sin(a)]);} loc.push([ox,oy]);
 for(const [x,y] of loc) pts.push([x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c)]); }
sketch.create({plane:"XY",offset:96,name:"Denture 35-18T"}); sketch.line({points:pts,closed:true}); sketch.finish({});
solid.extrude({sketch:"Denture 35-18T",distance:4.32,operation:"new",body_name:K});
add(K,42,86,96); add(K,30,85,86);
sketch.create({plane:"XY",offset:85,name:"Hexagone moyeu"}); sketch.line({points:hexa(21.2),closed:true}); sketch.finish({});
solid.extrude({sketch:"Hexagone moyeu",distance:15.32,operation:"cut",targets:[K]}); paint([K],"#c0392b");
act("root");
inspect.measure({}).bodies.filter((b:any)=>b.name.indexOf("bille")<0).map((b:any)=>[b.name,b.closed,b.bbox.min.map(Math.round),b.bbox.max.map(Math.round)])
