comp("Carter");
// plaque moteur + couronne 1
const P="Plaque moteur";
gear1("Carter",P,{module:M1,teeth:56,internal:true,face_width:10,rim_thickness:36-(28+1.25)*M1,backlash:0.1},0,8,0);
cyl(136,0,8,{op:"join",t:P}); 
for(const a of [45,135,225,315]){const [x,y]=pol(74,a); add(P,24,0,8,x,y);}
// centrage du corps
cyl(112.6,8,11,{n:"reg"}); cut("reg",104,8,11);
solid.combine({target:P,tools:["reg"],operation:"join"});
cut(P,20,0,8);
for(const s of [1,-1]){ cut(P,4.2,0,8,0,12.5*s); cut(P,7.6,3.6,8,0,12.5*s); }
for(const a of [45,135,225,315]){const [x,y]=pol(76,a); cut(P,5.3,0,8,x,y);}
for(let k=0;k<6;k++){const [x,y]=pol(62.5,60*k); cut(P,4.5,0,8,x,y); cut(P,8,0,4.4,x,y);}
// corps + couronne 2
const C="Corps";
gear1("Carter",C,{module:1.5,teeth:72,internal:true,face_width:16,rim_thickness:12.125,backlash:0.1},0,34,0);
for(const [a,b,n] of [[8,34,"t1"],[50,62,"t2"]] as any){ cyl(136,a,b,{n}); cut(n,113,a,b); }
solid.combine({target:C,tools:["t1","t2"],operation:"join"});
for(let k=0;k<6;k++){const [x,y]=pol(62.5,60*k); cut(C,5.6,8,17,x,y); cut(C,5.6,53,62,x,y);}
// couvercle de sortie
const F="Couvercle sortie"; comp(F,"Carter");
cyl(136,62,70,{n:F}); add(F,54,70,85);
cyl(112.6,60,62,{n:"reg2"}); cut("reg2",106,60,62);
solid.combine({target:F,tools:["reg2"],operation:"join"});
cut(F,36,62,85); cut(F,42,62,71); cut(F,42,76,85);
for(let k=0;k<6;k++){const [x,y]=pol(62.5,60*k); cut(F,4.5,62,70,x,y); cut(F,8,65.6,70,x,y);}
paint([P],"#4a5560"); paint([C],"#7f93a6"); paint([F],"#4a5560");
inspect.measure({}).bodies.map((b:any)=>[b.name,b.closed,b.bbox])
