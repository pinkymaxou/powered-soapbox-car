const X="Axe 5 mm";
timeline.edit({feature:FEAT(X,(q:any)=>q.operation==="new_body")[0],set:{height:"16"}});
timeline.delete({features:FEAT(X,(q:any)=>q.operation==="join")});
component.rename({component:CID(X),name:"Goupille 5x16 ISO 8734"});
motion.study({name:"Presentation",steps:360,keys:[{joint:"Entree solaire",points:[[0,0],[360,4860]]}]});
const op=(b:string[],c:string,o:number)=>appearance.assign({bodies:b,color:c,opacity:o});
op(["Corps"],"#9fb3c8",0.18); op(["Couvercle sortie"],"#9fb3c8",0.12); op(["Plaque moteur"],"#7f93a6",0.35);
op(["Porte-sat 2 + arbre","Flasque porte-sat 2"],"#5b7fc7",0.4);
op(["Satellite 20T","Satellite 18T"],"#2fa36b",1); op(["Porte-sat 1 + solaire 36T"],"#e67e22",1); op(["Pignon moteur 16T"],"#f1c40f",1); op(["Pignon 35-18T a flasque"],"#c0392b",1);
1
appearance.assign({bodies:["Plaque moteur"],color:"#7f93a6",opacity:0.3});
