import fs from'node:fs';
const eV=[3,'#VALUE!'],eD=[3,'#DIV/0!'],eU=[3,'#NUM!'],eM=[3,'#NAME?'];
const Z=x=>{if(!isFinite(x))throw eU;return[0,x]};
const ck=(a,l,h)=>{if(a.length<l||a.length>h)throw eV};
const U=v=>{if(v[0]==3)throw v;if(v[0]==0)return v;if(v[0]==4)return[0,0];if(v[0]==2)return[0,+v[1]];let m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v[1]);if(!m)throw eV;return[0,m[2]?+m[1]/100:+m[1]]};
const V=v=>{if(v[0]==3)throw v;if(v[0]==1)return v;if(v[0]==4)return[1,''];if(v[0]==2)return[1,v[1]?'TRUE':'FALSE'];return[1,''+(+v[1].toPrecision(15))]};
const W=v=>{if(v[0]==3)throw v;if(v[0]==2)return v;if(v[0]==4)return[2,false];if(v[0]==0)return[2,!!v[1]];let u=v[1].toUpperCase();if(u=='TRUE'||u=='FALSE')return[2,u[0]=='T'];throw eV};
const zz=(a,b)=>a[0]==4?[b[0],[0,'',false][b[0]]]:a;
const Y=(a,b)=>{a=zz(a,b);b=zz(b,a);if(a[0]!=b[0])return a[0]<b[0]?-1:1;let x=a[1],y=b[1];if(a[0]==1){x=x.toLowerCase();y=y.toLowerCase()}return(x>y)-(x<y)};
const L=(v,A,t)=>{let f=-1,k=-1;for(const x of A){k++;if(x[0]!=v[0]||x[0]>2)continue;let o=Y(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break}return f};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let T=[],I=0;
const tk=s=>{let o=[],m;I=0;while(m=TR.exec(s)){o.push(m[1]?'0'+m[1]:m[2]?'1'+m[2].slice(1,-1).replaceAll('""','"'):m[3]?'r'+m[3].replaceAll('$',''):m[4]?'w'+m[4].toUpperCase():m[5])}return o};
const C=s=>[s.charCodeAt(0),+s.slice(1)];
const bn=(nx,o)=>()=>{let a=nx();while(o.includes(T[I])){a=[5,T[I++],a,nx()]}return a};
const pm=()=>{let t=T[I++],e;if(t[0]<2)return[0,[+t[0],t[0]=='0'?+t.slice(1):t.slice(1)]];if(t[0]=='r'){let p=t.slice(1).split(':'),a=C(p[0]),b=C(p[1]||p[0]);return p[1]?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]]}if(t[0]=='w'){let w=t.slice(1);if(T[I]=='('){I++;let A=[];if(T[I]!=')'){do{A.push(cm())}while(T[I]==','&&I++);}I++;return[3,w,A]}return({TRUE:[0,[2,true]],FALSE:[0,[2,false]]})[w]||[4,w]}return(e=cm(),I++,e)};
const pc=()=>{let a;if(T[I]=='-'||T[I]=='+')a=[6,T[I++],pc()];else a=pm();while(T[I]=='%'){I++;a=[7,0,a]}return a};
const cm=['^','*/','+-','&',['=','<>','<','>','<=','>=']].reduce((f,o)=>bn(f,o),pc);
let AT={};
const cv=(c,r)=>{let x=AT[r*32+c];if(!x)return[4,0];if(!x.a)return x.v;if(x.i)throw[3,'#CIRC!'];return x.v??(x.v=ev(x.a))};
const cw=(c,r)=>{try{return cv(c,r)}catch(e){return e}};
const R=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:0;
const G=(q,w)=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push((w?cw:cv)(c,r));return o};
const N=f=>(a,b)=>f(U(a)[1],U(b)[1]);
const OP={'+':N((x,y)=>Z(x+y)),'-':N((x,y)=>Z(x-y)),'*':N((x,y)=>Z(x*y)),'/':N((x,y)=>{if(!y)throw eD;return Z(x/y)}),'^':N((x,y)=>{let p=x**y;if(!x&&!y||isNaN(p))throw eU;if(!x&&y<0)throw eD;return Z(p)}),'&':(a,b)=>[1,V(a)[1]+V(b)[1]]};
['=','<>','<','>','<=','>='].forEach((o,i)=>OP[o]=(a,b)=>{let r=Y(a,b);return[2,[r==0,r!=0,r<0,r>0,r<=0,r>=0][i]]});
const ev=n=>{let k=n[0];if(!k)return n[1];if(k==1)return cv(n[1],n[2]);if(k==2)throw eV;if(k==4)throw eM;if(k==3){let f=FN[n[1]];if(!f)throw eM;return f(n[2])}if(k==5)return OP[n[1]](ev(n[2]),ev(n[3]));if(k==7)return[0,U(ev(n[2]))[1]/100];if(n[1]=='+')return ev(n[2]);return[0,-U(ev(n[2]))[1]||0]};
const ag=a=>{let s=0,m=0,M2=0,n=0;for(const g of a){let q=R(g);for(const v of q?G(q):[U(ev(g))])if(v[0]==0){s+=v[1];if(!n||v[1]<m)m=v[1];if(!n||v[1]>M2)M2=v[1];n++}}return[0,s,m,M2,n]};
const W2=a=>{let v=U(ev(a))[1];return[0,v-v%1]};
const bd=(x,w)=>{if(x<1||x>w)throw x<1?eV:[3,'#REF!']};
const Sd=(a,L)=>{ck(a,1,2);let t=V(ev(a[0])),n=a[1]?W2(a[1]):[0,1];if(n[1]<0)throw eV;return[1,t[1].slice(L?0:t[1].length-n[1],L?n[1]:undefined)]};
const Pt=(a,k)=>{ck(a,1,1);let n=Math.floor(U(ev(a[0]))[1]);if(n<61||n>2958465)throw eU;return[0,+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k]]};
const FN={
SUM:a=>Z(ag(a)[1]),
AVERAGE:a=>{let x=ag(a);if(!x[4])throw eD;return Z(x[1]/x[4])},
MIN:a=>[0,ag(a)[2]],MAX:a=>[0,ag(a)[3]],
COUNT:a=>{let n=0;for(const g of a){let q=R(g);if(q){for(const v of G(q,1))if(v[0]==0)n++}else try{let v=ev(g);if(v[0]==0||v[0]==2)n++;else if(v[0]==1){U(v);n++}}catch(e){}}return[0,n]},
IF:a=>{ck(a,2,3);let c=W(ev(a[0]));return c[1]?ev(a[1]):a[2]?ev(a[2]):[2,false]},
VLOOKUP:a=>{ck(a,3,4);let v=ev(a[0]);if(v[0]==4)throw[3,'#N/A'];let q=R(a[1]);if(!q)throw eV;let c=W2(a[2]);bd(c[1],q[3]-q[1]+1);let k=L(v,G([2,q[1],q[2],q[1],q[4]],1),(a[3]?W(ev(a[3])):[2,true])[1]?1:0);if(k<0)throw[3,'#N/A'];return cv(q[1]+c[1]-1,q[2]+k)},
INDEX:a=>{ck(a,2,3);let q=R(a[0]);if(!q)throw eV;let r=W2(a[1]),c=[0,1];if(a[2])c=W2(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=[0,1]}bd(r[1],q[4]-q[2]+1);bd(c[1],q[3]-q[1]+1);return cv(q[1]+c[1]-1,q[2]+r[1]-1)},
MATCH:a=>{ck(a,2,3);let v=ev(a[0]);if(v[0]==4)throw[3,'#N/A'];let q=R(a[1]);if(!q)throw eV;let t=a[2]?Math.sign(W2(a[2])[1]):1;if(q[2]!=q[4]&&q[1]!=q[3])throw[3,'#N/A'];let k=L(v,G(q,1),t);if(k<0)throw[3,'#N/A'];return[0,k+1]},
CONCAT:a=>{let s='';for(const g of a){let q=R(g);for(const v of q?G(q):[ev(g)])s+=V(v)[1]}return[1,s]},
LEFT:a=>Sd(a,1),RIGHT:a=>Sd(a,0),
LEN:a=>{ck(a,1,1);return[0,V(ev(a[0]))[1].length]},
DATE:a=>{ck(a,3,3);let p=a.map(g=>W2(g)[1]);if(p[0]<1900||p[0]>9999)throw eU;let m=p[0]*12+p[1]-1,y=Math.floor(m/12),t=new Date(0);t.setUTCFullYear(y,m-y*12,p[2]);let s=t/864e5+25569||1e18;if(s<61||s>2958465)throw eU;return[0,s]},
YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2)};
const{MAKEFUN_INPUT_DIR:DI='/input',MAKEFUN_OUTPUT_DIR:DO='/output'}=process.env;
fs.readdirSync(DI).forEach(id=>{let d=DO+'/'+id;fs.mkdirSync(d,{recursive:true});AT={};let F=[];for(const L of(fs.readFileSync(DI+'/'+id+'/workbook.txt')+'').split('\n')){if(!L)continue;let p=L.split('\t'),q=p[0],c=q.charCodeAt(),r=+q.slice(1),s=p[1],f=s[0]=='=',x={c,r,t:q,k:r*32+c,d:new Set(),a:f&&(T=tk(s.slice(1)),cm()),v:f?undefined:s[0]=="'"?[1,s.slice(1)]:s=='TRUE'||s=='FALSE'?[2,s[0]=='T']:/^-?\d+(\.\d+)?$/.test(s)?[0,+s]:[1,s]};AT[x.k]=x;if(f)F.push(x)}for(const f of F){let st=[f.a];for(const n of st){let k=n[0];if(k==1){let g=AT[n[2]*32+n[1]];g&&g.a&&f.d.add(g)}else if(k==2){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){let g=AT[r*32+c];g&&g.a&&f.d.add(g)}}else if(k==3)st.push(...n[2]);else if(k>4){st.push(n[2]);if(k==5)st.push(n[3])}}}for(const f of F){let sn=new Set(f.d),st;for(const v of st=[...f.d]){if(v==f){f.i=1;break}for(const w of v.d)sn.has(w)||(sn.add(w),st.push(w))}}let o='';for(const x of F){let v=cw(x.c,x.r);o+=x.t+'\t'+(v[0]==3?v[1]:v[0]==2?v[1]?'TRUE':'FALSE':v[0]==1?JSON.stringify(v[1]):''+v[1])+'\n'}fs.writeFileSync(d+'/values.txt',o)});
