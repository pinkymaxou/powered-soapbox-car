const M1=25.4/24, R1=18*M1, R2=40.5;
const all=()=>inspect.measure({}).bodies.map((b:any)=>b.name);
const cid:any={};
function comp(name:string,parent:any="root"){ const r:any=component.create({name,parent,activate:true}); return r; }
function act(c:any){ component.activate({component:c}); }
function cyl(d:number,z0:number,z1:number,o:any={}){ const p:any={diameter:d,height:z1-z0,base:[o.x||0,o.y||0,z0],operation:o.op||"new"};
  if(o.t){p.targets=[o.t];} if(o.n){p.body_name=o.n;} if(o.f){p.name=o.f;} return solid.cylinder(p); }
const cut=(t:string,d:number,z0:number,z1:number,x=0,y=0)=>cyl(d,z0,z1,{op:"cut",t,x,y});
const add=(t:string,d:number,z0:number,z1:number,x=0,y=0)=>cyl(d,z0,z1,{op:"join",t,x,y});
const pol=(r:number,deg:number)=>[r*Math.cos(deg*Math.PI/180),r*Math.sin(deg*Math.PI/180)];
function gear1(parent:any,name:string,p:any,x:number,z:number,rot:number){
  const before=all(); act(parent); const g:any=gear.insert({...p,name});
  const b=all().filter((n:string)=>before.indexOf(n)<0)[0];
  act(g.component);
  if(b!==name) body.rename({bodies:[b],name});
  solid.move({bodies:[name],axis:[0,0,1],origin:[0,0,0],angle:rot+" deg",translate:[x,0,z]});
  return g;
}
function bearing(desig:string,parent:string,d:number,D:number,B:number,ball:number,n:number,x:number,z:number){
  comp(desig,parent); const dm=(d+D)/2, zc=z+B/2;
  const I=desig+" bague int.",O=desig+" bague ext.";
  cyl(dm-0.6*ball,z,z+B,{x,n:I}); cut(I,d,z,z+B,x);
  cyl(D,z,z+B,{x,n:O}); cut(O,dm+0.6*ball,z,z+B,x);
  solid.torus({major:dm/2,minor:ball/2+0.02,center:[x,0,zc],operation:"cut",targets:[I,O]});
  solid.sphere({diameter:ball,center:[x+dm/2,0,zc],operation:"new",body_name:desig+" bille"});
  solid.pattern.circular({bodies:[desig+" bille"],axis:{origin:[x,0,zc],dir:[0,0,1]},count:n});
  appearance.assign({bodies:all().filter((q:string)=>q.indexOf(desig)===0),color:"#c9ccd1"});
}
const paint=(b:string[],c:string)=>appearance.assign({bodies:b,color:c});

// Lookups by name: ids differ from one session to the next.
const CID=(n:string)=>{ const c=(component.list({}) as any).components.filter((q:any)=>q.name===n)[0]; if(!c) throw new Error("no component "+n); return c.id; };
const OID=(n:string)=>{ for(const c of (component.list({}) as any).components) for(const o of c.children) if(o.name===n) return o.id; throw new Error("no occurrence "+n); };
const FEAT=(comp:string,pred:any)=>{ const id=CID(comp),r:any[]=[]; for(const f of inspectIds()){ try{ const q=(timeline.inspect({feature:f}) as any).definition; if(q.component===id&&pred(q)) r.push(f); }catch(e){} } return r; };
const inspectIds=()=>{ const r:number[]=[]; for(let i=1;i<=700;i++) r.push(i); return r; };
const near=(a:number,b:number)=>Math.abs(a-b)<1e-6;
const dia=(q:any,d:number)=>String(q.radius)==="("+d+" mm) / 2";
