const pr=process,fs=pr.getBuiltinModule('fs'),E=pr.env,M=Math,fl=M.floor,tr=M.trunc,mn=M.min,mx=M.max,
[D,V,Q,X,A,Y,C]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e})),
U=v=>typeof v=='number',S=v=>typeof v=='string',K=v=>typeof v=='boolean',
th=e=>{throw e},fn=x=>isFinite(x)?x:th(Y),
TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i,
cr=s=>[s.charCodeAt(0)-64,+s.slice(1)],
P=s=>s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s,
cd=(y,m,d)=>{y-=m<=2;let e=fl(y/400),u=y-e*400,o=fl((153*(m+(m>2?-3:9))+2)/5)+d-1,q=u*365+fl(u/4)-fl(u/100)+o;return e*146097+q-719468},
dc=z=>{z+=719468;let e=fl(z/146097),d=z-e*146097,y=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),o=d-(365*y+fl(y/4)-fl(y/100)),p=fl((5*o+2)/153),m=p+(p<10?3:-9);return[y+e*400+(m<=2),m,o-fl((153*p+2)/5)+1]},
N=v=>U(v)?v:v===null?0:K(v)?+v:(v=NR.exec(v))?v[2]?+v[1]/100:+v[1]:th(V),
T=v=>S(v)?v:v===null?'':K(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15),
B=v=>K(v)?v:v===null?!1:U(v)?v!==0:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:th(V),
rk=v=>U(v)?0:S(v)?1:2,Z=[0,'',!1],
od=(a,b)=>{if(a===null&&b===null)return 0;a===null&&(a=Z[rk(b)]);b===null&&(b=Z[rk(a)]);let x=rk(a),y=rk(b);if(x!=y)return x-y;x==1?(a=a.toLowerCase(),b=b.toLowerCase()):(a=+a,b=+b);return a<b?-1:a>b?1:0},
lk=(v,ls,t)=>{let h=-1,r=rk(v);for(let k=0;k<ls.length;k++){let x=ls[k];if(x===null||x?.e||rk(x)!=r)continue;let o=od(x,v);if(t===0){if(!o)return k}else if(t===1?o<=0:o>=0)h=k;else break}return h},
sr=v=>v?.e||(S(v)?JSON.stringify(v):K(v)?T(v):v===null?'0':''+(v===0?0:v)),
ar=(a,l,h=l)=>(a.length<l||a.length>h)&&th(V);
let u;
function ps(s,R){
s=s.trim();let ts=[],p=0,i=0;
while(p<s.length){
TR.lastIndex=p;let m=TR.exec(s);if(!m)th(0);p=TR.lastIndex;
let[,a,b,c,d,e]=m,t;
if(a)t=[0,+a];else if(b)t=[0,b.slice(1,-1).replace(/""/g,'"')];
else if(c){let[j,k]=c.replace(/\$/g,'').split(':').map(cr);t=k?[2,mn(j[0],k[0]),mn(j[1],k[1]),mx(j[0],k[0]),mx(j[1],k[1])]:[1,...j];R.push(k?t:[2,...j,...j])}
else t=d?[3,d.toUpperCase()]:e;
ts.push(t);
}
let ex=v=>ts[i++]!==v&&th(0),
at=()=>{let t=ts[i++];if(!t)th(0);if(t==='('){let e=cm();ex(')');return e}if(S(t))th(0);if(t[0]<3)return t;if(ts[i]==='('){i++;let a=[];if(ts[i]!==')')do a.push(cm());while(ts[i]===','&&++i);ex(')');return[6,t[1],a]}let v=t[1];return v=='TRUE'||v=='FALSE'?[0,v=='TRUE']:[3]},
un=()=>ts[i]==='-'||ts[i]==='+'?[4,ts[i++],un()]:at(),
pc=()=>{let a=un();while(ts[i]==='%')i++,a=[5,0,a];return a},
cm=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce((f,o)=>()=>{let a=f();while(o.includes(ts[i]))a=[7,ts[i++],a,f()];return a},pc),
z=cm();if(i!=ts.length)th(0);return z;
}
function rn(tx){
let G=[],F=[];
for(let ln of tx.split('\n')){let m=/^([A-Z])([1-9]\d{0,2})\t(.*)$/s.exec(ln);if(!m)continue;let c=m[1].charCodeAt(0)-64,r=+m[2],ct=m[3],k=r*32+c;if(ct[0]=='='){let R=[],a;try{a=ps(ct.slice(1),R)}catch{R=[];a=[3]}F.push(G[k]={q:m[1]+m[2],c,r,a,R})}else G[k]=P(ct)}
for(let f of F){let o=new Set();for(let[,x,y,z,w]of f.R)for(let g of F)g.c>=x&&g.c<=z&&g.r>=y&&g.r<=w&&o.add(g);f.d=[...o]}
let ti=1,st=[],
tj=v=>{v.i=v.l=ti++;st.push(v);v.s=1;for(let w of v.d)!w.i?(tj(w),v.l=mn(v.l,w.l)):w.s&&(v.l=mn(v.l,w.i));if(v.l==v.i){let cp=[],w;do{(w=st.pop()).s=0;cp.push(w)}while(w!==v);(cp.length>1||v.d.includes(v))&&cp.map(x=>x.z=1)}};
for(let f of F)!f.i&&tj(f);
let rd=(c,r)=>{let x=G[r*32+c];if(x===u)return null;if(!x.a)return x;if(x.z)return C;if(x.v===u)try{let v=e(x.a);x.v=v===null?0:v}catch(q){x.v=q}return x.v},
re=(c,r)=>{let v=rd(c,r);return v?.e?th(v):v},
rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:0,
rq=n=>rc(n)||th(V),
cl=([,x,y,z,w])=>{let o=[];for(let r=y;r<=w;r++)for(let c=x;c<=z;c++)o.push(rd(c,r));return o},
I=x=>tr(N(e(x))),
lv=a=>{let v=e(a[0]);return v===null?th(A):[v,rq(a[1])]},
ag=(a,k)=>{let xs=[],s=0;for(let x of a){let q=rc(x);if(q)for(let v of cl(q)){v?.e&&th(v);U(v)&&xs.push(v)}else xs.push(N(e(x)))}k==1&&!xs.length&&th(D);if(k<2){for(let x of xs)s+=x;return fn(k?s/xs.length:s)}let m=xs[0]??0;for(let x of xs)(k==2?x<m:x>m)&&(m=x);return m},
sd=(a,lf)=>{ar(a,1,2);let s=T(e(a[0])),n=a[1]?I(a[1]):1;return n<0?th(V):lf?s.slice(0,n):n===0?'':s.slice(-n)},
pt=(a,k)=>{ar(a,1);let n=fl(N(e(a[0])));return n<61||n>2958465?th(Y):dc(n-25569)[k]},
FN={
__proto__:null,
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q)for(let v of cl(q))U(v)&&n++;else try{let v=e(x);(U(v)||K(v)||(S(v)&&(N(v),1)))&&n++}catch{}}return n},
IF:a=>(ar(a,2,3),B(e(a[0]))?e(a[1]):a[2]?e(a[2]):!1),
VLOOKUP:a=>{ar(a,3,4);let[v,[,x,y,z,w]]=lv(a),c=I(a[2]),p=a[3]?B(e(a[3])):!0;c<1&&th(V);c>z-x+1&&th(Q);let k=lk(v,cl([2,x,y,x,w]),+p);return k<0?th(A):re(x+c-1,y+k)},
INDEX:a=>{ar(a,2,3);let[,x,y,z,w]=rq(a[0]),r=I(a[1]),c=1;a[2]?c=I(a[2]):y==w&&z>x&&([r,c]=[1,r]);r<1||c<1?th(V):(r>w-y+1||c>z-x+1)&&th(Q);return re(x+c-1,y+r-1)},
MATCH:a=>{ar(a,2,3);let[v,q]=lv(a),[,x,y,z,w]=q,t=a[2]?M.sign(I(a[2])):1;y!=w&&x!=z&&th(A);let k=lk(v,cl(q),t);return k<0?th(A):k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?cl(q):[e(x)]){v?.e&&th(v);s+=T(v)}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>(ar(a,1),T(e(a[0])).length),
DATE:a=>{ar(a,3);let[y,m,d]=a.map(I);(y<1900||y>9999)&&th(Y);let k=y*12+(m-1),z=fl(k/12),s=cd(z,k-z*12+1,1)+(d-1)+25569;return s<61||s>2958465?th(Y):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)
};
function e([k,c,a,b]){
if(k<4)return k<2?k?re(c,a):c:th(k<3?V:X);
if(k==4){let v=e(a);return c=='+'?v:(v=N(v))===0?0:-v}
if(k==5)return N(e(a))/100;
if(k==6)return(FN[c]||th(X))(a);
if(c=='&')return T(e(a))+T(e(b));
if(/[<>=]/.test(c)){let o=od(e(a),e(b));return c.includes(o<0?'<':o>0?'>':'=')}
let x=N(e(a)),y=N(e(b));
return c=='+'?fn(x+y):c=='-'?fn(x-y):c=='*'?fn(x*y):c=='/'?y===0?th(D):fn(x/y):x===0&&y===0?th(Y):x===0&&y<0?th(D):fn(x**y);
}
return F.map(f=>f.q+'\t'+sr(rd(f.c,f.r))+'\n').join('');
}
let b=E.MAKEFUN_INPUT_DIR??'/input',o=E.MAKEFUN_OUTPUT_DIR??'/output';
for(let d of fs.readdirSync(b).sort()){let p=b+'/'+d+'/workbook.txt',q=o+'/'+d;if(fs.existsSync(p))fs.mkdirSync(q,{recursive:!0}),fs.writeFileSync(q+'/values.txt',rn(fs.readFileSync(p,'utf8')))}
