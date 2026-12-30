// moteur de reference
const MO="Moteur RX0086 (ref.)"; comp(MO,"Carter"); cyl(63.5,-100,0,{n:MO});
for(const s of [1,-1]) cut(MO,4,-10,0,0,12.5*s); cut(MO,12,-2,0);
paint([MO],"#8d9299");
const PI="Pignon moteur 16T"; gear1("root",PI,{module:M1,teeth:16,face_width:6.35},0,9,0); add(PI,8,-1.9,9); paint([PI],"#d8b04a");
// porte-satellites 1 + solaire 2
const A="Porte-sat 1 + solaire 36T"; gear1("root",A,{module:1.5,teeth:36,face_width:23.5,backlash:0.1},0,26.5,0);
add(A,52,18.5,26.5);
cut(A,24,18.5,50); cut(A,30,30.5,31.5); cut(A,37,31.5,50);
for(let k=0;k<3;k++){const [x,y]=pol(R1,120*k); add(A,7,18,18.5,x,y); cut(A,5,18,26.5,x,y);}
paint([A],"#d9772b");
bearing("6904",A,20,37,9,5,11,0,31.5);
act(A);
const X="Axe 5 mm"; comp(X,A); cyl(5,10,26.5,{n:X,x:R1}); add(X,7,9.1,10,R1); paint([X],"#b8bcc2");
// satellite etage 1
const S="Satellite 20T"; gear1("root",S,{module:M1,teeth:20,face_width:9,backlash:0.1},0,9,9);
solid.move({bodies:[S],translate:[R1,0,0]});
cut(S,9.4,9,10,R1); cut(S,11,10,18,R1); paint([S],"#3f8f6b");
bearing("MR115",S,5,11,4,1.6,8,R1,10);
act("root");
inspect.measure({}).bodies.map((b:any)=>[b.name,b.closed,b.bbox.min.map(Math.round),b.bbox.max.map(Math.round)])
