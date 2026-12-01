z=require('fs')
p=process.env
I=p.MAKEFUN_INPUT_DIR||'/input'
Q=p.MAKEFUN_OUTPUT_DIR||'/output'
T=e=>{throw e}
B=v=>v?'TRUE':'FALSE'
S=v=>v===!!v?B(v):v===+v?+v.toPrecision(15)+'':v??''
N=v=>v.big?isNaN(u=v.replace('%',''))?T('#VALUE!'):u/(u<v?100:1):+v
L=v=>v.big?v.toLowerCase():v
Z=(o,a,b)=>'<=>'.includes(o[0])?o.includes('<=>'[1+(!!(a??=0).big-!!b.big||((a=L(a))>(b=L(b)))-(a<b))]):o=='&'?S(a)+S(b):(a=N(a),b=N(b),o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?b?a/b:T('#DIV/0!'):!(a||b)|isNaN(a**=b)?T('#NUM!'):a)
W=(o,x,y)=>_=>Z(o,x(),y())
R=r=>r in M?M[r]:G[r]&&(M[r]={e:'#CIRC!'},M[r]=E(r))
V=r=>(v=R(r))?.e?T(v.e):v
E=r=>{try{X=r;t=G[r].match(/"[^"]*"|[\d.]+|[$\w]+(:[$\w]+)?|[<>][=>]?|./g);i=0;v=P(0)()}catch(e){v={e:e.big?e:'#NAME?'}}return v}
P=(l,a=l>4?U():P(l+1))=>{for(;['<=>','&','+-','*/','^'][l]?.includes(t[i]?.[0]);)a=W(t[i++],a,P(l+1));return a}
U=_=>t[i]=='-'?(i++,W('-',_=>0,U())):(a=Y(),t[i]=='%'?(i++,W('/',a,_=>100)):a)
A=_=>t[i++]==')'?[]:[P(0),...A()]
Y=(k=t[i++],g)=>k=='('?(a=P(0),i++,a):t[i]=='('?(g=A(),_=>F[k](g)):k[0]=='"'?_=>k.slice(1,-1):k*0==0?_=>+k:/E$/.test(k)?_=>k>'G':H(k)
H=(k,[a,b=a]=k.replace(/\$/g,'').split(':'),c=[],f=_=>V(c[0][0]))=>{for(y=+a.slice(1);y<=b.slice(1);y++)for(x of(c.push(o=[]),'ABCDEFGHIJKLMNOP'))x<a[0]|x>b[0]||o.push(x+y);c.flat().includes(X)&&T('#CIRC!');f.r=c;return f}
D=a=>a.flatMap(x=>x.r?x.r.flat().map(V).filter(v=>v===+v):N(x()))
C=a=>a.reduce((s,v)=>s+v,0)
K=(v,c,y,k=c.map(R))=>(y?k.filter(x=>x<=v).length:k.indexOf(v)+1)||T('#N/A')
J=n=>([s])=>+new Date((s()-25569)*864e5).toJSON().match(/\d+/g)[n]
F={SUM:a=>C(D(a)),AVERAGE:a=>C(n=D(a))/n.length,MIN:a=>Math.min(...D(a)),MAX:a=>Math.max(...D(a)),COUNT:a=>C(a.map(x=>x.r?x.r.flat().map(R).filter(v=>v===+v).length:+!isNaN(x()))),IF:([c,a,b])=>(c=c())!='FALSE'&&c?a():b(),VLOOKUP:([v,t,c,y])=>V(t.r[K(v(),t.r.map(r=>r[0]),y?y():1)-1][c()-1]||T('#REF!')),INDEX:([t,r,c])=>(r=r())<1?T('#VALUE!'):V(t.r[r-1]?.[c?c()-1:0]||T('#REF!')),MATCH:([v,t,y])=>K(v(),t.r.flat(),y?y():1),CONCAT:a=>a.flatMap(x=>x.r?x.r.flat().map(V):x()).map(S).join(''),LEFT:([s,n])=>S(s()).slice(0,n?n():1),RIGHT:([s,n])=>S(s()).slice(-(n?n():1)),LEN:([s])=>S(s()).length,DATE:([y,m,d])=>(y=y())<1900?T('#NUM!'):Date.UTC(y,m()-1,d())/864e5+25569,YEAR:J(0),MONTH:J(1),DAY:J(2)}
for(d of z.readdirSync(I)){M={};G={};o='';z.readFileSync(I+'/'+d+'/workbook.txt','utf8').split('\n').map(l=>([r,c]=l.split('\t'),c&&(c[0]=='='?G[r]=c.slice(1):M[r]=c[0]=="'"?c.slice(1):c=='TRUE'||c!='FALSE'&&(isNaN(c)?c:+c))));for(r in G)o+=r+'\t'+((v=R(r))?.e||(v===!!v?B(v):v?.big?'"'+v+'"':v||0))+'\n';z.mkdirSync(d=Q+'/'+d);z.writeFileSync(d+'/values.txt',o)}
