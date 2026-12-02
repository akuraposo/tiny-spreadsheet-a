import{mkdirSync as k,readdirSync as r,readFileSync as f,writeFileSync as w}from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const er=c=>{throw{e:c}},isE=v=>v&&typeof v=='object',D=new Date(0);
const th=v=>{if(isE(v))throw v;return v;};
const fin=x=>Number.isFinite(x)?x:er('#NUM!');
const NRE=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(typeof v=='number')return v;if(v===null||typeof v=='boolean')return+v;if(isE(v))throw v;const m=NRE.exec(v);return m?m[2]?+m[1]/100:+m[1]:er('#VALUE!');};
const toT=v=>{if(typeof v=='string')return v;if(v===null)return '';if(isE(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15));};
const toB=v=>{if(typeof v=='boolean')return v;if(isE(v))throw v;if(v===null||typeof v=='number')return!!v;return{TRUE:true,FALSE:false}[v.toUpperCase()]??er('#VALUE!');};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const argc=(a,l,h)=>{a.length<l||a.length>h&&er('#VALUE!')};
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rg=(a,b)=>['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
let RF;
function parse(s){RF=[];const RX=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,t=[];let m;while(RX.lastIndex<s.length&&(m=RX.exec(s))){if(m[1])t.push(['l',+m[1]]);else if(m[2])t.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]){const p=m[3].replaceAll('$','').split(':'),a=co(p[0]),b=p[1]&&co(p[1]),n=b?rg(a,b):['r',a[0],a[1],a[0],a[1]];t.push(n);RF.push(n);}else if(m[4])t.push(['w',m[4].toUpperCase()]);else t.push(['o',m[5]]);}
let i=0;const isOp=v=>t[i]?.[0]=='o'&&t[i][1]==v;
const bin=(n,o)=>()=>{let a=n();while(t[i]?.[0]=='o'&&o.includes(t[i][1]))a=['b',t[i++][1],a,n()];return a;};
const prim=()=>{const x=t[i++];if(x[0]=='o'){const e=cmp();return i++,e;}if(x[0]=='w'&&isOp('(')){i++;const a=[];if(!isOp(')'))do{a.push(cmp());}while(isOp(',')&&i++);i++;return['f',x[1],a];}if(x[0]=='w')return{TRUE:['l',true],FALSE:['l',false]}[x[1]]??x;return x;};
const un=()=>isOp('-')||isOp('+')?['u',t[i++][1],un()]:prim();
const pc=()=>{let a=un();while(isOp('%')){i++;a=['p',a];}return a;};
const pw=bin(pc,'^'),mu=bin(pw,'*/'),ad=bin(mu,'+-'),cc=bin(ad,'&'),cmp=bin(cc,['=','<>','<','>','<=','>=']);
return cmp();}
function wb(text){const cells={},fs=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=co(ref),x={c,r,ref,f:s[0]=='='};
if(x.f){x.a=parse(s.slice(1));x.rf=RF;fs.push(x);}else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
cells[x.r*32+x.c]=x;}
for(const f of fs){const o=new Set();for(const n of f.rf){if(n[0]=='r'){const g=cells[n[2]*32+n[1]];g&&g.f&&o.add(g);}else for(const h of fs)if(h.c>=n[1]&&h.c<=n[3]&&h.r>=n[2]&&h.r<=n[4])o.add(h);}f.d=[...o];}
for(const f of fs){const s=new Set();const go=g=>g.d.some(h=>h===f||!s.has(h)&&s.add(h)&&go(h));if(go(f))f.z=1;}
const cv=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.z)return{e:'#CIRC!'};try{x.v??=ev(x.a)??0;}catch(e){x.v=e;}return x.v;};
const qOf=n=>n[0]=='r'||n[0]=='g'?n.slice(1):null;
const cellsOf=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const nums=a=>{const o=[];for(const n of a){const q=qOf(n);if(q){for(const v of cellsOf(q)){if(typeof v=='number')o.push(v);else if(isE(v))throw v;}}else o.push(toN(ev(n)));}return o;};
const look=(v,l,t)=>{let f=-1;const w=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!=w)continue;const o=ord(x,v);if(!t){if(!o)return k;}else if(t*o<=0)f=k;else break;}return f;};
const ex=(a,h)=>{const x=nums(a);let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m;};
const ti=n=>Math.trunc(toN(ev(n)));
const side=(a,l)=>{argc(a,1,2);const t=toT(ev(a[0]));const n=a.length==2?ti(a[1]):1;if(n<0)er('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n);};
const part=(a,k)=>{argc(a,1,1);const n=Math.floor(toN(ev(a[0])));if(!(n>=61&&n<=2958465))er('#NUM!');D.setTime((n-25569)*864e5);return[D.getUTCFullYear(),D.getUTCMonth()+1,D.getUTCDate()][k];};
const vl=a=>{const v=ev(a[0]);if(v===null)er('#N/A');const q=qOf(a[1]);if(!q)er('#VALUE!');return[v,q];};
const pick=(q,c,r)=>th(cv(q[0]+c-1,q[1]+r-1));
const F={
SUM:a=>{let s=0;for(const v of nums(a))s+=v;return fin(s);},
AVERAGE:a=>{const x=nums(a);if(!x.length)er('#DIV/0!');let s=0;for(const v of x)s+=v;return fin(s/x.length);},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=qOf(x);if(q){for(const v of cellsOf(q))if(typeof v=='number')n++;}else{let v;try{v=ev(x);}catch(e){continue;}if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string')try{toN(v);n++;}catch(e){}}}return n;},
IF:a=>{argc(a,2,3);return toB(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{argc(a,3,4);const[v,q]=vl(a);const col=ti(a[2]);const ap=a.length==4?toB(ev(a[3])):true;if(col<1)er('#VALUE!');if(col>q[2]-q[0]+1)er('#REF!');const k=look(v,cellsOf([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)er('#N/A');return pick(q,col,k+1);},
INDEX:a=>{argc(a,2,3);const q=qOf(a[0]);if(!q)er('#VALUE!');let r=ti(a[1]),c=a.length==3?ti(a[2]):1;if(a.length<3&&q[1]==q[3]&&q[2]>q[0])c=r,r=1;const h=q[3]-q[1]+1,w=q[2]-q[0]+1;if(r<1||c<1)er('#VALUE!');if(r>h||c>w)er('#REF!');return pick(q,c,r);},
MATCH:a=>{argc(a,2,3);const[v,q]=vl(a);let t=1;if(a.length==3)t=Math.sign(toN(ev(a[2])));if(q[1]!=q[3]&&q[0]!=q[2])er('#N/A');const k=look(v,cellsOf(q),t);if(k<0)er('#N/A');return k+1;},
CONCAT:a=>{let s='';for(const n of a){const q=qOf(n);for(const v of q?cellsOf(q):[ev(n)])s+=toT(v);}return s;},
LEFT:a=>side(a,true),RIGHT:a=>side(a,false),
LEN:a=>{argc(a,1,1);return toT(ev(a[0])).length;},
DATE:a=>{argc(a,3,3);const y=ti(a[0]),m=ti(a[1]),d=ti(a[2]);if(y<1900||y>9999)er('#NUM!');D.setUTCFullYear(y,m-1,d);const s=Math.round(D.getTime()/864e5)+25569;if(!(s>=61&&s<=2958465))er('#NUM!');return s;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='r')return th(cv(n[1],n[2]));
if(k=='g'||k=='w')er(k=='g'?'#VALUE!':'#NAME?');
if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=toN(v);return x==0?0:-x;}
if(k=='p')return toN(ev(n[1]))/100;
if(k=='f')return Object.hasOwn(F,n[1])?F[n[1]](n[2]):er('#NAME?');
const a=ev(n[2]),op=n[1];
if(op=='&')return toT(a)+toT(ev(n[3]));
if('<=>'.includes(op[0])){const o=ord(a,ev(n[3]));return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=toN(a),y=toN(ev(n[3]));
if(op=='/')return y?fin(x/y):er('#DIV/0!');
if(op=='^'){if(x==0&&y<=0)er(y==0?'#NUM!':'#DIV/0!');return fin(x**y);}
return fin({'+':x+y,'-':x-y,'*':x*y}[op]);}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v+'';
return fs.map(x=>x.ref+'\t'+fmt(cv(x.c,x.r))+'\n').join('');}
for(const id of r(I)){const d=O+'/'+id;k(d,{recursive:true});w(d+'/values.txt',wb(f(I+'/'+id+'/workbook.txt','utf8')));}
