// Le récit en particules : un seul nuage de points, qui prend la forme de chaque étape.
// Canvas 2D, sans librairie. Sans JS, tous les textes restent lisibles dans le flux.
(() => {
  const cv = document.getElementById("scene"), g = cv.getContext("2d")
  const hero = document.getElementById("top"), art = document.getElementById("hero-art")
  const li = [...document.querySelectorAll("#brew li")]
  const beats = [...document.querySelectorAll(".beat")].map(el => ({ el, shape: el.dataset.shape }))
  const links = [...document.querySelectorAll(".nav__link")].map(a => ({ a, el: document.querySelector(a.hash) })).sort((a, b) => a.el.offsetTop - b.el.offsetTop)
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches
  // flow : textes dans le flux normal (animations réduites, ou écran trop petit pour des textes fixes)
  let flow = still
  const TOP_BAR = 73, PI = Math.PI, TAU = 2 * PI
  const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)};
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const CREAM='#f7ecda',CAR='#e6a669',BREW='#a8622f';

  // ---------- Tasse : y vers le haut, bord à y=.55, rayon 1 ----------
  const cr=u=>1-.6*Math.pow(u,2.7),H=1.08,TOP=.55,yy=u=>TOP-u*H;
  const cup=(u,q)=>[cr(u)*Math.cos(q),yy(u),cr(u)*Math.sin(q)];
  const cupN=(u,q)=>{const s=1.5*Math.pow(u,1.7),l=Math.hypot(1,s);return[Math.cos(q)/l,-s/l,Math.sin(q)/l]};
  const sau=(u,q)=>{const r=mix(.42,1.68,u);return[r*Math.cos(q),-.6+.17*u*u,r*Math.sin(q)]};
  const HB=[[.94,.32],[1.72,.62],[1.78,-.28],[.72,-.3]];
  const hc=t=>[0,1].map(i=>{const m=1-t;return m*m*m*HB[0][i]+3*m*m*t*HB[1][i]+3*m*t*t*HB[2][i]+t*t*t*HB[3][i]});
  const han=(t,a)=>{const [x,y]=hc(t),[x2,y2]=hc(t+.01),d=Math.hypot(x2-x,y2-y),n=[-(y2-y)/d,(x2-x)/d,0],c=Math.cos(a),s=Math.sin(a);return{p:[x+n[0]*c*.075,y+n[1]*c*.075,s*.1],n:[n[0]*c,n[1]*c,s]}};
  const HP=Array.from({length:80},(_,i)=>{const a=i/80*TAU;return[.56*Math.sin(a)**3,-.038*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))]});
  const hx=document.createElement('canvas').getContext('2d'),hp=new Path2D('M'+HP.map(q=>q[0]*100+' '+q[1]*100).join('L')+'Z'),heart=(x,z)=>hx.isPointInPath(hp,x*100,z*100);

  // ---------- Caméra ----------
  let W=0,Hh=0,S=1,CX=0,CY=0,yaw=0,cy=1,sy=0;const cp=Math.cos(.44),sp=Math.sin(.44);
  const rot=([x,y,z])=>{const X=x*cy+z*sy,Z=-x*sy+z*cy;return[X,y*cp-Z*sp,y*sp+Z*cp]};
  const proj=p=>{const [x,y,z]=rot(p),k=S*6/(6-z);return[CX+(x-.1)*k,CY-(y-.1)*k,z,k/S]};

  // ---------- Formes : N points {p, c couleur, a opacité, s taille, n normale éventuelle} ----------
  const N=9040, at=(p,c=CREAM,a=.8,s=1.6,n)=>({p,c,a,s,n});
  // parts : [poids, générateur de point]
  const build=parts=>{const sum=parts.reduce((t,q)=>t+q[0],0),o=[];for(const [w,fn] of parts){const m=Math.round(N*w/sum);for(let i=0;i<m;i++)o.push(fn())}while(o.length<N)o.push(parts[0][1]());o.length=N;for(let i=N-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o};
  const seg=(A,B)=>{const t=rnd();return A.map((v,i)=>mix(v,B[i],t))};
  const pick=a=>a[Math.floor(rnd()*a.length)];
  // Arêtes et faces d'une boîte (centre x,z ; base y ; dimensions w,h,d)
  const edges=(x,y,z,w,h,d)=>{const X=[x-w/2,x+w/2],Y=[y,y+h],Z=[z-d/2,z+d/2],e=[];for(const a of X)for(const b of Y)e.push([[a,b,Z[0]],[a,b,Z[1]]]);for(const a of X)for(const c of Z)e.push([[a,Y[0],c],[a,Y[1],c]]);for(const b of Y)for(const c of Z)e.push([[X[0],b,c],[X[1],b,c]]);return e};
  const lines=(E,c,a,s)=>{const w=E.map(([A,B])=>Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])),T=w.reduce((x,y)=>x+y,0);return()=>{let r=rnd()*T,i=0;while(i<E.length-1&&r>w[i])r-=w[i++];return at(seg(...E[i]),c,a,s)}};
  const faces=(x,y,z,w,h,d,c,a)=>()=>{const u=rnd()-.5,v=rnd(),r=rnd()*(w+d);return at(r<w?[x+u*w,y+v*h,z+(rnd()<.5?-1:1)*d/2]:[x+(rnd()<.5?-1:1)*w/2,y+v*h,z+u*d],c,a,1.4)};
  const tilt=(p,a)=>{const c=Math.cos(a),s=Math.sin(a);return[p[0]*c-p[1]*s,p[0]*s+p[1]*c,p[2]]};
  const ringXZ=(r,y,x=0,z=0)=>{const q=rnd()*TAU;return[x+r*Math.cos(q),y,z+r*Math.sin(q)]};
  const ground=(r,a=.22)=>()=>{const q=rnd()*TAU,k=Math.sqrt(rnd())*r;return at([k*Math.cos(q),-.75,k*Math.sin(q)*.8],CAR,a,1.3)};

  const SHAPES={
    cup(){const o=[];
      for(let i=0;i<4600;i++){const u=Math.pow(rnd(),.85),q=rnd()*TAU;o.push(at(cup(u,q),CREAM,1,1.6*(.7+rnd()*.9),cupN(u,q)))}
      for(let i=0;i<620;i++)o.push(at(cup(0,rnd()*TAU),CREAM,.85,1.8));
      for(let i=0;i<900;i++){const h=han(rnd(),rnd()*TAU);o.push(at(h.p,CREAM,1,1.6*(.7+rnd()*.9),h.n))}
      for(let i=0;i<2300;i++)o.push(at(sau(Math.sqrt(rnd()),rnd()*TAU),CAR,.3,1.6*(.7+rnd()*.9)));
      for(let i=0;i<620;i++)o.push(at(sau(1,rnd()*TAU),CREAM,.85,1.8));
      return o},
    bean(){const A=1.4,B=.92,C=.8,gv=x=>.13*Math.sin(x*2.6);
      const pt=()=>{for(;;){const z=2*rnd()-1,q=rnd()*TAU,r=Math.sqrt(1-z*z),n=[r*Math.cos(q),r*Math.sin(q),z];if(z>0&&Math.abs(n[1]-gv(n[0]*1.4))<.085)continue;return at(tilt([n[0]*A,n[1]*B,n[2]*C],.42).map((v,i)=>v+(i===1?.12:0)),rnd()<.55?CAR:BREW,1.25,2.1,tilt(n,.42))}};
      const lip=()=>{const x=(rnd()*2-1)*.97,y=gv(x*1.4)+(rnd()<.5?-.09:.09),z=Math.sqrt(Math.max(0,1-x*x-y*y));return at(tilt([x*A,y*B,z*C],.42).map((v,i)=>v+(i===1?.12:0)),CREAM,.95,1.9)};
      return build([[8,pt],[1.1,lip]])},
    train(){const X0=-2,X1=1.75,nose=.45,sc=x=>x<nose?1:Math.sqrt(Math.max(0,1-Math.pow((x-nose)/(X1-nose),2.1)));
      const sec=(x,q)=>{const k=sc(x),c=Math.cos(q),s=Math.sin(q),e=.5,y=Math.sign(s)*Math.abs(s)**e,z=Math.sign(c)*Math.abs(c)**e;return[x,-.42+(y+1)*.46*mix(.42,1,k),z*.42*mix(.3,1,k)]};
      const body=()=>{const x=mix(X0,X1,rnd()),q=rnd()*TAU;return at(sec(x,q),CREAM,.24,1.5)};
      const rib=()=>{const x=pick([X0,-1.1,-.2,X1-.02]);return at(sec(x,rnd()*TAU),CREAM,.75,1.7)};
      const long=()=>{const q=pick([.62,PI-.62,-.62,PI+.62,PI/2]);return at(sec(mix(X0,X1,rnd()),q),CREAM,.8,1.7)};
      const win=()=>{const i=Math.floor(rnd()*7),x=-1.88+i*.33+rnd()*.22;return at([x,.12+rnd()*.17,.425],CAR,.95,1.9)};
      const cab=()=>{const x=mix(.95,1.32,rnd()),q=mix(.75,PI-.75,rnd());return at(sec(x,q),CAR,.95,1.8)};
      const stripe=()=>{const x=mix(X0,1.5,rnd());return at(sec(x,-.25),BREW,1,2)};
      const rail=()=>at([mix(-2.3,2.3,rnd()),-.56,pick([-.3,.3])],CAR,.75,1.6),tie=()=>at([-2.2+Math.floor(rnd()*15)*.315,-.58,mix(-.45,.45,rnd())],CAR,.4,1.5);
      return build([[3,body],[.8,rib],[2.2,long],[1.5,win],[.5,cab],[.6,stripe],[.9,rail],[.8,tie]]).map(o=>({...o,p:o.p.map(v=>v*.84)}))},
    house(){const w=1.7,d=1.1,y=-.72,h=.95,zf=d/2+.005,E=edges(0,y,0,w,h,d),t=1.02,R=[],p=(x,v,z)=>[x,v,z];
      for(const z of [-d/2-.08,d/2+.08])R.push([p(-w/2-.14,y+h-.1,z),p(0,t,z)],[p(w/2+.14,y+h-.1,z),p(0,t,z)]);
      R.push([p(0,t,-d/2-.08),p(0,t,d/2+.08)],[p(-w/2-.14,y+h-.1,-d/2-.08),p(-w/2-.14,y+h-.1,d/2+.08)],[p(w/2+.14,y+h-.1,-d/2-.08),p(w/2+.14,y+h-.1,d/2+.08)]);
      const slope=()=>{const q=rnd(),k=pick([-1,1]);return at([k*q*(w/2+.14),mix(t,y+h-.1,q),mix(-d/2-.08,d/2+.08,Math.floor(rnd()*9)/8)],CREAM,.38,1.5)};
      const fr=(x,v,a,b)=>[[p(x,v,zf),p(x+a,v,zf)],[p(x+a,v,zf),p(x+a,v+b,zf)],[p(x+a,v+b,zf),p(x,v+b,zf)],[p(x,v+b,zf),p(x,v,zf)]];
      const win=[[-.62,-.3,.36,.34],[.28,-.3,.36,.34]],lit=()=>{const [x,v,a,b]=pick(win);return at([x+rnd()*a,v+rnd()*b,zf],CAR,.9,1.9)};
      const cross=win.flatMap(([x,v,a,b])=>[[p(x+a/2,v,zf),p(x+a/2,v+b,zf)],[p(x,v+b/2,zf),p(x+a,v+b/2,zf)],...fr(x,v,a,b)]);
      return build([[2.4,lines(E,CREAM,.8,1.7)],[2.4,lines(R,CREAM,.9,1.8)],[1.6,slope],[1.3,lit],[.9,lines(cross,CREAM,.8,1.6)],[.6,lines(fr(-.15,y,.3,.56),CAR,1,2)],[.6,lines(edges(.5,.55,-.15,.2,.5,.2),CREAM,.7,1.6)],[1.4,faces(0,y,0,w,h,d,CREAM,.15)],[.9,ground(1.7)]])},
    bag(){const w=1.5,d=.7,h=1.55,y=-.72,E=edges(0,y,0,w,h,d),arc=()=>{const t=rnd()*PI;return at([.34*Math.cos(t),y+h+.42*Math.sin(t),pick([-1,1])*d/2],CAR,.95,2)};
      const fold=[[[-w/2,y+h-.18,d/2],[w/2,y+h-.18,d/2]],[[w/2,y,0],[w/2,y+h,0]],[[-w/2,y,0],[-w/2,y+h,0]]];
      // un curseur sur la face avant : la vente est en ligne
      const C=[[0,.34],[0,-.3],[.15,-.16],[.26,-.38],[.36,-.33],[.26,-.12],[.46,-.1]],cur=C.map((q,i)=>[q,C[(i+1)%C.length]].map(([a,b])=>[a-.2,b-.05,d/2+.01]));
      return build([[4,lines(E,CREAM,.85,1.8)],[3,faces(0,y,0,w,h,d,CREAM,.2)],[1,lines(fold,CREAM,.4,1.5)],[1,arc],[1.3,lines(cur,CAR,1,2)],[.9,ground(1.5)]])},
    boxes(){const s=.7,g0=.05,R=[],E=[],K=[];for(let r=0;r<3;r++)for(let i=0;i<3-r;i++)R.push([(i-(2-r)/2)*(s+g0),-.72+r*(s*.86+.02),0,s,s*.86,s]);
      R.push([-.5,-.72,.85,s*.8,s*.62,s*.8]);
      for(const b of R){E.push(...edges(...b));const [x,y,z,w,h,d]=b;K.push([[x,y+h,z-d/2],[x,y+h,z+d/2]],[[x,y+h,z+d/2],[x,y+h*.62,z+d/2]])}
      const F=R.map(b=>faces(...b,CREAM,.17));
      return build([[5.5,lines(E,CREAM,.8,1.7)],[2.6,()=>pick(F)()],[1.5,lines(K,CAR,1,2.1)],[1,ground(1.7)]])},
    building(){const E=[...edges(-.25,-.75,0,1.5,1.75,.9),...edges(.95,-.75,.05,.8,1.15,.75)],Wn=[],lit=[];
      const zf=.455;for(let r=0;r<4;r++)for(let i=0;i<5;i++){const x=-.86+i*.27,y=-.27+r*.31;if((i*3+r*2)%5<2)lit.push([x,y,zf,.15,.21]);else Wn.push([x,y,zf,.15,.21])}
      for(let r=0;r<3;r++)for(let i=0;i<2;i++){const q=[.68+i*.31,-.3+r*.23,.43,.2,.14];(r+i)%2?lit.push(q):Wn.push(q)}
      const fr=([x,y,z,w,h])=>[[[x,y,z],[x+w,y,z]],[[x+w,y,z],[x+w,y+h,z]],[[x+w,y+h,z],[x,y+h,z]],[[x,y+h,z],[x,y,z]]];
      const roof=[],a=[-1,1,.45],b=[.5,1,.45],c=[-1,1,-.45],d=[.5,1,-.45],up=q=>[q[0]+(q[0]<0?.18:-.18),1.32,q[2]*.55];for(const q of [a,b,c,d])roof.push([q,up(q)]);roof.push([up(a),up(b)],[up(c),up(d)],[up(a),up(c)],[up(b),up(d)]);
      const floors=[0,1,2,3].map(r=>[[-1,-.33+r*.31,zf],[.5,-.33+r*.31,zf]]);
      const door=fr([-.36,-.75,zf,.22,.34]);
      return build([[3.4,lines(E,CREAM,.8,1.7)],[1.1,lines(roof,CREAM,.75,1.7)],[.8,lines(floors,CREAM,.35,1.4)],[1.4,lines(Wn.flatMap(fr),CREAM,.42,1.4)],[2.2,()=>{const [x,y,z,w,h]=pick(lit);return at([x+rnd()*w,y+rnd()*h,z],CAR,.95,1.9)}],[.4,lines(door,CAR,1,1.9)],[1.2,faces(-.25,-.75,0,1.5,1.75,.9,CREAM,.13)],[.5,faces(.95,-.75,.05,.8,1.15,.75,CREAM,.13)],[.9,ground(1.8)]])},
    cups(){const put=(p,i)=>[p[0]*.52+(i-1)*1.22,p[1]*.52-.05,p[2]*.52],parts=[];
      const lev=[.52,.1,.3],col=[BREW,CAR,CAR];
      for(let i=0;i<3;i++)parts.push(
        [2.4,()=>{const u=rnd(),q=rnd()*TAU;return at(put(cup(u,q),i),CREAM,1,1.6,cupN(u,q))}],
        [.8,()=>at(put(cup(0,rnd()*TAU),i),CREAM,.9,1.6)],
        [.5,()=>{const h=han(rnd(),rnd()*TAU);return at(put(h.p,i),CREAM,1,1.5,h.n)}],
        [.7,()=>at(put(sau(1,rnd()*TAU),i),CREAM,.75,1.5)],
        [1.5,()=>{for(;;){const r=cr(lev[i])*.96*Math.sqrt(rnd()),q=rnd()*TAU,x=r*Math.cos(q),z=r*Math.sin(q),m=i===1&&heart(x,z);if(i===1&&!m&&rnd()<.45)continue;return at(put([x,yy(lev[i]),z],i),m?CREAM:col[i],m?1:.8,m?2:1.8)}}]);
      return build(parts)},
    shuttle(){const T=p=>tilt([p[0],p[1]-.1,p[2]],-.62).map((v,i)=>v+(i===1?.15:0)),rr=y=>mix(.24,.86,(y+.55)/1.6),n=16;
      const quill=()=>{const i=Math.floor(rnd()*n),q=i/n*TAU,y=mix(-.55,1,rnd()),r=rr(y);return at(T([r*Math.cos(q),y,r*Math.sin(q)]),CREAM,.85,1.7)};
      const vane=()=>{const i=Math.floor(rnd()*n),t=rnd(),w=.62*Math.sin(PI*mix(.12,.93,t))*(rnd()<.45?pick([-1,1]):2*rnd()-1),q=(i+w)/n*TAU,y=mix(.25,1.08,t),r=rr(y);return at(T([r*Math.cos(q),y,r*Math.sin(q)]),CREAM,.38,1.5)};
      const thread=()=>{const y=pick([-.2,.02]),p=ringXZ(rr(y),y);return at(T(p),CAR,.95,1.8)};
      const cork=()=>{const u=rnd(),q=rnd()*TAU,r=.27*Math.sqrt(1-u*u);return at(T([r*Math.cos(q),-.6-u*.3,r*Math.sin(q)]),CAR,.7,1.7)},band=()=>at(T(ringXZ(.27,-.58-rnd()*.05)),CREAM,.95,1.8);
      return build([[3,quill],[4,vane],[.9,thread],[1.3,cork],[.4,band]])},
    clap(){const w=2,h=1.15,d=.12,y=-.72,E=edges(0,y,0,w,h,d),hinge=[-1,y+h+.04],bar=(x,v,z)=>{const p=tilt([x,v,0],.3);return[hinge[0]+p[0],hinge[1]+p[1],z]};
      const BE=[];for(const z of [-d/2,d/2])BE.push([bar(0,0,z),bar(w,0,z)],[bar(0,.24,z),bar(w,.24,z)],[bar(0,0,z),bar(0,.24,z)],[bar(w,0,z),bar(w,.24,z)]);
      const strip=up=>()=>{for(;;){const x=rnd()*w,v=rnd()*.24;if(((x+v*.8)%.4)<.2)return at(up?bar(x,v,d/2):[-1+x,y+h-.26+v,d/2],CREAM,.9,1.8)}};
      const play=()=>{for(;;){const x=rnd()*.5,v=(rnd()-.5)*.56;if(Math.abs(v)<.28*(1-x/.5))return at([-.18+x,y+.42+v,d/2],CAR,.95,2)}};
      const rule=[[[-1,y+h-.28,d/2],[1,y+h-.28,d/2]]];
      return build([[3,lines(E,CREAM,.85,1.8)],[1.6,lines(BE,CREAM,.85,1.8)],[1.3,strip(true)],[1.2,strip(false)],[1.4,play],[.4,lines(rule,CREAM,.7,1.6)],[1.3,faces(0,y,0,w,h,d,CREAM,.16)],[.7,ground(1.5)]])},
    moon(){const c=[.1,.62],R=.72;
      const face=()=>{for(;;){const q=rnd()*TAU,r=R*Math.pow(rnd(),.32),x=r*Math.cos(q),y=r*Math.sin(q);if(Math.hypot(x-.34,y-.16)<.62)continue;return at([c[0]+x,c[1]+y,(rnd()-.5)*.3*Math.sqrt(1-(r/R)**2)],r>R*.95?CREAM:CAR,r>R*.95?1:.72,1.8)}};
      const page=()=>{const t=rnd()*pick([-1,1]),z=mix(-.55,.55,rnd()),e=rnd()<.42,x=t*1.25;const T=e&&rnd()<.5?Math.sign(t)*1.25:x,Z=e&&T===x?pick([-.55,.55]):z;return at([T,-.72+.2*Math.sin(Math.min(1,Math.abs(T)/1.25)*PI*.85)+.02,Z],CREAM,e?.9:.22,e?1.8:1.4)};
      const text=()=>{const r=Math.floor(rnd()*5),s=pick([-1,1]),x=s*mix(.2,1.05,rnd());return at([x,-.7+.2*Math.sin(Math.abs(x)/1.25*PI*.85)+.03,-.38+r*.19],CAR,.7,1.5)};
      const spine=()=>at([0,-.7,mix(-.55,.55,rnd())],CREAM,.9,1.7);
      const ST=[[-1.1,1.1],[-.85,.35],[1.15,1.15],[1.3,.45],[.5,.72],[-1.45,.7]],star=()=>{const [x,y]=pick(ST),q=Math.floor(rnd()*4)*PI/2,r=.13*rnd()*rnd();return at([x+r*Math.cos(q),y+r*Math.sin(q),0],CREAM,1,1.7)};
      return build([[4,face],[3.4,page],[1,text],[.3,spine],[.6,star]])},
    coins(){const K=[[-1.05,3],[-.05,6],[.95,10]],R=.42,t=.13,pick3=()=>{let r=rnd()*22;for(const k of K){if(r<k[1]+1)return k;r-=k[1]+1}return K[2]};
      const edge=()=>{const [x,n]=pick3(),i=Math.floor(rnd()*(n+1));return at(ringXZ(R,-.72+i*t,x),CREAM,.75,1.6)};
      const side=()=>{const [x,n]=pick3(),q=Math.floor(rnd()*44)/44*TAU;return at([x+R*Math.cos(q),-.72+rnd()*n*t,R*Math.sin(q)],CAR,.42,1.5)};
      const top=()=>{const [x,n]=pick(K),q=rnd()*TAU,r=R*.92*Math.sqrt(rnd());return at([x+r*Math.cos(q),-.72+n*t,r*Math.sin(q)],CAR,.85,1.8)};
      const A=[[-1.05,.12],[-.05,.5],[.95,1.05]].map(q=>[...q,0]),arrow=[[A[0],A[1]],[A[1],A[2]],[A[2],[.72,1.02,0]],[A[2],[.86,.82,0]]];
      return build([[4,edge],[2.4,side],[2,top],[.8,lines(arrow,CREAM,.9,1.9)],[.8,ground(1.7)]])},
    code(){const z=[-.09,.09],G=[[[-.75,.75],[-1.45,.1]],[[-1.45,.1],[-.75,-.55]],[[.75,.75],[1.45,.1]],[[1.45,.1],[.75,-.55]]],sl=[[[.3,.95],[-.3,-.75]]];
      const tube=(E,c)=>()=>{const [A,B]=pick(E),t=rnd(),q=rnd()*TAU,r=.085,l=Math.hypot(B[0]-A[0],B[1]-A[1]),nx=-(B[1]-A[1])/l,ny=(B[0]-A[0])/l;return at([mix(A[0],B[0],t)+nx*r*Math.cos(q),mix(A[1],B[1],t)+ny*r*Math.cos(q),r*Math.sin(q)],c,.85,1.8)};
      return build([[6,tube(G,CREAM)],[2.2,tube(sl,CAR)],[1,ground(1.7)]])}
  };
  const YAW={cup:0,house:-.5,bean:-.1,train:-.55,bag:-.5,boxes:-.45,building:-.5,cups:0,shuttle:.2,clap:-.32,moon:-.12,coins:-.2,code:-.25};
  // Les objets compacts sont agrandis pour occuper l'écran autant que la tasse
  const BIG={cups:.9,bean:1.14,house:1.2,train:1.12,bag:1.32,boxes:1.24,building:1.24,shuttle:1.28,clap:1.3,moon:1.16,coins:1.22,code:1.2};
  const made={},shape=k=>made[k]||(made[k]=SHAPES[k]().map(o=>({...o,p:o.p.map((v,i)=>i===1?(v-.15)*(BIG[k]||1)+.15:v*(BIG[k]||1))})));
  // Écart de chaque point pendant une transition, et décalage dans le temps
  const J=Array.from({length:N},()=>{const a=rnd()*TAU,b=Math.acos(2*rnd()-1),d=.25+1.5*rnd()*rnd();return{x:Math.sin(b)*Math.cos(a)*d,y:Math.cos(b)*d*.8,z:Math.sin(b)*Math.sin(a)*d,dl:rnd()*.45}});
  const VOL=Array.from({length:2600},()=>({u:rnd(),q:rnd()*TAU,r:Math.sqrt(rnd())*.96}));
  const DISC=Array.from({length:4600},()=>({q:rnd()*TAU,r:Math.sqrt(rnd())*.97}));
  const FALL=Array.from({length:260},()=>({f:rnd(),a:rnd()*TAU,r:rnd()*.035}));
  const STEAM=Array.from({length:420},(_,i)=>({f:rnd(),c:i%3,o:rnd()-.5}));
  const dot=(p,c,a,s)=>{if(a<.015)return;const [x,y,,k]=proj(p);g.globalAlpha=Math.min(1,a);g.fillStyle=c;s*=k*S/210;g.fillRect(x-s/2,y-s/2,s,s)};
  const facing=n=>rot(n)[2]*.9+rot(n)[1]*.2;
  function pour(on,lev,now){if(on<.02)return;for(const o of FALL){const f=(o.f+now*.9)%1,y=mix(2.1,yy(lev),f);dot([Math.cos(o.a)*o.r,y,Math.sin(o.a)*o.r],CAR,on*.95*ease(0,.25,f),2)}}
  function steam(on,now){if(on<.02)return;for(const o of STEAM){const f=(o.f+now*.09)%1,w=.05+f*.16;dot([(o.c-1)*.34+Math.sin(f*7+o.c*2+now*.5)*w+o.o*.09*f,TOP+f*1.25,o.o*.2],CREAM,on*.42*Math.sin(f*PI),1.7)}}
  const glow=o=>o.n?o.a*(.13+.8*Math.pow(1-Math.abs(facing(o.n)),2.2)):o.a;

  // f : formation de la tasse d'ouverture. e : passage de la forme A à la forme B.
  function cloud(A,B,e,f){
    for(let i=0;i<N;i++){
      const a=A[i],j=J[i];let p=a.p,o=a,al,k=0;
      if(f<1){k=1-ease(j.dl,j.dl+.55,f);al=glow(a)*mix(.75,1,f)}
      else if(e>0){const m=ease(j.dl,j.dl+.55,e),b=B[i];k=Math.sin(PI*m)*.42;p=[mix(a.p[0],b.p[0],m),mix(a.p[1],b.p[1],m),mix(a.p[2],b.p[2],m)];if(m>.5)o=b;al=mix(glow(a),glow(b),m)}
      else al=glow(a);
      dot(k?[p[0]+j.x*k,p[1]+j.y*k,p[2]+j.z*k]:p,o.c,al,o.s)}
  }
  function coffee(lev,has,art){
    if(has<.01)return;
    for(const o of VOL)if(o.u>lev)dot([cr(o.u)*o.r*Math.cos(o.q),yy(o.u),cr(o.u)*o.r*Math.sin(o.q)],BREW,.5*has,2);
    for(const o of DISC){const r=cr(lev)*o.r,x=r*Math.cos(o.q),z=r*Math.sin(o.q),m=art&&heart(x/art,z/art);dot([x,yy(lev),z],m?CREAM:CAR,(m?1:mix(.62,.42,art))*has,m?3:2)}
  }

  // ---------- Le scroll choisit la forme ----------
  // Les textes sont fixes à l'écran (CSS) : le scroll ne règle que leur fondu, jamais leur position.
  const texts=[hero,...beats.map(b=>b.el)].map(sec=>({sec,el:sec.firstElementChild.firstElementChild}));
  const foot=document.querySelector('.site-footer');
  function relay({sec,el},i){
    const r=sec.getBoundingClientRect(),d=Math.max(0,r.top-TOP_BAR,innerHeight-r.bottom)/(innerHeight-TOP_BAR),o=1-ease(.22,.54,d);
    for(const x of i===texts.length-1?[el,foot]:[el]){x.style.opacity=o;x.style.pointerEvents=o<.5?'none':'auto'}
  }
  // Au clavier, atteindre un lien d'une étape masquée amène cette étape à l'écran
  document.addEventListener('focusin',ev=>{if(flow)return;const t=texts.find(t=>t.el.contains(ev.target))||(foot.contains(ev.target)&&texts[texts.length-1]);if(t&&+t.el.style.opacity<.5)scrollTo({top:t.sec===hero?0:t.sec.offsetTop-TOP_BAR+(t.sec===beats[beats.length-1].el?0:40),behavior:'instant'})});
  let cur=-1,pos=-1;
  function frame(ms){
    const now=still?0:ms/1000,vh=innerHeight-TOP_BAR,r=hero.getBoundingClientRect();
    const goal=flow?1:cl((TOP_BAR-r.top)/(hero.offsetHeight-vh));
    // place : 0 = tasse d'ouverture, i = forme de l'étape i, entre deux = transition
    let place=0;
    beats.forEach((b,i)=>{const d=(b.el.getBoundingClientRect().top-TOP_BAR)/vh;
      place+=still?+(d<.5):cl((.85-d)/.75)});
    if(!flow)texts.forEach(relay);
    cur=cur<0||flow?goal:cur+(goal-cur)*.12;
    pos=pos<0||still||Math.abs(place-pos)>2.5?place:pos+(place-pos)*.12;if(Math.abs(place-pos)<.001)pos=place;
    const t=cur,i=Math.floor(pos),e=pos-i,name=k=>k?beats[k-1].shape:'cup',A=name(i),B=name(Math.min(beats.length,i+1));
    yaw=(i===0?(-.35+t*.35)*(1-e):0)+mix(YAW[A],YAW[B],ease(0,1,e))+Math.sin(now*.3)*.22;cy=Math.cos(yaw);sy=Math.sin(yaw);
    g.globalAlpha=1;g.clearRect(0,0,W,Hh);
    cloud(shape(A),shape(B),e,i===0&&e===0?ease(-.12,.5,t):1);
    if(i===0){const out=1-ease(0,.35,e),lev=mix(.97,.09,ease(.5,.84,t));
      coffee(lev,ease(.49,.53,t)*out,ease(.82,.96,t));pour(ease(.47,.5,t)*(1-ease(.82,.85,t))*out,lev,now);steam(ease(.88,1,t)*out,now)}
    const back=A==='cup'&&i?1:B==='cup'&&i?ease(.7,1,e):0;if(back){coffee(.09,back,1);steam(back,now)}
    const n=Math.min(5,Math.floor(t*6));li.forEach((x,k)=>x.classList.toggle('is-on',flow||k===n));
    let on=null;for(const l of links)if(l.el.getBoundingClientRect().top<innerHeight/2)on=l;
    for(const l of links)l===on&&!(beats[beats.length-1].el.getBoundingClientRect().top<innerHeight/2)?l.a.setAttribute('aria-current','true'):l.a.removeAttribute('aria-current');
  }
  function size(){
    const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;Hh=cv.clientHeight;cv.width=W*d;cv.height=Hh*d;g.setTransform(d,0,0,d,0,0);
    // Un texte fixe plus haut que l'écran serait inatteignable : dans ce cas on repasse dans le flux
    const root=document.documentElement;root.classList.remove('flow');fit();
    flow=still||texts.some(({el})=>{const v=el.parentElement.getBoundingClientRect(),b=el.getBoundingClientRect();return b.top<v.top-1||b.bottom>v.bottom+1});
    if(flow){root.classList.add('flow');for(const x of [...texts.map(t=>t.el),foot])x.style.opacity=x.style.pointerEvents='';fit()}
    frame(performance.now());
  }
  function fit(){
    // La zone libre du premier écran sert de cadre à toutes les formes
    const a=art.getBoundingClientRect(),v=art.parentElement.getBoundingClientRect(),h=Math.min(a.height,innerHeight-TOP_BAR-24),top=TOP_BAR+Math.min(a.top-v.top,24);
    S=Math.min(a.width/3.9,h/3.3);CX=a.left+a.width/2;CY=top+h/2;
    document.documentElement.style.setProperty('--art',top+h+12+'px');
  }
  new ResizeObserver(size).observe(art);addEventListener('resize',size);document.fonts.ready.then(size);
  new MutationObserver(size).observe(document.documentElement,{attributeFilter:['lang']});
  if(still)addEventListener('scroll',()=>frame(0),{passive:true});
  else (function tick(ms){frame(ms||0);requestAnimationFrame(tick)})();
})()
