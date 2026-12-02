import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,EP=-25569;
const[D0,VL,RF,NM,NA,NU,CC]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const E=v=>v&&v.e,F=x=>isFinite(x)?x:NU,T=(v,s)=>typeof v==s;
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const co=s=>{s=s.replaceAll('$','');return[s.charCodeAt(0)-64,+s.slice(1)]};
function ps(s){let c=TR.exec(s);
const nx=()=>{c=TR.exec(s)},op=v=>c&&c[5]==v;
const bi=(n,os)=>()=>{let a=n();while(c&&os.includes(c[5]))a=['b',c[5],a,(nx(),n())];return a};
const pr=()=>{const x=c;nx();
if(x[1]!=undefined)return['l',+x[1]];
if(x[2]!=undefined)return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]!=undefined){const p=x[3].split(':'),a=co(p[0]),b=co(p[1]||p[0]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[4]!=undefined){const w=x[4].toUpperCase();if(op('(')){nx();const a=[];for(;!op(')');a.push(cm()))if(op(','))nx();if(!op(')'))throw 0;nx();return['f',w,a]}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w]}
if(x[5]=='('){const e=cm();if(!op(')'))throw 0;nx();return e}throw 0};
const pc=()=>{let a=op('-')||op('+')?['u',c[5],(nx(),pc())]:pr();for(;op('%');a=['p',a])nx();return a};
const pw=bi(pc,'^'),pd=bi(pw,'*/'),sm=bi(pd,'+-'),cc=bi(sm,'&'),cm=bi(cc,'= <> < > <= >=');
return cm()}
const cv=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s!==''&&!isNaN(s)?+s:s;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(T(v,'number'))return v;if(v==null)return 0;if(E(v))return v;if(T(v,'boolean'))return v?1:0;const m=NR.exec(v);return m==null?VL:+m[1]/(m[2]=='%'?100:1)};
const tx=v=>{if(T(v,'string'))return v;if(v==null)return'';if(E(v))return v;if(T(v,'boolean'))return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
const tb=v=>{if(T(v,'boolean'))return v;if(E(v))return v;if(v==null)return false;if(T(v,'number'))return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:VL};
const rk=v=>T(v,'number')?0:T(v,'string')?1:2;
const z=v=>T(v,'number')?0:T(v,'string')?'':false;
const od=(a,b)=>{if(a==null)a=z(b);if(b==null)b=z(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const A=(a,l,h)=>a.length<l||a.length>h;
let G;
const rc=n=>n[0]=='g'?n.slice(1):null;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
function nb(a){const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q)){if(E(v))return v;T(v,'number')&&o.push(v)}}else{const v=tn(ev(x));if(E(v))return v;o.push(v)}}return o}
function lk(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||E(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
const gi=a=>{const v=tn(ev(a));return E(v)?v:Math.trunc(v)};
function Q(a,f){const x=nb(a);if(E(x))return x;return f(x,x.reduce((a,b)=>a+b,0))}
function sd(a,l){if(A(a,1,2))return VL;const t=tx(ev(a[0]));if(E(t))return t;const n=a.length==2?gi(a[1]):1;if(E(n))return n;if(n<0)return VL;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(A(a,1,1))return VL;const n=gi(a[0]);if(E(n))return n;if(n<61||n>2958465)return NU;const d=new Date((n+EP)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const FN={
SUM:a=>Q(a,(x,s)=>F(s)),
AVERAGE:a=>Q(a,(x,s)=>x.length?F(s/x.length):D0),
MIN:a=>Q(a,x=>x.length?Math.min(...x):0),
MAX:a=>Q(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))T(v,'number')&&n++;continue}const v=ev(x);if(v!=null&&!E(tn(v)))n++}return n},
IF:a=>{if(A(a,2,3))return VL;const c=tb(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(A(a,3,4))return VL;const v=ev(a[0]);if(E(v))return v;if(v==null)return NA;const q=rc(a[1]);if(!q)return VL;const c=gi(a[2]);if(E(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(E(p))return p;if(c<1)return VL;if(c>q[2]-q[0]+1)return RF;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:G(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(A(a,2,3))return VL;const q=rc(a[0]);if(!q)return VL;let e=gi(a[1]);if(E(e))return e;let c=1;if(a.length==3){c=gi(a[2]);if(E(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=e;e=1}if(e<1||c<1)return VL;if(e>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return G(q[0]+c-1,q[1]+e-1)},
MATCH:a=>{if(A(a,2,3))return VL;const v=ev(a[0]);if(E(v))return v;if(v==null)return NA;const q=rc(a[1]);if(!q)return VL;let t=a.length==3?gi(a[2]):1;if(E(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=tx(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(A(a,1,1))return VL;const t=tx(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{if(A(a,3,3))return VL;const p=a.map(gi);if(p.some(E))return p.find(E);if(p[0]<1900||p[0]>9999)return NU;const u=Date.UTC(p[0],p[1]-1,p[2])/864e5-EP;return u>=61&&u<=2958465?u:NU},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='g')return n[1]==n[3]&&n[2]==n[4]?G(n[1],n[2]):VL;if(k=='n')return NM;if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return E(x)?x:-x||0}if(k=='p'){const x=tn(ev(n[1]));return E(x)?x:x/100}if(k=='f'){const f=FN[n[1]];return f?f(n[2]):NM}return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){
if(o=='&'){const s=tx(a),t=tx(b);if(E(s))return s;if(E(t))return t;return s+t}
if('<>= '.includes(o[0])){if(E(a))return a;if(E(b))return b;const d=od(a,b);return o=='='?d===0:o=='<>'?d!==0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
const x=tn(a),y=tn(b);if(E(x))return x;if(E(y))return y;
if(o!='/'&&o!='^')return F(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y==0?D0:F(x/y);
if(x==0&&(y==0||y<0))return y==0?NU:D0;
const p=x**y;return isNaN(p)?NU:F(p)}
const fv=v=>E(v)?v.e:T(v,'boolean')?(v?'TRUE':'FALSE'):T(v,'string')?JSON.stringify(v):''+v;
function pw(t){const o=[];for(const l of t.split('\n')){if(!l)continue;const i=l.indexOf('\t');o.push([l.charCodeAt(0)-64,+l.slice(1,i),l.slice(0,i),l.slice(i+1)])}return o}
function run(wb){
const at={},bs=[];
for(const cl of wb){const t=cl[3],f=t[0]=='=';at[cl[1]*32+cl[0]]={ast:f?ps(t.slice(1)):null,v:f?undefined:cv(t)}}
G=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.ast)return x.v;if(x.v!=undefined)return x.v;
const i=bs.indexOf(x);if(i>=0){bs.slice(i).forEach(y=>y.v=CC);return CC}
bs.push(x);const v=ev(x.ast);bs.pop();return x.v=v==null?0:x.v==CC?CC:v};
return wb.filter(x=>x[3][0]=='=').map(x=>x[2]+'\t'+fv(G(x[0],x[1]))+'\n').join('')}
for(const d of fs.readdirSync(I)){fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',run(pw(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8'))))}
