(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const ve=(s,t,e,n)=>Math.hypot(e-s,n-t),Me=(s,t,e,n)=>{const i=e-s,r=n-t;return i*i+r*r},Ae=(s,t,e)=>s<t?t:s>e?e:s,ml=(s,t,e)=>s+(t-s)*e,dd=(s,t)=>{let e=(t-s)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},Pr=(s,t,e)=>{const n=dd(s,t);return s+Ae(n,-e,e)};class Fo{s;constructor(t){this.s=t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+this.next()*(e-t)}int(t,e){return Math.floor(this.range(t,e))}pick(t){return t[this.int(0,t.length)]}get state(){return this.s}set state(t){this.s=t>>>0}}const In=30,na=1e3/In,ud=In,jc=20,th=12,gl=300,Oa=20,ui=340,fi=1e3,Lr=60,fd=.72,pd=.2,md=.05,gd=.28,xd=9,_d=.7,vd=1.1,Md=In*6,yd=.24,$r=5.6,xl=.17,Sd=.96,Ed=.42,eh=2.4,_l=.34,bd=.84,Ri=14,Ir=62,wd=26,Td=1.5,Ad=.6,Jn=16,Rd=14,Dr=5,Ci=36,nh=s=>Math.round(12+s*.28),Cd=15,Pd=11,Ld=7,Id=5,ih=150,An=18,Ba=46,vl=3e3,sh=In*60*8,Dd=10,Ud=5,Ml=500,Nd=34,Fd=52,Od=1.4,Ur=100,Bd=.35,ka=70,kd=.5,Hd=.35,yl=.55,se={INFANTRY:{id:"INFANTRY",name:"Infantry",cost:60,hp:55,speed:.66,sight:130,range:62,damage:4,cooldown:14,radius:7,canHitGround:!0,canHitAir:!0,canCapture:!0,isSupport:!1,amphibious:!1,ammo:120,blurb:"The only unit that can take an outpost. Everything else is escort."},BIKE:{id:"BIKE",name:"Recon Bike",cost:80,hp:45,speed:1.45,sight:210,range:70,damage:5,cooldown:9,radius:7,canHitGround:!0,canHitAir:!1,canCapture:!1,isSupport:!1,amphibious:!1,ammo:140,blurb:"Fast eyes. Screens your flank and finds the push before it lands."},ARMOR:{id:"ARMOR",name:"Armored Car",cost:130,hp:130,speed:.86,sight:150,range:88,damage:11,cooldown:12,radius:10,canHitGround:!0,canHitAir:!0,canCapture:!1,isSupport:!1,amphibious:!1,ammo:110,blurb:"The honest middle: shoots both layers, dies to anything specialised."},TANK:{id:"TANK",name:"Main Tank",cost:220,hp:300,speed:.62,sight:160,range:108,damage:30,cooldown:22,radius:12,canHitGround:!0,canHitAir:!1,canCapture:!1,isSupport:!1,amphibious:!1,ammo:70,blurb:"Breaks lines and cracks HQs. Utterly blind to the sky."},AA:{id:"AA",name:"Flak Track",cost:150,hp:110,speed:.84,sight:200,range:165,damage:17,cooldown:8,radius:10,canHitGround:!1,canHitAir:!0,canCapture:!1,isSupport:!1,amphibious:!1,ammo:130,blurb:"Denies airspace. Park it where the enemy mech has to fly."},ARTILLERY:{id:"ARTILLERY",name:"Rocket Battery",cost:260,hp:90,speed:.48,sight:120,range:250,damage:44,cooldown:46,radius:11,canHitGround:!0,canHitAir:!1,canCapture:!1,isSupport:!1,amphibious:!1,ammo:40,blurb:"Outranges every base defence. Helpless the moment it is reached."},SUPPLY:{id:"SUPPLY",name:"Supply Truck",cost:110,hp:80,speed:.92,sight:170,range:0,damage:0,cooldown:0,radius:10,canHitGround:!1,canHitAir:!1,canCapture:!1,isSupport:!0,amphibious:!1,ammo:1/0,blurb:"Rearms and patches the front so your mech never has to fly back."}},ns=["INFANTRY","BIKE","ARMOR","TANK","AA","ARTILLERY","SUPPLY"],Vs=[{id:"CAPTURE",name:"Take Outpost",short:"TAKE",blurb:"Advance on the nearest outpost you do not own."},{id:"ASSAULT",name:"Assault HQ",short:"PUSH",blurb:"Drive for the enemy HQ and kill what blocks it."},{id:"HUNT",name:"Search & Kill",short:"HUNT",blurb:"Chase the nearest enemy anywhere on the map."},{id:"GUARD",name:"Guard Area",short:"GRD",blurb:"Fight within a short radius of where you are dropped."},{id:"HOLD",name:"Hold Position",short:"HOLD",blurb:"Never move. Shoot whatever comes into range."},{id:"DEFEND_HQ",name:"Defend Home",short:"HOME",blurb:"Fall back and hold your own HQ."},{id:"ESCORT",name:"Escort Mech",short:"ESC",blurb:"Follow your mech and cover it."},{id:"SUPPORT",name:"Resupply",short:"SUP",blurb:"Seek out hurt or dry friendlies and service them."}],zd=190,vr={0:1,1:.55,2:0},Mr=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[1,-1,1.4142],[-1,1,1.4142],[-1,-1,1.4142]];function rh(s,t,e){const{w:n,h:i,terrain:r}=s,a=new Float32Array(n*i).fill(1/0),o=Math.max(0,Math.min(n-1,Math.floor(t/s.tile))),l=Math.max(0,Math.min(i-1,Math.floor(e/s.tile))),c=[l*n+o];a[l*n+o]=0;let d=0;for(;d<c.length;){const u=c[d++],h=u%n,p=u/n|0,f=a[u];for(const[_,g,x]of Mr){const v=h+_,w=p+g;if(v<0||w<0||v>=n||w>=i)continue;const b=r[w*n+v],T=vr[b];if(T<=0||_!==0&&g!==0&&(vr[r[p*n+v]]<=0||vr[r[w*n+h]]<=0))continue;const M=f+x/T,m=w*n+v;M<a[m]-1e-6&&(a[m]=M,c.push(m))}}return{w:n,h:i,cost:a}}function Gd(s,t,e,n){const{w:i,h:r,cost:a}=s,o=Math.max(0,Math.min(i-1,Math.floor(e/t.tile))),l=Math.max(0,Math.min(r-1,Math.floor(n/t.tile))),c=(b,T)=>b<0||T<0||b>=i||T>=r?1/0:a[T*i+b],d=c(o,l);if(!isFinite(d))return null;if(Mr.some(([b,T])=>!isFinite(c(o+b,l+T)))){let b=0,T=0,M=d-1e-6,m=1/0;for(const[y,P]of Mr){const R=c(o+y,l+P);if(!isFinite(R)||R>M+1e-6||y&&P&&!(isFinite(c(o+y,l))&&isFinite(c(o,l+P))))continue;const I=(o+y+.5)*t.tile-e,N=(l+P+.5)*t.tile-n,D=Math.hypot(I,N);(R<M-1e-6||D<m)&&(M=Math.min(R,M),m=D,b=I/D,T=N/D)}if(m<1/0)return{x:b,y:T}}const u=(b,T)=>{const M=c(b,T);return isFinite(M)?M:d+1},h=u(o+1,l)-u(o-1,l),p=u(o,l+1)-u(o,l-1),f=Math.hypot(h,p);if(f>1e-6)return{x:-h/f,y:-p/f};let _=d,g=0,x=0,v=0;for(const[b,T]of Mr){const M=u(o+b,l+T);M<_-1e-6?(_=M,g=b,x=T,v=1):Math.abs(M-_)<=1e-6&&M<d-1e-6&&(g+=b,x+=T,v++)}if(v===0)return null;const w=Math.hypot(g,x);return w<1e-6?null:{x:g/w,y:x/w}}const Ke=57,mn=35,Ha=48;function Vd(s,t,e,n){const i=new Float32Array(t*e);let r=1,a=4,o=0;for(let l=0;l<n;l++){const c=a+1,d=Math.max(2,Math.round(a*e/t)+1),u=new Float32Array(c*d);for(let h=0;h<u.length;h++)u[h]=s.next();for(let h=0;h<e;h++)for(let p=0;p<t;p++){const f=p/t*(c-1),_=h/e*(d-1),g=Math.floor(f),x=Math.floor(_),v=Math.min(c-1,g+1),w=Math.min(d-1,x+1),b=f-g,T=_-x,M=b*b*(3-2*b),m=T*T*(3-2*T),y=u[x*c+g],P=u[x*c+v],R=u[w*c+g],I=u[w*c+v],N=y+(P-y)*M,D=R+(I-R)*M;i[h*t+p]+=(N+(D-N)*m)*r}o+=r,r*=.5,a*=2}for(let l=0;l<i.length;l++)i[l]/=o;return i}const Wd=[[11,8],[11,26],[18,17],[23,5],[23,29]],Sl=[4,17],ah=[28,17],za=(s,t)=>[Ke-1-s,mn-1-t],Ai=(s,t)=>({x:(s+.5)*Ha,y:(t+.5)*Ha});function Xd(s){const t=new Fo(s^2654435769),e=Vd(t,Ke,mn,4),n=new Uint8Array(Ke*mn),i=Math.ceil(Ke/2);for(let l=0;l<mn;l++)for(let c=0;c<i;c++){const d=e[l*Ke+c],u=Math.min(c,l,mn-1-l)/6,h=d-Math.max(0,1-u)*.25;n[l*Ke+c]=h>.66?2:h>.52?1:0}const r=i-1,a=(mn-1)/2;for(let l=Math.ceil(a);l<mn;l++)n[l*Ke+r]=n[(mn-1-l)*Ke+r];for(let l=0;l<mn;l++)for(let c=i;c<Ke;c++)n[l*Ke+c]=n[(mn-1-l)*Ke+(Ke-1-c)];const o={w:Ke,h:mn,tile:Ha,terrain:n};for(const l of Oo())Yd(o,l.x,l.y,l.isHQ?2.6:1.9);return qd(o),o}function qd(s){const[t,e]=ah;for(const n of Oo()){const i=Math.floor(n.x/s.tile),r=Math.floor(n.y/s.tile);if(isFinite(rh(s,Ai(t,e).x,Ai(t,e).y).cost[r*s.w+i]))continue;const a=Math.max(Math.abs(t-i),Math.abs(e-r));for(let o=0;o<=a;o++){const l=Math.round(i+(t-i)*o/a),c=Math.round(r+(e-r)*o/a);for(const[d,u]of[[0,0],[1,0],[0,1],[1,1]]){const h=Math.min(s.w-1,l+d),p=Math.min(s.h-1,c+u),[f,_]=za(h,p);s.terrain[p*s.w+h]===2&&(s.terrain[p*s.w+h]=1),s.terrain[_*s.w+f]===2&&(s.terrain[_*s.w+f]=1)}}}}function Yd(s,t,e,n){const i=t/s.tile,r=e/s.tile,a=Math.ceil(n);for(let o=Math.floor(r-a);o<=r+a;o++)for(let l=Math.floor(i-a);l<=i+a;l++)l<0||o<0||l>=s.w||o>=s.h||ve(l+.5,o+.5,i,r)<=n&&(s.terrain[o*s.w+l]=0)}function Oo(){const s=za(...Sl),t=[{...Ai(...Sl),owner:0,isHQ:!0},{...Ai(...s),owner:1,isHQ:!0},{...Ai(...ah),owner:-1,isHQ:!1}];for(const[e,n]of Wd)t.push({...Ai(e,n),owner:-1,isHQ:!1}),t.push({...Ai(...za(e,n)),owner:-1,isHQ:!1});return t}function El(s,t,e,n){return{owner:s,x:t,y:e,vx:0,vy:0,facing:n,mode:"WALKER",morph:0,hp:ui,fuel:fi,ammo:Lr,cooldown:0,carryingUnitId:-1,lockId:-1,downTimer:0,alive:!0}}function Kd(s){const t=Xd(s),e=Oo().map((r,a)=>({id:a,x:r.x,y:r.y,owner:r.owner,isHQ:r.isHQ,hp:r.isHQ?vl:Ml,maxHp:r.isHQ?vl:Ml,capture:r.owner===0?100:r.owner===1?-100:0,radius:r.isHQ?Fd:Nd})),n=e[0],i=e[1];return{tick:0,seed:s,rngState:s>>>0,map:t,bases:e,units:[],mechs:[El(0,n.x+22,n.y,0),El(1,i.x-22,i.y,Math.PI)],projectiles:[],effects:[],players:[{id:0,money:gl,queue:[],spent:0,unitsBuilt:0,unitsLost:0,kills:0},{id:1,money:gl,queue:[],spent:0,unitsBuilt:0,unitsLost:0,kills:0}],nextEntityId:1,winner:null,events:[]}}const Fs=s=>s.w*s.tile,Os=s=>s.h*s.tile;function pi(s,t,e){const n=Math.floor(t/s.tile),i=Math.floor(e/s.tile);return n<0||i<0||n>=s.w||i>=s.h?2:s.terrain[i*s.w+n]}const cs=-2;function $d(s){return{fields:s.bases.map(t=>rh(s.map,t.x,t.y))}}const Dn=s=>s===0?1:0,Jr=s=>s==="JET";function bl(s,t,e){if(s.events.length=0,s.winner!==null){Rl(s);return}const n=new Fo(s.rngState);s.tick++;const i=[null,null];for(const o of t)switch(o.c){case"INPUT":i[o.p]=o.in;break;case"BUY":Zd(s,o.p,o.unit,o.order);break;case"ORDER":Qd(s,o.p,o.order);break}const r=s.tick&1?1:0,a=r===0?1:0;if(Tl(s,r,i[r],n),Tl(s,a,i[a],n),s.tick&1)for(let o=s.units.length-1;o>=0;o--)Al(s,s.units[o],e,n);else for(let o=0;o<s.units.length;o++)Al(s,s.units[o],e,n);lu(s,n),wl(s,r),wl(s,a),du(s),uu(s),hu(s),Rl(s),pu(s),mu(s),s.rngState=n.state}function Jd(s,t){const e=s.mechs[t];for(const n of s.bases)if(n.owner===t&&ve(e.x,e.y,n.x,n.y)<=n.radius+An)return n;return null}function hs(s,t){let e=s.players[t].queue.length;for(const n of s.units)n.owner===t&&e++;return e}function Zd(s,t,e,n){const i=se[e],r=s.players[t];if(r.money<i.cost||r.queue.length>=Dr||hs(s,t)>=Ci){s.events.push({t:"denied",owner:t});return}r.money-=i.cost,r.spent+=i.cost,r.queue.push({unit:e,order:n,left:nh(i.cost)}),s.events.push({t:"build",owner:t})}function wl(s,t){const e=s.players[t],n=e.queue[0];if(!n||--n.left>0)return;e.queue.shift();const i=s.mechs[t],r=li(s,i.x,i.y,p=>p.owner===t);if(r<0)return;const a=s.bases[r],o=se[n.unit];e.unitsBuilt++;const l=s.nextEntityId++,c=(e.unitsBuilt*2.39996+(t===0?0:Math.PI))%(Math.PI*2),d=a.radius*.8,u=a.x+Math.cos(c)*d,h=a.y+Math.sin(c)*d;s.units.push({id:l,type:n.unit,owner:t,x:a.x,y:a.y,vx:(u-a.x)/Jn,vy:(h-a.y)/Jn,facing:t===0?0:Math.PI,hp:o.hp,ammo:o.ammo,cooldown:0,order:n.order,anchorX:u,anchorY:h,targetId:-1,targetBaseId:-1,fireBaseId:-1,carried:!1,airborne:Jn,repathIn:0,wanderSeed:l*37}),s.events.push({t:"launch",owner:t,x:a.x,y:a.y,unit:n.unit})}function Qd(s,t,e){const n=s.mechs[t];if(n.carryingUnitId<0){s.events.push({t:"denied",owner:t});return}const i=s.units.find(r=>r.id===n.carryingUnitId);if(i&&i.order!==e){if(s.players[t].money<Oa){s.events.push({t:"denied",owner:t});return}s.players[t].money-=Oa,i.order=e,i.targetId=-1,i.targetBaseId=-1,i.fireBaseId=-1}}function Tl(s,t,e,n){const i=s.mechs[t];if(!i.alive){if(i.downTimer--,i.downTimer<=0){const M=s.bases.find(m=>m.isHQ&&m.owner===t);i.alive=!0,i.hp=ui,i.fuel=fi,i.ammo=Lr,i.mode="WALKER",i.morph=0,i.vx=i.vy=0,i.x=M?M.x+(t===0?22:-22):i.x,i.y=M?M.y:i.y}return}const r=e??{mx:0,my:0,fire:!1,transform:!1,grab:!1};r.transform&&i.morph<=0&&(i.morph=Ri,s.events.push({t:"morph",owner:t,x:i.x,y:i.y,toJet:i.mode!=="JET"})),i.morph>0&&(i.morph--,i.morph===Math.floor(Ri/2)&&(i.mode=i.mode==="JET"?"WALKER":"JET"),i.morph===0&&i.mode==="WALKER"&&jd(s,t));const a=i.morph>0,o=i.mode==="JET",l=i.fuel<=0,c=(o?yd:Ed)*(l?.35:1)*(a?.7:1),d=(o?$r:eh)*(l?.45:1),u=Math.hypot(r.mx,r.my);if(u>.05){const M=r.mx/u,m=r.my/u,y=Math.min(1,u);i.vx+=M*c*y,i.vy+=m*c*y;const P=o?xl:_l;(!r.fire||i.lockId===-1)&&(i.facing=Pr(i.facing,Math.atan2(m,M),P))}i.lockId=-1;const h=oh(s,t);if(h&&(i.lockId=h.id,r.fire)){const M=ve(i.x,i.y,h.x,h.y)/(o?11:9),m=Math.atan2(h.y+h.vy*M-i.y,h.x+h.vx*M-i.x);i.facing=Pr(i.facing,m,o?xl:_l)}const p=o?Sd:bd;i.vx*=p,i.vy*=p;const f=Math.hypot(i.vx,i.vy);f>d&&(i.vx=i.vx/f*d,i.vy=i.vy/f*d);let _=i.x+i.vx,g=i.y+i.vy;o||(pi(s.map,_,i.y)===2&&(_=i.x,i.vx*=-.2),pi(s.map,i.x,g)===2&&(g=i.y,i.vy*=-.2));const x=Fs(s.map),v=Os(s.map);i.x=Ae(_,An,x-An),i.y=Ae(g,An,v-An);const w=u>.05;let b=o?fd:w?pd:md;if(i.carryingUnitId>=0&&(b+=gd),i.fuel=Math.max(0,i.fuel-b),Jd(s,t)&&!o&&(i.fuel=Math.min(fi,i.fuel+xd),i.ammo=Math.min(Lr,i.ammo+_d),i.hp=Math.min(ui,i.hp+vd)),r.grab)if(i.carryingUnitId>=0){const M=s.units.find(m=>m.id===i.carryingUnitId);if(M){const m=lh(s,i.x,i.y,i.vx,i.vy);m?(M.carried=!1,M.airborne=Jn,M.x=i.x,M.y=i.y,M.vx=(m.x-i.x)/Jn,M.vy=(m.y-i.y)/Jn,M.anchorX=m.x,M.anchorY=m.y,M.targetId=-1,M.targetBaseId=-1,M.fireBaseId=-1,i.carryingUnitId=-1,s.events.push({t:"drop",x:i.x,y:i.y}),is(s,i.x,i.y,"PICKUP",12,1)):s.events.push({t:"denied",owner:t})}else i.carryingUnitId=-1}else{let M=null,m=Ba*Ba;for(const y of s.units){if(y.owner!==t||y.carried||y.airborne>0)continue;const P=Me(i.x,i.y,y.x,y.y);P<m&&(m=P,M=y)}M&&(M.carried=!0,i.carryingUnitId=M.id,s.events.push({t:"pickup",x:i.x,y:i.y}),is(s,i.x,i.y,"PICKUP",12,1))}if(i.carryingUnitId>=0){const M=s.units.find(m=>m.id===i.carryingUnitId);!M||M.hp<=0?i.carryingUnitId=-1:(M.x=i.x,M.y=i.y,M.vx=i.vx,M.vy=i.vy)}if(i.cooldown>0&&i.cooldown--,r.fire&&i.cooldown<=0&&i.ammo>0&&!a){i.cooldown=o?Id:Ld,i.ammo--;const M=(n.next()-.5)*(o?.05:.03),m=i.facing+M,y=o?11:9;ch(s,{owner:t,x:i.x+Math.cos(m)*(An+4),y:i.y+Math.sin(m)*(An+4),vx:Math.cos(m)*y+i.vx*.4,vy:Math.sin(m)*y+i.vy*.4,life:Math.round(ih/y),damage:o?Pd:Cd,hitsAir:!0,hitsGround:!o,kind:o?"BEAM":"BULLET",targetId:-1}),s.events.push({t:"shot",kind:o?"BEAM":"BULLET",x:i.x,y:i.y})}}function oh(s,t){const e=s.mechs[t],n=e.mode==="JET",i=n?Ad:Td;let r=null,a=1/0;const o=(c,d,u,h,p)=>{const f=ve(e.x,e.y,d,u);if(f>ih)return;let _=(Math.atan2(u-e.y,d-e.x)-e.facing)%(Math.PI*2);if(_>Math.PI&&(_-=Math.PI*2),_<-Math.PI&&(_+=Math.PI*2),Math.abs(_)>i)return;const g=f+Math.abs(_)*60;g<a&&(a=g,r={id:c,x:d,y:u,vx:h,vy:p})};if(!n)for(const c of s.units)c.owner===t||c.carried||c.airborne>0||c.hp<=0||o(c.id,c.x,c.y,0,0);const l=s.mechs[Dn(t)];return l.alive&&(!n||Jr(l.mode))&&o(cs,l.x,l.y,l.vx,l.vy),r}function jd(s,t){const e=s.mechs[t];for(const n of s.units)n.owner===t||n.carried||n.airborne>0||n.hp<=0||Me(e.x,e.y,n.x,n.y)>Ir*Ir||hh(s,n,wd,t);s.events.push({t:"slam",owner:t,x:e.x,y:e.y})}function lh(s,t,e,n,i){const r=Fs(s.map),a=Os(s.map);for(let o=4;o>=0;o--){const l=o/4*Rd,c=Ae(t+n*l,6,r-6),d=Ae(e+i*l,6,a-6);if(pi(s.map,c,d)!==2)return{x:c,y:d}}return null}function Al(s,t,e,n){if(t.carried||t.hp<=0)return;if(t.airborne>0){t.x+=t.vx,t.y+=t.vy,--t.airborne===0&&(t.x=t.anchorX,t.y=t.anchorY,t.vx=t.vy=0,s.events.push({t:"touchdown",x:t.x,y:t.y}));return}const i=se[t.type];Dn(t.owner),t.cooldown>0&&t.cooldown--,t.repathIn>0?t.repathIn--:(t.repathIn=8+t.wanderSeed%5,au(s,t,i.canHitGround,i.canHitAir)),i.isSupport&&ru(s,t);const r=nu(s,t,e);if(r){const a=pi(s.map,t.x,t.y),o=i.speed*(vr[a]||1);tu(s,t,r.dx,r.dy,o)}eu(s,t),ou(s,t,n);for(const a of s.bases)if(a.owner===t.owner&&Me(t.x,t.y,a.x,a.y)<(a.radius+14)**2){t.hp=Math.min(i.hp,t.hp+Bd),t.ammo<i.ammo&&(t.ammo=Math.min(i.ammo,t.ammo+.4));break}}function tu(s,t,e,n,i){if(i<=0)return;const r=Math.hypot(e,n);if(r<1e-4)return;const a=e/r*i,o=n/r*i;t.facing=Pr(t.facing,Math.atan2(o,a),.22);let l=t.x+a,c=t.y+o;pi(s.map,l,t.y)===2&&(l=t.x),pi(s.map,t.x,c)===2&&(c=t.y);const d=Fs(s.map),u=Os(s.map);t.x=Ae(l,4,d-4),t.y=Ae(c,4,u-4),t.vx=a,t.vy=o}function eu(s,t){const e=se[t.type].radius*2;let n=0,i=0;for(const o of s.units){if(o===t||o.carried||o.airborne>0||o.hp<=0)continue;const l=Me(t.x,t.y,o.x,o.y);if(l>e*e||l<1e-6)continue;const c=Math.sqrt(l);n+=(t.x-o.x)/c*(e-c),i+=(t.y-o.y)/c*(e-c)}if(n===0&&i===0)return;const r=t.x+n*yl*.1,a=t.y+i*yl*.1;pi(s.map,r,t.y)!==2&&(t.x=r),pi(s.map,t.x,a)!==2&&(t.y=a)}function ms(s,t,e,n){const i=s.bases[n];if(!i||Me(t.x,t.y,i.x,i.y)<(i.radius*.6)**2)return null;const r=Gd(e.fields[n],s.map,t.x,t.y);return r?{dx:r.x,dy:r.y}:{dx:i.x-t.x,dy:i.y-t.y}}function nu(s,t,e){const n=se[t.type],i=Dn(t.owner);if(t.targetId>=0||t.targetId===cs){const r=Ga(s,t);if(r){if(ve(t.x,t.y,r.x,r.y)<=n.range*.85)return null;if(t.order!=="HOLD")return{dx:r.x-t.x,dy:r.y-t.y}}}switch(t.order){case"HOLD":return null;case"GUARD":return ve(t.x,t.y,t.anchorX,t.anchorY)>zd?{dx:t.anchorX-t.x,dy:t.anchorY-t.y}:null;case"CAPTURE":return(t.targetBaseId<0||s.bases[t.targetBaseId]?.owner===t.owner)&&(t.targetBaseId=li(s,t.x,t.y,r=>!r.isHQ&&r.owner!==t.owner),t.targetBaseId<0&&(t.targetBaseId=li(s,t.x,t.y,r=>r.isHQ&&r.owner===i))),t.targetBaseId>=0?ms(s,t,e,t.targetBaseId):null;case"ASSAULT":return(t.targetBaseId<0||!s.bases[t.targetBaseId]?.isHQ)&&(t.targetBaseId=li(s,t.x,t.y,r=>r.isHQ&&r.owner===i)),t.targetBaseId>=0?ms(s,t,e,t.targetBaseId):null;case"DEFEND_HQ":{const r=li(s,t.x,t.y,o=>o.isHQ&&o.owner===t.owner);if(r<0)return null;const a=s.bases[r];return Me(t.x,t.y,a.x,a.y)<(a.radius+90)**2?null:ms(s,t,e,r)}case"HUNT":{const r=Ga(s,t);if(r)return{dx:r.x-t.x,dy:r.y-t.y};const a=iu(s,t);if(a)return{dx:a.x-t.x,dy:a.y-t.y};const o=li(s,t.x,t.y,l=>l.isHQ&&l.owner===i);return o>=0?ms(s,t,e,o):null}case"ESCORT":{const r=s.mechs[t.owner];return!r.alive||ve(t.x,t.y,r.x,r.y)<70?null:{dx:r.x-t.x,dy:r.y-t.y}}case"SUPPORT":{const r=su(s,t);if(!r){const a=li(s,t.x,t.y,o=>o.isHQ&&o.owner===t.owner);return a>=0?ms(s,t,e,a):null}return Me(t.x,t.y,r.x,r.y)<(ka*.6)**2?null:{dx:r.x-t.x,dy:r.y-t.y}}}}function li(s,t,e,n){let i=-1,r=1/0;for(const a of s.bases){if(!n(a))continue;const o=Me(t,e,a.x,a.y);o<r&&(r=o,i=a.id)}return i}function iu(s,t){const e=Dn(t.owner);let n=null,i=1/0;for(const r of s.units){if(r.owner!==e||r.carried||r.airborne>0||r.hp<=0)continue;const a=Me(t.x,t.y,r.x,r.y);a<i&&(i=a,n=r)}return n}function su(s,t){let e=null,n=1/0;for(const i of s.units){if(i.owner!==t.owner||i===t||i.carried||i.airborne>0||i.hp<=0)continue;const r=se[i.type],a=i.hp<r.hp*.9,o=isFinite(r.ammo)&&i.ammo<r.ammo*.5;if(!a&&!o)continue;const l=Me(t.x,t.y,i.x,i.y);l<n&&(n=l,e=i)}return e}function ru(s,t){for(const e of s.units){if(e.owner!==t.owner||e===t||e.carried||e.airborne>0||e.hp<=0||Me(t.x,t.y,e.x,e.y)>ka*ka)continue;const n=se[e.type];e.hp<n.hp&&(e.hp=Math.min(n.hp,e.hp+kd),s.tick%20===0&&is(s,e.x,e.y,"REPAIR",14,.7)),isFinite(n.ammo)&&e.ammo<n.ammo&&(e.ammo=Math.min(n.ammo,e.ammo+Hd))}}function au(s,t,e,n){const i=se[t.type];if(i.range<=0){t.targetId=-1;return}const r=Dn(t.owner),a=i.sight;let o=-1,l=a*a;for(const d of s.units){if(d.owner!==r||d.carried||d.airborne>0||d.hp<=0||!e)continue;const u=Me(t.x,t.y,d.x,d.y);u<l&&(l=u,o=d.id)}const c=s.mechs[r];if(c.alive){const d=Jr(c.mode);if(d&&n||!d&&e){const u=Me(t.x,t.y,c.x,c.y);u<l*1.35&&(l=u,o=cs)}}t.targetId=o,o===-1&&e?t.fireBaseId=t.fireBaseId>=0&&s.bases[t.fireBaseId].owner===r?t.fireBaseId:li(s,t.x,t.y,d=>d.owner===r):t.fireBaseId=-1}function Ga(s,t){if(t.targetId===cs){const e=s.mechs[Dn(t.owner)];return e.alive?e:null}if(t.targetId>=0){const e=s.units.find(n=>n.id===t.targetId);if(e&&e.hp>0&&!e.carried&&e.airborne<=0)return e;t.targetId=-1}return null}function ou(s,t,e){const n=se[t.type];if(n.range<=0||t.cooldown>0||t.ammo<=0)return;let i,r,a=!1;const o=Ga(s,t);if(o)i=o.x,r=o.y,t.targetId===cs&&(a=Jr(s.mechs[Dn(t.owner)].mode));else if(t.fireBaseId>=0&&s.bases[t.fireBaseId].owner===Dn(t.owner)){const _=s.bases[t.fireBaseId];i=_.x,r=_.y}else return;if(a&&!n.canHitAir||!a&&!n.canHitGround)return;const l=ve(t.x,t.y,i,r);if(l>n.range)return;t.cooldown=n.cooldown,t.ammo--;const c=t.type==="ARTILLERY"?"MISSILE":t.type==="TANK"?"SHELL":t.type==="AA"?"MISSILE":"BULLET",d=c==="MISSILE"?6.5:c==="SHELL"?8:7,u=l/d,h=i+(o?o.vx??0:0)*u,p=r+(o?o.vy??0:0)*u,f=Math.atan2(p-t.y,h-t.x)+(e.next()-.5)*.05;t.facing=f,ch(s,{owner:t.owner,x:t.x+Math.cos(f)*(n.radius+3),y:t.y+Math.sin(f)*(n.radius+3),vx:Math.cos(f)*d,vy:Math.sin(f)*d,life:Math.ceil(n.range/d)+6,damage:n.damage,hitsAir:n.canHitAir,hitsGround:n.canHitGround,kind:c,targetId:c==="MISSILE"?t.targetId:-1}),s.events.push({t:"shot",kind:c,x:t.x,y:t.y})}function ch(s,t){s.projectiles.push({id:s.nextEntityId++,...t})}function lu(s,t){const e=[];for(const n of s.projectiles){if(n.life--,n.life<=0)continue;if(n.kind==="MISSILE"&&n.targetId!==-1){const a=s.mechs[Dn(n.owner)],o=n.targetId===cs?a.alive?a:null:s.units.find(l=>l.id===n.targetId&&l.hp>0)??null;if(o){const l=Math.hypot(n.vx,n.vy),c=Math.atan2(o.y-n.y,o.x-n.x),d=Pr(Math.atan2(n.vy,n.vx),c,.14);n.vx=Math.cos(d)*l,n.vy=Math.sin(d)*l}}n.x+=n.vx,n.y+=n.vy;const i=Fs(s.map),r=Os(s.map);n.x<0||n.y<0||n.x>i||n.y>r||cu(s,n,t)||e.push(n)}s.projectiles=e}function cu(s,t,e){const n=Dn(t.owner);if(t.hitsGround)for(const r of s.units){if(r.owner!==n||r.carried||r.airborne>0||r.hp<=0)continue;const a=se[r.type].radius+3;if(!(Me(t.x,t.y,r.x,r.y)>a*a))return hh(s,r,t.damage,t.owner),yr(s,t.x,t.y,t.damage>25),!0}const i=s.mechs[n];if(i.alive){const r=Jr(i.mode);if(r&&t.hitsAir||!r&&t.hitsGround){const a=An+4;if(Me(t.x,t.y,i.x,i.y)<=a*a){if(i.hp-=t.damage,yr(s,t.x,t.y,!0),i.hp<=0){if(i.alive=!1,i.downTimer=Md,i.carryingUnitId>=0){const o=s.units.find(l=>l.id===i.carryingUnitId);o&&(lh(s,o.x,o.y,0,0)||(o.hp=0),o.carried=!1,o.vx=o.vy=0,o.airborne=Jn,o.anchorX=o.x,o.anchorY=o.y),i.carryingUnitId=-1}s.players[t.owner].kills++;for(let o=0;o<6;o++)is(s,i.x+(e.next()-.5)*30,i.y+(e.next()-.5)*30,"EXPLOSION",26,1.6);s.events.push({t:"explode",x:i.x,y:i.y,big:!0})}return!0}}}if(t.hitsGround){for(const r of s.bases)if(r.owner===n&&!(Me(t.x,t.y,r.x,r.y)>r.radius*r.radius))return r.hp=Math.max(0,r.hp-t.damage),yr(s,t.x,t.y,!0),r.isHQ&&s.events.push({t:"hqhit",owner:r.owner}),r.hp<=0&&!r.isHQ&&(r.owner=-1,r.capture=0,r.hp=r.maxHp*.4),!0}return!1}function hh(s,t,e,n){t.hp-=e,t.hp<=0&&(s.players[n].kills++,s.players[t.owner].unitsLost++,yr(s,t.x,t.y,!0))}function hu(s){if(s.units.some(t=>t.hp<=0)){for(const t of s.mechs)if(t.carryingUnitId>=0){const e=s.units.find(n=>n.id===t.carryingUnitId);(!e||e.hp<=0)&&(t.carryingUnitId=-1)}s.units=s.units.filter(t=>t.hp>0)}}function du(s){for(const t of s.bases){if(t.isHQ)continue;let e=0,n=0;for(const a of s.units)a.carried||a.airborne>0||a.hp<=0||se[a.type].canCapture&&(Me(a.x,a.y,t.x,t.y)>(t.radius+22)**2||(a.owner===0?e++:n++));if(e===n)continue;const i=(e>n?1:-1)*Od*Math.min(3,Math.abs(e-n));t.capture=Ae(t.capture+i,-100,Ur);const r=t.capture>=Ur?0:t.capture<=-100?1:t.owner;if(r!==t.owner){const a=t.owner!==-1;t.owner=r,r!==-1&&(t.hp=Math.max(t.hp,t.maxHp*.6),s.events.push({t:"capture",x:t.x,y:t.y,owner:r}),is(s,t.x,t.y,"CAPTURE",40,2)),a&&(t.capture=0)}t.owner!==-1&&t.hp<t.maxHp&&(t.hp=Math.min(t.maxHp,t.hp+.3))}}function uu(s){if(s.tick%ud===0)for(const t of[0,1]){let e=0;for(const n of s.bases)n.owner===t&&(e+=n.isHQ?jc:th);s.players[t].money+=e}}function fu(s,t){let e=0;for(const n of s.bases)n.owner===t&&(e+=n.isHQ?jc:th);return e}function pu(s){if(s.tick<sh||s.tick%In!==0)return;const t=[0,0];for(const e of s.bases)!e.isHQ&&e.owner!==-1&&t[e.owner]++;for(const e of s.bases){if(!e.isHQ||e.owner===-1)continue;const n=Math.max(0,t[1-e.owner]-t[e.owner]);e.hp-=Dd+Ud*n}}function mu(s){const t=s.bases.find(r=>r.isHQ&&r.owner===0),e=s.bases.find(r=>r.isHQ&&r.owner===1),n=!t||t.hp<=0,i=!e||e.hp<=0;if(n&&i){const r=s.players[0].kills-s.players[1].kills;s.winner=r>0?0:r<0?1:-1}else i?s.winner=0:n&&(s.winner=1);s.winner!==null&&s.events.push({t:"win",owner:s.winner})}function is(s,t,e,n,i,r){s.effects.length>220||s.effects.push({id:s.nextEntityId++,x:t,y:e,kind:n,age:0,life:i,scale:r})}function yr(s,t,e,n){is(s,t,e,n?"EXPLOSION":"SPARK",n?18:9,n?1:.6),s.events.push({t:"explode",x:t,y:e,big:n})}function Rl(s){const t=[];for(const e of s.effects)e.age++,e.age<e.life&&t.push(e);s.effects=t}class Cl{constructor(t,e="OFFICER",n=12345){this.me=t,this.difficulty=e,this.rng=new Fo(n)}rng;buyCooldown=0;transformCooldown=0;wantMode="JET";lastGrab=0;shopping=!0;refuelling=!1;get tuning(){switch(this.difficulty){case"CADET":return{buyGap:240,aggression:.35,escortRatio:.15,fuelFloor:.45};case"MARSHAL":return{buyGap:12,aggression:.85,escortRatio:.3,fuelFloor:.22};default:return{buyGap:22,aggression:.6,escortRatio:.22,fuelFloor:.32}}}think(t){const e=[],n=t.mechs[this.me];if(!n.alive||t.winner!==null)return e;const i=this.tuning;this.buyCooldown>0&&this.buyCooldown--,this.transformCooldown>0&&this.transformCooldown--;const r=t.bases.filter(f=>f.owner===this.me),a=r.find(f=>ve(n.x,n.y,f.x,f.y)<=f.radius+An)??null;n.fuel<fi*i.fuelFloor?this.refuelling=!0:n.fuel>fi*.85&&(this.refuelling=!1);const o=this.refuelling,l=n.ammo<6||n.hp<ui*.3;let c=null,d=!1;const u=t.players[this.me].money;if(u<90?this.shopping=!1:u>=200&&(this.shopping=!0),o||l){const f=this.nearest(r,n.x,n.y);if(n.carryingUnitId>=0&&t.tick-this.lastGrab>20)return this.lastGrab=t.tick,e.push({c:"INPUT",p:this.me,in:this.input(t,f,!1,!0,!1)}),e;f&&(c=f,d=ve(n.x,n.y,f.x,f.y)<f.radius+30)}else if(n.carryingUnitId>=0){const f=this.frontLine(t);if(c=f,f&&ve(n.x,n.y,f.x,f.y)<150&&t.tick-this.lastGrab>20)return e.push({c:"INPUT",p:this.me,in:this.input(t,c,!1,!0,!1)}),this.lastGrab=t.tick,e}else if(this.shopping){const f=this.nearest(r,n.x,n.y);if(a){if(c=null,d=!0,this.pickupCandidate(t)&&t.tick-this.lastGrab>20)return this.lastGrab=t.tick,e.push({c:"INPUT",p:this.me,in:this.input(t,null,!1,!0,!1)}),e}else f&&(c=f,d=ve(n.x,n.y,f.x,f.y)<f.radius+40)}else{const f=this.threatToHome(t);if(f)c=f,d=!0;else if(this.rng.next()<i.aggression){const _=t.mechs[this.otherId],g=this.contestedBase(t);_.alive&&Me(n.x,n.y,_.x,_.y)<700*700?(c=_,d=_.mode==="WALKER"):g&&(c=g,d=!1)}else c=this.contestedBase(t)??t.bases.find(g=>g.isHQ&&g.owner===this.otherId)??null,d=!1}if(this.buyCooldown<=0&&hs(t,this.me)<Ci&&t.players[this.me].queue.length<2){const f=this.chooseBuild(t);f&&t.players[this.me].money>=se[f.unit].cost&&(e.push({c:"BUY",p:this.me,unit:f.unit,order:f.order}),this.buyCooldown=i.buyGap)}this.wantMode=d?"WALKER":"JET";const h=n.mode!==this.wantMode&&this.transformCooldown<=0&&n.morph<=0;h&&(this.transformCooldown=30);const p=n.ammo>0&&oh(t,this.me)!==null;return e.push({c:"INPUT",p:this.me,in:this.input(t,c,p,!1,h)}),e}get otherId(){return this.me===0?1:0}input(t,e,n,i,r){const a=t.mechs[this.me];let o=0,l=0;if(e){const c=ve(a.x,a.y,e.x,e.y);c>18&&(o=(e.x-a.x)/c,l=(e.y-a.y)/c)}return{mx:o,my:l,fire:n,transform:r,grab:i}}chooseBuild(t){const e=t.bases.filter(h=>h.owner===this.me&&!h.isHQ).length,n=t.bases.filter(h=>h.owner===this.otherId&&!h.isHQ).length,i=t.units.filter(h=>h.owner===this.me),r=h=>i.filter(p=>p.type===h).length,a=t.players[this.me].money,o=this.tuning,l=this.rng.next()<o.escortRatio?"ESCORT":"CAPTURE",c=t.bases.filter(h=>!h.isHQ&&h.owner!==this.me).length,d=Math.min(5,Math.max(2,Math.ceil(c/2)));if(r("INFANTRY")<d||e<=n)return{unit:"INFANTRY",order:"CAPTURE"};const u=t.mechs[this.otherId].mode==="JET"?1:0;return r("AA")<1+u&&a>=150?{unit:"AA",order:"GUARD"}:r("SUPPLY")<1&&i.length>=5&&a>=110?{unit:"SUPPLY",order:"SUPPORT"}:r("BIKE")<2&&a>=80?{unit:"BIKE",order:l}:a>=500&&r("ARTILLERY")<2?{unit:"ARTILLERY",order:"ASSAULT"}:a>=260?{unit:"TANK",order:this.rng.next()<.6?"ASSAULT":"DEFEND_HQ"}:a>=150?{unit:"ARMOR",order:l}:a>=60?{unit:"INFANTRY",order:"CAPTURE"}:null}pickupCandidate(t){const e=t.mechs[this.me];for(const n of t.units)if(!(n.owner!==this.me||n.carried||n.airborne>0)&&!(n.order!=="CAPTURE"&&n.order!=="ASSAULT")&&!(ve(e.x,e.y,n.x,n.y)>Ba*.8))return n;return null}nearest(t,e,n){let i=null,r=1/0;for(const a of t){const o=Me(e,n,a.x,a.y);o<r&&(r=o,i=a)}return i}contestedBase(t){const e=t.bases.filter(i=>!i.isHQ&&i.owner!==this.me),n=t.mechs[this.me];return this.nearest(e,n.x,n.y)}threatToHome(t){const e=t.bases.find(r=>r.isHQ&&r.owner===this.me);if(!e)return null;let n=null,i=420*420;for(const r of t.units){if(r.owner===this.me||r.carried||r.hp<=0)continue;const a=Me(r.x,r.y,e.x,e.y);a<i&&(i=a,n=r)}return n}frontLine(t){const e=t.mechs[this.me],n=t.bases.filter(r=>!r.isHQ&&r.owner!==this.me),i=this.nearest(n,e.x,e.y);return i||(t.bases.find(r=>r.isHQ&&r.owner===this.otherId)??null)}}const vi=(s,t,e,n=!1)=>({key:`${s}:${t}`,text:e,urgent:n,buy:{unit:s,order:t}});class gu{auto=!1;advice=null;nextLook=0;nextAuto=0;reset(){this.advice=null,this.nextLook=this.nextAuto=0}tick(t,e){t.tick>=this.nextLook&&(this.nextLook=t.tick+In/2,this.advice=xu(t,e));const n=t.players[e],i=this.advice?.buy;return!this.auto||!i||t.tick<this.nextAuto||t.winner!==null||n.queue.length>=2||hs(t,e)>=Ci||n.money<se[i.unit].cost?null:(this.nextAuto=t.tick+In,this.nextLook=0,i)}}function xu(s,t){const e=t===0?1:0,n=s.mechs[t],i=s.mechs[e],r=s.units.filter(h=>h.owner===t),a=s.players[t].queue,o=h=>r.filter(p=>p.type===h).length+a.filter(p=>p.unit===h).length,l=s.bases.find(h=>h.isHQ&&h.owner===t),c=s.bases.filter(h=>!h.isHQ&&h.owner!==t).length,d=s.bases.filter(h=>!h.isHQ&&h.owner===t).length,u=s.bases.filter(h=>!h.isHQ&&h.owner===e).length;if(n.alive&&n.fuel<fi*.22)return{key:"fuel",urgent:!0,text:"Fuel is almost gone. Land on one of your pads."};if(l){const h=s.units.filter(f=>f.owner===e&&!f.carried&&ve(f.x,f.y,l.x,l.y)<460),p=r.filter(f=>f.type!=="INFANTRY"&&f.type!=="SUPPLY"&&ve(f.x,f.y,l.x,l.y)<460);if(h.length>p.length){const f=s.players[t].money>=se.TANK.cost;return vi(f?"TANK":"ARMOR","DEFEND_HQ",`${h.length} hostile${h.length>1?"s":""} near your HQ. Hold it.`,!0)}}return n.alive&&n.ammo<6?{key:"ammo",urgent:!0,text:"Guns are dry. Land on a pad to rearm."}:hs(s,t)>=Ci?{key:"full",text:"Army is at full strength. Lead them at the enemy HQ."}:c>0&&o("INFANTRY")<Math.min(4,1+Math.ceil(c/3))?vi("INFANTRY","CAPTURE",d===0&&u===0?"Nobody holds the field yet. Get infantry moving.":d<=u?"They hold as much ground as you. Send infantry.":`${c} outposts still to take. Send infantry.`):i.alive&&i.mode==="JET"&&o("AA")<2&&r.length>=3?vi("AA","GUARD","Their commander is flying. Put flak up."):o("SUPPLY")<1&&r.length>=6?vi("SUPPLY","SUPPORT","Your army is outrunning its ammo. Send supply."):o("ARTILLERY")<2&&o("TANK")>=2&&d>u?vi("ARTILLERY","ASSAULT","You hold more ground. Shell their HQ."):o("TANK")<=o("ARMOR")+1?vi("TANK","ASSAULT","The line is steady. Push with armour."):vi("ARMOR","ESCORT","Take an escort with you.")}class _u{ctx=null;master;musicGain;sfxGain;noiseBuf;started=!1;musicTimer=0;step=0;engineGain=null;engineFilter=null;musicOn=!0;sfxOn=!0;unlock(){if(this.started)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.55,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.3,this.musicGain.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.9,this.sfxGain.connect(this.master);const e=this.ctx.sampleRate*.5;this.noiseBuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let i=0;i<e;i++)n[i]=Math.random()*2-1;this.started=!0,this.ctx.resume()}resume(){this.ctx?.resume()}now(){return this.ctx.currentTime}tone(t,e,n,i,r,a){if(!this.ctx||!this.sfxOn)return;const o=this.now(),l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(t,o),r!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.006),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(a??this.sfxGain),l.start(o),l.stop(o+e+.02)}noise(t,e,n,i){if(!this.ctx||!this.sfxOn)return;const r=this.now(),a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(n,r),i&&o.frequency.exponentialRampToValueAtTime(Math.max(60,i),r+t);const l=this.ctx.createGain();l.gain.setValueAtTime(e,r),l.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(o),o.connect(l),l.connect(this.sfxGain),a.start(r),a.stop(r+t)}shot(t,e){if(e<.05)return;const n=.1*e;switch(t){case"BEAM":this.tone(880,.09,"sawtooth",n,220);break;case"SHELL":this.noise(.14,n*1.6,1400,300),this.tone(150,.12,"square",n);break;case"MISSILE":this.tone(320,.22,"sawtooth",n*.9,900);break;default:this.tone(640,.05,"square",n*.8,380);break}}explode(t,e){e<.05||(this.noise(t?.5:.18,(t?.34:.15)*e,t?1100:2200,t?70:400),t&&this.tone(90,.35,"sine",.16*e,34))}pickup(){this.tone(420,.09,"triangle",.13,780)}drop(){this.tone(600,.1,"triangle",.13,260)}build(){this.tone(300,.07,"square",.1,520)}denied(){this.tone(150,.14,"sawtooth",.1,90)}morph(t){this.tone(t?170:620,.34,"sawtooth",.07,t?760:130),this.noise(.36,.11,t?500:2600,t?3800:300),setTimeout(()=>this.tone(t?1150:95,.07,"square",.08),300)}slam(t){t<.05||(this.noise(.42,.4*t,900,60),this.tone(120,.4,"sine",.32*t,28))}launch(t){t<.05||(this.noise(.38,.2*t,500,2600),this.tone(140,.3,"square",.07*t,420))}touchdown(t){t<.05||(this.noise(.14,.18*t,700,120),this.tone(105,.12,"sine",.14*t,50))}engine(t){if(!this.ctx||!this.started)return;if(!this.engineGain){const n=this.ctx.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="bandpass",this.engineFilter.Q.value=1.2,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,n.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.sfxGain),n.start()}const e=this.now();this.engineGain.gain.setTargetAtTime(this.sfxOn?t*.075:0,e,.08),this.engineFilter.frequency.setTargetAtTime(260+t*900,e,.1)}capture(t){const e=t?392:262;[0,4,7].forEach((n,i)=>{setTimeout(()=>this.tone(e*Math.pow(2,n/12),.28,"triangle",.1),i*70)})}fanfare(t){(t?[392,494,587,784]:[392,330,262,196]).forEach((n,i)=>setTimeout(()=>this.tone(n,.45,"triangle",.14),i*160))}tickMusic(t,e){if(!this.ctx||!this.musicOn||!this.started)return;const i=6e4/(96+e*26)/2;for(this.musicTimer+=t;this.musicTimer>=i;)this.musicTimer-=i,this.playStep(this.step++,e)}playStep(t,e){const n=Math.floor(t/16)%4,i=t%16,a=[55,55,73.42,65.41][n];if(i%4===0&&this.tone(a,.34,"sawtooth",.1,a*.99,this.musicGain),(i===6||i===12)&&this.tone(a*1.5,.16,"square",.045,void 0,this.musicGain),e>.25&&i%2===0){const o=[0,3,5,7,10],l=o[t*3%o.length];this.tone(a*4*Math.pow(2,l/12),.09,"triangle",.028,void 0,this.musicGain)}i%8===0&&this.kick(),e>.5&&(i===4||i===12)&&this.snare()}kick(){if(!this.ctx)return;const t=this.now(),e=this.ctx.createOscillator(),n=this.ctx.createGain();e.frequency.setValueAtTime(110,t),e.frequency.exponentialRampToValueAtTime(38,t+.12),n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.18),e.connect(n),n.connect(this.musicGain),e.start(t),e.stop(t+.2)}snare(){if(!this.ctx)return;const t=this.now(),e=this.ctx.createBufferSource();e.buffer=this.noiseBuf;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=1600;const i=this.ctx.createGain();i.gain.setValueAtTime(.09,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.11),e.connect(n),n.connect(i),i.connect(this.musicGain),e.start(t),e.stop(t+.12)}setMusic(t){this.musicOn=t,this.musicGain&&(this.musicGain.gain.value=t?.3:0)}}class vu{constructor(t){this.root=t;const e=document.createElement("div");e.className="touchlayer",t.appendChild(e),this.stickEl=document.createElement("div"),this.stickEl.className="stick",this.knobEl=document.createElement("div"),this.knobEl.className="knob",this.stickEl.appendChild(this.knobEl),this.stickEl.style.display="none",t.appendChild(this.stickEl),e.addEventListener("pointerdown",this.onDown,{passive:!1}),window.addEventListener("pointermove",this.onMove,{passive:!1}),window.addEventListener("pointerup",this.onUp,{passive:!1}),window.addEventListener("pointercancel",this.onUp,{passive:!1}),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("contextmenu",n=>n.preventDefault())}stickId=-1;originX=0;originY=0;curX=0;curY=0;radius=52;held=new Set;edges=new Set;keys=new Set;stickEl;knobEl;stickZone=.5;bindButton(t,e,n=!1){const i=a=>{a.preventDefault(),a.stopPropagation(),t.setPointerCapture?.(a.pointerId),t.classList.add("down"),n?this.held.add(e):this.edges.add(e),navigator.vibrate&&navigator.vibrate(n?4:10)},r=a=>{a.preventDefault(),a.stopPropagation(),t.classList.remove("down"),n&&this.held.delete(e)};t.addEventListener("pointerdown",i),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("pointerleave",r)}pressVirtual(t){this.edges.add(t)}isHeld(t){return this.held.has(t)}takeEdge(t){return this.edges.has(t)?(this.edges.delete(t),!0):!1}onDown=t=>{const e=this.root.clientWidth;t.clientX>e*this.stickZone||this.stickId===-1&&(t.preventDefault(),this.stickId=t.pointerId,this.originX=this.curX=t.clientX,this.originY=this.curY=t.clientY,this.stickEl.style.display="block",this.stickEl.style.left=`${this.originX}px`,this.stickEl.style.top=`${this.originY}px`,this.knobEl.style.transform="translate(-50%,-50%)")};onMove=t=>{if(t.pointerId!==this.stickId)return;t.preventDefault(),this.curX=t.clientX,this.curY=t.clientY;let e=this.curX-this.originX,n=this.curY-this.originY;const i=Math.hypot(e,n);i>this.radius&&(this.originX+=e/i*(i-this.radius),this.originY+=n/i*(i-this.radius),this.stickEl.style.left=`${this.originX}px`,this.stickEl.style.top=`${this.originY}px`,e=this.curX-this.originX,n=this.curY-this.originY),this.knobEl.style.transform=`translate(calc(-50% + ${e}px), calc(-50% + ${n}px))`};onUp=t=>{t.pointerId===this.stickId&&(this.stickId=-1,this.stickEl.style.display="none")};onKeyDown=t=>{if(t.repeat){this.keys.add(t.code);return}this.keys.add(t.code),(t.code==="KeyK"||t.code==="ShiftLeft")&&this.edges.add("transform"),(t.code==="KeyL"||t.code==="Space")&&(this.edges.add("grab"),t.preventDefault()),(t.code==="KeyB"||t.code==="Tab")&&(this.edges.add("build"),t.preventDefault()),t.code==="KeyF"&&this.edges.add("fortuna"),t.code==="KeyG"&&this.edges.add("auto"),/^Digit[1-7]$/.test(t.code)&&this.edges.add(`slot${t.code[5]}`),t.code==="Escape"&&this.edges.add("cancel")};onKeyUp=t=>{this.keys.delete(t.code)};read(){let t=0,e=0;this.stickId!==-1?(t=Ae((this.curX-this.originX)/this.radius,-1,1),e=Ae((this.curY-this.originY)/this.radius,-1,1),Math.hypot(t,e)<.14&&(t=0,e=0)):((this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e+=1));const n=this.held.has("fire")||this.keys.has("KeyJ")||this.keys.has("Enter");return{mx:t,my:e,fire:n,transformEdge:this.takeEdge("transform"),grabEdge:this.takeEdge("grab")}}}const dh=3,ia=12,Pl=30,uh=1,fh=2,ph=4,Mu=s=>({t:s,x:0,y:0,b:0});function yu(s,t,e,n){const i={t:s,x:Math.max(-127,Math.min(127,Math.round(t.mx*127))),y:Math.max(-127,Math.min(127,Math.round(t.my*127))),b:(t.fire?uh:0)|(t.transform?fh:0)|(t.grab?ph:0)};return e?(i.u=e.unit,i.o=e.order):n&&(i.o=n,i.r=1),i}function Su(s){const t=[];for(const e of[0,1]){const n=s[e];t.push({c:"INPUT",p:e,in:{mx:n.x/127,my:n.y/127,fire:(n.b&uh)!==0,transform:(n.b&fh)!==0,grab:(n.b&ph)!==0}})}for(const e of[0,1]){const n=s[e];n.u&&n.o?t.push({c:"BUY",p:e,unit:n.u,order:n.o}):n.o&&n.r&&t.push({c:"ORDER",p:e,order:n.o})}return t}const Eu=[{urls:"stun:stun.l.google.com:19302"}];function bu(){const s=new URLSearchParams(location.search).get("signal");return s||`${location.protocol==="https:"?"wss:":"ws:"}//${location.hostname}:8787`}class wu{phase="idle";code="";slot=0;seed=0;desyncTick=null;lastError="";onPhase=null;onReady=null;ws=null;pc=null;dc=null;isHost=!1;remoteDescSet=!1;pendingIce=[];local=new Map;remote=new Map;myHashes=new Map;highestLocal=-1;highestRemote=-1;host(){this.isHost=!0,this.connectSignal({k:"host"})}join(t){this.isHost=!1,this.code=t.toUpperCase(),this.connectSignal({k:"join",code:this.code})}setPhase(t,e=""){this.phase=t,this.onPhase?.(t,e)}connectSignal(t){this.setPhase("signalling","contacting lobby");let e;try{e=new WebSocket(bu())}catch{this.fail("cannot reach the lobby server");return}this.ws=e,e.onopen=()=>e.send(JSON.stringify(t)),e.onerror=()=>this.fail("cannot reach the lobby server"),e.onclose=()=>{this.phase!=="ready"&&this.phase!=="closed"&&this.fail("lobby connection lost")},e.onmessage=n=>{let i;try{i=JSON.parse(String(n.data))}catch{return}this.onSignal(i)}}async onSignal(t){switch(t.k){case"hosted":this.code=t.code,this.setPhase("waiting",t.code);break;case"ready":this.seed=t.seed,this.slot=t.slot,this.setPhase("connecting","opening channel"),await this.startPeer();break;case"sdp":await this.onRemoteDescription(t.sdp);break;case"ice":await this.onRemoteIce(t.ice);break;case"peerleft":this.phase==="ready"?this.setPhase("closed","opponent left"):this.fail("opponent left");break;case"err":this.fail(t.msg);break}}send(t){this.ws?.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(t))}async startPeer(){const t=new RTCPeerConnection({iceServers:Eu});if(this.pc=t,t.onicecandidate=e=>{e.candidate&&this.send({k:"ice",ice:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{t.connectionState==="failed"&&this.fail("could not connect to the other player")},this.isHost){const e=t.createDataChannel("lockstep",{ordered:!1,maxRetransmits:0});this.bindChannel(e);const n=await t.createOffer();await t.setLocalDescription(n),this.send({k:"sdp",sdp:n})}else t.ondatachannel=e=>this.bindChannel(e.channel)}bindChannel(t){this.dc=t,t.onopen=()=>{for(let e=0;e<dh;e++)this.submitLocal(Mu(e));this.setPhase("ready","connected"),this.onReady?.(this.seed,this.slot)},t.onclose=()=>{this.phase==="ready"&&this.setPhase("closed","opponent disconnected")},t.onmessage=e=>this.onPeerMsg(String(e.data))}async onRemoteDescription(t){const e=this.pc;if(e){await e.setRemoteDescription(t),this.remoteDescSet=!0;for(const n of this.pendingIce)await e.addIceCandidate(n).catch(()=>{});if(this.pendingIce=[],t.type==="offer"){const n=await e.createAnswer();await e.setLocalDescription(n),this.send({k:"sdp",sdp:n})}}}async onRemoteIce(t){if(!this.pc||!this.remoteDescSet){this.pendingIce.push(t);return}await this.pc.addIceCandidate(t).catch(()=>{})}onPeerMsg(t){let e;try{e=JSON.parse(t)}catch{return}if(e.k==="in")for(const n of e.f)this.remote.has(n.t)||this.remote.set(n.t,n),n.t>this.highestRemote&&(this.highestRemote=n.t);else if(e.k==="sum"){const n=this.myHashes.get(e.t);n!==void 0&&n!==e.h&&this.desyncTick===null&&(this.desyncTick=e.t)}else e.k==="bye"&&this.setPhase("closed","opponent left")}submitLocal(t){if(this.local.has(t.t))return;this.local.set(t.t,t),t.t>this.highestLocal&&(this.highestLocal=t.t);const e=[];for(let n=Math.max(0,t.t-ia+1);n<=t.t;n++){const i=this.local.get(n);i&&e.push(i)}this.sendPeer({k:"in",f:e})}hasLocal(t){return this.local.has(t)}resend(){if(this.highestLocal<0)return;const t=[];for(let e=Math.max(0,this.highestLocal-ia+1);e<=this.highestLocal;e++){const n=this.local.get(e);n&&t.push(n)}t.length&&this.sendPeer({k:"in",f:t})}inputsFor(t){const e=this.local.get(t),n=this.remote.get(t);return!e||!n?null:this.slot===0?[e,n]:[n,e]}offerChecksum(t,e){if(t%Pl===0){this.myHashes.set(t,e),this.sendPeer({k:"sum",t,h:e});for(const n of this.myHashes.keys())n<t-Pl*8&&this.myHashes.delete(n)}}prune(t){const e=t-ia*2;if(!(e<0)){for(const n of this.local.keys())n<e&&this.local.delete(n);for(const n of this.remote.keys())n<e&&this.remote.delete(n)}}sendPeer(t){if(this.dc?.readyState==="open")try{this.dc.send(JSON.stringify(t))}catch{}}fail(t){this.lastError=t,this.setPhase("error",t),this.close()}close(){this.sendPeer({k:"bye"});try{this.dc?.close()}catch{}try{this.pc?.close()}catch{}try{this.ws?.close()}catch{}this.dc=null,this.pc=null,this.ws=null}}let Tu=class{constructor(t=1,e=1){this.viewW=t,this.viewH=e}x=0;y=0;zoom=.8;shake=0;shakeX=0;shakeY=0;resize(t,e){this.viewW=t,this.viewH=e;const i=Ae(Math.max(t,e*2.4)/900,1,3);this.zoom=Math.round(i)}follow(t,e,n,i=!1){const r=i?1:.14;this.x=ml(this.x,t,r),this.y=ml(this.y,e,r);const a=this.viewW/2/this.zoom,o=this.viewH/2/this.zoom,l=n.x1-n.x0,c=n.y1-n.y0;this.x=l<=a*2?(n.x0+n.x1)/2:Ae(this.x,n.x0+a,n.x1-a),this.y=c<=o*2?(n.y0+n.y1)/2:Ae(this.y,n.y0+o,n.y1-o)}addShake(t){this.shake=Math.min(18,this.shake+t)}tickShake(t){if(this.shake<=.01){this.shakeX=this.shakeY=0,this.shake=0;return}this.shakeX=(t()-.5)*this.shake,this.shakeY=(t()-.5)*this.shake,this.shake*=.86}applyTo(t){t.translate(this.viewW/2+this.shakeX,this.viewH/2+this.shakeY),t.scale(this.zoom,this.zoom),t.translate(-this.x,-this.y)}screenToWorld(t,e){return{x:(t-this.viewW/2)/this.zoom+this.x,y:(e-this.viewH/2)/this.zoom+this.y}}get bounds(){const t=this.viewW/2/this.zoom+64,e=this.viewH/2/this.zoom+64;return{x0:this.x-t,y0:this.y-e,x1:this.x+t,y1:this.y+e}}};const Pi=.5,ss=.25,Au=[0,15,-12],Va=58,Kt=(s,t,e=0)=>({x:(s-t)*Pi,y:(s+t)*ss-e}),Ru=(s,t)=>({x:s/(2*Pi)+t/(2*ss),y:t/(2*ss)-s/(2*Pi)}),Ts=s=>Au[s]??0;function Ws(s,t,e){const n=Math.floor(t/s.tile),i=Math.floor(e/s.tile);return n<0||i<0||n>=s.w||i>=s.h?0:Ts(s.terrain[i*s.w+n])}function Cu(s){const t=s.w*s.tile,e=s.h*s.tile;return{x0:-e*Pi,x1:t*Pi,y0:-Va,y1:(t+e)*ss}}function sa(s,t,e,n,i,r,a,o,l){const c=Math.cos(o),d=Math.sin(o),u=[{x:i,y:-r},{x:i,y:r},{x:-i,y:r},{x:-i,y:-r}].map(f=>({x:t+f.x*c-f.y*d,y:e+f.x*d+f.y*c})),h=u.map(f=>Kt(f.x,f.y,n)),p=u.map(f=>Kt(f.x,f.y,n+a));for(let f=0;f<4;f++){const _=u[f],g=u[(f+1)%4],x=g.y-_.y,v=_.x-g.x;if(x+v<=0)continue;const w=(f+1)%4;s.fillStyle=x>v?l.right:l.left,s.beginPath(),s.moveTo(h[f].x,h[f].y),s.lineTo(h[w].x,h[w].y),s.lineTo(p[w].x,p[w].y),s.lineTo(p[f].x,p[f].y),s.closePath(),s.fill()}s.fillStyle=l.top,s.beginPath(),s.moveTo(p[0].x,p[0].y);for(let f=1;f<4;f++)s.lineTo(p[f].x,p[f].y);s.closePath(),s.fill()}const Pu=Pi*Math.SQRT2,Lu=ss*Math.SQRT2;function Vn(s,t,e,n,i=0,r=Math.PI*2){s.beginPath(),s.ellipse(t,e,n*Pu,n*Lu,0,i,r)}function Ll(s,t,e,n,i,r){const a=Kt(t,e,n);s.fillStyle=`rgba(0,0,0,${r})`,Vn(s,a.x,a.y,i),s.fill()}function gs(s,t,e,n,i){const r=Kt(t,e,n);Vn(s,r.x,r.y,i)}function Oe(s,t){const e=parseInt(s.slice(1),16),n=Math.min(255,Math.round((e>>16&255)*t)),i=Math.min(255,Math.round((e>>8&255)*t)),r=Math.min(255,Math.round((e&255)*t));return`#${(n<<16|i<<8|r).toString(16).padStart(6,"0")}`}function ra(s){return{top:s,right:Oe(s,.68),left:Oe(s,.44)}}const ne={bg:"#05070d",water:["#123a6b","#154577","#1a5089","#134070"],plains:["#27362c","#2c3d30","#314434","#2a3a2e"],rough:["#3d372f","#453e34","#4c453a","#413a31"],speck:"rgba(190,215,180,0.13)",neutral:"#9fb0c6",neutralDim:"#4a5260",team:[{main:"#35e0c8",glow:"rgba(53,224,200,0.55)",dark:"#0d5f56",ink:"#062b28"},{main:"#ff6b4a",glow:"rgba(255,107,74,0.55)",dark:"#7a2a17",ink:"#2b0c05"}],hpGood:"#5df08a",hpWarn:"#ffcf4a",hpBad:"#ff5a5a",fuel:"#4fb8ff",ammo:"#ffd166"},he=s=>s===0?ne.team[0]:ne.team[1],Wn=0,Ge=1,Cs=2,Xn=3,Bo=4,Fi=5,Iu=[{x:-1,y:-5,z:5,l:3,w:2.3,h:5,m:Ge},{x:-1,y:5,z:5,l:3,w:2.3,h:5,m:Ge},{x:0,y:0,z:14,l:5,w:6.5,h:5.5,m:Wn},{x:-1,y:-8.5,z:17.5,l:3.6,w:2.6,h:3,m:Ge},{x:-1,y:8.5,z:17.5,l:3.6,w:2.6,h:3,m:Ge},{x:1.5,y:0,z:20.5,l:2.4,w:2.6,h:2,m:Cs},{x:10,y:7.5,z:17.5,l:7,w:1.4,h:1.4,m:Xn},{x:3.6,y:0,z:20.8,l:.8,w:2,h:.8,m:Bo}],Du=[{x:-10,y:-2.5,z:4,l:2.5,w:.8,h:3.5,m:Ge},{x:-10,y:2.5,z:4,l:2.5,w:.8,h:3.5,m:Ge},{x:1,y:0,z:2,l:13,w:2.6,h:2.2,m:Wn},{x:-3,y:-7.5,z:1.6,l:3.5,w:6.5,h:.8,m:Ge},{x:-3,y:7.5,z:1.6,l:3.5,w:6.5,h:.8,m:Ge},{x:11.5,y:0,z:2,l:4,w:1.4,h:1.2,m:Cs},{x:-1,y:4.5,z:.4,l:4,w:1.1,h:1.1,m:Xn},{x:5.5,y:0,z:3.6,l:2.6,w:1.6,h:.9,m:Bo}];function Uu(s,t,e){const n=(i,r)=>i+(r-i)*e;return s.map((i,r)=>({x:n(i.x,t[r].x),y:n(i.y,t[r].y),z:n(i.z,t[r].z),l:n(i.l,t[r].l),w:n(i.w,t[r].w),h:n(i.h,t[r].h),m:i.m}))}const Nu={INFANTRY:[{x:0,y:0,z:3,l:1.8,w:2,h:3,m:Ge},{x:0,y:0,z:7.5,l:2.4,w:2.8,h:3,m:Wn},{x:.5,y:0,z:11.5,l:1.7,w:1.8,h:1.6,m:Cs},{x:3,y:2,z:8,l:3,w:.7,h:.7,m:Xn}],BIKE:[{x:0,y:0,z:2,l:5.5,w:1.5,h:2,m:Ge},{x:-1,y:0,z:5,l:2.2,w:1.8,h:1.7,m:Wn},{x:2.8,y:0,z:5.2,l:1.2,w:1.2,h:1.3,m:Cs},{x:5,y:0,z:3.4,l:2.2,w:.6,h:.6,m:Xn}],ARMOR:[{x:0,y:0,z:1.4,l:7,w:5,h:1.4,m:Fi},{x:0,y:0,z:4,l:6.4,w:4.4,h:2.2,m:Ge},{x:-.5,y:0,z:7.6,l:3.8,w:3.4,h:1.8,m:Wn},{x:6,y:0,z:7.6,l:4.2,w:.8,h:.8,m:Xn}],TANK:[{x:0,y:-5.6,z:2.2,l:9,w:1.7,h:2.2,m:Fi},{x:0,y:5.6,z:2.2,l:9,w:1.7,h:2.2,m:Fi},{x:0,y:0,z:3.6,l:8,w:4.6,h:2.2,m:Ge},{x:-1,y:0,z:7.6,l:4.6,w:4,h:2.2,m:Wn},{x:7.5,y:0,z:8,l:6.5,w:.9,h:.9,m:Xn}],AA:[{x:0,y:0,z:1.4,l:6.8,w:4.6,h:1.4,m:Fi},{x:0,y:0,z:4,l:6.2,w:4.2,h:2.2,m:Ge},{x:-1.5,y:0,z:7,l:2.8,w:2.8,h:1.4,m:Wn},{x:2,y:-1.7,z:9.4,l:5.4,w:.7,h:.7,m:Xn},{x:2,y:1.7,z:9.4,l:5.4,w:.7,h:.7,m:Xn}],ARTILLERY:[{x:0,y:0,z:1.4,l:7.4,w:4.8,h:1.4,m:Fi},{x:0,y:0,z:4,l:7,w:4.4,h:2.2,m:Ge},{x:-2.5,y:0,z:7,l:3.4,w:3.4,h:1.8,m:Wn},{x:2,y:0,z:9.4,l:6,w:3,h:1.4,m:Xn},{x:3,y:0,z:11.2,l:5.4,w:2.6,h:.6,m:Bo}],SUPPLY:[{x:0,y:0,z:1.2,l:8,w:4.2,h:1.2,m:Fi},{x:3.5,y:0,z:4,l:3,w:3.6,h:2.8,m:Wn},{x:-3,y:0,z:4.6,l:4.8,w:4,h:3.4,m:Cs}]},yn=16,Ti=9,Tn=2,Fn=96,Il=48,Dl=74,On=64,Ul=32,Nl=46,Fu=4279766794;function aa(s){const t=parseInt(s.slice(1),16),e=t>>16&255,n=t>>8&255,i=t&255;return 255<<24|i<<16|n<<8|e}function Fl(s){const t=he(s);return[t.main,Oe(t.main,.58),"#b9c6d6","#48546a","#fff0bd","#232a36"].map(n=>[aa(n),aa(Oe(n,.74)),aa(Oe(n,.52))])}function Ou(s,t,e,n,i,r){let a=1/0,o=-1/0;for(const u of i)u<a&&(a=u),u>o&&(o=u);let l=Math.round(a),c=Math.round(o)-1;c<l&&(c=l),l=Math.max(0,l),c=Math.min(e-1,c);const d=n.length;for(let u=l;u<=c;u++){const h=u+.5;let p=1/0,f=-1/0;for(let v=0;v<d;v++){const w=(v+1)%d,b=i[v],T=i[w];if(b<=h&&T>h||T<=h&&b>h){const M=n[v]+(n[w]-n[v])*((h-b)/(T-b));M<p&&(p=M),M>f&&(f=M)}}if(p>f)continue;let _=Math.round(p),g=Math.round(f)-1;g<_&&(g=_),_=Math.max(0,_),g=Math.min(t-1,g);const x=u*t;for(let v=_;v<=g;v++)s[x+v]=r}}function Ol(s,t,e,n,i,r){const a=new Uint32Array(e*e),o=Math.cos(t),l=Math.sin(t),c=[];for(const d of s){const u=d.x*o-d.y*l,h=d.x*l+d.y*o,p=d.z,f=[[d.l,-d.w],[d.l,d.w],[-d.l,d.w],[-d.l,-d.w]].map(([m,y])=>[u+m*o-y*l,h+m*l+y*o]),_=p+d.h,g=p-d.h,x=(m,y,P)=>[n+(m-y)*Pi*Tn,i+((m+y)*ss-P)*Tn],v=f.map(([m,y])=>x(m,y,_)),w=f.map(([m,y])=>x(m,y,g)),b=[],T=[],M=[];for(let m=0;m<4;m++){const y=(m+1)%4,P=f[y][1]-f[m][1],R=f[m][0]-f[y][0];P+R<=0||(b.push([w[m][0],w[y][0],v[y][0],v[m][0]]),T.push([w[m][1],w[y][1],v[y][1],v[m][1]]),M.push(r[d.m][P>R?1:2]))}b.push(v.map(m=>m[0])),T.push(v.map(m=>m[1])),M.push(r[d.m][0]),c.push({key:u+h+p,xs:b,ys:T,cols:M})}c.sort((d,u)=>d.key-u.key);for(const d of c)for(let u=0;u<d.cols.length;u++)Ou(a,e,e,d.xs[u],d.ys[u],d.cols[u]);return Bu(a,e),a}function Bu(s,t){const e=Uint32Array.from(s);for(let n=0;n<t;n++)for(let i=0;i<t;i++){const r=n*t+i;if(e[r]!==0)continue;const a=n>0&&e[r-t]!==0,o=n<t-1&&e[r+t]!==0,l=i>0&&e[r-1]!==0,c=i<t-1&&e[r+1]!==0;(a||o||l||c)&&(s[r]=Fu)}}function Bl(s,t,e){const n=document.createElement("canvas");n.width=s*e,n.height=t*e;const r=n.getContext("2d").createImageData(n.width,n.height);return{canvas:n,data:r,px:new Uint32Array(r.data.buffer)}}function kl(s,t,e,n,i,r){const a=n*e,o=i*e;for(let l=0;l<e;l++)s.set(r.subarray(l*e,l*e+e),(o+l)*t+a)}class Nr{mech;units;unitRow=new Map;ready=!1;bakeMs=0;get atlases(){return{mech:this.mech,units:this.units}}bake(){if(this.ready)return;const t=performance.now(),e=[Fl(0),Fl(1)],n=Bl(yn,Ti*2,Fn);for(let a=0;a<2;a++)for(let o=0;o<Ti;o++){const l=Uu(Iu,Du,o/(Ti-1));for(let c=0;c<yn;c++){const d=Ol(l,c/yn*Math.PI*2,Fn,Il,Dl,e[a]);kl(n.px,n.canvas.width,Fn,c,a*Ti+o,d)}}n.canvas.getContext("2d").putImageData(n.data,0,0),this.mech=n.canvas;const i=ns;i.forEach((a,o)=>this.unitRow.set(a,o));const r=Bl(yn,i.length*2,On);for(let a=0;a<2;a++)i.forEach((o,l)=>{const c=Nu[o];for(let d=0;d<yn;d++){const u=Ol(c,d/yn*Math.PI*2,On,Ul,Nl,e[a]);kl(r.px,r.canvas.width,On,d,a*i.length+l,u)}});r.canvas.getContext("2d").putImageData(r.data,0,0),this.units=r.canvas,this.bakeMs=performance.now()-t,this.ready=!0}static dirIndex(t){const e=Math.PI*2/yn;return(Math.round(t/e)%yn+yn)%yn}drawUnit(t,e,n,i,r,a){const o=n*this.unitRow.size+(this.unitRow.get(e)??0),l=Nr.dirIndex(i);t.drawImage(this.units,l*On,o*On,On,On,Math.round(r)-Ul/Tn,Math.round(a)-Nl/Tn,On/Tn,On/Tn)}drawMech(t,e,n,i,r,a){const o=Math.max(0,Math.min(Ti-1,Math.round(n))),l=e*Ti+o,c=Nr.dirIndex(i);t.drawImage(this.mech,c*Fn,l*Fn,Fn,Fn,Math.round(r)-Il/Tn,Math.round(a)-Dl/Tn,Fn/Tn,Fn/Tn)}}const ku=[{right:Oe("#2c3d30",.62),left:Oe("#2c3d30",.4)},{right:Oe("#453e34",.62),left:Oe("#453e34",.4)},{right:Oe("#154577",.72),left:Oe("#154577",.52)}],Hu=[2,0,1];class zu{constructor(t,e){this.canvas=t,this.cam=e;const n=t.getContext("2d",{alpha:!1,desynchronized:!0});if(!n)throw new Error("2D canvas unavailable");this.ctx=n,this.sprites.bake()}ctx;sprites=new Nr;dpr=1;cssW=1;cssH=1;resize(){this.dpr=Math.min(window.devicePixelRatio||1,2);const t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.cssW=t,this.cssH=e,this.canvas.width=Math.round(t*this.dpr),this.canvas.height=Math.round(e*this.dpr),this.cam.resize(t,e)}draw(t,e,n){const i=this.ctx;i.setTransform(this.dpr,0,0,this.dpr,0,0),i.imageSmoothingEnabled=!1,i.fillStyle=ne.bg,i.fillRect(0,0,this.cssW,this.cssH),i.save(),this.cam.applyTo(i),this.drawTerrain(t,n);for(const a of t.bases)this.drawBase(i,a,n);const r=[];for(const a of t.units){if(a.carried)continue;const o=a.airborne>0?Math.sin((1-a.airborne/Jn)*Math.PI)*34:0;r.push({depth:a.x+a.y,draw:()=>{i.save(),i.translate(0,-o),this.drawUnit(i,t,a),i.restore()}})}for(const a of t.mechs)a.alive&&r.push({depth:a.x+a.y+1,draw:()=>this.drawMech(i,t,a,n)});r.sort((a,o)=>a.depth-o.depth);for(const a of r)a.draw();for(const a of t.projectiles)this.drawProjectile(i,t,a);this.drawEffects(t),i.restore(),this.drawEdgeMarkers(t,e)}drawTerrain(t,e){const n=this.ctx,{map:i}=t,r=i.tile,a=this.cam.bounds,o=[];for(let u=0;u<i.h;u++)for(let h=0;h<i.w;h++){const p=Kt((h+.5)*r,(u+.5)*r);p.x<a.x0-r||p.x>a.x1+r||p.y<a.y0-r*2||p.y>a.y1+r||o.push(u*i.w+h)}const l=[ne.plains,ne.rough,ne.water];for(const u of Hu){const h=Ts(u),p=ku[u];for(const f of[0,1]){n.fillStyle=f===0?p.right:p.left,n.beginPath();let _=!1;for(const g of o){if(i.terrain[g]!==u)continue;const x=g%i.w,v=g/i.w|0,w=f===0?x+1:x,b=f===0?v:v+1,T=w>=i.w||b>=i.h?h-14:Ts(i.terrain[b*i.w+w]);if(T>=h)continue;const M=x*r,m=v*r,y=M+r,P=m+r,[R,I]=f===0?[{x:y,y:m},{x:y,y:P}]:[{x:y,y:P},{x:M,y:P}],N=Kt(R.x,R.y,h),D=Kt(I.x,I.y,h),z=Kt(R.x,R.y,T),G=Kt(I.x,I.y,T);n.moveTo(N.x,N.y),n.lineTo(D.x,D.y),n.lineTo(G.x,G.y),n.lineTo(z.x,z.y),n.closePath(),_=!0}_&&n.fill()}for(let f=0;f<4;f++){n.fillStyle=l[u][f],n.beginPath();let _=!1;for(const g of o){if(i.terrain[g]!==u)continue;const x=g%i.w,v=g/i.w|0;let w=x*374761393+v*668265263|0;if(w=(w^w>>>13)*1274126177,(w>>>16&3)!==f)continue;const b=x*r,T=v*r,M=b+r,m=T+r,y=Kt(b,T,h),P=Kt(M,T,h),R=Kt(M,m,h),I=Kt(b,m,h);n.moveTo(y.x,y.y),n.lineTo(P.x,P.y),n.lineTo(R.x,R.y),n.lineTo(I.x,I.y),n.closePath(),_=!0}_&&n.fill()}}n.save(),n.globalAlpha=.13,n.strokeStyle="#7fd4ff",n.lineWidth=1.5,n.beginPath();const c=e*.0011,d=Ts(2);for(const u of o){if(i.terrain[u]!==2)continue;const h=u%i.w,p=u/i.w|0,f=Math.sin(c+h*.6+p*.4)*6,_=Kt(h*r+8,p*r+r*.5+f,d),g=Kt(h*r+r-8,p*r+r*.5+f,d);n.moveTo(_.x,_.y),n.lineTo(g.x,g.y)}n.stroke(),n.restore(),n.save(),n.fillStyle=ne.speck;for(const u of o){const h=i.terrain[u];if(h===2)continue;const p=u%i.w,f=u/i.w|0;let _=p*2246822519+f*3266489917|0;if(_=(_^_>>>15)*668265263,_>>>8&3)continue;const g=Kt(p*r+(_>>>10&31)+8,f*r+(_>>>16&31)+8,Ts(h));n.fillRect(g.x,g.y,3,2)}n.restore()}drawBase(t,e,n){const i=e.owner===-1?null:he(e.owner),r=i?.main??ne.neutral,a=e.radius,o=0,l=e.isHQ?16:9;if(e.owner!==-1){const u=Kt(e.x,e.y,o),h=a*3.2,p=t.createRadialGradient(u.x,u.y,0,u.x,u.y,h);p.addColorStop(0,i.glow),p.addColorStop(1,"rgba(0,0,0,0)"),t.save(),t.globalAlpha=.22,t.fillStyle=p,Vn(t,u.x,u.y,h),t.fill(),t.restore()}t.fillStyle=Oe(r,.26),gs(t,e.x,e.y,o,a),t.fill(),t.fillStyle=Oe(r,.14),gs(t,e.x,e.y,o+l,a),t.fill(),t.strokeStyle=r,t.lineWidth=2.5,gs(t,e.x,e.y,o+l,a),t.stroke();const c=e.isHQ?6:4;for(let u=0;u<c;u++){const h=u/c*Math.PI*2+(e.isHQ?0:Math.PI/4);sa(t,e.x+Math.cos(h)*a*.82,e.y+Math.sin(h)*a*.82,o+l,3.5,3.5,e.isHQ?16:11,0,ra(Oe(r,.72)))}const d=Kt(e.x,e.y,o+l);if(e.isHQ){sa(t,e.x,e.y,o+l,a*.3,a*.3,42,0,ra(Oe(r,.34))),sa(t,e.x,e.y,o+l+42,a*.44,a*.44,8,Math.PI/4,ra(r)),t.save(),t.strokeStyle=r,t.globalAlpha=.7,t.lineWidth=3;const u=n*4e-4;for(let h=0;h<3;h++){const p=u+h*Math.PI*2/3,f=Kt(e.x+Math.cos(p)*a*.4,e.y+Math.sin(p)*a*.4,o+l),_=Kt(e.x+Math.cos(p)*a*.92,e.y+Math.sin(p)*a*.92,o+l);t.beginPath(),t.moveTo(f.x,f.y),t.lineTo(_.x,_.y),t.stroke()}t.restore()}else if(t.save(),t.globalAlpha=e.owner===-1?.22:.36,t.fillStyle=r,gs(t,e.x,e.y,o+l,a*.5),t.fill(),t.restore(),e.owner===-1){const u=.5+.5*Math.sin(n*.0022+e.id);t.save(),t.strokeStyle=ne.neutral,t.globalAlpha=.2+u*.35,t.lineWidth=2,gs(t,e.x,e.y,o+l,a+4+u*5),t.stroke(),t.restore()}if(!e.isHQ&&e.capture!==0){const u=Math.abs(e.capture)/Ur;t.save(),t.strokeStyle=he(e.capture>0?0:1).main,t.lineWidth=4,t.lineCap="round",Vn(t,d.x,d.y,a+7,-Math.PI/2,-Math.PI/2+Math.PI*2*u),t.stroke(),t.restore()}if(e.hp<e.maxHp){const u=a*1.8,h=e.hp/e.maxHp,p=d.y-(e.isHQ?74:30);t.fillStyle="rgba(0,0,0,0.6)",t.fillRect(d.x-u/2,p,u,5),t.fillStyle=h>.5?ne.hpGood:h>.22?ne.hpWarn:ne.hpBad,t.fillRect(d.x-u/2,p,u*h,5)}}drawUnit(t,e,n){const i=se[n.type],r=Ws(e.map,n.x,n.y);Ll(t,n.x,n.y,r,i.radius*1.2,.34);const a=Kt(n.x,n.y,r);if(this.sprites.drawUnit(t,n.type,n.owner,n.facing,a.x,a.y),n.hp<i.hp){const o=Kt(n.x,n.y,r+i.radius*2.1),l=i.radius*2.4,c=Ae(n.hp/i.hp,0,1);t.fillStyle="rgba(0,0,0,0.6)",t.fillRect(Math.round(o.x-l/2),Math.round(o.y),l,3),t.fillStyle=c>.5?ne.hpGood:c>.25?ne.hpWarn:ne.hpBad,t.fillRect(Math.round(o.x-l/2),Math.round(o.y),l*c,3)}}drawMech(t,e,n,i){const r=he(n.owner),a=An,o=Ws(e.map,n.x,n.y);let l;if(n.morph>0){const h=1-n.morph/Ri,p=Ri/2;l=(n.morph>p?n.mode!=="JET":n.mode==="JET")?h:1-h}else l=n.mode==="JET"?1:0;const c=o+Va*l;if(Ll(t,n.x,n.y,o,a*(.75+.4*(1-l)),.4-.12*l),l>.05){const h=Kt(n.x,n.y,o),p=Kt(n.x,n.y,c);t.strokeStyle=`rgba(120,180,255,${.18*l})`,t.lineWidth=1,t.setLineDash([3,5]),t.beginPath(),t.moveTo(h.x,h.y),t.lineTo(p.x,p.y),t.stroke(),t.setLineDash([])}const d=Kt(n.x,n.y,c),u=Math.hypot(n.vx,n.vy)/(n.mode==="JET"?$r:eh);if(u>.12){const h=Kt(n.x-Math.cos(n.facing)*a*1.1,n.y-Math.sin(n.facing)*a*1.1,c+4),p=Kt(n.x-Math.cos(n.facing)*(a*2+u*22),n.y-Math.sin(n.facing)*(a*2+u*22),c+4),f=t.createLinearGradient(h.x,h.y,p.x,p.y);f.addColorStop(0,r.glow),f.addColorStop(1,"rgba(0,0,0,0)"),t.strokeStyle=f,t.lineWidth=5*u+2,t.lineCap="round",t.beginPath(),t.moveTo(h.x,h.y),t.lineTo(p.x,p.y),t.stroke(),t.lineCap="butt"}if(this.sprites.drawMech(t,n.owner,l*(Ti-1),n.facing,d.x,d.y),n.morph>0){const h=Math.sin((1-n.morph/Ri)*Math.PI);t.save(),t.globalAlpha=h*.85,t.strokeStyle="#ffffff",t.lineWidth=2;const p=a*(.9+2*(1-h));Vn(t,d.x,d.y,p),t.stroke(),t.restore()}if(n.carryingUnitId>=0){const h=a+14+Math.sin(i*.008)*2;t.strokeStyle=r.glow,t.lineWidth=2,t.setLineDash([4,4]),Vn(t,d.x,d.y,h),t.stroke(),t.setLineDash([])}}drawProjectile(t,e,n){const i=he(n.owner),a=Ws(e.map,n.x,n.y)+(n.hitsGround?16:Va*.85),o=n.kind==="BEAM"?26:n.kind==="SHELL"?15:11,l=Math.hypot(n.vx,n.vy)||1,c=Kt(n.x,n.y,a),d=Kt(n.x-n.vx/l*o,n.y-n.vy/l*o,a);t.save(),t.lineCap="round";const u=t.createLinearGradient(c.x,c.y,d.x,d.y);u.addColorStop(0,"#ffffff"),u.addColorStop(.4,i.main),u.addColorStop(1,"rgba(0,0,0,0)"),t.strokeStyle=u,t.lineWidth=n.kind==="SHELL"?3.5:n.kind==="MISSILE"?3:2,t.beginPath(),t.moveTo(c.x,c.y),t.lineTo(d.x,d.y),t.stroke(),t.restore()}drawEffects(t){const e=this.ctx;e.save();for(const n of t.effects){const i=n.age/n.life,r=1-i,a=Ws(t.map,n.x,n.y),o=Kt(n.x,n.y,a+10);switch(n.kind){case"EXPLOSION":{const l=(7+i*30)*n.scale;e.globalAlpha=r*.9;const c=e.createRadialGradient(o.x,o.y,0,o.x,o.y,l);c.addColorStop(0,"#fff6d8"),c.addColorStop(.35,"#ffb43c"),c.addColorStop(1,"rgba(255,60,0,0)"),e.fillStyle=c,e.beginPath(),e.arc(o.x,o.y,l,0,Math.PI*2),e.fill(),e.globalAlpha=r*.6,e.strokeStyle="#ffd9a0",e.lineWidth=2*r,Vn(e,o.x,o.y+6,l*1.8),e.stroke();break}case"SPARK":e.globalAlpha=r,e.fillStyle="#ffe9a8",e.beginPath(),e.arc(o.x,o.y,2.6*n.scale*(1-i*.5),0,Math.PI*2),e.fill();break;case"CAPTURE":{e.globalAlpha=r*.8,e.strokeStyle="#ffffff",e.lineWidth=3*r,Vn(e,o.x,o.y,30+i*85),e.stroke();break}case"PICKUP":{e.globalAlpha=r,e.strokeStyle="#cfe3ff",e.lineWidth=2,Vn(e,o.x,o.y,42*(1-i)),e.stroke();break}case"REPAIR":e.globalAlpha=r,e.fillStyle=ne.hpGood,e.fillRect(o.x-1,o.y-18-i*10,2,6),e.fillRect(o.x-3,o.y-16-i*10,6,2);break}}e.restore()}drawEdgeMarkers(t,e){const n=this.ctx,i=this.cam.bounds,r=e===0?1:0,a=[],o=h=>h.x<i.x0||h.x>i.x1||h.y<i.y0||h.y>i.y1,l=t.mechs[r];if(l.alive){const h=Kt(l.x,l.y);o(h)&&a.push({p:h,col:he(r).main})}for(const h of t.bases){if(h.owner!==e||h.hp>h.maxHp*.75)continue;const p=Kt(h.x,h.y);o(p)&&a.push({p,col:ne.hpBad})}const c=this.cssW/2,d=this.cssH/2,u=26;for(const h of a){const p=h.p.x-this.cam.x,f=h.p.y-this.cam.y,_=Math.atan2(f,p),g=c-u,x=d-u,v=Math.min(g/Math.abs(Math.cos(_)||1e-4),x/Math.abs(Math.sin(_)||1e-4));n.save(),n.translate(c+Math.cos(_)*v,d+Math.sin(_)*v),n.rotate(_),n.fillStyle=h.col,n.globalAlpha=.9,n.beginPath(),n.moveTo(10,0),n.lineTo(-6,-7),n.lineTo(-6,7),n.closePath(),n.fill(),n.restore()}}}class Gu{kind="2d";cam=new Tu;r;snap=!0;constructor(t){this.r=new zu(t,this.cam)}resize(){this.r.resize()}reset(){this.snap=!0}capture(){}onEvents(){}addShake(t){this.cam.addShake(t)}stickToWorld(t,e){return Ru(t,e)}draw(t,e,n){this.cam.tickShake(Math.random);const i=t.mechs[e];if(i.alive||this.snap){const r=Kt(i.x,i.y);this.cam.follow(r.x,r.y,Cu(t.map),this.snap),this.snap=!1}this.r.draw(t,e,n)}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ko="188",Vu=0,Hl=1,Wu=2,Ps=1,Xu=2,As=3,Li=0,We=1,gn=2,ji=0,ts=1,Ls=2,zl=3,Gl=4,qu=5,Zi=100,Yu=101,Ku=102,$u=103,Ju=104,Zu=200,Qu=201,ju=202,tf=203,mh=204,gh=205,ef=206,nf=207,sf=208,rf=209,af=210,of=211,lf=212,cf=213,hf=214,Wa=0,Xa=1,qa=2,Is=3,Ya=4,Ka=5,$a=6,Ja=7,Ho=0,df=1,uf=2,Zn=0,xh=1,_h=2,vh=3,zo=4,Mh=5,yh=6,Sh=7,Eh=300,mi=301,Ii=302,Sr=303,Er=304,Za=1e3,Yn=1001,Qa=1002,pe=1003,oa=1004,Vl=1005,Ve=1006,ff=1007,rs=1008,Je=1009,bh=1010,wh=1011,Ds=1012,Go=1013,Un=1014,Ze=1015,Nn=1016,Vo=1017,Wo=1018,as=1020,Th=35902,Ah=35899,Rh=1021,Ch=1022,Pn=1023,jn=1026,qn=1027,Xo=1028,qo=1029,Di=1030,Yo=1031,Ko=1033,br=33776,wr=33777,Tr=33778,Ar=33779,ja=35840,to=35841,eo=35842,no=35843,io=36196,so=37492,ro=37496,ao=37488,oo=37489,Fr=37490,lo=37491,co=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,xo=37815,_o=37816,vo=37817,Mo=37818,yo=37819,So=37820,Eo=37821,bo=36492,wo=36494,To=36495,Ao=36283,Ro=36284,Or=36285,Co=36286,pf=3200,Br=0,mf=1,hi="",$e="srgb",kr="srgb-linear",Hr="linear",Qt="srgb",la=7680,gf=519,xf=512,_f=513,vf=514,Ph=515,Mf=516,yf=517,Lh=518,Ih=519,Sf=35044,Wl=35048,Xl="300 es",xn=2e3,Us=2001;function Ef(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bf(){const s=zr("canvas");return s.style.display="block",s}const ql={};function Yl(...s){const t="THREE."+s.shift();console.log(t,...s)}function Dh(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ut(...s){s=Dh(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Jt(...s){s=Dh(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Kn(...s){const t=s.join(" ");t in ql||(ql[t]=!0,Ut(...s))}function wf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Tf={[Wa]:Wa,[qa]:$a,[Ya]:Ya,[Is]:Ka,[Xa]:Xa,[$a]:qa,[Ja]:Ja,[Ka]:Is};class Ui{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ca=Math.PI/180,Po=180/Math.PI;function Bs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[s&255]+Ie[s>>8&255]+Ie[s>>16&255]+Ie[s>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Xt(s,t,e){return Math.max(t,Math.min(e,s))}function Af(s,t){return(s%t+t)%t}function ha(s,t,e){return(1-e)*s+e*t}function Lo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function $o(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=$o(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Cf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=$o(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}class Ot{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ti{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],d=n[i+2],u=n[i+3],h=r[a+0],p=r[a+1],f=r[a+2],_=r[a+3];if(u!==_||l!==h||c!==p||d!==f){let g=l*h+c*p+d*f+u*_;g<0&&(h=-h,p=-p,f=-f,_=-_,g=-g);let x=1-o;if(g<.9995){const v=Math.acos(g),w=Math.sin(v);x=Math.sin(x*v)/w,o=Math.sin(o*v)/w,l=l*x+h*o,c=c*x+p*o,d=d*x+f*o,u=u*x+_*o}else{l=l*x+h*o,c=c*x+p*o,d=d*x+f*o,u=u*x+_*o;const v=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=v,c*=v,d*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],u=r[a],h=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+d*u+l*p-c*h,t[e+1]=l*f+d*h+c*u-o*p,t[e+2]=c*f+d*p+o*h-l*u,t[e+3]=d*f-o*u-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),u=o(r/2),h=l(n/2),p=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*p*f,this._y=c*p*u-h*d*f,this._z=c*d*f+h*p*u,this._w=c*d*u-h*p*f;break;case"YXZ":this._x=h*d*u+c*p*f,this._y=c*p*u-h*d*f,this._z=c*d*f-h*p*u,this._w=c*d*u+h*p*f;break;case"ZXY":this._x=h*d*u-c*p*f,this._y=c*p*u+h*d*f,this._z=c*d*f+h*p*u,this._w=c*d*u-h*p*f;break;case"ZYX":this._x=h*d*u-c*p*f,this._y=c*p*u+h*d*f,this._z=c*d*f-h*p*u,this._w=c*d*u+h*p*f;break;case"YZX":this._x=h*d*u+c*p*f,this._y=c*p*u+h*d*f,this._z=c*d*f-h*p*u,this._w=c*d*u-h*p*f;break;case"XZY":this._x=h*d*u-c*p*f,this._y=c*p*u-h*d*f,this._z=c*d*f+h*p*u,this._w=c*d*u+h*p*f;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],u=e[10],h=n+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+i*c-r*l,this._y=i*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-i*o,this._w=a*d-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),d=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=i+l*u+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const da=new B,Kl=new ti;class Ft{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],p=n[5],f=n[8],_=i[0],g=i[3],x=i[6],v=i[1],w=i[4],b=i[7],T=i[2],M=i[5],m=i[8];return r[0]=a*_+o*v+l*T,r[3]=a*g+o*w+l*M,r[6]=a*x+o*b+l*m,r[1]=c*_+d*v+u*T,r[4]=c*g+d*w+u*M,r[7]=c*x+d*b+u*m,r[2]=h*_+p*v+f*T,r[5]=h*g+p*w+f*M,r[8]=h*x+p*b+f*m,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=d*a-o*c,h=o*l-d*r,p=c*r-a*l,f=e*u+n*h+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/f;return t[0]=u*_,t[1]=(i*c-d*n)*_,t[2]=(o*n-i*a)*_,t[3]=h*_,t[4]=(d*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ua.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ua=new Ft,$l=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pf(){const s={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?Hr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[kr]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:$l,fromXYZ:Jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:$l,fromXYZ:Jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),s}const qt=Pf();function Qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Oi;class Lf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oi===void 0&&(Oi=zr("canvas")),Oi.width=t.width,Oi.height=t.height;const i=Oi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Oi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let If=0;class Jo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(fa(i[a].image)):r.push(fa(i[a]))}else r=fa(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function fa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Lf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}let Df=0;const pa=new B;class Be extends Ui{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=Yn,i=Yn,r=Ve,a=rs,o=Pn,l=Je,c=Be.DEFAULT_ANISOTROPY,d=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Bs(),this.name="",this.source=new Jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pa).x}get height(){return this.source.getSize(pa).y}get depth(){return this.source.getSize(pa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Za:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Za:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Eh;Be.DEFAULT_ANISOTROPY=1;class de{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Xt(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],f=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(f-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(f+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,b=(p+1)/2,T=(x+1)/2,M=(d+h)/4,m=(u+_)/4,y=(f+g)/4;return w>b&&w>T?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=M/n,r=m/n):b>T?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=M/i,r=y/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=m/r,i=y/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-f)*(g-f)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(g-f)/v,this.y=(u-_)/v,this.z=(h-d)/v,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uf extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Be({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Jo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends Uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uh extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pe,this.minFilter=pe,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nf extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pe,this.minFilter=pe,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class te{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,d,u,h,p,f,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,d,u,h,p,f,_,g)}set(t,e,n,i,r,a,o,l,c,d,u,h,p,f,_,g){const x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=d,x[10]=u,x[14]=h,x[3]=p,x[7]=f,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const h=a*d,p=a*u,f=o*d,_=o*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*d,p=l*u,f=c*d,_=c*u;e[0]=h+_*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*d,e[9]=-o,e[2]=p*o-f,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*d,p=l*u,f=c*d,_=c*u;e[0]=h-_*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*d,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*d,p=a*u,f=o*d,_=o*u;e[0]=l*d,e[4]=f*c-p,e[8]=h*c+_,e[1]=l*u,e[5]=_*c+h,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,p=a*c,f=o*l,_=o*c;e[0]=l*d,e[4]=_-h*u,e[8]=f*u+p,e[1]=u,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=p*u+f,e[10]=h-_*u}else if(t.order==="XZY"){const h=a*l,p=a*c,f=o*l,_=o*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=h*u+_,e[5]=a*d,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*d,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ff,t,Of)}lookAt(t,e,n){const i=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),ii.crossVectors(n,qe),ii.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),ii.crossVectors(n,qe)),ii.normalize(),Xs.crossVectors(qe,ii),i[0]=ii.x,i[4]=Xs.x,i[8]=qe.x,i[1]=ii.y,i[5]=Xs.y,i[9]=qe.y,i[2]=ii.z,i[6]=Xs.z,i[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],p=n[13],f=n[2],_=n[6],g=n[10],x=n[14],v=n[3],w=n[7],b=n[11],T=n[15],M=i[0],m=i[4],y=i[8],P=i[12],R=i[1],I=i[5],N=i[9],D=i[13],z=i[2],G=i[6],J=i[10],H=i[14],Z=i[3],W=i[7],Q=i[11],gt=i[15];return r[0]=a*M+o*R+l*z+c*Z,r[4]=a*m+o*I+l*G+c*W,r[8]=a*y+o*N+l*J+c*Q,r[12]=a*P+o*D+l*H+c*gt,r[1]=d*M+u*R+h*z+p*Z,r[5]=d*m+u*I+h*G+p*W,r[9]=d*y+u*N+h*J+p*Q,r[13]=d*P+u*D+h*H+p*gt,r[2]=f*M+_*R+g*z+x*Z,r[6]=f*m+_*I+g*G+x*W,r[10]=f*y+_*N+g*J+x*Q,r[14]=f*P+_*D+g*H+x*gt,r[3]=v*M+w*R+b*z+T*Z,r[7]=v*m+w*I+b*G+T*W,r[11]=v*y+w*N+b*J+T*Q,r[15]=v*P+w*D+b*H+T*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],u=t[6],h=t[10],p=t[14],f=t[3],_=t[7],g=t[11],x=t[15],v=l*p-c*h,w=o*p-c*u,b=o*h-l*u,T=a*p-c*d,M=a*h-l*d,m=a*u-o*d;return e*(_*v-g*w+x*b)-n*(f*v-g*T+x*M)+i*(f*w-_*T+x*m)-r*(f*b-_*M+g*m)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(r*d-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=t[9],h=t[10],p=t[11],f=t[12],_=t[13],g=t[14],x=t[15],v=e*o-n*a,w=e*l-i*a,b=e*c-r*a,T=n*l-i*o,M=n*c-r*o,m=i*c-r*l,y=d*_-u*f,P=d*g-h*f,R=d*x-p*f,I=u*g-h*_,N=u*x-p*_,D=h*x-p*g,z=v*D-w*N+b*I+T*R-M*P+m*y;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/z;return t[0]=(o*D-l*N+c*I)*G,t[1]=(i*N-n*D-r*I)*G,t[2]=(_*m-g*M+x*T)*G,t[3]=(h*M-u*m-p*T)*G,t[4]=(l*R-a*D-c*P)*G,t[5]=(e*D-i*R+r*P)*G,t[6]=(g*b-f*m-x*w)*G,t[7]=(d*m-h*b+p*w)*G,t[8]=(a*N-o*R+c*y)*G,t[9]=(n*R-e*N-r*y)*G,t[10]=(f*M-_*b+x*v)*G,t[11]=(u*b-d*M-p*v)*G,t[12]=(o*P-a*I-l*y)*G,t[13]=(e*I-n*P+i*y)*G,t[14]=(_*w-f*T-g*v)*G,t[15]=(d*T-u*w+h*v)*G,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*a,0,c*l-i*o,d*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,u=o+o,h=r*c,p=r*d,f=r*u,_=a*d,g=a*u,x=o*u,v=l*c,w=l*d,b=l*u,T=n.x,M=n.y,m=n.z;return i[0]=(1-(_+x))*T,i[1]=(p+b)*T,i[2]=(f-w)*T,i[3]=0,i[4]=(p-b)*M,i[5]=(1-(h+x))*M,i[6]=(g+v)*M,i[7]=0,i[8]=(f+w)*m,i[9]=(g-v)*m,i[10]=(1-(h+_))*m,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bi.set(i[0],i[1],i[2]).length();const o=Bi.set(i[4],i[5],i[6]).length(),l=Bi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),dn.copy(this);const c=1/a,d=1/o,u=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=d,dn.elements[5]*=d,dn.elements[6]*=d,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=xn,l=!1){const c=this.elements,d=2*r/(e-t),u=2*r/(n-i),h=(e+t)/(e-t),p=(n+i)/(n-i);let f,_;if(l)f=r/(a-r),_=a*r/(a-r);else if(o===xn)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Us)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=xn,l=!1){const c=this.elements,d=2/(e-t),u=2/(n-i),h=-(e+t)/(e-t),p=-(n+i)/(n-i);let f,_;if(l)f=1/(a-r),_=a/(a-r);else if(o===xn)f=-2/(a-r),_=-(a+r)/(a-r);else if(o===Us)f=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bi=new B,dn=new te,Ff=new B(0,0,0),Of=new B(1,1,1),ii=new B,Xs=new B,qe=new B,Zl=new te,Ql=new ti;class vn{constructor(t=0,e=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],d=i[9],u=i[2],h=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class Nh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bf=0;const jl=new B,ki=new ti,Bn=new te,qs=new B,xs=new B,kf=new B,Hf=new ti,tc=new B(1,0,0),ec=new B(0,1,0),nc=new B(0,0,1),ic={type:"added"},zf={type:"removed"},Hi={type:"childadded",child:null},ma={type:"childremoved",child:null};let ga=!0,xa=!0;class ke extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new B,e=new vn,n=new ti,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Ft}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=ga,this.matrixWorldAutoUpdate=xa,this.matrixWorldNeedsUpdate=!1,this.layers=new Nh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(tc,t)}rotateY(t){return this.rotateOnAxis(ec,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tc,t)}translateY(t){return this.translateOnAxis(ec,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(xs,qs,this.up):Bn.lookAt(qs,xs,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(Bn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ic),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zf),ma.child=t,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ic),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),u=a(t.shapes),h=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ga}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ga=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xa=t}}ke.DEFAULT_UP=new B(0,1,0);class $n extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gf={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&h>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},Mi={h:0,s:0,l:0};function va(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=qt.workingColorSpace){if(t=Af(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=va(a,r,t+1/3),this.g=va(a,r,t),this.b=va(a,r,t-1/3)}return qt.colorSpaceToWorking(this,i),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=Fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return qt.workingToColorSpace(De.copy(this),t),Math.round(Xt(De.r*255,0,255))*65536+Math.round(Xt(De.g*255,0,255))*256+Math.round(Xt(De.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(De.copy(this),e);const n=De.r,i=De.g,r=De.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=$e){qt.workingToColorSpace(De.copy(this),t);const e=De.r,n=De.g,i=De.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(Mi),un.s===0&&(un.h=Mi.h),Mi.s===0&&(Mi.h=un.h);const n=ha(un.h,Mi.h,e),i=ha(un.s,Mi.s,e),r=ha(un.l,Mi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new wt;wt.NAMES=Fh;class Zo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new wt(t),this.near=e,this.far=n}clone(){return new Zo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sc extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const fn=new B,kn=new B,Ma=new B,Hn=new B,zi=new B,Gi=new B,rc=new B,ya=new B,Sa=new B,Ea=new B,ba=new de,wa=new de,Ta=new de;class di{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fn.subVectors(t,e),i.cross(fn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){fn.subVectors(i,e),kn.subVectors(n,e),Ma.subVectors(t,e);const a=fn.dot(fn),o=fn.dot(kn),l=fn.dot(Ma),c=kn.dot(kn),d=kn.dot(Ma),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,p=(c*l-o*d)*h,f=(a*d-o*l)*h;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return ba.setScalar(0),wa.setScalar(0),Ta.setScalar(0),ba.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ta.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ba,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(Ta,r.z),a}static isFrontFacing(t,e,n,i){return fn.subVectors(n,e),kn.subVectors(t,e),fn.cross(kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),fn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return di.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;zi.subVectors(i,n),Gi.subVectors(r,n),ya.subVectors(t,n);const l=zi.dot(ya),c=Gi.dot(ya);if(l<=0&&c<=0)return e.copy(n);Sa.subVectors(t,i);const d=zi.dot(Sa),u=Gi.dot(Sa);if(d>=0&&u<=d)return e.copy(i);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(zi,a);Ea.subVectors(t,r);const p=zi.dot(Ea),f=Gi.dot(Ea);if(f>=0&&p<=f)return e.copy(r);const _=p*c-l*f;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Gi,o);const g=d*f-p*u;if(g<=0&&u-d>=0&&p-f>=0)return rc.subVectors(r,i),o=(u-d)/(u-d+(p-f)),e.copy(i).addScaledVector(rc,o);const x=1/(g+_+h);return a=_*x,o=h*x,e.copy(n).addScaledVector(zi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ni{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_s),Ks.subVectors(this.max,_s),Vi.subVectors(t.a,_s),Wi.subVectors(t.b,_s),Xi.subVectors(t.c,_s),!Aa(Vf,Vi,Wi,Xi,Ks)))return!1;si.subVectors(Wi,Vi),ri.subVectors(Xi,Wi),yi.subVectors(Vi,Xi);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-yi.z,yi.y,si.z,0,-si.x,ri.z,0,-ri.x,yi.z,0,-yi.x,-si.y,si.x,0,-ri.y,ri.x,0,-yi.y,yi.x,0];return Aa(e,Vi,Wi,Xi,Ks)?($s.crossVectors(si,ri),e=[$s.x,$s.y,$s.z],Aa(e,Vi,Wi,Xi,Ks)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const zn=[new B,new B,new B,new B,new B,new B,new B,new B],pn=new B,Ys=new Ni,Vi=new B,Wi=new B,Xi=new B,si=new B,ri=new B,yi=new B,_s=new B,Ks=new B,$s=new B,Si=new B,Vf=[1,0,0,0,1,0,0,0,1];function Aa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Si.fromArray(s,r);const o=i.x*Math.abs(Si.x)+i.y*Math.abs(Si.y)+i.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),d=n.dot(Si);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const _e=new B,Js=new Ot;let Wf=0;class Qe extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sf,this.updateRanges=[],this.gpuType=Ze,this.version=0,this._normalizationScale=t!==void 0?$o(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Js.fromBufferAttribute(this,e),Js.applyMatrix3(t),this.setXY(e,Js.x,Js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cf(t,this.array)}}class Oh extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bh extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ee extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Xf=new Ni,vs=new B,Ra=new B;class ks{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(Ra)),this.expandByPoint(vs.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let qf=0;const rn=new te,Ca=new ke,qi=new B,Ye=new Ni,Ms=new Ni,Sn=new B,Zs=new B,Qs=new B;class je extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ef(t)?Bh:Oh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Zs.addVectors(this.boundingBox.min,Ye.min),Qs.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Zs),this.boundingBox.expandByPoint(Qs)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Zs.addVectors(Ye.min,Ms.min),Qs.addVectors(Ye.max,Ms.max),Ye.expandByPoint(Zs),Ye.expandByPoint(Qs)):(Ye.expandByPoint(Ms.min),Ye.expandByPoint(Ms.max))}Ye.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Sn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Sn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Sn.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(t,c),Sn.add(qi)),i=Math.max(i,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new B,l[P]=new B;const d=new B,u=new B,h=new B,p=new Ot,f=new Ot,_=new Ot,g=new B,x=new B;function v(P,R,I){c[P]=c[R]=c[I]=1,d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,I),p.fromBufferAttribute(r,P),f.fromBufferAttribute(r,R),_.fromBufferAttribute(r,I),u.sub(d),h.sub(d),f.sub(p),_.sub(p);const N=1/(f.x*_.y-_.x*f.y);isFinite(N)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(N),x.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(N),o[P].add(g),o[R].add(g),o[I].add(g),l[P].add(x),l[R].add(x),l[I].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){const I=w[P],N=I.start,D=I.count;for(let z=N,G=Math.min(t.count,N+D);z<G;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const b=new B,T=new B,M=new B,m=new B;function y(P){M.fromBufferAttribute(i,P),m.copy(M);const R=o[P];b.copy(R),b.sub(M.multiplyScalar(M.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),T.crossVectors(m,R);const N=T.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,N)}for(let P=0,R=n.count;P<R;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const i=new B,r=new B,a=new B,o=new B,l=new B,c=new B,d=new B,u=new B;if(t)for(let h=0,p=t.count;h<p;h+=3){const f=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let p=0,f=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let x=0;x<d;x++)h[f++]=c[p++]}return new Qe(h,d,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new je,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const p=c[u];d.push(p.toJSON(t.data))}d.length>0&&(i[l]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pa=new B,Yf=new B,Kf=new Ft;class ci{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Pa.subVectors(n,e).cross(Yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Pa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Kf.getNormalMatrix(t),i=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let $f=0;class ds extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=ts,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Gn=new B,La=new B,js=new B,tr=new B;class Jf{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){La.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),tr.copy(this.origin).sub(La);const r=t.distanceTo(e)*.5,a=-this.direction.dot(js),o=tr.dot(this.direction),l=-tr.dot(js),c=tr.lengthSq(),d=Math.abs(1-a*a);let u,h,p,f;if(d>0)if(u=a*l-o,h=a*o-l,f=r*d,u>=0)if(h>=-f)if(h<=f){const _=1/d;u*=_,h*=_,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-f?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c):h<=f?(u=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(La).addScaledVector(js,h),p}intersectSphere(t,e){if(t.radius<0)return null;Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=t.x-a.x,h=t.y-a.y,p=t.z-a.z,f=e.x-a.x,_=e.y-a.y,g=e.z-a.z,x=n.x-a.x,v=n.y-a.y,w=n.z-a.z,b=Math.abs(l),T=Math.abs(c),M=Math.abs(d);let m,y,P,R,I,N,D,z,G,J,H,Z;if(b>=T&&b>=M?(P=l,N=u,G=f,Z=x,l>=0?(m=c,y=d,R=h,I=p,D=_,z=g,J=v,H=w):(m=d,y=c,R=p,I=h,D=g,z=_,J=w,H=v)):T>=M?(P=c,N=h,G=_,Z=v,c>=0?(m=d,y=l,R=p,I=u,D=g,z=f,J=w,H=x):(m=l,y=d,R=u,I=p,D=f,z=g,J=x,H=w)):(P=d,N=p,G=g,Z=w,d>=0?(m=l,y=c,R=u,I=h,D=f,z=_,J=x,H=v):(m=c,y=l,R=h,I=u,D=_,z=f,J=v,H=x)),P===0)return null;const W=m/P,Q=y/P,gt=1/P,xt=R-W*N,Gt=I-Q*N,K=D-W*G,ft=z-Q*G,vt=J-W*Z,At=H-Q*Z,pt=vt*ft-At*K,Nt=xt*At-Gt*vt,ge=K*Gt-ft*xt;if(i){if(pt<0||Nt<0||ge<0)return null}else if((pt<0||Nt<0||ge<0)&&(pt>0||Nt>0||ge>0))return null;const Rt=pt+Nt+ge;if(Rt===0)return null;const Zt=gt*(pt*N+Nt*G+ge*Z);return(Rt>0?Zt<0:Zt>0)?null:this.at(Zt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rr extends ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ac=new te,Ei=new Jf,er=new ks,oc=new B,nr=new B,ir=new B,sr=new B,lc=new B,cc=new B,hc=new B,rr=new Ot,ar=new Ot,or=new Ot,Ia=new de,lr=new de,dc=new B,cr=new B;class Ue extends ke{constructor(t=new je,e=new Rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){lr.setScalar(0);for(let c=0,d=a.length;c<d;c++){const u=l[c];u!==0&&(Ia.fromBufferAttribute(a[c],e),o?lr.addScaledVector(Ia,u):lr.addScaledVector(Ia.sub(n),u))}n.add(lr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(er.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(er,oc)===null||Ei.origin.distanceToSquared(oc)>(t.far-t.near)**2))&&(ac.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(ac),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,_=h.length;f<_;f++){const g=h[f],x=a[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,T=w;b<T;b+=3){const M=o.getX(b),m=o.getX(b+1),y=o.getX(b+2);i=hr(this,x,t,n,c,d,u,M,m,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const f=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=f,x=_;g<x;g+=3){const v=o.getX(g),w=o.getX(g+1),b=o.getX(g+2);i=hr(this,a,t,n,c,d,u,v,w,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,_=h.length;f<_;f++){const g=h[f],x=a[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,T=w;b<T;b+=3){const M=b,m=b+1,y=b+2;i=hr(this,x,t,n,c,d,u,M,m,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=f,x=_;g<x;g+=3){const v=g,w=g+1,b=g+2;i=hr(this,a,t,n,c,d,u,v,w,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Zf(s,t,e,n,i,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Li,o),l===null)return null;cr.copy(o),cr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(cr);return c<e.near||c>e.far?null:{distance:c,point:cr.clone(),object:s}}function hr(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,nr),s.getVertexAttribute("position",l,ir),s.getVertexAttribute("position",c,sr);const d=Zf(s,t,e,n,nr,ir,sr,dc);if(d){const u=new B;di.getBarycoord(dc,nr,ir,sr,u),i&&(s.getVertexAttribute("uv",o,rr),s.getVertexAttribute("uv",l,ar),s.getVertexAttribute("uv",c,or),d.uv=new Ot().addScaledVector(rr,u.x).addScaledVector(ar,u.y).addScaledVector(or,u.z)),r&&(s.getVertexAttribute("uv1",o,rr),s.getVertexAttribute("uv1",l,ar),s.getVertexAttribute("uv1",c,or),d.uv1=new Ot().addScaledVector(rr,u.x).addScaledVector(ar,u.y).addScaledVector(or,u.z)),a&&(s.getVertexAttribute("normal",o,lc),s.getVertexAttribute("normal",l,cc),s.getVertexAttribute("normal",c,hc),d.normal=new B().addScaledVector(lc,u.x).addScaledVector(cc,u.y).addScaledVector(hc,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new B,materialIndex:0};di.getNormal(nr,ir,sr,h.normal),d.face=h,d.barycoord=u}return d}class kh extends Be{constructor(t=null,e=1,n=1,i,r,a,o,l,c=pe,d=pe,u,h){super(null,a,o,l,c,d,i,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gr extends Qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yi=new te,uc=new te,dr=[],fc=new Ni,Qf=new te,ys=new Ue,Ss=new ks;class Io extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),fc.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(fc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Ss.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Yi),uc.multiplyMatrices(n,Yi),ys.matrixWorld=uc,ys.raycast(t,dr);for(let a=0,o=dr.length;a<o;a++){const l=dr[a];l.instanceId=r,l.object=this,e.push(l)}dr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kh(new Float32Array(i*this.count),i,this.count,Xo,Ze));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const bi=new ks,jf=new Ot(.5,.5),ur=new B;class Ns{constructor(t=new ci,e=new ci,n=new ci,i=new ci,r=new ci,a=new ci){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],p=r[7],f=r[8],_=r[9],g=r[10],x=r[11],v=r[12],w=r[13],b=r[14],T=r[15];if(i[0].setComponents(c-a,p-d,x-f,T-v).normalize(),i[1].setComponents(c+a,p+d,x+f,T+v).normalize(),i[2].setComponents(c+o,p+u,x+_,T+w).normalize(),i[3].setComponents(c-o,p-u,x-_,T-w).normalize(),n)i[4].setComponents(l,h,g,b).normalize(),i[5].setComponents(c-l,p-h,x-g,T-b).normalize();else if(i[4].setComponents(c-l,p-h,x-g,T-b).normalize(),e===xn)i[5].setComponents(c+l,p+h,x+g,T+b).normalize();else if(e===Us)i[5].setComponents(l,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){bi.center.set(0,0,0);const e=jf.distanceTo(t.center);return bi.radius=.7071067811865476+e,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ur.x=i.normal.x>0?t.max.x:t.min.x,ur.y=i.normal.y>0?t.max.y:t.min.y,ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const pc=new te;class Qo{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ns),n[i].setFromProjectionMatrix(pc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ns),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Qo().copy(this)}}class Hh extends Be{constructor(t=[],e=mi,n,i,r,a,o,l,c,d){super(t,e,n,i,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class os extends Be{constructor(t,e,n=Un,i,r,a,o=pe,l=pe,c,d=jn,u=1){if(d!==jn&&d!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:u};super(h,i,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class zh extends os{constructor(t,e=Un,n=mi,i,r,a=pe,o=pe,l,c=jn){const d={width:t,height:t,depth:1},u=[d,d,d,d,d,d];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Gh extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ln extends je{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(u,2));function f(_,g,x,v,w,b,T,M,m,y,P){const R=b/m,I=T/y,N=b/2,D=T/2,z=M/2,G=m+1,J=y+1;let H=0,Z=0;const W=new B;for(let Q=0;Q<J;Q++){const gt=Q*I-D;for(let xt=0;xt<G;xt++){const Gt=xt*R-N;W[_]=Gt*v,W[g]=gt*w,W[x]=z,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[x]=M>0?1:-1,d.push(W.x,W.y,W.z),u.push(xt/m),u.push(1-Q/y),H+=1}}for(let Q=0;Q<y;Q++)for(let gt=0;gt<m;gt++){const xt=h+gt+G*Q,Gt=h+gt+G*(Q+1),K=h+(gt+1)+G*(Q+1),ft=h+(gt+1)+G*Q;l.push(xt,Gt,ft),l.push(Gt,K,ft),Z+=6}o.addGroup(p,Z,P),p+=Z,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class an extends je{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const d=[],u=[],h=[],p=[];let f=0;const _=[],g=n/2;let x=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(p,2));function v(){const b=new B,T=new B;let M=0;const m=(e-t)/n;for(let y=0;y<=r;y++){const P=[],R=y/r,I=R*(e-t)+t;for(let N=0;N<=i;N++){const D=N/i,z=D*l+o,G=Math.sin(z),J=Math.cos(z);T.x=I*G,T.y=-R*n+g,T.z=I*J,u.push(T.x,T.y,T.z),b.set(G,m,J).normalize(),h.push(b.x,b.y,b.z),p.push(D,1-R),P.push(f++)}_.push(P)}for(let y=0;y<i;y++)for(let P=0;P<r;P++){const R=_[P][y],I=_[P+1][y],N=_[P+1][y+1],D=_[P][y+1];(t>0||P!==0)&&(d.push(R,I,D),M+=3),(e>0||P!==r-1)&&(d.push(I,N,D),M+=3)}c.addGroup(x,M,0),x+=M}function w(b){const T=f,M=new Ot,m=new B;let y=0;const P=b===!0?t:e,R=b===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*R,0),h.push(0,R,0),p.push(.5,.5),f++;const I=f;for(let N=0;N<=i;N++){const z=N/i*l+o,G=Math.cos(z),J=Math.sin(z);m.x=P*J,m.y=g*R,m.z=P*G,u.push(m.x,m.y,m.z),h.push(0,R,0),M.x=G*.5+.5,M.y=J*.5*R+.5,p.push(M.x,M.y),f++}for(let N=0;N<i;N++){const D=T+N,z=I+N;b===!0?d.push(z,z+1,D):d.push(z+1,z,D),y+=3}c.addGroup(x,y,b===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vr extends an{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Vr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zr extends je{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),d(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const w=new B,b=new B,T=new B;for(let M=0;M<e.length;M+=3)p(e[M+0],w),p(e[M+1],b),p(e[M+2],T),l(w,b,T,v)}function l(v,w,b,T){const M=T+1,m=[];for(let y=0;y<=M;y++){m[y]=[];const P=v.clone().lerp(b,y/M),R=w.clone().lerp(b,y/M),I=M-y;for(let N=0;N<=I;N++)N===0&&y===M?m[y][N]=P:m[y][N]=P.clone().lerp(R,N/I)}for(let y=0;y<M;y++)for(let P=0;P<2*(M-y)-1;P++){const R=Math.floor(P/2);P%2===0?(h(m[y][R+1]),h(m[y+1][R]),h(m[y][R])):(h(m[y][R+1]),h(m[y+1][R+1]),h(m[y+1][R]))}}function c(v){const w=new B;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(v),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function d(){const v=new B;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];const b=g(v)/2/Math.PI+.5,T=x(v)/Math.PI+.5;a.push(b,1-T)}f(),u()}function u(){for(let v=0;v<a.length;v+=6){const w=a[v+0],b=a[v+2],T=a[v+4],M=Math.max(w,b,T),m=Math.min(w,b,T);M>.9&&m<.1&&(w<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function p(v,w){const b=v*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function f(){const v=new B,w=new B,b=new B,T=new B,M=new Ot,m=new Ot,y=new Ot;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),M.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),T.copy(v).add(w).add(b).divideScalar(3);const I=g(T);_(M,R+0,v,I),_(m,R+2,w,I),_(y,R+4,b,I)}}function _(v,w,b,T){T<0&&v.x===1&&(a[w]=v.x-1),b.x===0&&b.z===0&&(a[w]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.vertices,t.indices,t.radius,t.detail)}}class jo extends Zr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jo(t.radius,t.detail)}}class Wr extends Zr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wr(t.radius,t.detail)}}class Hs extends je{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,u=t/o,h=e/l,p=[],f=[],_=[],g=[];for(let x=0;x<d;x++){const v=x*h-a;for(let w=0;w<c;w++){const b=w*u-r;f.push(b,-v,0),_.push(0,0,1),g.push(w/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){const w=v+c*x,b=v+c*(x+1),T=v+1+c*(x+1),M=v+1+c*x;p.push(w,b,M),p.push(b,T,M)}this.setIndex(p),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xr extends je{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],d=[];let u=t;const h=(e-t)/i,p=new B,f=new Ot;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const x=r+g/n*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,d.push(f.x,f.y)}u+=h}for(let _=0;_<i;_++){const g=_*(n+1);for(let x=0;x<n;x++){const v=x+g,w=v,b=v+n+1,T=v+n+2,M=v+1;o.push(w,b,M),o.push(b,T,M)}}this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}function ls(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(mc(i))i.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(mc(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Fe(s){const t={};for(let e=0;e<s.length;e++){const n=ls(s[e]);for(const i in n)t[i]=n[i]}return t}function mc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function tp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Vh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const ep={clone:ls,merge:Fe};var np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ei extends ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new wt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new de().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ft().fromArray(i.value);break;case"m4":this.uniforms[n].value=new te().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class sp extends ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Do extends ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gc extends ds{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class rp extends ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ap extends ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class tl extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class xc extends tl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Da=new te,_c=new B,vc=new B;class Wh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=Je,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;_c.setFromMatrixPosition(t.matrixWorld),e.position.copy(_c),vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Da,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const fr=new B,pr=new ti,En=new B;class Xh extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fr,pr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fr,pr,En.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fr,pr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fr,pr,En.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const ai=new B,Mc=new Ot,yc=new Ot;class on extends Xh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Mc,yc),e.subVectors(yc,Mc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ca*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class op extends Wh{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}}class lp extends tl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new op}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class el extends Xh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cp extends Wh{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sc extends tl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new cp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class hp extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Ki=-90,$i=1;class nl extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new on(Ki,$i,t,e);i.layers=this.layers,this.add(i);const r=new on(Ki,$i,t,e);r.layers=this.layers,this.add(r);const a=new on(Ki,$i,t,e);a.layers=this.layers,this.add(a);const o=new on(Ki,$i,t,e);o.layers=this.layers,this.add(o);const l=new on(Ki,$i,t,e);l.layers=this.layers,this.add(l);const c=new on(Ki,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(u,h,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class dp extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Ec(s,t,e,n){const i=up(n);switch(e){case Rh:return s*t;case Xo:return s*t/i.components*i.byteLength;case qo:return s*t/i.components*i.byteLength;case Di:return s*t*2/i.components*i.byteLength;case Yo:return s*t*2/i.components*i.byteLength;case Ch:return s*t*3/i.components*i.byteLength;case Pn:return s*t*4/i.components*i.byteLength;case Ko:return s*t*4/i.components*i.byteLength;case br:case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case to:case no:return Math.max(s,16)*Math.max(t,8)/4;case ja:case eo:return Math.max(s,8)*Math.max(t,8)/2;case io:case so:case ao:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ro:case Fr:case lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case uo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case po:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case mo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case go:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case _o:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case So:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case bo:case wo:case To:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ao:case Ro:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Or:case Co:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function up(s){switch(s){case Je:case bh:return{byteLength:1,components:1};case Ds:case wh:case Nn:return{byteLength:2,components:1};case Vo:case Wo:return{byteLength:2,components:4};case Un:case Go:case Ze:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ko}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ko);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qh(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function fp(s){const t=new WeakMap;function e(l,c){const d=l.array,u=l.usage,h=d.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,d,u),l.onUploadCallback();let f;if(d instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=s.HALF_FLOAT;else if(d instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=s.SHORT;else if(d instanceof Uint32Array)f=s.UNSIGNED_INT;else if(d instanceof Int32Array)f=s.INT;else if(d instanceof Int8Array)f=s.BYTE;else if(d instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){const u=c.array,h=c.updateRanges;if(s.bindBuffer(d,l),h.length===0)s.bufferSubData(d,0,u);else{h.sort(i);let p=0;for(let f=1;f<h.length;f++){const _=h[p],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,h[p]=g)}h.length=p+1;for(let f=0,_=h.length;f<_;f++){const g=h[f];s.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,rm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,um=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Em=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,M0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,y0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,S0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,T0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,R0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,I0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,U0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,N0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,B0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,G0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,V0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,X0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ht={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:xp,alphatest_fragment:_p,alphatest_pars_fragment:vp,aomap_fragment:Mp,aomap_pars_fragment:yp,batching_pars_vertex:Sp,batching_vertex:Ep,begin_vertex:bp,beginnormal_vertex:wp,bsdfs:Tp,iridescence_fragment:Ap,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Ip,color_fragment:Dp,color_pars_fragment:Up,color_pars_vertex:Np,color_vertex:Fp,common:Op,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:Hp,emissivemap_fragment:zp,emissivemap_pars_fragment:Gp,colorspace_fragment:Vp,colorspace_pars_fragment:Wp,envmap_fragment:Xp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Yp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:rm,envmap_vertex:$p,fog_vertex:Jp,fog_pars_vertex:Zp,fog_fragment:Qp,fog_pars_fragment:jp,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:am,lights_toon_pars_fragment:om,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:dm,lights_fragment_begin:um,lights_fragment_maps:fm,lights_fragment_end:pm,lightprobes_pars_fragment:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:vm,map_fragment:Mm,map_pars_fragment:ym,map_particle_fragment:Sm,map_particle_pars_fragment:Em,metalnessmap_fragment:bm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Tm,morphcolor_vertex:Am,morphnormal_vertex:Rm,morphtarget_pars_vertex:Cm,morphtarget_vertex:Pm,normal_fragment_begin:Lm,normal_fragment_maps:Im,normal_pars_fragment:Dm,normal_pars_vertex:Um,normal_vertex:Nm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Hm,opaque_fragment:zm,packing:Gm,premultiplied_alpha_fragment:Vm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Jm,shadowmap_vertex:Zm,shadowmask_pars_fragment:Qm,skinbase_vertex:jm,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:a0,transmission_fragment:o0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:d0,worldpos_vertex:u0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:_0,depth_vert:v0,depth_frag:M0,distance_vert:y0,distance_frag:S0,equirect_vert:E0,equirect_frag:b0,linedashed_vert:w0,linedashed_frag:T0,meshbasic_vert:A0,meshbasic_frag:R0,meshlambert_vert:C0,meshlambert_frag:P0,meshmatcap_vert:L0,meshmatcap_frag:I0,meshnormal_vert:D0,meshnormal_frag:U0,meshphong_vert:N0,meshphong_frag:F0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:k0,meshtoon_frag:H0,points_vert:z0,points_frag:G0,shadow_vert:V0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0};class il extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Hh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ln(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:ji});r.uniforms.tEquirect.value=e;const a=new Ue(i,r),o=e.minFilter;return e.minFilter===rs&&(e.minFilter=Ve),new nl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Yh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new nl(1,10,null),this._boxMesh=new Ue(new Ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function qr(s,t,e){return new il(s,{minFilter:rs,generateMipmaps:t,type:Nn,colorSpace:kr,depthBuffer:e})}function us(s,t,e){return new ei({name:s,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:We,blending:ji,depthTest:!1,depthWrite:!1})}function bc(s){return us(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wc(s){return us(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Y0=256,Tc=256,K0=512;class $0{constructor(t){this._cubeMapGenerator=new Yh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Lo(6/r),16),Y0),o=Math.min(2*a,Tc),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=qr(a,!1,!1),n.texture.minFilter=Ve);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=J0());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,i=t.mapping===mi||t.mapping===Ii?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Lo(i),Tc),K0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function J0(){return us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ut={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Rn={basic:{uniforms:Fe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Fe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Fe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Fe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Fe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new wt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Fe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Fe([ut.points,ut.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Fe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Fe([ut.common,ut.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Fe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Fe([ut.sprite,ut.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:Fe([ut.common,ut.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:Fe([ut.lights,ut.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Rn.physical={uniforms:Fe([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const mr={r:0,b:0,g:0},Z0=new te,Kh=new Ft;Kh.set(-1,0,0,0,1,0,0,0,1);function Q0(s,t,e,n,i,r){const a=new wt(0);let o=i===!0?0:1,l,c,d=null,u=0,h=null,p=new WeakMap,f=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){const m=M.mapping;(m===mi||m===Ii||m===Sr||m===Er)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(T):M=t.get(M)}return M}function g(T){const M=T.background;let m=p.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(T,m));const y=T.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==y){const P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;f===null&&(f=new $0(s)),m.renderTarget=f.fromTexture(M,y,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function x(T){let M=!1;const m=_(T);m===null?w(a,o):m&&m.isColor&&(w(m,1),M=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(T,M){const m=_(M);m&&m.isCubeTexture?(c===void 0&&(c=new Ue(new Ln(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:ls(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kh),c.material.toneMapped=qt.getTransfer(m.colorSpace)!==Qt,(d!==m||u!==m.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,d=m,u=m.version,h=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ue(new Hs(2,2),new ei({name:"BackgroundMaterial",uniforms:ls(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qt.getTransfer(m.colorSpace)!==Qt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||u!==m.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,d=m,u=m.version,h=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,M){T.getRGB(mr,Vh(s)),e.buffers.color.setClear(mr.r,mr.g,mr.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:x,addToRenderList:v,dispose:b}}function j0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,a=!1;function o(I,N,D,z,G){let J=!1;const H=u(I,z,D,N);r!==H&&(r=H,c(r.object)),J=p(I,z,D,G),J&&f(I,z,D,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(I,N,D,z),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function d(I){return s.deleteVertexArray(I)}function u(I,N,D,z){const G=z.wireframe===!0;let J=n[N.id];J===void 0&&(J={},n[N.id]=J);const H=I.isInstancedMesh===!0?I.id:0;let Z=J[H];Z===void 0&&(Z={},J[H]=Z);let W=Z[D.id];W===void 0&&(W={},Z[D.id]=W);let Q=W[G];return Q===void 0&&(Q=h(l()),W[G]=Q),Q}function h(I){const N=[],D=[],z=[];for(let G=0;G<e;G++)N[G]=0,D[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:z,object:I,attributes:{},index:null}}function p(I,N,D,z){const G=r.attributes,J=N.attributes;let H=0;const Z=D.getAttributes();for(const W in Z)if(Z[W].location>=0){const gt=G[W];let xt=J[W];if(xt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(xt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(xt=I.instanceColor)),gt===void 0||gt.attribute!==xt||xt&&gt.data!==xt.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function f(I,N,D,z){const G={},J=N.attributes;let H=0;const Z=D.getAttributes();for(const W in Z)if(Z[W].location>=0){let gt=J[W];gt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(gt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(gt=I.instanceColor));const xt={};xt.attribute=gt,gt&&gt.data&&(xt.data=gt.data),G[W]=xt,H++}r.attributes=G,r.attributesNum=H,r.index=z}function _(){const I=r.newAttributes;for(let N=0,D=I.length;N<D;N++)I[N]=0}function g(I){x(I,0)}function x(I,N){const D=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;D[I]=1,z[I]===0&&(s.enableVertexAttribArray(I),z[I]=1),G[I]!==N&&(s.vertexAttribDivisor(I,N),G[I]=N)}function v(){const I=r.newAttributes,N=r.enabledAttributes;for(let D=0,z=N.length;D<z;D++)N[D]!==I[D]&&(s.disableVertexAttribArray(D),N[D]=0)}function w(I,N,D,z,G,J,H){H===!0?s.vertexAttribIPointer(I,N,D,G,J):s.vertexAttribPointer(I,N,D,z,G,J)}function b(I,N,D,z){_();const G=z.attributes,J=D.getAttributes(),H=N.defaultAttributeValues;for(const Z in J){const W=J[Z];if(W.location>=0){let Q=G[Z];if(Q===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){const gt=Q.normalized,xt=Q.itemSize,Gt=t.get(Q);if(Gt===void 0)continue;const K=Gt.buffer,ft=Gt.type,vt=Gt.bytesPerElement,At=ft===s.INT||ft===s.UNSIGNED_INT||Q.gpuType===Go;if(Q.isInterleavedBufferAttribute){const pt=Q.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ge=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)x(W.location+Rt,pt.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)g(W.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Rt=0;Rt<W.locationSize;Rt++)w(W.location+Rt,xt/W.locationSize,ft,gt,Nt*vt,(ge+xt/W.locationSize*Rt)*vt,At)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)x(W.location+pt,Q.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<W.locationSize;pt++)g(W.location+pt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let pt=0;pt<W.locationSize;pt++)w(W.location+pt,xt/W.locationSize,ft,gt,xt*vt,xt/W.locationSize*pt*vt,At)}}else if(H!==void 0){const gt=H[Z];if(gt!==void 0)switch(gt.length){case 2:s.vertexAttrib2fv(W.location,gt);break;case 3:s.vertexAttrib3fv(W.location,gt);break;case 4:s.vertexAttrib4fv(W.location,gt);break;default:s.vertexAttrib1fv(W.location,gt)}}}}v()}function T(){P();for(const I in n){const N=n[I];for(const D in N){const z=N[D];for(const G in z){const J=z[G];for(const H in J)d(J[H].object),delete J[H];delete z[G]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;const N=n[I.id];for(const D in N){const z=N[D];for(const G in z){const J=z[G];for(const H in J)d(J[H].object),delete J[H];delete z[G]}}delete n[I.id]}function m(I){for(const N in n){const D=n[N];for(const z in D){const G=D[z];if(G[I.id]===void 0)continue;const J=G[I.id];for(const H in J)d(J[H].object),delete J[H];delete G[I.id]}}}function y(I){for(const N in n){const D=n[N],z=I.isInstancedMesh===!0?I.id:0,G=D[z];if(G!==void 0){for(const J in G){const H=G[J];for(const Z in H)d(H[Z].object),delete H[Z];delete G[J]}delete D[z],Object.keys(D).length===0&&delete n[N]}}}function P(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function tg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(s.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let p=0;p<d;p++)h+=c[p];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function eg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const m=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(m){return!(m!==Pn&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const y=m===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Je&&m!==Ze&&!y&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(Ut("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,maxSamples:T,samples:M}}function ng(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new ci,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||n!==0||i;return i=h,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,p){const f=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,x=s.get(u);if(!i||f===null||f.length===0||r&&!g)r?d(null):c();else{const v=r?0:n,w=v*4;let b=x.clippingState||null;l.value=b,b=d(f,h,w,p);for(let T=0;T!==w;++T)b[T]=e[T];x.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,p,f){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,f!==!0||g===null){const x=p+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,b=p;w!==_;++w,b+=4)a.copy(u[w]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}const Ac=256,ig=3,sg=20,$h=256,Jh=16,rg=3,ag=new B,og=new wt;class Yr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=ag}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(og));const g=new nl(n,i,d);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=f,t.background=_,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ac,Lo(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Ii?this._setSize(t.image.length===0?Ac:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=qr(t,!1,!1),n=Math.log2(t)-ig;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lg(),this._integrationMaterial=cg());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jh);for(let a=0;a<=n;a++){const o=Yr.lodToRoughness(a,n);if(a>n-rg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/($h*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hg());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function lg(){return us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$h}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cg(){return us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hg(){return us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function dg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===Sr||p===Er)if(t.has(h)){const f=t.get(h).texture;return o(f,h.mapping)}else{const f=h.image;if(f&&f.height>0){const _=new il(f.height);return _.fromEquirectangularTexture(s,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,f=p===Sr||p===Er,_=p===mi||p===Ii;if(f||_){let g=e.get(h);const x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new Yr(s)),g=f?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{const v=h.image;return f&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Yr(s)),g=f?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,p){return p===Sr?h.mapping=mi:p===Er&&(h.mapping=Ii),h}function l(h){let p=0;const f=6;for(let _=0;_<f;_++)h[_]!==void 0&&p++;return p===f}function c(h){const p=h.target;p.removeEventListener("dispose",c);const f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function d(h){const p=h.target;p.removeEventListener("dispose",d);const f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function ug(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Kn("WebGLRenderer: "+n+" extension not supported."),i}}}function fg(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(f=>delete i[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id],a.unregister(f);const _=r.get(f);_&&(t.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function d(f){const _=f.attributes;for(const g in _)t.update(_[g],s.ARRAY_BUFFER)}function u(f){const _=f.index,g=f.attributes.position;let x=0;if(g===void 0)return;const v=_!==null?_.count:g.count-1,w=g.count>=65535?Bh:Oh,b=new w(Math.ceil(v/3)*6,1),T=b.array;if(_!==null){const m=_.array;x=_.version;for(let y=0,P=0;y<v;y+=3){const R=m[y+0],I=m[y+1],N=m[y+2];T[P++]=R,T[P++]=I,T[P++]=I,T[P++]=N,T[P++]=N,T[P++]=R}}else{x=g.version;for(let m=0,y=0;m<v;m+=3){const P=m+0,R=m+1,I=m+2;T[y++]=P,T[y++]=R,T[y++]=R,T[y++]=I,T[y++]=I,T[y++]=P}}b.version=x;const M=r.get(f);M&&t.remove(M),r.set(f,b)}function h(f){const _=r.get(f);if(_){const g=f.index;g!==null&&_.version<g.version&&u(f)}else u(f);return r.get(f)}function p(){for(const f in i){const _=i[f].deref();_!==void 0&&l(_)}}return{get:c,update:d,getWireframeAttribute:h,dispose:p}}function pg(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){s.drawElements(n,h,r,u*a),e.update(h,n,1)}function c(u,h,p){p!==0&&(s.drawElementsInstanced(n,h,r,u*a,p),e.update(h,n,p))}function d(u,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,p);let _=0;for(let g=0;g<p;g++)_+=h[g];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function mg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function gg(s,t,e){const n=new WeakMap,i=new de;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var p=R;h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let T=o.attributes.position.count*b,M=1;T>t.maxTextureSize&&(M=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const m=new Float32Array(T*M*4*u),y=new Uh(m,T,M,u);y.type=Ze,y.needsUpdate=!0;const P=b*4;for(let I=0;I<u;I++){const N=x[I],D=v[I],z=w[I],G=T*M*4*I;for(let J=0;J<N.count;J++){const H=J*P;f===!0&&(i.fromBufferAttribute(N,J),m[G+H+0]=i.x,m[G+H+1]=i.y,m[G+H+2]=i.z,m[G+H+3]=0),_===!0&&(i.fromBufferAttribute(D,J),m[G+H+4]=i.x,m[G+H+5]=i.y,m[G+H+6]=i.z,m[G+H+7]=0),g===!0&&(i.fromBufferAttribute(z,J),m[G+H+8]=i.x,m[G+H+9]=i.y,m[G+H+10]=i.z,m[G+H+11]=z.itemSize===4?i.w:1)}}h={count:u,texture:y,size:new Ot(T,M)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function xg(s,t,e,n,i){let r=new WeakMap;function a(c){const d=i.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}const _g={[xh]:"LINEAR_TONE_MAPPING",[_h]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[zo]:"ACES_FILMIC_TONE_MAPPING",[yh]:"AGX_TONE_MAPPING",[Sh]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function vg(s,t,e,n,i,r){const a=new _n(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new je;d.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ee([0,2,0,0,2,0],2));const u=new sp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Ue(d,u),p=new el(-1,1,1,-1,0,1);let f=null,_=null,g=!1,x,v=null,w=[],b=!1,T=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let y=0;y<w.length;y++){const P=w[y];P.setSize&&P.setSize(M,m)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;const m=a.width,y=a.height;w.length>0&&o===null&&(o=new _n(m,y,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(m,y,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));const P=i===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new os(m,y),r===!0&&(c.format=qn,c.type=as)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){const I=w[R];I.setSize&&I.setSize(m,y),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===Zn&&w.length===0)return!1;if(v=m,m!==null){const y=m.width,P=m.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return b===!1&&M.setRenderTarget(a),x=M.toneMapping,M.toneMapping=Zn,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=x,g=!0;const m=performance.now(),y=(m-T)/1e3;T=m;let P=a,R=o;for(let I=0;I<w.length;I++){const N=w[I];N.enabled!==!1&&(N.render(M,R,P,y),N.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(f!==M.outputColorSpace||_!==M.toneMapping){f=M.outputColorSpace,_=M.toneMapping,u.defines={},qt.getTransfer(f)===Qt&&(u.defines.SRGB_TRANSFER="");const I=_g[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(v),M.render(h,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const Zh=new Be,Qh=new os(1,1),jh=new zh(1),td=new Uh,ed=new Nf,nd=new Hh,Rc=[],Cc=[],Pc=new Float32Array(16),Lc=new Float32Array(9),Ic=new Float32Array(4);function fs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Rc[i];if(r===void 0&&(r=new Float32Array(i),Rc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function we(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qr(s,t){let e=Cc[t];e===void 0&&(e=new Int32Array(t),Cc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Mg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function yg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),we(e,t)}}function Sg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),we(e,t)}}function Eg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),we(e,t)}}function bg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;Ic.set(n),s.uniformMatrix2fv(this.addr,!1,Ic),we(e,n)}}function wg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;Lc.set(n),s.uniformMatrix3fv(this.addr,!1,Lc),we(e,n)}}function Tg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;Pc.set(n),s.uniformMatrix4fv(this.addr,!1,Pc),we(e,n)}}function Ag(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Rg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),we(e,t)}}function Cg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),we(e,t)}}function Pg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),we(e,t)}}function Lg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ig(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),we(e,t)}}function Dg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),we(e,t)}}function Ug(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),we(e,t)}}function jr(s){return s.version===0&&(s.compareFunction=Ih,s.needsUpdate=!0),s}function Ng(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=jr(Qh):r=Zh,e.setTexture2D(t||r,i)}function Fg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ed,i)}function Og(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=jr(jh):r=nd,e.setTextureCube(t||r,i)}function Bg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||td,i)}function kg(s){switch(s){case 5126:return Mg;case 35664:return yg;case 35665:return Sg;case 35666:return Eg;case 35674:return bg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Ig;case 36295:return Dg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}function Hg(s,t){s.uniform1fv(this.addr,t)}function zg(s,t){const e=fs(t,this.size,2);s.uniform2fv(this.addr,e)}function Gg(s,t){const e=fs(t,this.size,3);s.uniform3fv(this.addr,e)}function Vg(s,t){const e=fs(t,this.size,4);s.uniform4fv(this.addr,e)}function Wg(s,t){const e=fs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Xg(s,t){const e=fs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function qg(s,t){const e=fs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Yg(s,t){s.uniform1iv(this.addr,t)}function Kg(s,t){s.uniform2iv(this.addr,t)}function $g(s,t){s.uniform3iv(this.addr,t)}function Jg(s,t){s.uniform4iv(this.addr,t)}function Zg(s,t){s.uniform1uiv(this.addr,t)}function Qg(s,t){s.uniform2uiv(this.addr,t)}function jg(s,t){s.uniform3uiv(this.addr,t)}function tx(s,t){s.uniform4uiv(this.addr,t)}function ex(s,t,e){const n=this.cache,i=t.length,r=Qr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=jr(Qh):a=Zh;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function nx(s,t,e){const n=this.cache,i=t.length,r=Qr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ed,r[a])}function ix(s,t,e){const n=this.cache,i=t.length,r=Qr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=jr(jh):a=nd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function sx(s,t,e){const n=this.cache,i=t.length,r=Qr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||td,r[a])}function rx(s){switch(s){case 5126:return Hg;case 35664:return zg;case 35665:return Gg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Kg;case 35668:case 35672:return $g;case 35669:case 35673:return Jg;case 5125:return Zg;case 36294:return Qg;case 36295:return jg;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}class ax{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kg(e.type)}}class ox{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}}class lx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function Dc(s,t){s.seq.push(t),s.map[t.id]=t}function cx(s,t,e){const n=s.name,i=n.length;for(Ua.lastIndex=0;;){const r=Ua.exec(n),a=Ua.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Dc(e,c===void 0?new ax(o,s,t):new ox(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new lx(o),Dc(e,u)),e=u}}}class Cr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cx(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Uc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const hx=37297;let dx=0;function ux(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Nc=new Ft;function fx(s){qt._getMatrix(Nc,qt.workingColorSpace,s);const t=`mat3( ${Nc.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(s)){case Hr:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Fc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ux(s.getShaderSource(t),o)}else return r}function px(s,t){const e=fx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const mx={[xh]:"Linear",[_h]:"Reinhard",[vh]:"Cineon",[zo]:"ACESFilmic",[yh]:"AgX",[Sh]:"Neutral",[Mh]:"Custom"};function gx(s,t){const e=mx[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const gr=new B;function xx(){qt.getLuminanceCoefficients(gr);const s=gr.x.toFixed(4),t=gr.y.toFixed(4),e=gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function vx(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mx(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Rs(s){return s!==""}function Oc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(s){return s.replace(yx,Sx)}function Sx(s,t){const e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uo(e)}const Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kc(s){return s.replace(Ex,bx)}function bx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Hc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const wx={[Ps]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function Tx(s){return wx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ax={[Ii]:"ENVMAP_MODE_REFRACTION"};function Rx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ax[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Cx={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function Px(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Cx[s.combine]||"ENVMAP_BLENDING_NONE"}function Lx(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Tx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Rx(e),u=Px(e),h=_x(e),p=vx(r),f=i.createProgram();let _,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rs).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rs).join(`
`),g.length>0&&(g+=`
`)):(_=[Hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),g=[Hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Zn?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),xx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=Uo(a),a=Oc(a,e),a=Bc(a,e),o=Uo(o),o=Oc(o,e),o=Bc(o,e),a=kc(a),o=kc(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=x+_+a,w=x+g+o,b=Uc(i,i.VERTEX_SHADER,v),T=Uc(i,i.FRAGMENT_SHADER,w);i.attachShader(f,b),i.attachShader(f,T),e.index0AttributeName!==void 0?i.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function M(R){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(f)||"",N=i.getShaderInfoLog(b)||"",D=i.getShaderInfoLog(T)||"",z=I.trim(),G=N.trim(),J=D.trim();let H=!0,Z=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,b,T);else{const W=Fc(i,b,"vertex"),Q=Fc(i,T,"fragment");Jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+W+`
`+Q)}else z!==""?Ut("WebGLProgram: Program Info Log:",z):(G===""||J==="")&&(Z=!1);Z&&(R.diagnostics={runnable:H,programLog:z,vertexShader:{log:G,prefix:_},fragmentShader:{log:J,prefix:g}})}i.deleteShader(b),i.deleteShader(T),m=new Cr(i,f),y=Mx(i,f)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(f,hx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dx++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=T,this}let Ix=0;class Dx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ux(t),e.set(t,n)),n}}class Ux{constructor(t){this.id=Ix++,this.code=t,this.usedTimes=0}}function Nx(s){return s===Di||s===Fr||s===Or}function Fx(s,t,e,n,i,r){const a=new Nh,o=new Dx,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function f(m,y,P,R,I,N){const D=R.fog,z=I.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=t.get(m.envMap||G,J),Z=h[m.type];let W=n.precision;m.precision!==null&&(W=n.getMaxPrecision(m.precision),W!==m.precision&&Ut("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));const Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,gt=Q!==void 0?Q.length:0;let xt=0;z.morphAttributes.position!==void 0&&(xt=1),z.morphAttributes.normal!==void 0&&(xt=2),z.morphAttributes.color!==void 0&&(xt=3);let Gt,K,ft,vt;if(Z){const dt=Rn[Z];Gt=dt.vertexShader,K=dt.fragmentShader}else{Gt=m.vertexShader,K=m.fragmentShader;const dt=o.getVertexShaderStage(m),kt=o.getFragmentShaderStage(m);o.update(m,dt,kt),ft=dt.id,vt=kt.id}const At=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),Nt=I.isInstancedMesh===!0,ge=I.isBatchedMesh===!0,Rt=!!m.map,Zt=!!m.matcap,re=!!H,Vt=re&&H.isPMREMTexture===!0,Re=!!m.aoMap,ue=!!m.lightMap,tn=!!m.bumpMap&&m.wireframe===!1,ae=!!m.normalMap,ln=!!m.displacementMap,Ce=!!m.emissiveMap,Xe=!!m.metalnessMap,en=!!m.roughnessMap,nn=m.anisotropy>0,U=m.clearcoat>0,sn=m.diffuseRoughness>0,oe=m.dispersion>0,le=m.retroreflectivity>0,rt=m.iridescence>0,ye=m.sheen>0,Ct=m.transmission>0,Dt=nn&&!!m.anisotropyMap,A=U&&!!m.clearcoatMap,S=U&&!!m.clearcoatNormalMap,F=U&&!!m.clearcoatRoughnessMap,j=sn&&!!m.diffuseRoughnessMap,$=rt&&!!m.iridescenceMap,it=rt&&!!m.iridescenceThicknessMap,at=ye&&!!m.sheenColorMap,q=ye&&!!m.sheenRoughnessMap,Y=!!m.specularMap,st=!!m.specularColorMap,_t=!!m.specularIntensityMap,C=Ct&&!!m.transmissionMap,X=Ct&&!!m.thicknessMap,tt=!!m.gradientMap,nt=!!m.alphaMap,ct=m.alphaTest>0,ht=!!m.alphaHash,Pt=!!m.extensions;let et=Zn;m.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(et=s.toneMapping);const Bt=Vt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Et={shaderID:Z,shaderType:m.type,shaderName:m.name,vertexShader:Gt,fragmentShader:K,defines:m.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:ge,batchingColor:ge&&I._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&I.instanceColor!==null,instancingMorph:Nt&&I.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Rt,matcap:Zt,envMap:re,envMapMode:re&&H.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Bt.length-1:null,envMapSize:Vt?Bt[0].width:null,aoMap:Re,lightMap:ue,bumpMap:tn,normalMap:ae,displacementMap:ln,emissiveMap:Ce,normalMapObjectSpace:ae&&m.normalMapType===mf,normalMapTangentSpace:ae&&m.normalMapType===Br,packedNormalMap:ae&&m.normalMapType===Br&&Nx(m.normalMap.format),metalnessMap:Xe,roughnessMap:en,anisotropy:nn,anisotropyMap:Dt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:F,diffuseRoughness:sn,diffuseRoughnessMap:j,dispersion:oe,retroreflection:le,iridescence:rt,iridescenceMap:$,iridescenceThicknessMap:it,sheen:ye,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:_t,transmission:Ct,transmissionMap:C,thicknessMap:X,gradientMap:tt,opaque:m.transparent===!1&&m.blending===ts&&m.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:m.combine,mapUv:Rt&&p(m.map.channel),aoMapUv:Re&&p(m.aoMap.channel),lightMapUv:ue&&p(m.lightMap.channel),bumpMapUv:tn&&p(m.bumpMap.channel),normalMapUv:ae&&p(m.normalMap.channel),displacementMapUv:ln&&p(m.displacementMap.channel),emissiveMapUv:Ce&&p(m.emissiveMap.channel),metalnessMapUv:Xe&&p(m.metalnessMap.channel),roughnessMapUv:en&&p(m.roughnessMap.channel),anisotropyMapUv:Dt&&p(m.anisotropyMap.channel),clearcoatMapUv:A&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:$&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:at&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(m.sheenRoughnessMap.channel),specularMapUv:Y&&p(m.specularMap.channel),specularColorMapUv:st&&p(m.specularColorMap.channel),specularIntensityMapUv:_t&&p(m.specularIntensityMap.channel),transmissionMapUv:C&&p(m.transmissionMap.channel),thicknessMapUv:X&&p(m.thicknessMap.channel),alphaMapUv:nt&&p(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ae||nn),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Rt||nt),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&ae===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:xt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:Rt&&m.map.isVideoTexture===!0&&qt.getTransfer(m.map.colorSpace)===Qt,decodeVideoTextureEmissive:Ce&&m.emissiveMap.isVideoTexture===!0&&qt.getTransfer(m.emissiveMap.colorSpace)===Qt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===gn,flipSided:m.side===We,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Pt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&m.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function _(m){const y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(const P in m.defines)y.push(P),y.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(g(y,m),x(y,m)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function x(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function v(m){const y=h[m.type];let P;if(y){const R=Rn[y];P=ep.clone(R.uniforms)}else P=m.uniforms;return P}function w(m,y){let P=d.get(y);return P!==void 0?++P.usedTimes:(P=new Lx(s,y,m,i),c.push(P),d.set(y,P)),P}function b(m){if(--m.usedTimes===0){const y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),d.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function M(){o.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:M}}function Ox(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Bx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function zc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Gc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,f,_,g,x){let v=s[t];return v===void 0?(v={id:h.id,object:h,geometry:p,material:f,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:x},s[t]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=f,v.materialVariant=a(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=g,v.group=x),t++,v}function l(h,p,f,_,g,x,v){v.reversedDepth===!0&&(g=-g);const w=o(h,p,f,_,g,x);f.transmission>0?n.push(w):f.transparent===!0?i.push(w):e.push(w)}function c(h,p,f,_,g,x){const v=o(h,p,f,_,g,x);f.transmission>0?n.unshift(v):f.transparent===!0?i.unshift(v):e.unshift(v)}function d(h,p){e.length>1&&e.sort(h||Bx),n.length>1&&n.sort(p||zc),i.length>1&&i.sort(p||zc)}function u(){for(let h=t,p=s.length;h<p;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:d}}function kx(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Gc,s.set(n,[a])):i>=r.length?(a=new Gc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Hx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new wt};break;case"SpotLight":e={position:new B,direction:new B,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function zx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Gx=0;function Vx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Wx(s){const t=new Hx,e=zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,r=new te,a=new te;function o(c){let d=0,u=0,h=0,p=0,f=0,_=0,g=0,x=0,v=0,w=0,b=0,T=0,M=0,m=0,y=0,P=0;c.sort(Vx);for(let I=0,N=c.length;I<N;I++){const D=c[I],z=D.color,G=D.intensity,J=D.distance;let H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Di?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=z.r*G,u+=z.g*G,h+=z.b*G;else if(D.isSunLight){const Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[f]=Q,n.sunShadowMap[f]=H;const gt=W.getViewportCount();for(let xt=0;xt<gt;xt++)n.sunShadowMatrix[_+xt]=W.getMatrix(xt),n.sunShadowCascade[_+xt]=W._cascadeData[xt];_+=gt,f++}n.sun[p]=Z,p++}else if(D.isDirectionalLight){const Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=Z,g++}else if(D.isSpotLight){const Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(z).multiplyScalar(G),Z.distance=J,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[v]=Z;const W=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,W.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[v]=W.matrix,D.castShadow){const Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=H,m++}v++}else if(D.isRectAreaLight){const Z=t.get(D);Z.color.copy(z).multiplyScalar(G),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=Z,w++}else if(D.isPointLight){const Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=D.shadow.matrix,M++}n.point[x]=Z,x++}else if(D.isHemisphereLight){const Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(G),Z.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[b]=Z,b++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const R=n.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==f||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==m||R.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=w,n.point.length=x,n.hemi.length=b,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,R.sunLength=p,R.directionalLength=g,R.pointLength=x,R.spotLength=v,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=f,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=m,R.numSpotMaps=y,n.version=Gx++)}function l(c,d){let u=0,h=0,p=0,f=0,_=0,g=0;const x=d.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){const b=c[v];if(b.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),u++}else if(b.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),h++}else if(b.isSpotLight){const T=n.spot[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),f++}else if(b.isRectAreaLight){const T=n.rectArea[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){const T=n.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),p++}else if(b.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Vc(s){const t=new Wx(s),e=[],n=[],i=[];function r(u){d.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}const d={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Xx(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Vc(s),t.set(i,[o])):r>=a.length?(o=new Vc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Kx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],$x=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Wc=new te,Es=new B,Na=new B;function Jx(s,t,e){let n=new Ns;const i=new Ot,r=new Ot,a=new de,o=new rp,l=new ap,c={},d=e.maxTextureSize,u={[Li]:We,[We]:Li,[gn]:gn},h=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:qx,fragmentShader:Yx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const f=new je;f.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ue(f,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let x=this.type;this.render=function(M,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Xu&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);const P=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ji),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=x!==this.type;D&&m.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=M.length;z<G;z++){const J=M[z],H=J.shadow;if(H===void 0){Ut("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const Z=H.getFrameExtents();i.multiply(Z),r.copy(H.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/Z.x),i.x=r.x*Z.x,H.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/Z.y),i.y=r.y*Z.y,H.mapSize.y=r.y));const W=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===As){if(J.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new _n(i.x,i.y,{format:Di,type:Nn,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),H.map.texture.name=J.name+".shadowMap",H.map.depthTexture=new os(i.x,i.y,Ze),H.map.depthTexture.name=J.name+".shadowMapDepth",H.map.depthTexture.format=jn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=pe,H.map.depthTexture.magFilter=pe}else J.isPointLight?(H.map=new il(i.x),H.map.depthTexture=new zh(i.x,Un)):(H.map=new _n(i.x,i.y),H.map.depthTexture=new os(i.x,i.y,Un)),H.map.depthTexture.name=J.name+".shadowMap",H.map.depthTexture.format=jn,this.type===Ps?(H.map.depthTexture.compareFunction=W?Lh:Ph,H.map.depthTexture.minFilter=Ve,H.map.depthTexture.magFilter=Ve):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=pe,H.map.depthTexture.magFilter=pe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);const Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();J.isPointLight!==!0&&H.updateMatrices(J,y);const gt=H.camera.layers.mask&4294967294?H.camera.layers:y.layers;for(let xt=0;xt<Q;xt++){const Gt=H.getCamera(xt);if(J.isPointLight){const K=H.camera,ft=H.matrix,vt=J.distance||K.far;vt!==K.far&&(K.far=vt,K.updateProjectionMatrix()),Es.setFromMatrixPosition(J.matrixWorld),K.position.copy(Es),Na.copy(K.position),Na.add(Kx[xt]),K.up.copy($x[xt]),K.lookAt(Na),K.updateMatrixWorld(),ft.makeTranslation(-Es.x,-Es.y,-Es.z),Wc.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Wc,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,xt),s.clear();else{xt===0&&(s.setRenderTarget(H.map),s.clear());const K=H.getViewport(xt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}n=H.getFrustum(xt),b(m,y,Gt,J,gt,this.type)}H.isPointLightShadow!==!0&&this.type===As&&v(H,y),H.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(P,R,I)};function v(M,m){const y=t.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new _n(i.x,i.y,{format:Di,type:Nn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(m,null,y,h,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(m,null,y,p,_,null)}function w(M,m,y,P){let R=null;const I=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=y.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const N=R.uuid,D=m.uuid;let z=c[N];z===void 0&&(z={},c[N]=z);let G=z[D];G===void 0&&(G=R.clone(),z[D]=G,m.addEventListener("dispose",T)),R=G}if(R.visible=m.visible,R.wireframe=m.wireframe,P===As?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:u[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const N=s.properties.get(R);N.light=y}return R}function b(M,m,y,P,R,I){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===As)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);const z=t.update(M),G=M.material;if(Array.isArray(G)){const J=z.groups;for(let H=0,Z=J.length;H<Z;H++){const W=J[H],Q=G[W.materialIndex];if(Q&&Q.visible){const gt=w(M,Q,P,I);M.onBeforeShadow(s,M,m,y,z,gt,W),s.renderBufferDirect(y,null,z,gt,M,W),M.onAfterShadow(s,M,m,y,z,gt,W)}}}else if(G.visible){const J=w(M,G,P,I);M.onBeforeShadow(s,M,m,y,z,J,null),s.renderBufferDirect(y,null,z,J,M,null),M.onAfterShadow(s,M,m,y,z,J,null)}}const D=M.children;for(let z=0,G=D.length;z<G;z++)b(D[z],m,y,P,R,I)}function T(M){M.target.removeEventListener("dispose",T);for(const y in c){const P=c[y],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Zx(s,t){function e(){let C=!1;const X=new de;let tt=null;const nt=new de(0,0,0,0);return{setMask:function(ct){tt!==ct&&!C&&(s.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){C=ct},setClear:function(ct,ht,Pt,et,Bt){Bt===!0&&(ct*=et,ht*=et,Pt*=et),X.set(ct,ht,Pt,et),nt.equals(X)===!1&&(s.clearColor(ct,ht,Pt,et),nt.copy(X))},reset:function(){C=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let C=!1,X=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(X!==ht){const Pt=t.get("EXT_clip_control");ht?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),X=ht;const et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?pt(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!C&&(s.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=Tf[ht]),nt!==ht){switch(ht){case Wa:s.depthFunc(s.NEVER);break;case Xa:s.depthFunc(s.ALWAYS);break;case qa:s.depthFunc(s.LESS);break;case Is:s.depthFunc(s.LEQUAL);break;case Ya:s.depthFunc(s.EQUAL);break;case Ka:s.depthFunc(s.GEQUAL);break;case $a:s.depthFunc(s.GREATER);break;case Ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=ht}},setLocked:function(ht){C=ht},setClear:function(ht){ct!==ht&&(ct=ht,X&&(ht=1-ht),s.clearDepth(ht))},reset:function(){C=!1,tt=null,nt=null,ct=null,X=!1}}}function i(){let C=!1,X=null,tt=null,nt=null,ct=null,ht=null,Pt=null,et=null,Bt=null;return{setTest:function(Et){C||(Et?pt(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(Et){X!==Et&&!C&&(s.stencilMask(Et),X=Et)},setFunc:function(Et,dt,kt){(tt!==Et||nt!==dt||ct!==kt)&&(s.stencilFunc(Et,dt,kt),tt=Et,nt=dt,ct=kt)},setOp:function(Et,dt,kt){(ht!==Et||Pt!==dt||et!==kt)&&(s.stencilOp(Et,dt,kt),ht=Et,Pt=dt,et=kt)},setLocked:function(Et){C=Et},setClear:function(Et){Bt!==Et&&(s.clearStencil(Et),Bt=Et)},reset:function(){C=!1,X=null,tt=null,nt=null,ct=null,ht=null,Pt=null,et=null,Bt=null}}}const r=new e,a=new n,o=new i;let l={};const c=new WeakMap;let d={},u={},h={},p=new WeakMap,f=[],_=null,g=!1,x=null,v=null,w=null,b=null,T=null,M=null,m=null,y=new wt(0,0,0),P=0,R=!1,I=null,N=null,D=null,z=null,G=null;const J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Z=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=Z>=2);let Q=null,gt={};const xt=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),K=new de().fromArray(xt),ft=new de().fromArray(Gt);function vt(C,X,tt,nt){const ct=new Uint8Array(4),ht=s.createTexture();s.bindTexture(C,ht),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<tt;Pt++)C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(X+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ht}const At={};At[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(s.DEPTH_TEST),a.setFunc(Is),ae(!1),ln(Hl),pt(s.CULL_FACE),ue(ji);function pt(C){d[C]!==!0&&(s.enable(C),d[C]=!0)}function Nt(C){d[C]!==!1&&(s.disable(C),d[C]=!1)}function ge(C,X){return C===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===X&&h[s.READ_FRAMEBUFFER]===X?!1:(s.bindFramebuffer(s.FRAMEBUFFER,X),h[s.DRAW_FRAMEBUFFER]=X,h[s.READ_FRAMEBUFFER]=X,!0):h[C]===X?!1:(s.bindFramebuffer(C,X),h[C]=X,!0)}function Rt(C){return C===s.FRAMEBUFFER&&(C=s.DRAW_FRAMEBUFFER),h[C]||null}function Zt(C,X){let tt=f,nt=!1;if(C){tt=p.get(X),tt===void 0&&(tt=[],p.set(X,tt));const ct=C.textures;if(tt.length!==ct.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Pt=ct.length;ht<Pt;ht++)tt[ht]=s.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,nt=!0);nt&&s.drawBuffers(tt)}function re(C){return _!==C?(s.useProgram(C),_=C,!0):!1}const Vt={[Zi]:s.FUNC_ADD,[Yu]:s.FUNC_SUBTRACT,[Ku]:s.FUNC_REVERSE_SUBTRACT};Vt[$u]=s.MIN,Vt[Ju]=s.MAX;const Re={[Zu]:s.ZERO,[Qu]:s.ONE,[ju]:s.SRC_COLOR,[mh]:s.SRC_ALPHA,[af]:s.SRC_ALPHA_SATURATE,[sf]:s.DST_COLOR,[ef]:s.DST_ALPHA,[tf]:s.ONE_MINUS_SRC_COLOR,[gh]:s.ONE_MINUS_SRC_ALPHA,[rf]:s.ONE_MINUS_DST_COLOR,[nf]:s.ONE_MINUS_DST_ALPHA,[of]:s.CONSTANT_COLOR,[lf]:s.ONE_MINUS_CONSTANT_COLOR,[cf]:s.CONSTANT_ALPHA,[hf]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(C,X,tt,nt,ct,ht,Pt,et,Bt,Et){if(C===ji){g===!0&&(Nt(s.BLEND),g=!1);return}if(g===!1&&(pt(s.BLEND),g=!0),C!==qu){if(C!==x||Et!==R){if((v!==Zi||T!==Zi)&&(s.blendEquation(s.FUNC_ADD),v=Zi,T=Zi),Et)switch(C){case ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ls:s.blendFunc(s.ONE,s.ONE);break;case zl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Jt("WebGLState: Invalid blending: ",C);break}else switch(C){case ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zl:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",C);break}w=null,b=null,M=null,m=null,y.set(0,0,0),P=0,x=C,R=Et}return}ct=ct||X,ht=ht||tt,Pt=Pt||nt,(X!==v||ct!==T)&&(s.blendEquationSeparate(Vt[X],Vt[ct]),v=X,T=ct),(tt!==w||nt!==b||ht!==M||Pt!==m)&&(s.blendFuncSeparate(Re[tt],Re[nt],Re[ht],Re[Pt]),w=tt,b=nt,M=ht,m=Pt),(et.equals(y)===!1||Bt!==P)&&(s.blendColor(et.r,et.g,et.b,Bt),y.copy(et),P=Bt),x=C,R=!1}function tn(C,X){C.side===gn?Nt(s.CULL_FACE):pt(s.CULL_FACE);let tt=C.side===We;X&&(tt=!tt),ae(tt),C.blending===ts&&C.transparent===!1?ue(ji):ue(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const nt=C.stencilWrite;o.setTest(nt),nt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Xe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(C){I!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),I=C)}function ln(C){C!==Vu?(pt(s.CULL_FACE),C!==N&&(C===Hl?s.cullFace(s.BACK):C===Wu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),N=C}function Ce(C){C!==D&&(H&&s.lineWidth(C),D=C)}function Xe(C,X,tt){C?(pt(s.POLYGON_OFFSET_FILL),(z!==X||G!==tt)&&(z=X,G=tt,a.getReversed()&&(X=-X,tt=-tt),s.polygonOffset(X,tt))):Nt(s.POLYGON_OFFSET_FILL)}function en(C){C?pt(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function nn(C){C===void 0&&(C=s.TEXTURE0+J-1),Q!==C&&(s.activeTexture(C),Q=C)}function U(C,X,tt){tt===void 0&&(Q===null?tt=s.TEXTURE0+J-1:tt=Q);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==C||nt.texture!==X)&&(Q!==tt&&(s.activeTexture(tt),Q=tt),s.bindTexture(C,X||At[C]),nt.type=C,nt.texture=X)}function sn(){const C=gt[Q];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function oe(){try{s.compressedTexImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function le(){try{s.compressedTexImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function rt(){try{s.texSubImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function ye(){try{s.texSubImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function Ct(){try{s.compressedTexSubImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function A(){try{s.texStorage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function S(){try{s.texStorage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function F(){try{s.texImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function j(){try{s.texImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function $(C){return u[C]!==void 0?u[C]:s.getParameter(C)}function it(C,X){u[C]!==X&&(s.pixelStorei(C,X),u[C]=X)}function at(C){K.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function q(C){ft.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),ft.copy(C))}function Y(C,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(C);nt===void 0&&(nt=s.getUniformBlockIndex(X,C.name),s.uniformBlockBinding(X,nt,nt),tt.set(C,nt))}function st(C,X,tt){const ct=c.get(X).get(C);l[ct]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},u={},Q=null,gt={},h={},l={},p=new WeakMap,f=[],_=null,g=!1,x=null,v=null,w=null,b=null,T=null,M=null,m=null,y=new wt(0,0,0),P=0,R=!1,I=null,N=null,D=null,z=null,G=null,K.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Nt,bindFramebuffer:ge,getBoundFramebuffer:Rt,drawBuffers:Zt,useProgram:re,setBlending:ue,setMaterial:tn,setFlipSided:ae,setCullFace:ln,setLineWidth:Ce,setPolygonOffset:Xe,setScissorTest:en,activeTexture:nn,bindTexture:U,unbindTexture:sn,compressedTexImage2D:oe,compressedTexImage3D:le,texImage2D:F,texImage3D:j,pixelStorei:it,getParameter:$,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:A,texStorage3D:S,texSubImage2D:rt,texSubImage3D:ye,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Dt,scissor:at,viewport:q,reset:_t}}function Qx(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,d=new WeakMap,u=new Set;let h;const p=new WeakMap,f=new Set,_=new FinalizationRegistry(A=>f.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,S){return g?new OffscreenCanvas(A,S):zr("canvas")}function v(A,S,F){let j=1;const $=Dt(A);if(($.width>F||$.height>F)&&(j=F/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const it=Math.floor(j*$.width),at=Math.floor(j*$.height);h===void 0&&(h=x(it,at));const q=S?x(it,at):h;return q.width=it,q.height=at,q.getContext("2d").drawImage(A,0,0,it,at),Ut("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+it+"x"+at+")."),q}else return"data"in A&&Ut("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function w(A){return A.type===Ze&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(A,S,F,j,$,it=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let at;j&&(at=t.get("EXT_texture_norm16"),at||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=S;if(S===s.RED&&(F===s.FLOAT&&(q=s.R32F),F===s.HALF_FLOAT&&(q=s.R16F),F===s.UNSIGNED_BYTE&&(q=s.R8),F===s.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),F===s.SHORT&&at&&(q=at.R16_SNORM_EXT)),S===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.R8UI),F===s.UNSIGNED_SHORT&&(q=s.R16UI),F===s.UNSIGNED_INT&&(q=s.R32UI),F===s.BYTE&&(q=s.R8I),F===s.SHORT&&(q=s.R16I),F===s.INT&&(q=s.R32I)),S===s.RG&&(F===s.FLOAT&&(q=s.RG32F),F===s.HALF_FLOAT&&(q=s.RG16F),F===s.UNSIGNED_BYTE&&(q=s.RG8),F===s.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),F===s.SHORT&&at&&(q=at.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RG8UI),F===s.UNSIGNED_SHORT&&(q=s.RG16UI),F===s.UNSIGNED_INT&&(q=s.RG32UI),F===s.BYTE&&(q=s.RG8I),F===s.SHORT&&(q=s.RG16I),F===s.INT&&(q=s.RG32I)),S===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGB8UI),F===s.UNSIGNED_SHORT&&(q=s.RGB16UI),F===s.UNSIGNED_INT&&(q=s.RGB32UI),F===s.BYTE&&(q=s.RGB8I),F===s.SHORT&&(q=s.RGB16I),F===s.INT&&(q=s.RGB32I)),S===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),F===s.UNSIGNED_INT&&(q=s.RGBA32UI),F===s.BYTE&&(q=s.RGBA8I),F===s.SHORT&&(q=s.RGBA16I),F===s.INT&&(q=s.RGBA32I)),S===s.RGB&&(F===s.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),F===s.SHORT&&at&&(q=at.RGB16_SNORM_EXT),F===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),S===s.RGBA){const Y=it?Hr:qt.getTransfer($);F===s.FLOAT&&(q=s.RGBA32F),F===s.HALF_FLOAT&&(q=s.RGBA16F),F===s.UNSIGNED_BYTE&&(q=Y===Qt?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),F===s.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),F===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function m(A,S){let F;return A?S===null||S===Un||S===as?F=s.DEPTH24_STENCIL8:S===Ze?F=s.DEPTH32F_STENCIL8:S===Ds&&(F=s.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Un||S===as?F=s.DEPTH_COMPONENT24:S===Ze?F=s.DEPTH_COMPONENT32F:S===Ds&&(F=s.DEPTH_COMPONENT16),F}function y(A,S){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==pe&&A.minFilter!==Ve?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){const S=new WeakRef(A);n.get(A).__ref=S,f.add(S),_.register(A,S,S)}function R(A){const S=n.get(A).__ref;S!==void 0&&(f.delete(S),_.unregister(S))}function I(A){D(A.target)}function N(A){z(A.target)}function D(A){A.removeEventListener("dispose",I),R(A),J(A),A.isVideoTexture&&d.delete(A),A.isHTMLTexture&&u.delete(A)}function z(A){A.removeEventListener("dispose",N),R(A),Z(A)}function G(){for(const A of f){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?z(S):D(S))}f.clear(),u.clear()}function J(A){const S=n.get(A);if(S.__webglInit===void 0)return;const F=A.source,j=p.get(F);if(j){const $=j[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&H(A),Object.keys(j).length===0&&p.delete(F)}n.remove(A)}function H(A){const S=n.get(A);s.deleteTexture(S.__webglTexture);const F=A.source,j=p.get(F);delete j[S.__cacheKey],a.memory.textures--}function Z(A){const S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const F=A.depthTexture;if(F&&F.renderTarget===A&&D(F),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let it=0;it<S.__webglFramebuffer[$].length;it++)s.deleteFramebuffer(S.__webglFramebuffer[$][it]);else s.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)s.deleteFramebuffer(S.__webglFramebuffer[$]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const j=A.textures;for(let $=0,it=j.length;$<it;$++){const at=n.get(j[$]);at.__webglTexture&&(s.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(j[$])}n.remove(A)}let W=0;function Q(){W=0}function gt(){return W}function xt(A){W=A}function Gt(){const A=W;return A>=i.maxTextures&&Ut("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,A}function K(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function ft(A,S){const F=n.get(A);if(A.isVideoTexture&&ye(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){const j=A.image;if(j===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(F,A,S);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+S)}function vt(A,S){const F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){ue(F,A,S);return}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+S)}function At(A,S){const F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){ue(F,A,S);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+S)}function pt(A,S){const F=n.get(A);if(A.version>0&&F.__version!==A.version){tn(F,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+S)}const Nt={[Za]:s.REPEAT,[Yn]:s.CLAMP_TO_EDGE,[Qa]:s.MIRRORED_REPEAT},ge={[pe]:s.NEAREST,[oa]:s.NEAREST_MIPMAP_NEAREST,[Vl]:s.NEAREST_MIPMAP_LINEAR,[Ve]:s.LINEAR,[ff]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},Rt={[xf]:s.NEVER,[Ih]:s.ALWAYS,[_f]:s.LESS,[Ph]:s.LEQUAL,[vf]:s.EQUAL,[Lh]:s.GEQUAL,[Mf]:s.GREATER,[yf]:s.NOTEQUAL};function Zt(A,S){let F=S.magFilter,j=S.minFilter;if(S.type===Ze&&S.format!==jn&&S.format!==qn&&t.has("OES_texture_float_linear")===!1&&((F!==pe||j!==pe&&j!==oa)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=pe,j=j!==pe&&j!==Ve&&S.mipmaps.length>0?oa:pe),s.texParameteri(A,s.TEXTURE_WRAP_S,Nt[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Nt[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Nt[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ge[F]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ge[j]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pe||S.minFilter!==Vl&&S.minFilter!==rs||S.type===Ze&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function re(A,S){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",I),P(S));const j=S.source;let $=p.get(j);$===void 0&&($={},p.set(j,$));const it=K(S);if(it!==A.__cacheKey){$[it]===void 0&&($[it]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),$[it].usedTimes++;const at=$[A.__cacheKey];at!==void 0&&($[A.__cacheKey].usedTimes--,at.usedTimes===0&&H(S)),A.__cacheKey=it,A.__webglTexture=$[it].texture}return F}function Vt(A,S,F){return Math.floor(Math.floor(A/F)/S)}function Re(A,S,F,j){const it=A.updateRanges;if(it.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,F,j,S.data);else{it.sort((_t,C)=>_t.start-C.start);let at=0;for(let _t=1;_t<it.length;_t++){const C=it[at],X=it[_t],tt=C.start+C.count,nt=Vt(X.start,S.width,4),ct=Vt(C.start,S.width,4);X.start<=tt+1&&nt===ct&&Vt(X.start+X.count-1,S.width,4)===nt?C.count=Math.max(C.count,X.start+X.count-C.start):(++at,it[at]=X)}it.length=at+1;const q=e.getParameter(s.UNPACK_ROW_LENGTH),Y=e.getParameter(s.UNPACK_SKIP_PIXELS),st=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let _t=0,C=it.length;_t<C;_t++){const X=it[_t],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ct=tt%S.width,ht=Math.floor(tt/S.width),Pt=nt,et=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(s.TEXTURE_2D,0,ct,ht,Pt,et,F,j,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(s.UNPACK_SKIP_ROWS,st)}}function ue(A,S,F){let j=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=s.TEXTURE_3D);const $=re(A,S),it=S.source;e.bindTexture(j,A.__webglTexture,s.TEXTURE0+F);const at=n.get(it);if(it.version!==at.__version||$===!0){if(e.activeTexture(s.TEXTURE0+F),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const et=qt.getPrimaries(qt.workingColorSpace),Bt=S.colorSpace===hi?null:qt.getPrimaries(S.colorSpace),Et=S.colorSpace===hi||et===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=v(S.image,!1,i.maxTextureSize);Y=Ct(S,Y);const st=r.convert(S.format,S.colorSpace),_t=r.convert(S.type);let C=M(S.internalFormat,st,_t,S.normalized,S.colorSpace,S.isVideoTexture);Zt(j,S);let X;const tt=S.mipmaps,nt=S.isVideoTexture!==!0,ct=at.__version===void 0||$===!0,ht=it.dataReady,Pt=y(S,Y);if(S.isDepthTexture)C=m(S.format===qn,S.type),ct&&(nt?e.texStorage2D(s.TEXTURE_2D,1,C,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,C,Y.width,Y.height,0,st,_t,null));else if(S.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(s.TEXTURE_2D,Pt,C,tt[0].width,tt[0].height);for(let et=0,Bt=tt.length;et<Bt;et++)X=tt[et],nt?ht&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,_t,X.data):e.texImage2D(s.TEXTURE_2D,et,C,X.width,X.height,0,st,_t,X.data);S.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(s.TEXTURE_2D,Pt,C,Y.width,Y.height),ht&&Re(S,Y,st,_t)):e.texImage2D(s.TEXTURE_2D,0,C,Y.width,Y.height,0,st,_t,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,C,tt[0].width,tt[0].height,Y.depth);for(let et=0,Bt=tt.length;et<Bt;et++)if(X=tt[et],S.format!==Pn)if(st!==null)if(nt){if(ht)if(S.layerUpdates.size>0){const Et=Ec(X.width,X.height,S.format,S.type);for(const dt of S.layerUpdates){const kt=X.data.subarray(dt*Et/X.data.BYTES_PER_ELEMENT,(dt+1)*Et/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,dt,X.width,X.height,1,st,kt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,et,C,X.width,X.height,Y.depth,0,X.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,_t,X.data):e.texImage3D(s.TEXTURE_2D_ARRAY,et,C,X.width,X.height,Y.depth,0,st,_t,X.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(s.TEXTURE_2D,Pt,C,tt[0].width,tt[0].height);for(let et=0,Bt=tt.length;et<Bt;et++)X=tt[et],S.format!==Pn?st!==null?nt?ht&&e.compressedTexSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(s.TEXTURE_2D,et,C,X.width,X.height,0,X.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,_t,X.data):e.texImage2D(s.TEXTURE_2D,et,C,X.width,X.height,0,st,_t,X.data)}else if(S.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,C,Y.width,Y.height,Y.depth),ht)if(S.layerUpdates.size>0){const et=Ec(Y.width,Y.height,S.format,S.type);for(const Bt of S.layerUpdates){const Et=Y.data.subarray(Bt*et/Y.data.BYTES_PER_ELEMENT,(Bt+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Bt,Y.width,Y.height,1,st,_t,Et)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,_t,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,st,_t,Y.data);else if(S.isData3DTexture)nt?(ct&&e.texStorage3D(s.TEXTURE_3D,Pt,C,Y.width,Y.height,Y.depth),ht&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,_t,Y.data)):e.texImage3D(s.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,st,_t,Y.data);else if(S.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(s.TEXTURE_2D,Pt,C,Y.width,Y.height);else{let et=Y.width,Bt=Y.height;for(let Et=0;Et<Pt;Et++)e.texImage2D(s.TEXTURE_2D,Et,C,et,Bt,0,st,_t,null),et>>=1,Bt>>=1}}else if(S.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const et=s.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),u.add(S),et.onpaint=kt=>{const xe=kt.changedElements;for(const cn of u)xe.includes(cn.image)&&(cn.needsUpdate=!0)},et.requestPaint();return}let Bt;try{Bt=et.getElementImageDefaultSize(Y)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;et.requestPaint();return}const Et=Math.ceil(Bt.width),dt=Math.ceil(Bt.height);if(Et===0||dt===0)return;(ct||A.__width!==Et||A.__height!==dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Et,dt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Et,A.__height=dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Y,{width:Et,height:dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){const et=Dt(tt[0]);e.texStorage2D(s.TEXTURE_2D,Pt,C,et.width,et.height)}for(let et=0,Bt=tt.length;et<Bt;et++)X=tt[et],nt?ht&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,st,_t,X):e.texImage2D(s.TEXTURE_2D,et,C,st,_t,X);S.generateMipmaps=!1}else if(nt){if(ct){const et=Dt(Y);e.texStorage2D(s.TEXTURE_2D,Pt,C,et.width,et.height)}ht&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st,_t,Y)}else e.texImage2D(s.TEXTURE_2D,0,C,st,_t,Y);w(S)&&S.mipmapsAutoUpdate===!0&&b(j),at.__version=it.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function tn(A,S,F){if(S.image.length!==6)return;const j=re(A,S),$=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+F);const it=n.get($);if($.version!==it.__version||j===!0){e.activeTexture(s.TEXTURE0+F);const at=qt.getPrimaries(qt.workingColorSpace),q=S.colorSpace===hi?null:qt.getPrimaries(S.colorSpace),Y=S.colorSpace===hi||at===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const st=S.isCompressedTexture||S.image[0].isCompressedTexture,_t=S.image[0]&&S.image[0].isDataTexture,C=[];for(let dt=0;dt<6;dt++)!st&&!_t?C[dt]=v(S.image[dt],!0,i.maxCubemapSize):C[dt]=_t?S.image[dt].image:S.image[dt],C[dt]=Ct(S,C[dt]);const X=C[0],tt=r.convert(S.format,S.colorSpace),nt=r.convert(S.type);let ct=M(S.internalFormat,tt,nt,S.normalized,S.colorSpace);const ht=S.isVideoTexture!==!0,Pt=it.__version===void 0||j===!0,et=$.dataReady;let Bt=y(S,X);Zt(s.TEXTURE_CUBE_MAP,S);let Et;if(S.isDepthTexture){if(ct=m(S.format===qn,S.type),Pt)if(ht)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let dt=0;dt<6;dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,X.width,X.height,0,tt,nt,null)}else if(st){ht&&Pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ct,X.width,X.height);for(let dt=0;dt<6;dt++){Et=C[dt].mipmaps;for(let kt=0;kt<Et.length;kt++){const xe=Et[kt];S.format!==Pn?tt!==null?ht?et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,0,0,xe.width,xe.height,tt,xe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,ct,xe.width,xe.height,0,xe.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,0,0,xe.width,xe.height,tt,nt,xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,ct,xe.width,xe.height,0,tt,nt,xe.data)}}}else{if(Et=S.mipmaps,ht&&Pt){Et.length>0&&Bt++;const dt=Dt(C[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ct,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(_t){ht?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,C[dt].width,C[dt].height,tt,nt,C[dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,C[dt].width,C[dt].height,0,tt,nt,C[dt].data);for(let kt=0;kt<Et.length;kt++){const cn=Et[kt].image[dt].image;ht?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,0,0,cn.width,cn.height,tt,nt,cn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,ct,cn.width,cn.height,0,tt,nt,cn.data)}}else{ht?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,tt,nt,C[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,tt,nt,C[dt]);for(let kt=0;kt<Et.length;kt++){const xe=Et[kt];ht?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,0,0,tt,nt,xe.image[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,ct,tt,nt,xe.image[dt])}}}w(S)&&S.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),it.__version=$.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ae(A,S,F,j,$,it){const at=r.convert(F.format,F.colorSpace),q=r.convert(F.type),Y=M(F.internalFormat,at,q,F.normalized,F.colorSpace),st=n.get(S),_t=n.get(F);if(_t.__renderTarget=S,!st.__hasExternalTextures){const C=Math.max(1,S.width>>it),X=Math.max(1,S.height>>it);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?e.texImage3D($,it,Y,C,X,S.depth,0,at,q,null):e.texImage2D($,it,Y,C,X,0,at,q,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),rt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,$,_t.__webglTexture,0,le(S)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,$,_t.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ln(A,S,F){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){const j=S.depthTexture,$=j&&j.isDepthTexture?j.type:null,it=m(S.stencilBuffer,$),at=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;rt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le(S),it,S.width,S.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,le(S),it,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,it,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,A)}else{const j=S.textures;for(let $=0;$<j.length;$++){const it=j[$],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),Y=M(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le(S),Y,S.width,S.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,le(S),Y,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Y,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(A,S,F){const j=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=n.get(S.depthTexture);$.__renderTarget=S;const it=j?S.depthTexture.image[0]:S.depthTexture.image;(!$.__webglTexture||it.width!==S.width||it.height!==S.height)&&(it.width=S.width,it.height=S.height,S.depthTexture.needsUpdate=!0),j?pt(S.depthTexture,0):ft(S.depthTexture,0);const at=$.__webglTexture,q=le(S),Y=j?s.TEXTURE_CUBE_MAP_POSITIVE_X+F:s.TEXTURE_2D,st=S.depthTexture.format===qn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===jn)rt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Y,at,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,st,Y,at,0);else if(S.depthTexture.format===qn)rt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Y,at,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(A){const S=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=j}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(F)for(let j=0;j<6;j++)Ce(S.__webglFramebuffer[j],A,j);else A.texture.mipmaps.length>0?Ce(S.__webglFramebuffer[0],A,0):Ce(S.__webglFramebuffer,A,0);else if(F){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=s.createRenderbuffer(),ln(S.__webglDepthbuffer[j],A,!1);else{const $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,it)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ln(S.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function en(A,S,F){const j=n.get(A);S!==void 0&&ae(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Xe(A)}function nn(A){const S=A.texture,F=n.get(A),j=n.get(S);A.addEventListener("dispose",N),P(A);const $=A.textures,it=A.isWebGLCubeRenderTarget===!0,at=$.length>1;if(at||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=S.version,a.memory.textures++),it){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(S.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let Y=0;Y<S.mipmaps.length;Y++)F.__webglFramebuffer[q][Y]=s.createFramebuffer()}else F.__webglFramebuffer[q]=s.createFramebuffer()}else{if(S.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<S.mipmaps.length;q++)F.__webglFramebuffer[q]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(at)for(let q=0,Y=$.length;q<Y;q++){const st=n.get($[q]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&rt(A)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<$.length;q++){const Y=$[q];F.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[q]);const st=r.convert(Y.format,Y.colorSpace),_t=r.convert(Y.type),C=M(Y.internalFormat,st,_t,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),X=le(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,C,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,F.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),ln(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Zt(s.TEXTURE_CUBE_MAP,S);for(let q=0;q<6;q++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)ae(F.__webglFramebuffer[q][Y],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else ae(F.__webglFramebuffer[q],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(S)?b(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=$.length;q<Y;q++){const st=$[q],_t=n.get(st);let C=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(C,_t.__webglTexture),Zt(C,st),ae(F.__webglFramebuffer,A,st,s.COLOR_ATTACHMENT0+q,C,0),w(st)&&b(C)}e.unbindTexture()}else{let q=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(q,j.__webglTexture),Zt(q,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)ae(F.__webglFramebuffer[Y],A,S,s.COLOR_ATTACHMENT0,q,Y);else ae(F.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,q,0);w(S)?b(q):S.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Xe(A)}function U(A){const S=A.textures;for(let F=0,j=S.length;F<j;F++){const $=S[F];if(w($)&&$.mipmapsAutoUpdate===!0){const it=T(A),at=n.get($).__webglTexture;e.bindTexture(it,at),b(it),e.unbindTexture()}}}const sn=[];function oe(A){if(A.samples>0){if(rt(A)===!1){const S=A.textures,F=A.width,j=A.height;let $=s.COLOR_BUFFER_BIT;const it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=n.get(A),q=S.length>1;if(q)for(let st=0;st<S.length;st++)e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<S.length;st++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,at.__webglColorRenderbuffer[st]);const _t=n.get(S[st]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_t,0)}s.blitFramebuffer(0,0,F,j,0,0,F,j,$,s.NEAREST),l===!0&&(sn.length=0,sn.push(s.COLOR_ATTACHMENT0+st),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&sn.push(it),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,sn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<S.length;st++){e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,at.__webglColorRenderbuffer[st]);const _t=n.get(S[st]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,_t,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function le(A){return Math.min(i.maxSamples,A.samples)}function rt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ye(A){const S=a.render.frame;d.get(A)!==S&&(d.set(A,S),A.update())}function Ct(A,S){const F=A.colorSpace,j=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==kr&&F!==hi&&(qt.getTransfer(F)===Qt?(j!==Pn||$!==Je)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",F)),S}function Dt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=Q,this.getTextureUnits=gt,this.setTextureUnits=xt,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=pt,this.rebindTextures=en,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=rt,this.dispose=G}function jx(s,t){function e(n,i=hi){let r;const a=qt.getTransfer(i);if(n===Je)return s.UNSIGNED_BYTE;if(n===Vo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return s.BYTE;if(n===wh)return s.SHORT;if(n===Ds)return s.UNSIGNED_SHORT;if(n===Go)return s.INT;if(n===Un)return s.UNSIGNED_INT;if(n===Ze)return s.FLOAT;if(n===Nn)return s.HALF_FLOAT;if(n===Rh)return s.ALPHA;if(n===Ch)return s.RGB;if(n===Pn)return s.RGBA;if(n===jn)return s.DEPTH_COMPONENT;if(n===qn)return s.DEPTH_STENCIL;if(n===Xo)return s.RED;if(n===qo)return s.RED_INTEGER;if(n===Di)return s.RG;if(n===Yo)return s.RG_INTEGER;if(n===Ko)return s.RGBA_INTEGER;if(n===br||n===wr||n===Tr||n===Ar)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===to||n===eo||n===no)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===Fr||n===lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===Mo||n===yo||n===So||n===Eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_o)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===So)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===wo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bo)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Ro||n===Or||n===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class n_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Gh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ei({vertexShader:t_,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i_ extends Ui{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,f=null;const _=typeof XRWebGLBinding<"u",g=new n_,x={},v=e.getContextAttributes();let w=null,b=null;const T=[],M=[],m=new Ot;let y=null,P=null;const R=new on;R.viewport=new de;const I=new on;I.viewport=new de;const N=[R,I],D=new dp;let z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ft=T[K];return ft===void 0&&(ft=new _a,T[K]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(K){let ft=T[K];return ft===void 0&&(ft=new _a,T[K]=ft),ft.getGripSpace()},this.getHand=function(K){let ft=T[K];return ft===void 0&&(ft=new _a,T[K]=ft),ft.getHandSpace()};function J(K){const ft=M.indexOf(K.inputSource);if(ft===-1)return;const vt=T[ft];vt!==void 0&&(vt.update(K.inputSource,K.frame,c||a),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Z);for(let K=0;K<T.length;K++){const ft=M[K];ft!==null&&(M[K]=null,T[K].disconnect(ft))}z=null,G=null,g.reset();for(const K in x)delete x[K];if(t.setRenderTarget(w),p=null,h=null,u=null,i=null,b=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(m.width,m.height,!1),P!==null){const K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?qn:jn,At=v.stencil?as:Un);const Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Nt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new _n(h.textureWidth,h.textureHeight,{format:Pn,type:Je,depthTexture:new os(h.textureWidth,h.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new _n(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Gt.setContext(i),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(K){for(let ft=0;ft<K.removed.length;ft++){const vt=K.removed[ft],At=M.indexOf(vt);At>=0&&(M[At]=null,T[At].disconnect(vt))}for(let ft=0;ft<K.added.length;ft++){const vt=K.added[ft];let At=M.indexOf(vt);if(At===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=M.length){M.push(vt),At=Nt;break}else if(M[Nt]===null){M[Nt]=vt,At=Nt;break}if(At===-1)break}const pt=T[At];pt&&pt.connect(vt)}}function W(K,ft){ft===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ft.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ft=K.near,vt=K.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),D.near=I.near=R.near=ft,D.far=I.far=R.far=vt,(z!==D.near||G!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,G=D.far),D.layers.mask=K.layers.mask|6,R.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;const At=K.parent,pt=D.cameras;W(D,At);for(let Nt=0;Nt<pt.length;Nt++)W(pt[Nt],At);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,D,At)};function Q(K,ft,vt){vt===null?K.matrix.copy(ft.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ft.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ft.projectionMatrix),K.projectionMatrixInverse.copy(ft.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Po*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(K){return x[K]};let gt=null;function xt(K,ft){if(d=ft.getViewerPose(c||a),f=ft,d!==null){const vt=d.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let At=!1;vt.length!==D.cameras.length&&(D.cameras.length=0,At=!0);for(let Rt=0;Rt<vt.length;Rt++){const Zt=vt[Rt];let re=null;if(p!==null)re=p.getViewport(Zt);else{const Re=u.getViewSubImage(h,Zt);re=Re.viewport,Rt===0&&(t.setRenderTargetTextures(b,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(b))}let Vt=N[Rt];Vt===void 0&&(Vt=new on,Vt.layers.enable(Rt),Vt.viewport=new de,N[Rt]=Vt),Vt.matrix.fromArray(Zt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Zt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(re.x,re.y,re.width,re.height),Rt===0&&(D.matrix.copy(Vt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),At===!0&&D.cameras.push(Vt)}const pt=i.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Rt=u.getDepthInformation(vt[0]);Rt&&Rt.isValid&&Rt.texture&&g.init(Rt,i.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Rt=0;Rt<vt.length;Rt++){const Zt=vt[Rt].camera;if(Zt){let re=x[Zt];re||(re=new Gh,x[Zt]=re);const Vt=u.getCameraImage(Zt);re.sourceTexture=Vt}}}}for(let vt=0;vt<T.length;vt++){const At=M[vt],pt=T[vt];At!==null&&pt!==void 0&&pt.update(At,ft,c||a)}gt&&gt(K,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),f=null}const Gt=new qh;Gt.setAnimationLoop(xt),this.setAnimationLoop=function(K){gt=K},this.dispose=function(){}}}const s_=new te,id=new Ft;id.set(-1,0,0,0,1,0,0,0,1);function r_(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Vh(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,v,w,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),d(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),h(g,x),x.isMeshPhysicalMaterial&&p(g,x,b)):x.isMeshMatcapMaterial?(r(g,x),f(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,v,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===We&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===We&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);const v=t.get(x),w=v.envMap,b=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(id),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=w*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function d(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===We&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){const v=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function a_(s,t,e,n){let i={},r={};function a(v,w){const b=w.program;n.uniformBlockBinding(v,b,i[v.id])}function o(v,w){let b=i[v.id];b===void 0&&(f(v),b=l(v),i[v.id]=b,v.addEventListener("dispose",g));const T=w.program;n.updateUBOMapping(v,T);const M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){const w=s.createBuffer(),b=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,b,T),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(v){const w=i[v.id],b=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let M=0,m=b.length;M<m;M++){const y=b[M];if(Array.isArray(y))for(let P=0,R=y.length;P<R;P++)d(y[P],M,P,T);else d(y,M,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,w,b,T){if(h(v,w,b,T)===!0){const M=v.__offset,m=v.value;if(Array.isArray(m)){let y=0;for(let P=0;P<m.length;P++){const R=m[P],I=_(R,!0);u(R,v.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,v.__data)}}function u(v,w,b){typeof v=="number"||typeof v=="boolean"?w[b]=v:v.isMatrix3?(w[b]=v.elements[0],w[b+1]=v.elements[1],w[b+2]=v.elements[2],w[b+3]=0,w[b+4]=v.elements[3],w[b+5]=v.elements[4],w[b+6]=v.elements[5],w[b+7]=0,w[b+8]=v.elements[6],w[b+9]=v.elements[7],w[b+10]=v.elements[8],w[b+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-b),b):v.toArray(w,b)}function h(v,w,b,T){const M=v.value,m=w+"_"+b;if(Array.isArray(M)){T[m]===void 0&&(T[m]=[]);const y=T[m];let P=!1;for(let R=0;R<M.length;R++)p(M[R],y,R)===!0&&(P=!0);return P}return p(M,T,m)}function p(v,w,b){if(w[b]===void 0)return typeof v=="number"||typeof v=="boolean"?w[b]=v:ArrayBuffer.isView(v)?w[b]=v.slice():w[b]=v.clone(),!0;{const T=w[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function f(v){const w=v.uniforms;let b=0;const T=16;for(let m=0,y=w.length;m<y;m++){const P=Array.isArray(w[m])?w[m]:[w[m]];for(let R=0,I=P.length;R<I;R++){const N=P[R],D=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(w[m])||Array.isArray(N.value);let G=b;for(let H=0,Z=D.length;H<Z;H++){const W=D[H],Q=_(W,z),gt=b%T,xt=gt%Q.boundary,Gt=gt+xt;b+=xt,Gt!==0&&T-Gt<Q.storage&&(b+=T-Gt),H===0&&(G=b),b+=Q.storage}const J=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new J((b-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}const M=b%T;return M>0&&(b+=T-M),v.__size=b,v.__cache={},this}function _(v,w){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){const w=v.target;w.removeEventListener("dispose",g),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function x(){for(const v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:x}}const o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bn=null;function l_(){return bn===null&&(bn=new kh(o_,16,16,Di,Nn),bn.name="DFG_LUT",bn.minFilter=Ve,bn.magFilter=Ve,bn.wrapS=Yn,bn.wrapT=Yn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}class c_{constructor(t={}){const{canvas:e=bf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Je}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const _=p,g=new Set([Ko,Yo,qo]),x=new Set([Je,Un,Ds,as,Vo,Wo]),v=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,M=null;const m=[],y=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,N=null,D=null,z=null,G=null;this._outputColorSpace=$e;let J=0,H=0,Z=null,W=-1,Q=null;const gt=new de,xt=new de;let Gt=null;const K=new wt(0);let ft=0,vt=e.width,At=e.height,pt=1,Nt=null,ge=null;const Rt=new de(0,0,vt,At),Zt=new de(0,0,vt,At);let re=!1;const Vt=new Ns,Re=new Qo;let ue=!1,tn=!1;const ae=new te,ln=new B,Ce=new de,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let en=!1;function nn(){return Z===null?pt:1}let U=n;function sn(E,L){return e.getContext(E,L)}let oe,le,rt,ye,Ct,Dt,A,S,F,j,$,it,at,q,Y,st,_t,C,X,tt,nt,ct,ht;try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ko}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",dt,!1),U===null){const L="webgl2";if(U=sn(L,E),U===null)throw sn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(E){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Jt("WebGLRenderer: "+E.message),E}function Pt(){oe=new ug(U),oe.init(),nt=new jx(U,oe),le=new eg(U,oe,t,nt),rt=new Zx(U,oe),le.reversedDepthBuffer&&h&&rt.buffers.depth.setReversed(!0),D=U.createFramebuffer(),z=U.createFramebuffer(),G=U.createFramebuffer(),ye=new mg(U),Ct=new Ox,Dt=new Qx(U,oe,rt,Ct,le,nt,ye),A=new dg(R),S=new fp(U),ct=new j0(U,S),F=new fg(U,S,ye,ct),j=new xg(U,F,S,ct,ye),C=new gg(U,le,Dt),Y=new ng(Ct),$=new Fx(R,A,oe,le,ct,Y),it=new r_(R,Ct),at=new kx,q=new Xx(oe),_t=new Q0(R,A,rt,j,f,l),st=new Jx(R,j,le),ht=new a_(U,ye,le,rt),X=new tg(U,oe,ye),tt=new pg(U,oe,ye),ye.programs=$.programs,R.capabilities=le,R.extensions=oe,R.properties=Ct,R.renderLists=at,R.shadowMap=st,R.state=rt,R.info=ye}_!==Je&&(P=new vg(_,e.width,e.height,o,i,r));const et=new i_(R,U);this.xr=et,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=oe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=oe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(E){E===void 0||E===pt||(pt=E,this.setSize(vt,At,!1))},this.getSize=function(E){return E.set(vt,At)},this.setSize=function(E,L,V=!0){if(et.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=E,At=L,e.width=Math.floor(E*pt),e.height=Math.floor(L*pt),V===!0&&(e.style.width=E+"px",e.style.height=L+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(vt*pt,At*pt).floor()},this.setDrawingBufferSize=function(E,L,V){vt=E,At=L,pt=V,e.width=Math.floor(E*V),e.height=Math.floor(L*V),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(_===Je){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(gt)},this.getViewport=function(E){return E.copy(Rt)},this.setViewport=function(E,L,V,O){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,L,V,O),rt.viewport(gt.copy(Rt).multiplyScalar(nn()).round())},this.getScissor=function(E){return E.copy(Zt)},this.setScissor=function(E,L,V,O){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,L,V,O),rt.scissor(xt.copy(Zt).multiplyScalar(nn()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(E){rt.setScissorTest(re=E)},this.setOpaqueSort=function(E){Nt=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,V=!0){let O=0;if(E){let k=!1;if(Z!==null){const ot=Z.texture.format;k=g.has(ot)}if(k){const ot=Z.texture.type,Mt=x.has(ot),lt=_t.getClearColor(),mt=_t.getClearAlpha(),Tt=lt.r,Lt=lt.g,Wt=lt.b;Mt?(v[0]=Tt,v[1]=Lt,v[2]=Wt,v[3]=mt,U.clearBufferuiv(U.COLOR,0,v)):(w[0]=Tt,w[1]=Lt,w[2]=Wt,w[3]=mt,U.clearBufferiv(U.COLOR,0,w))}else O|=U.COLOR_BUFFER_BIT}L&&(O|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&U.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),P!==null&&P.dispose(),_t.dispose(),at.dispose(),q.dispose(),Dt.dispose(),Ct.dispose(),A.dispose(),j.dispose(),F.dispose(),ct.dispose(),ht.dispose(),$.dispose(),et.dispose(),et.removeEventListener("sessionstart",rl),et.removeEventListener("sessionend",al),gi.stop()};function Bt(E){E.preventDefault(),Yl("WebGLRenderer: Context Lost."),I=!0}function Et(){Yl("WebGLRenderer: Context Restored."),I=!1;const E=ye.autoReset,L=st.enabled,V=st.autoUpdate,O=st.needsUpdate,k=st.type;Pt(),ye.autoReset=E,st.enabled=L,st.autoUpdate=V,st.needsUpdate=O,st.type=k}function dt(E){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function kt(E){const L=E.target;L.removeEventListener("dispose",kt),xe(L)}function xe(E){cn(E),Ct.remove(E)}function cn(E){const L=Ct.get(E).programs;L!==void 0&&(L.forEach(function(V){$.releaseProgram(V)}),(E.isShaderMaterial||E.isNodeMaterial)&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,L,V,O,k,ot){L===null&&(L=Xe);const Mt=k.isMesh&&k.matrixWorld.determinantAffine()<0,lt=ld(E,L,V,O,k);rt.setMaterial(O,Mt);let mt=V.index,Tt=1;if(O.wireframe===!0){if(mt=F.getWireframeAttribute(V),mt===void 0)return;Tt=2}const Lt=V.drawRange,Wt=V.attributes.position;let St=Lt.start*Tt,zt=(Lt.start+Lt.count)*Tt;ot!==null&&(St=Math.max(St,ot.start*Tt),zt=Math.min(zt,(ot.start+ot.count)*Tt)),mt!==null?(St=Math.max(St,0),zt=Math.min(zt,mt.count)):Wt!=null&&(St=Math.max(St,0),zt=Math.min(zt,Wt.count));const fe=zt-St;if(fe<0||fe===1/0)return;ct.setup(k,O,lt,V,mt);let ee,jt=X;if(mt!==null&&(ee=S.get(mt),jt=tt,jt.setIndex(ee)),k.isMesh)O.wireframe===!0?(rt.setLineWidth(O.wireframeLinewidth*nn()),jt.setMode(U.LINES)):jt.setMode(U.TRIANGLES);else if(k.isLine){let Pe=O.linewidth;Pe===void 0&&(Pe=1),rt.setLineWidth(Pe*nn()),k.isLineSegments?jt.setMode(U.LINES):k.isLineLoop?jt.setMode(U.LINE_LOOP):jt.setMode(U.LINE_STRIP)}else k.isPoints?jt.setMode(U.POINTS):k.isSprite&&jt.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))jt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Pe=k._multiDrawStarts,yt=k._multiDrawCounts,Ne=k._multiDrawCount,$t=mt?S.get(mt).bytesPerElement:1,xi=Ct.get(O).currentProgram.getUniforms();for(let Le=0;Le<Ne;Le++)xi.setValue(U,"_gl_DrawID",Le),jt.render(Pe[Le]/$t,yt[Le])}else if(k.isInstancedMesh)jt.renderInstances(St,fe,k.count);else if(V.isInstancedBufferGeometry){const Pe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,yt=Math.min(V.instanceCount,Pe);jt.renderInstances(St,fe,yt)}else jt.render(St,fe)};function sl(E,L,V,O){N!==null&&E.isNodeMaterial&&N.setObject(O,E),ue===!0&&Y.setState(E,V,!1),E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=We,E.needsUpdate=!0,ps(E,L,O),E.side=Li,E.needsUpdate=!0,ps(E,L,O),E.side=gn):ps(E,L,O)}this.compile=function(E,L,V=null){V===null&&(V=E),N!==null&&N.renderStart(E,L,V),M=q.get(V),M.init(L),y.push(M),V.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),E!==V&&E.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),tn=this.localClippingEnabled,ue=Y.init(this.clippingPlanes,tn),ue===!0&&Y.setGlobalState(this.clippingPlanes,L),N!==null&&st.render(M.state.shadowsArray,V,L);const O=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ot=k.material;if(ot)if(Array.isArray(ot))for(let Mt=0;Mt<ot.length;Mt++){const lt=ot[Mt];sl(lt,V,L,k),O.add(lt)}else sl(ot,V,L,k),O.add(ot)}),M=y.pop(),N!==null&&N.renderEnd(),O},this.compileAsync=function(E,L,V=null){const O=this.compile(E,L,V);return new Promise(k=>{function ot(){if(O.forEach(function(Mt){const mt=Ct.get(Mt).currentProgram;(mt===void 0||mt.isReady())&&O.delete(Mt)}),O.size===0){k(E);return}setTimeout(ot,10)}oe.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let ta=null;function ad(E){ta&&ta(E)}function rl(){gi.stop()}function al(){gi.start()}const gi=new qh;gi.setAnimationLoop(ad),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(E){ta=E,et.setAnimationLoop(E),E===null?gi.stop():gi.start()},et.addEventListener("sessionstart",rl),et.addEventListener("sessionend",al),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(E,L);const V=et.enabled===!0&&et.isPresenting===!0,O=P!==null&&(Z===null||V)&&P.begin(R,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(L),L=et.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,L,Z),M=q.get(E,y.length),M.init(L),M.state.textureUnits=Dt.getTextureUnits(),y.push(M),ae.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Re.setFromArrayCamera(L):Vt.setFromProjectionMatrix(ae,xn,L.reversedDepth),tn=this.localClippingEnabled,ue=Y.init(this.clippingPlanes,tn),T=at.get(E,m.length),T.init(),m.push(T),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){const Mt=R.xr.getDepthSensingMesh();Mt!==null&&ea(Mt,L,-1/0,R.sortObjects)}ea(E,L,0,R.sortObjects),T.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(Nt,ge),en=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,en&&_t.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Y.beginShadows();const k=M.state.shadowsArray;if(st.render(k,E,L),ue===!0&&Y.endShadows(),(O&&P.hasRenderPass())===!1){const Mt=T.opaque,lt=T.transmissive;if(M.setupLights(),L.isArrayCamera){const mt=L.cameras;if(lt.length>0)for(let Tt=0,Lt=mt.length;Tt<Lt;Tt++){const Wt=mt[Tt];ll(Mt,lt,E,Wt)}en&&_t.render(E);for(let Tt=0,Lt=mt.length;Tt<Lt;Tt++){const Wt=mt[Tt];ol(T,E,Wt,Wt.viewport)}}else lt.length>0&&ll(Mt,lt,E,L),en&&_t.render(E),ol(T,E,L)}Z!==null&&H===0&&(Dt.updateMultisampleRenderTarget(Z),Dt.updateRenderTargetMipmap(Z)),O&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,L),ct.resetDefaultState(),W=-1,Q=null,y.pop(),y.length>0?(M=y[y.length-1],Dt.setTextureUnits(M.state.textureUnits),ue===!0&&Y.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,N!==null&&N.renderEnd()};function ea(E,L,V,O){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(L);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){const Mt=L.isArrayCamera?Re:Vt;if(!E.frustumCulled||E.intersectsFrustum(Mt)){O&&Ce.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ae);const lt=j.update(E),mt=E.material;mt.visible&&T.push(E,lt,mt,V,Ce.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){const Mt=L.isArrayCamera?Re:Vt;if(!E.frustumCulled||E.intersectsFrustum(Mt)){const lt=j.update(E),mt=E.material;if(O&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ce.copy(E.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ce.copy(lt.boundingSphere.center)),Ce.applyMatrix4(E.matrixWorld).applyMatrix4(ae)),Array.isArray(mt)){const Tt=lt.groups;for(let Lt=0,Wt=Tt.length;Lt<Wt;Lt++){const St=Tt[Lt],zt=mt[St.materialIndex];zt&&zt.visible&&T.push(E,lt,zt,V,Ce.z,St,L)}}else mt.visible&&T.push(E,lt,mt,V,Ce.z,null,L)}}}const ot=E.children;for(let Mt=0,lt=ot.length;Mt<lt;Mt++)ea(ot[Mt],L,V,O)}function ol(E,L,V,O){const{opaque:k,transmissive:ot,transparent:Mt}=E;M.setupLightsView(V),ue===!0&&Y.setGlobalState(R.clippingPlanes,V),O&&rt.viewport(gt.copy(O)),k.length>0&&zs(k,L,V),ot.length>0&&zs(ot,L,V),Mt.length>0&&zs(Mt,L,V),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function ll(E,L,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[O.id]===void 0){const St=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[O.id]=new _n(1,1,{generateMipmaps:!0,type:St?Nn:Je,minFilter:rs,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}const ot=M.state.transmissionRenderTarget[O.id],Mt=O.viewport||gt;ot.setSize(Mt.z*R.transmissionResolutionScale,Mt.w*R.transmissionResolutionScale);const lt=R.getRenderTarget(),mt=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(ot),R.getClearColor(K),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),en&&_t.render(V);const Lt=R.toneMapping;R.toneMapping=Zn;const Wt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),M.setupLightsView(O),ue===!0&&Y.setGlobalState(R.clippingPlanes,O),zs(E,V,O),Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot),oe.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let zt=0,fe=L.length;zt<fe;zt++){const ee=L[zt],{object:jt,geometry:Pe,material:yt,group:Ne}=ee;if(yt.side===gn&&jt.layers.test(O.layers)){const $t=yt.side;yt.side=We,yt.needsUpdate=!0,cl(jt,V,O,Pe,yt,Ne),yt.side=$t,yt.needsUpdate=!0,St=!0}}St===!0&&(Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot))}R.setRenderTarget(lt,mt,Tt),R.setClearColor(K,ft),Wt!==void 0&&(O.viewport=Wt),R.toneMapping=Lt}function zs(E,L,V){const O=L.isScene===!0?L.overrideMaterial:null;for(let k=0,ot=E.length;k<ot;k++){const Mt=E[k],{object:lt,geometry:mt,group:Tt}=Mt;let Lt=Mt.material;Lt.allowOverride===!0&&O!==null&&(Lt=O),lt.layers.test(V.layers)&&cl(lt,L,V,mt,Lt,Tt)}}function cl(E,L,V,O,k,ot){N!==null&&k.isNodeMaterial&&N.setObject(E,k),E.onBeforeRender(R,L,V,O,k,ot),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(R,L,V,O,E,ot),k.transparent===!0&&k.side===gn&&k.forceSinglePass===!1?(k.side=We,k.needsUpdate=!0,R.renderBufferDirect(V,L,O,k,E,ot),k.side=Li,k.needsUpdate=!0,R.renderBufferDirect(V,L,O,k,E,ot),k.side=gn):R.renderBufferDirect(V,L,O,k,E,ot),E.onAfterRender(R,L,V,O,k,ot)}function hl(E){let L=0;for(const V of E)V.texture!==null&&L++;return L}function ps(E,L,V){L.isScene!==!0&&(L=Xe);const O=Ct.get(E),k=M.state.lights,ot=M.state.shadowsArray,Mt=k.state.version,lt=$.getParameters(E,k.state,ot,L,V,M.state.lightProbeGridArray),mt=$.getProgramCacheKey(lt);let Tt=O.programs;O.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,O.fog=L.fog;const Lt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;O.envMap=A.get(E.envMap||O.environment,Lt),O.envMapRotation=O.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Tt===void 0&&(E.addEventListener("dispose",kt),Tt=new Map,O.programs=Tt,O.programVariants=new Map);let Wt=Tt.get(mt);if(Wt!==void 0){if(O.currentProgram===Wt&&O.lightsStateVersion===Mt)return ul(E,lt),Wt}else lt.uniforms=$.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,V,lt),E.onBeforeCompile(lt,R),Wt=$.acquireProgram(lt,mt),Tt.set(mt,Wt),O.uniforms=lt.uniforms;const St=O.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(St.clippingPlanes=Y.uniform),ul(E,lt),O.needsLights=hd(E),O.lightsStateVersion=Mt,O.needsLights&&(St.ambientLightColor.value=k.state.ambient,St.sunLights.value=k.state.sun,St.sunLightShadows.value=k.state.sunShadow,St.directionalLights.value=k.state.directional,St.directionalLightShadows.value=k.state.directionalShadow,St.spotLights.value=k.state.spot,St.spotLightShadows.value=k.state.spotShadow,St.rectAreaLights.value=k.state.rectArea,St.ltc_1.value=k.state.rectAreaLTC1,St.ltc_2.value=k.state.rectAreaLTC2,St.pointLights.value=k.state.point,St.pointLightShadows.value=k.state.pointShadow,St.hemisphereLights.value=k.state.hemi,St.sunShadowMatrix.value=k.state.sunShadowMatrix,St.sunShadowCascade.value=k.state.sunShadowCascade,St.directionalShadowMatrix.value=k.state.directionalShadowMatrix,St.spotLightMatrix.value=k.state.spotLightMatrix,St.spotLightMap.value=k.state.spotLightMap,St.pointShadowMatrix.value=k.state.pointShadowMatrix),O.numLightProbeGrids=hl(M.state.lightProbeGridArray),O.currentProgram=Wt,O.uniformsList=null,Wt}function od(E,L,V,O,k){const ot=Ct.get(E),Mt=ot.currentProgram.id+","+O+","+k;let lt=ot.programVariants.get(Mt);return lt===void 0?(lt=ps(E,L,V),ot.programVariants.set(Mt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=O,ot.toneMapping=k),lt}function dl(E){if(E.uniformsList===null){const L=E.currentProgram.getUniforms();E.uniformsList=Cr.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function ul(E,L){const V=Ct.get(E);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function ld(E,L,V,O,k){L.isScene!==!0&&(L=Xe),Dt.resetTextureUnits();const ot=L.fog,Mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?L.environment:null,lt=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:qt.workingColorSpace,mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Tt=A.get(O.envMap||Mt,mt),Lt=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Wt=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),St=!!V.morphAttributes.position,zt=!!V.morphAttributes.normal,fe=!!V.morphAttributes.color;let ee=Zn;O.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ee=R.toneMapping);const jt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Pe=jt!==void 0?jt.length:0,yt=Ct.get(O),Ne=M.state.lights;if(ue===!0&&(tn===!0||E!==Q)){const ie=E===Q&&O.id===W;Y.setState(O,E,ie)}let $t=!1,xi=!1;O.version===yt.__version?yt.needsLights&&yt.lightsStateVersion!==Ne.state.version||k.isBatchedMesh&&yt.batching===!1||!k.isBatchedMesh&&yt.batching===!0||k.isBatchedMesh&&yt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&yt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&yt.instancing===!1||!k.isInstancedMesh&&yt.instancing===!0||k.isSkinnedMesh&&yt.skinning===!1||!k.isSkinnedMesh&&yt.skinning===!0||k.isInstancedMesh&&yt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&yt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&yt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&yt.instancingMorph===!1&&k.morphTexture!==null||yt.envMap!==Tt||O.fog===!0&&yt.fog!==ot||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Y.numPlanes||yt.numIntersection!==Y.numIntersection)||yt.vertexAlphas!==Lt||yt.vertexTangents!==Wt||yt.morphTargets!==St||yt.morphNormals!==zt||yt.morphColors!==fe||yt.morphTargetsCount!==Pe||yt.numLightProbeGrids!==hl(M.state.lightProbeGridArray)?$t=!0:(yt.outputColorSpace!==lt||yt.toneMapping!==ee)&&(xi=!0):($t=!0,yt.__version=O.version);let Le=yt.currentProgram;($t===!0||xi===!0)&&(Le=xi===!0?od(O,L,k,lt,ee):ps(O,L,k),N&&O.isNodeMaterial&&N.onUpdateProgram(O,Le,yt));let Gs=!1,ni=!1,_i=!1;const Yt=Le.getUniforms(),Te=yt.uniforms;if(rt.useProgram(Le.program)&&(Gs=!0,ni=!0,_i=!0),O.id!==W&&(W=O.id,ni=!0),Gs||Q!==E){rt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Yt.setValue(U,"projectionMatrix",E.projectionMatrix),Yt.setValue(U,"viewMatrix",E.matrixWorldInverse);const Se=Yt.map.cameraPosition;Se!==void 0&&Se.setValue(U,ln.setFromMatrixPosition(E.matrixWorld)),le.logarithmicDepthBuffer&&Yt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Yt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,ni=!0,_i=!0)}if(yt.needsLights&&(Ne.state.sunShadowMap.length>0&&Yt.setValue(U,"sunShadowMap",Ne.state.sunShadowMap,Dt),Ne.state.directionalShadowMap.length>0&&Yt.setValue(U,"directionalShadowMap",Ne.state.directionalShadowMap,Dt),Ne.state.spotShadowMap.length>0&&Yt.setValue(U,"spotShadowMap",Ne.state.spotShadowMap,Dt),Ne.state.pointShadowMap.length>0&&Yt.setValue(U,"pointShadowMap",Ne.state.pointShadowMap,Dt)),k.isSkinnedMesh){Yt.setOptional(U,k,"bindMatrix"),Yt.setOptional(U,k,"bindMatrixInverse");const ie=k.skeleton;ie&&(ie.boneTexture===null&&ie.computeBoneTexture(),Yt.setValue(U,"boneTexture",ie.boneTexture,Dt))}k.isBatchedMesh&&(Yt.setOptional(U,k,"batchingTexture"),Yt.setValue(U,"batchingTexture",k._matricesTexture,Dt),Yt.setOptional(U,k,"batchingIdTexture"),Yt.setValue(U,"batchingIdTexture",k._indirectTexture,Dt),Yt.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&Yt.setValue(U,"batchingColorTexture",k._colorsTexture,Dt));const hn=V.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&C.update(k,V,Le),(ni||yt.receiveShadow!==k.receiveShadow)&&(yt.receiveShadow=k.receiveShadow,Yt.setValue(U,"receiveShadow",k.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&L.environment!==null&&(Te.envMapIntensity.value=L.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=l_()),ni){if(Yt.setValue(U,"toneMappingExposure",R.toneMappingExposure),yt.needsLights&&cd(Te,_i),ot&&O.fog===!0&&it.refreshFogUniforms(Te,ot),it.refreshMaterialUniforms(Te,O,pt,At,M.state.transmissionRenderTarget[E.id]),yt.needsLights&&yt.numLightProbeGrids>0){const ie=b;let Se=0;for(const Mn of M.state.lightProbeGridArray)Mn.texture!==null&&(ie.textures[Se]=Mn.texture,ie.min[Se]=Mn.boundingBox.min,ie.max[Se]=Mn.boundingBox.max,ie.resolution[Se]=Mn.resolution,ie.intensity[Se]=Mn.intensity,Se++);for(const Mn in ie)ie[Mn].length=Se;Te.probesSH.value=ie.textures,Te.probesMin.value=ie.min,Te.probesMax.value=ie.max,Te.probesResolution.value=ie.resolution,Te.probesIntensity.value=ie.intensity}Cr.upload(U,dl(yt),Te,Dt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Cr.upload(U,dl(yt),Te,Dt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Yt.setValue(U,"center",k.center),Yt.setValue(U,"modelViewMatrix",k.modelViewMatrix),Yt.setValue(U,"normalMatrix",k.normalMatrix),Yt.setValue(U,"modelMatrix",k.matrixWorld),O.uniformsGroups!==void 0){const ie=O.uniformsGroups;for(let Se=0,Mn=ie.length;Se<Mn;Se++){const pl=ie[Se];ht.update(pl,Le),ht.bind(pl,Le)}}return Le}function cd(E,L){E.ambientLightColor.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function hd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,L,V){const O=Ct.get(E);O.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ct.get(E.texture).__webglTexture=L,Ct.get(E.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){const V=Ct.get(E);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,V=0){Z=E,J=L,H=V;let O=null,k=!1,ot=!1;if(E){const lt=Ct.get(E);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(U.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(E.viewport),xt.copy(E.scissor),Gt=E.scissorTest,rt.viewport(gt),rt.scissor(xt),rt.setScissorTest(Gt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Dt.setupRenderTarget(E);else if(lt.__hasExternalTextures)Dt.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Lt=E.depthTexture;if(lt.__boundDepthTexture!==Lt){if(Lt!==null&&Ct.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(E)}}const mt=E.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);const Tt=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Tt[L])?O=Tt[L][V]:O=Tt[L],k=!0):E.samples>0&&Dt.useMultisampledRTT(E)===!1?O=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(Tt)?O=Tt[V]:O=Tt,gt.copy(E.viewport),xt.copy(E.scissor),Gt=E.scissorTest}else gt.copy(Rt).multiplyScalar(pt).round(),xt.copy(Zt).multiplyScalar(pt).round(),Gt=re;if(V!==0&&(O=D),rt.bindFramebuffer(U.FRAMEBUFFER,O)&&rt.drawBuffers(E,O),rt.viewport(gt),rt.scissor(xt),rt.setScissorTest(Gt),k){const lt=Ct.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,lt.__webglTexture,V)}else if(ot){const lt=L;for(let mt=0;mt<E.textures.length;mt++){const Tt=Ct.get(E.textures[mt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+mt,Tt.__webglTexture,V,lt)}}else if(E!==null&&V!==0){const lt=Ct.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,lt.__webglTexture,V)}W=-1};function fl(E){const L=Ct.get(E);return(L.__readFormat!==E.format||L.__readType!==E.type)&&(L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=le.textureFormatReadable(E.format),L.__typeReadable=le.textureTypeReadable(E.type)),L}this.readRenderTargetPixels=function(E,L,V,O,k,ot,Mt,lt=0){if(!(E&&E.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(mt=mt[Mt]),Array.isArray(mt)&&(mt=mt[0]),mt){const Tt=rt.getBoundFramebuffer(U.READ_FRAMEBUFFER);rt.bindFramebuffer(U.READ_FRAMEBUFFER,mt);try{const Lt=E.textures[lt],Wt=Lt.format,St=Lt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+lt);const zt=fl(Lt);if(zt.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=E.width-O&&V>=0&&V<=E.height-k&&U.readPixels(L,V,O,k,nt.convert(Wt),nt.convert(St),ot)}finally{rt.bindFramebuffer(U.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(E,L,V,O,k,ot,Mt,lt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(mt=mt[Mt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(L>=0&&L<=E.width-O&&V>=0&&V<=E.height-k){const Tt=rt.getBoundFramebuffer(U.READ_FRAMEBUFFER);rt.bindFramebuffer(U.READ_FRAMEBUFFER,mt);const Lt=E.textures[lt],Wt=Lt.format,St=Lt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+lt);const zt=fl(Lt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,fe),U.bufferData(U.PIXEL_PACK_BUFFER,ot.byteLength,U.STREAM_READ),U.readPixels(L,V,O,k,nt.convert(Wt),nt.convert(St),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);const ee=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wf(U,ee,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,fe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ot),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(fe),U.deleteSync(ee),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,V=0){const O=Math.pow(2,-V),k=Math.floor(E.image.width*O),ot=Math.floor(E.image.height*O),Mt=L!==null?L.x:0,lt=L!==null?L.y:0;Dt.setTexture2D(E,0),rt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Mt,lt,k,ot),rt.unbindTexture()},this.copyTextureToTexture=function(E,L,V=null,O=null,k=0,ot=0){let Mt,lt,mt,Tt,Lt,Wt,St,zt,fe;const ee=E.isCompressedTexture?E.mipmaps[ot]:E.image;if(V!==null)Mt=V.max.x-V.min.x,lt=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,Tt=V.min.x,Lt=V.min.y,Wt=V.isBox3?V.min.z:0;else{const Yt=Math.pow(2,-k);Mt=Math.floor(E.width*Yt),lt=Math.floor(E.height*Yt),E.isDataArrayTexture?mt=ee.depth:E.isData3DTexture?mt=Math.floor(ee.depth*Yt):mt=1,Tt=0,Lt=0,Wt=0}O!==null?(St=O.x,zt=O.y,fe=O.z):(St=0,zt=0,fe=0);const jt=nt.convert(L.format),Pe=nt.convert(L.type);let yt;L.isData3DTexture?(Dt.setTexture3D(L,0),yt=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Dt.setTexture2DArray(L,0),yt=U.TEXTURE_2D_ARRAY):(Dt.setTexture2D(L,0),yt=U.TEXTURE_2D),rt.activeTexture(U.TEXTURE0),rt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),rt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),rt.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);const Ne=rt.getParameter(U.UNPACK_ROW_LENGTH),$t=rt.getParameter(U.UNPACK_IMAGE_HEIGHT),xi=rt.getParameter(U.UNPACK_SKIP_PIXELS),Le=rt.getParameter(U.UNPACK_SKIP_ROWS),Gs=rt.getParameter(U.UNPACK_SKIP_IMAGES);rt.pixelStorei(U.UNPACK_ROW_LENGTH,ee.width),rt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ee.height),rt.pixelStorei(U.UNPACK_SKIP_PIXELS,Tt),rt.pixelStorei(U.UNPACK_SKIP_ROWS,Lt),rt.pixelStorei(U.UNPACK_SKIP_IMAGES,Wt);const ni=E.isDataArrayTexture||E.isData3DTexture,_i=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){const Yt=Ct.get(E),Te=Ct.get(L),hn=Ct.get(Yt.__renderTarget),ie=Ct.get(Te.__renderTarget);rt.bindFramebuffer(U.READ_FRAMEBUFFER,hn.__webglFramebuffer),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Se=0;Se<mt;Se++)ni&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(E).__webglTexture,k,Wt+Se),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(L).__webglTexture,ot,fe+Se)),U.blitFramebuffer(Tt,Lt,Tt+Mt,Lt+lt,St,zt,St+Mt,zt+lt,U.DEPTH_BUFFER_BIT,U.NEAREST);rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||Ct.has(E)){const Yt=Ct.get(E),Te=Ct.get(L);rt.bindFramebuffer(U.READ_FRAMEBUFFER,z),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let hn=0;hn<mt;hn++)ni?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.__webglTexture,k,Wt+hn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,k),_i?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.__webglTexture,ot,fe+hn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Te.__webglTexture,ot),k!==0?U.blitFramebuffer(Tt,Lt,Tt+Mt,Lt+lt,St,zt,St+Mt,zt+lt,U.COLOR_BUFFER_BIT,U.NEAREST):_i?U.copyTexSubImage3D(yt,ot,St,zt,fe+hn,Tt,Lt,Mt,lt):U.copyTexSubImage2D(yt,ot,St,zt,Tt,Lt,Mt,lt);rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else _i?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(yt,ot,St,zt,fe,Mt,lt,mt,jt,Pe,ee.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(yt,ot,St,zt,fe,ee.width,ee.height,mt,jt,ee.data):U.texSubImage3D(yt,ot,St,zt,fe,Mt,lt,mt,jt,Pe,ee):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ot,St,zt,Mt,lt,jt,Pe,ee.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ot,St,zt,ee.width,ee.height,jt,ee.data):U.texSubImage2D(U.TEXTURE_2D,ot,St,zt,Mt,lt,jt,Pe,ee);rt.pixelStorei(U.UNPACK_ROW_LENGTH,Ne),rt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,$t),rt.pixelStorei(U.UNPACK_SKIP_PIXELS,xi),rt.pixelStorei(U.UNPACK_SKIP_ROWS,Le),rt.pixelStorei(U.UNPACK_SKIP_IMAGES,Gs),ot===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(yt),rt.unbindTexture()},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&Dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Dt.setTextureCube(E,0):E.isData3DTexture?Dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Dt.setTexture2DArray(E,0):Dt.setTexture2D(E,0),rt.unbindTexture()},this.resetState=function(){J=0,H=0,Z=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}const Xc=[0,17,-20],ze=6,qc=-8,Cn=(s,t)=>{let e=Math.imul(s,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},No=s=>s*s*(3-2*s);function Yc(s,t){const e=Math.floor(s),n=Math.floor(t),i=No(s-e),r=No(t-n),a=Cn(e,n),o=Cn(e+1,n),l=Cn(e,n+1),c=Cn(e+1,n+1);return(a+(o-a)*i)*(1-r)+(l+(c-l)*i)*r}class h_{constructor(t,e){this.map=t,this.bases=e,this.water=this.buildWater(),this.buildSurface(),this.buildProps()}group=new $n;water;tileH(t,e){const{w:n,h:i,terrain:r}=this.map,a=Math.max(0,Math.min(n-1,t)),o=Math.max(0,Math.min(i-1,e));return Xc[r[o*n+a]]}raw(t,e){const n=this.map.tile,i=t/n-.5,r=e/n-.5,a=Math.floor(i),o=Math.floor(r),l=_=>No(Math.max(0,Math.min(1,(_-.5)*1.7+.5))),c=l(i-a),d=l(r-o),u=this.tileH(a,o)*(1-c)+this.tileH(a+1,o)*c,h=this.tileH(a,o+1)*(1-c)+this.tileH(a+1,o+1)*c,p=u*(1-d)+h*d,f=Math.max(0,p)/Xc[1];return p+(Yc(t*.045,e*.045)-.5)*(3+f*15)}at(t,e){for(const n of this.bases)if(Math.hypot(t-n.x,e-n.y)<n.radius+8)return ze;return Math.max(qc,this.raw(t,e))}buildSurface(){const{w:t,h:e,tile:n,terrain:i}=this.map,r=3,a=t*r,o=e*r,l=n/r,c=new Float32Array((a+1)*(o+1)*3),d=new Float32Array((a+1)*(o+1)*3),u=new wt("#4f7d4a"),h=new wt("#7ea35a"),p=new wt("#a08a62"),f=new wt("#c0a878"),_=new wt("#d8c48c"),g=new wt("#2f5f6d"),x=new wt;for(let M=0;M<=o;M++)for(let m=0;m<=a;m++){const y=(M*(a+1)+m)*3,P=m*l,R=M*l,I=this.raw(P,R);c[y]=P,c[y+1]=I,c[y+2]=R;const N=Yc(P*.02+40,R*.02),D=Cn(m,M)*.09,z=i[Math.min(e-1,R/n|0)*t+Math.min(t-1,P/n|0)]===1;I<-9?x.copy(_).lerp(g,Math.min(1,(-9-I)/9)):I<-2.5?x.copy(_):z||I>8?x.copy(p).lerp(f,N):x.copy(u).lerp(h,N),x.multiplyScalar(.92+D),d[y]=x.r,d[y+1]=x.g,d[y+2]=x.b}const v=new Uint32Array(a*o*6);let w=0;for(let M=0;M<o;M++)for(let m=0;m<a;m++){const y=M*(a+1)+m,P=y+1,R=y+a+1,I=R+1;v[w++]=y,v[w++]=R,v[w++]=P,v[w++]=P,v[w++]=R,v[w++]=I}const b=new je;b.setAttribute("position",new Qe(c,3)),b.setAttribute("color",new Qe(d,3)),b.setIndex(new Qe(v,1)),b.computeVertexNormals();const T=new Ue(b,new gc({vertexColors:!0,flatShading:!0}));T.receiveShadow=!0,this.group.add(T)}buildWater(){const t=this.map.w*this.map.tile,e=this.map.h*this.map.tile,n=new ei({transparent:!0,uniforms:{t:{value:0},size:{value:new Ot(t,e)}},vertexShader:`varying vec2 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xz;
        gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec2 p; uniform float t; uniform vec2 size;
        void main(){
          float a=sin(p.x*.045+t*1.1+sin(p.y*.03+t)*1.6), b=sin(p.y*.06-t*.9+sin(p.x*.04-t*.7)*1.8);
          float g=smoothstep(.80,1.,a*b);
          vec3 c=mix(vec3(.05,.27,.42),vec3(.10,.42,.56),.5+.5*sin(p.x*.012+p.y*.017));
          c=mix(c,vec3(.75,.95,1.),g*.55);
          bool out_=p.x<0.||p.y<0.||p.x>size.x||p.y>size.y;
          vec2 e=max(-p,p-size); float far=clamp(max(e.x,e.y)/700.,0.,1.);
          gl_FragColor=vec4(mix(c,vec3(.055,.13,.20),far),out_?1.:.84);
          #include <colorspace_fragment>
        }`}),i=new Ue(new Hs(t+3e3,e+3e3).rotateX(-Math.PI/2),n);return i.position.set(t/2,qc,e/2),this.group.add(i),n}buildProps(){const{w:t,h:e,tile:n,terrain:i}=this.map,r=[],a=[],o=new ke;for(let c=0;c<e;c++)for(let d=0;d<t;d++){const u=i[c*t+d];if(u===2)continue;const h=(d+.15+Cn(d,c+99)*.7)*n,p=(c+.15+Cn(d+99,c)*.7)*n;if(this.bases.some(_=>Math.hypot(_.x-h,_.y-p)<_.radius+50))continue;const f=Cn(d+7,c+13);o.position.set(h,this.raw(h,p),p),o.rotation.set(0,f*40,0),u===1&&f<.3?(o.scale.set(6+f*16,6+Cn(c,d)*11,6+f*12),o.updateMatrix(),r.push(o.matrix.clone())):u===0&&f<.13&&(o.scale.setScalar(.7+Cn(c,d)*.6),o.updateMatrix(),a.push(o.matrix.clone()))}const l=(c,d,u)=>{const h=new Io(c,new gc({color:d,flatShading:!0}),Math.max(1,u.length));h.count=u.length,u.forEach((p,f)=>h.setMatrixAt(f,p)),h.castShadow=h.receiveShadow=!0,this.group.add(h)};l(new jo(1,0),"#9c8a6c",r),l(new Vr(8,17,6).translate(0,13,0),"#3f7a48",a),l(new Vr(5.5,13,6).translate(0,22,0),"#5a9a55",a)}tick(t){this.water.uniforms.t.value=t*.001}dispose(){sd(this.group)}}function sd(s){s.traverse(t=>{const e=t;if(e.geometry){e.geometry.dispose();for(const n of Array.isArray(e.material)?e.material:[e.material])n.dispose()}})}function d_(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new je;l.morphTargetsRelative=o;let c=0;for(let d=0;d<s.length;++d){const u=s[d];let h=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==s[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(e){let d=0;const u=[];for(let h=0;h<s.length;++h){const p=s[h].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+d);d+=s[h].attributes.position.count}l.setIndex(u)}for(const d in r){const u=Kc(r[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(const d in a){const u=a[d][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){const p=[];for(let _=0;_<a[d].length;++_)p.push(a[d][_][h]);const f=Kc(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(f)}}}return l}function Kc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const d=s[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=d.isInterleavedBufferAttribute?Ze:d.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}const a=new t(r),o=new Qe(a,e,n);let l=0;for(let c=0;c<s.length;++c){const d=s[c];if(d.isInterleavedBufferAttribute){const u=l/e;for(let h=0,p=d.count;h<p;h++)for(let f=0;f<e;f++){const _=d.getComponent(h,f);o.setComponent(h+u,f,_)}}else a.set(d.array,l);l+=d.count*e}return i!==void 0&&(o.gpuType=i),o}const u_=new Float64Array(1);new Int32Array(u_.buffer);function It(s,t,e,n=1,i=1){const r=new Ln(s,t,e),a=r.attributes.position;for(let o=0;o<a.count;o++)a.getX(o)>0&&(a.setY(o,a.getY(o)*n),a.setZ(o,a.getZ(o)*i));return r.computeVertexNormals(),r}function rd(s){const t=new wt(s);return{team:t.clone(),dark:t.clone().multiplyScalar(.42),steel:new wt("#dfe7f0"),gun:new wt("#4a5568"),glow:new wt("#fff2c0").multiplyScalar(2.6),tread:new wt("#2a303b")}}const Qi=Math.PI/2;function wn(s){return[1,-1].map(t=>{const e=n=>({p:[n.p[0],n.p[1],n.p[2]*t],r:n.r&&[n.r[0]*t,n.r[1]*t,n.r[2]],s:n.s});return{g:s.g,m:s.m,at:s.at,walk:e(s.walk),jet:e(s.jet),leg:s.leg?t:void 0}})}const f_=[{g:()=>It(15,14,18,.8,.8),m:"team",at:[.1,.7],walk:{p:[0,30,0]},jet:{p:[-1,0,0],s:[1.7,.55,.62]}},{g:()=>It(9,7,12),m:"gun",at:[.1,.6],walk:{p:[0,21,0]},jet:{p:[-15,0,0],s:[1.3,.8,.7]}},{g:()=>It(20,8,11,.12,.12),m:"steel",at:[.25,.85],walk:{p:[8.5,28,0],r:[0,0,-1.25],s:[.7,.7,1]},jet:{p:[21,0,0],s:[1.15,.85,.9]}},{g:()=>It(11,4,6,.3,.5),m:"glow",at:[.3,.9],walk:{p:[9.5,34,0],r:[0,0,-.9],s:[.45,.7,.8]},jet:{p:[12,4.4,0]}},{g:()=>It(8,7,7,.8,.8),m:"steel",at:[0,.35],walk:{p:[2,41.5,0]},jet:{p:[-3,1,0],s:[.3,.3,.3]}},{g:()=>It(2,2,6),m:"glow",at:[0,.35],walk:{p:[6.2,42,0]},jet:{p:[-3,1,0],s:[.1,.1,.1]}},{g:()=>It(9,13,12,.7,.8),m:"dark",at:[.2,.7],walk:{p:[-10,32,0]},jet:{p:[-9,4,0],s:[1.8,.35,.5]}},...wn({g:()=>{const s=It(20,1.8,26);return $c(s,11),s},m:"team",at:[.3,.95],walk:{p:[-13,32,9],r:[-1.25,.5,.5],s:[.8,1,.8]},jet:{p:[-6,.5,18]}}),...wn({g:()=>It(13,2.4,3),m:"steel",at:[.4,1],walk:{p:[-2,43,14.5],s:[.8,1,1.6]},jet:{p:[-13,.8,31]}}),...wn({g:()=>It(12,9,10,.75,.9),m:"team",at:[.15,.7],walk:{p:[0,37,14.5],r:[.15,0,0]},jet:{p:[0,-1,8],s:[1.1,.6,.6]}}),...wn({g:()=>It(6,12,6),m:"gun",at:[.2,.75],walk:{p:[0,28,16]},jet:{p:[2,-2,9],r:[0,0,Qi],s:[.6,1,.6]}}),...wn({g:()=>It(17,6,6,.8,.8),m:"dark",at:[.2,.8],walk:{p:[7,22,17]},jet:{p:[3,-4,12],s:[1,.6,.6]}}),...wn({g:()=>It(13,2.2,2.2),m:"gun",at:[.2,.8],walk:{p:[20,22,17]},jet:{p:[16,-4,12]}}),...wn({g:()=>It(8,12,7),m:"gun",at:[0,.6],leg:!0,walk:{p:[0,15,6.5]},jet:{p:[-18,-1,6],r:[0,0,Qi],s:[.9,1,.9]}}),...wn({g:()=>It(10,13,8.5,.9,.85),m:"team",at:[.05,.7],leg:!0,walk:{p:[.5,7,7.5]},jet:{p:[-28,-.5,6.5],r:[0,0,Qi],s:[.8,1.1,.85]}}),...wn({g:()=>It(13,3.6,8.5,.6,.8),m:"dark",at:[.1,.8],leg:!0,walk:{p:[2.5,1.8,7.5]},jet:{p:[-35,-.5,6.5],r:[0,0,Qi],s:[.6,1.2,.7]}}),...wn({g:()=>{const s=It(12,1.5,13);return $c(s,6),s},m:"steel",at:[.45,1],walk:{p:[-15,34,3],r:[-1.5,0,.9],s:[.6,1,.6]},jet:{p:[-27,4.6,8],r:[-1.05,0,0]}})];function $c(s,t){const e=s.attributes.position;let n=0;for(let i=0;i<e.count;i++)n=Math.max(n,e.getZ(i));for(let i=0;i<e.count;i++){const r=(e.getZ(i)+n)/(2*n);e.setX(i,e.getX(i)*(1-r*.45)-r*t)}s.computeVertexNormals()}class p_{root=new $n;body=new $n;parts=[];mats=[];constructor(t){const e=rd(t),n=new Map,i=new vn;for(const r of f_){let a=n.get(r.m);a||(a=new Do({color:e[r.m],flatShading:!0,roughness:.45,metalness:.15,emissive:r.m==="glow"?new wt("#ffd98a"):new wt(0)}),n.set(r.m,a),this.mats.push(a));const o=r.g();r.walk.p[2]<0&&(o.scale(1,1,-1),m_(o));const l=new Ue(o,a);l.castShadow=!0,this.body.add(l),this.parts.push({mesh:l,d:r,wq:new ti().setFromEuler(i.set(...r.walk.r??[0,0,0])),jq:new ti().setFromEuler(i.set(...r.jet.r??[0,0,0]))})}this.root.add(this.body)}pose(t,e,n){const i=[1,1,1];for(const{mesh:r,d:a,wq:o,jq:l}of this.parts){const c=Math.max(0,Math.min(1,(t-a.at[0])/(a.at[1]-a.at[0]))),d=c*c*(3-2*c),u=a.walk,h=a.jet,p=u.s??i,f=h.s??i,_=Math.sin(d*Math.PI);if(r.position.set(u.p[0]+(h.p[0]-u.p[0])*d,u.p[1]+(h.p[1]-u.p[1])*d+_*3,(u.p[2]+(h.p[2]-u.p[2])*d)*(1+_*.35)),r.scale.set(p[0]+(f[0]-p[0])*d,p[1]+(f[1]-p[1])*d,p[2]+(f[2]-p[2])*d),r.quaternion.slerpQuaternions(o,l,d),a.leg&&t<.5){const g=e+(a.leg>0?0:Math.PI),x=(20-u.p[1])/20;r.position.x+=Math.sin(g)*9*x*n,r.position.y+=Math.max(0,Math.cos(g))*6*x*n}}}flash(t){for(const e of this.mats)e.emissiveIntensity=1+t*3;this.mats[0].emissive.setRGB(t*.35,t*.35,t*.35)}}function m_(s){const t=s.index;for(let e=0;e<t.count;e+=3){const n=t.getX(e);t.setX(e,t.getX(e+1)),t.setX(e+1,n)}s.computeVertexNormals()}const xr=(s,t)=>new an(s,s,t,8).rotateX(Qi),bs=(s,t)=>new an(s,s,t,6).rotateZ(Qi),oi=s=>[s(1),s(-1)],g_={INFANTRY:()=>[[4,0],[-4,5.5],[-4,-5.5]].flatMap(([s,t])=>[{g:It(3,5,4),m:"gun",p:[s,2.5,t]},{g:It(4,6,5.5,.9,.9),m:"team",p:[s,8,t]},{g:It(3.4,3.4,3.4),m:"steel",p:[s+.4,12.8,t]},{g:It(8,1.3,1.3),m:"tread",p:[s+4,8,t+2.4]}]),BIKE:()=>[{g:xr(4.4,2.6),m:"tread",p:[8,4.4,0]},{g:xr(4.4,3.4),m:"tread",p:[-8,4.4,0]},{g:It(17,5,5,.5,.6),m:"team",p:[0,7.5,0]},{g:It(5,7,5),m:"dark",p:[-2,12,0],r:[0,0,-.35]},{g:It(4,4,4),m:"steel",p:[1,16.5,0]},{g:bs(.8,12),m:"gun",p:[9,9.5,3]}],ARMOR:()=>[...[-9,0,9].flatMap(s=>oi(t=>({g:xr(3.8,3),m:"tread",p:[s,3.8,8*t]}))),{g:It(28,7,14,.5,.8),m:"team",p:[0,8,0]},{g:It(11,5,9,.7,.8),m:"dark",p:[-2,13.5,0]},{g:bs(1.1,15),m:"gun",p:[9,14,0]},{g:It(2,1.6,7),m:"glow",p:[9.6,9.6,0]}],TANK:()=>[...oi(s=>({g:It(35,8,6,.8,1),m:"tread",p:[0,4.5,11*s]})),...oi(s=>({g:It(32,2,7),m:"team",p:[-1,9.4,11*s]})),{g:It(31,7,17,.5,.9),m:"dark",p:[0,7.5,0]},{g:It(17,7.5,15,.6,.7),m:"team",p:[-3,14.5,0]},{g:bs(1.7,23),m:"gun",p:[15,15,0]},{g:bs(2.6,4),m:"steel",p:[26,15,0]},{g:It(5,2,5),m:"steel",p:[-5,19,3]}],AA:()=>[...oi(s=>({g:It(28,7,5),m:"tread",p:[0,4,9*s]})),{g:It(26,6,14,.6,.9),m:"dark",p:[0,7.5,0]},{g:It(11,7,11),m:"team",p:[-4,13.5,0]},...oi(s=>({g:bs(1.2,21),m:"gun",p:[5,20,6.5*s],r:[0,0,.6]})),...oi(s=>({g:It(9,5,4),m:"team",p:[-3,16,7*s],r:[0,0,.6]})),{g:It(1.5,7,8),m:"glow",p:[-10,21,0],r:[0,0,.3]}],ARTILLERY:()=>[...oi(s=>({g:It(33,7,5),m:"tread",p:[0,4,10*s]})),{g:It(31,6,16,.7,.9),m:"dark",p:[0,8,0]},{g:It(8,8,13,.6,.9),m:"team",p:[11,13,0]},{g:It(23,9,16),m:"team",p:[-5,19,0],r:[0,0,.45]},...[-5,0,5].map(s=>({g:It(2,6,3.4),m:"glow",p:[5.6,24,s],r:[0,0,.45]}))],SUPPLY:()=>[...[-10,0,10].flatMap(s=>oi(t=>({g:xr(3.6,3),m:"tread",p:[s,3.6,7.5*t]}))),{g:It(30,3,14),m:"gun",p:[0,6,0]},{g:It(9,10,13,.7,.9),m:"team",p:[10,12,0]},{g:It(19,11,14),m:"steel",p:[-5,13,0]},{g:It(12,1,3.5),m:"glow",p:[-5,19,0]},{g:It(3.5,1,11),m:"glow",p:[-5,19,0]}]};function x_(s,t){const e=rd(t),n=new te,i=new ti,r=new vn,a=g_[s]().map(o=>{const l=o.g.index?o.g.toNonIndexed():o.g;n.compose(new B(...o.p),i.setFromEuler(r.set(...o.r??[0,0,0])),new B(1,1,1)),l.applyMatrix4(n);const c=l.attributes.position.count,d=new Float32Array(c*3),u=e[o.m];for(let h=0;h<c;h++)d[h*3]=u.r,d[h*3+1]=u.g,d[h*3+2]=u.b;return l.setAttribute("color",new Qe(d,3)),l.deleteAttribute("uv"),l});return d_(a)}class Jc{constructor(t,e){this.cap=t,this.geo.setAttribute("position",new Ee([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),this.geo.setIndex([0,1,2,0,2,3]),this.pos=new Gr(new Float32Array(t*4),4).setUsage(Wl),this.col=new Gr(new Float32Array(t*4),4).setUsage(Wl),this.geo.setAttribute("ip",this.pos),this.geo.setAttribute("ic",this.col),this.geo.instanceCount=0,this.mesh=new Ue(this.geo,new ei({transparent:!0,depthWrite:!1,blending:e?Ls:ts,vertexShader:`attribute vec4 ip,ic; varying vec4 c; varying vec2 q;
        void main(){ c=ic; q=position.xy; vec4 m=viewMatrix*vec4(ip.xyz,1.);
        m.xy+=position.xy*ip.w; gl_Position=projectionMatrix*m; }`,fragmentShader:`varying vec4 c; varying vec2 q;
        void main(){ float d=length(q); if(d>1.) discard;
        ${e?"float f=pow(1.-d,1.6);":"float f=smoothstep(1.,.45,d);"}
        gl_FragColor=vec4(c.rgb,c.a*f); }`})),this.mesh.frustumCulled=!1}mesh;live=[];pos;col;geo=new hp;add(t,e,n,i){if(this.live.length>=this.cap)return;const r=i.v??[0,0,0];this.live.push({x:t,y:e,z:n,vx:r[0],vy:r[1],vz:r[2],age:0,life:i.life,s0:i.size[0],s1:i.size[1],r:i.color.r,g:i.color.g,b:i.color.b,a:i.alpha??1,drag:i.drag??2,grav:i.grav??0})}tick(t){const e=this.pos.array,n=this.col.array;let i=0;for(const r of this.live){if(r.age+=t,r.age>=r.life)continue;const a=Math.exp(-r.drag*t);r.vx*=a,r.vz*=a,r.vy=r.vy*a-r.grav*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t;const o=r.age/r.life,l=i*4;e[l]=r.x,e[l+1]=r.y,e[l+2]=r.z,e[l+3]=r.s0+(r.s1-r.s0)*Math.sqrt(o),n[l]=r.r,n[l+1]=r.g,n[l+2]=r.b,n[l+3]=r.a*(1-o)*(1-o*.4),this.live[i++]=r}this.live.length=i,this.geo.instanceCount=i,this.pos.needsUpdate=this.col.needsUpdate=!0}clear(){this.live.length=0}}const _r=64,Fa=.92,Zc=64,He={fire:new wt(1.6,.75,.2),hot:new wt(1.8,1.5,.9),smoke:new wt("#39383d"),dust:new wt("#c9b58a"),white:new wt(1.2,1.3,1.5)},Qc=(s,t,e)=>{let n=(t-s)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),s+n*e},ce=(s=1)=>(Math.random()-.5)*2*s;class Kr{constructor(t){this.canvas=t,this.gl=new c_({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.gl.toneMapping=zo,this.gl.toneMappingExposure=1.12,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Ps,this.scene.background=new wt("#1a3140"),this.scene.fog=new Zo("#1a3140",950,2100),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1536,1536);const e=this.sun.shadow.camera;e.left=e.bottom=-560,e.right=e.top=560,e.near=50,e.far=1700,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=1.2,this.scene.add(this.sun,this.sun.target,new xc("#bfe2ff","#5a5238",1.35));for(let i=0;i<2;i++){const r=new lp("#ffb050",0,320,1.4);this.flashes.push(r),this.scene.add(r)}for(const i of[0,1]){const r=he(i).main,a=new p_(r);this.scene.add(a.root),this.mechs.push({model:a,t:0,gait:0,bank:0,lastF:0,hp:ui,flash:0,wasAlive:!0});const o=new Do({vertexColors:!0,flatShading:!0,roughness:.55,metalness:.1});for(const l of ns){const c=new Io(x_(l,r),o,Zc);c.count=0,c.castShadow=!0,c.receiveShadow=!0,c.frustumCulled=!1,c.setColorAt(0,this.c.set("#fff")),this.units.set(`${i}${l}`,c),this.scene.add(c)}}this.shots=new Io(new Wr(1,0),new Rr({toneMapped:!1}),420),this.shots.count=0,this.shots.frustumCulled=!1,this.shots.setColorAt(0,this.c.set("#fff")),this.scene.add(this.shots,this.smoke.mesh,this.fire.mesh);const n=new Xr(.84,1,40).rotateX(-Math.PI/2);for(let i=0;i<20;i++){const r=new Rr({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ls,side:gn}),a=new Ue(n,r);a.visible=!1,this.rings.push({mesh:a,mat:r,age:1,life:1,r:1}),this.scene.add(a)}this.scene.add(this.world),this.overlay=document.createElement("canvas"),this.overlay.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",t.insertAdjacentElement("afterend",this.overlay),this.ox=this.overlay.getContext("2d")}kind="3d";gl;scene=new sc;cam=new on(36,1,20,4200);sun=new Sc("#fff0d6",2.7);flashes=[];world=new $n;ground=null;bases=[];mechs=[];units=new Map;shots;fire=new Jc(1100,!0);smoke=new Jc(420,!1);rings=[];prev=new Map;unitHp=new Map;shotH=new Map;focus=new B;dist=560;snapCam=!0;shake=0;overlay;ox;w=1;h=1;quality=2;slow=0;avg=16;o=new ke;c=new wt;v=new B;static supported(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}resize(){this.w=this.canvas.clientWidth||window.innerWidth,this.h=this.canvas.clientHeight||window.innerHeight;const t=Math.min(window.devicePixelRatio||1,[1,1.4,2][this.quality]);this.gl.setPixelRatio(t),this.gl.setSize(this.w,this.h,!1),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix();const e=Math.min(window.devicePixelRatio||1,2);this.overlay.width=Math.round(this.w*e),this.overlay.height=Math.round(this.h*e),this.ox.setTransform(e,0,0,e,0,0)}reset(t){this.ground?.dispose();for(const e of this.bases)sd(e.group);this.world.clear(),this.ground=new h_(t.map,t.bases),this.world.add(this.ground.group),this.bases=t.bases.map(e=>this.makeBase(e)),this.prev.clear(),this.unitHp.clear(),this.shotH.clear(),this.fire.clear(),this.smoke.clear();for(const e of this.mechs)e.wasAlive=!0,e.t=0,e.hp=ui,e.flash=0;this.shake=0,this.snapCam=!0}makeBase(t){const e=new $n,n=x=>new Do({color:x,flatShading:!0,roughness:.7}),i=n("#6d7887"),r=n("#3b4452"),a=n("#8b98aa"),o=(x,v,w,b,T,M=!0)=>{const m=new Ue(x,v);return m.position.set(w,b,T),m.castShadow=M,m.receiveShadow=!0,e.add(m),m},l=t.radius;o(new an(l,l+7,ze+14,8),i,0,ze/2-7,0),o(new an(l*.62,l*.62,1,8),r,0,ze+.2,0,!1),o(new Ln(l*.75,1,l*.16),a,0,ze+.6,0,!1),o(new Ln(l*.16,1,l*.75),a,0,ze+.6,0,!1);const c=t.isHQ?8:4;for(let x=0;x<c;x++){const v=(x+.5)/c*Math.PI*2,w=Math.cos(v)*l*.93,b=Math.sin(v)*l*.93;o(new an(2.4,4,t.isHQ?20:13,5),i,w,ze+6,b),o(new Wr(3),a,w,ze+(t.isHQ?19:15),b)}let d=null;if(t.isHQ){const x=t.owner===0?-1:1,v=x*l*.95,w=-l*.75;o(new an(13,18,52,6),r,v,24,w),o(new an(20,14,11,6),a,v,55,w),o(new an(9,15,10,6),i,v,65,w),d=o(new Ln(34,8,3),a,v,76,w);for(const b of[-1,1])o(new Ln(22,18,26),i,x*l*1.1,8,b*l*.62)}const u=x=>new Rr({transparent:!0,opacity:x,depthWrite:!1,toneMapped:!1,blending:Ls,side:gn}),h=u(.85),p=u(.12),f=u(.95),_=(x,v)=>new Xr(x,v,48).rotateX(-Math.PI/2);o(_(l*.76,l*.84),h,0,ze+.9,0,!1),o(new an(l*.2,l*.45,170,16,1,!0),p,0,92,0,!1);const g=o(_(l+12,l+18),f,0,ze+2,0,!1);return e.position.set(t.x,0,t.y),this.world.add(e),{group:e,tint:a,ring:h,beam:p,arc:g,arcMat:f,spin:d,owner:-2}}portraits(t){const e=this.gl,n=200,i=152,r=new sc,a=new Sc("#ffffff",3.2);a.position.set(-20,60,40),r.add(a,new xc("#dff2ff","#667",2.2));const o=new el(-25,25,19,-19,1,300);o.position.set(60,50,70),o.lookAt(0,10,0);const l=new _n(n,i,{samples:4,colorSpace:$e}),c=document.createElement("canvas");c.width=n,c.height=i;const d=c.getContext("2d"),u=d.createImageData(n,i),h=new Uint8Array(n*i*4),p={};e.setClearColor(0,0);for(const f of ns){const _=this.units.get(`${t}${f}`),g=new Ue(_.geometry,_.material);r.add(g),e.setRenderTarget(l),e.clear(),e.render(r,o),e.readRenderTargetPixels(l,0,0,n,i,h);for(let x=0;x<i;x++)u.data.set(h.subarray((i-1-x)*n*4,(i-x)*n*4),x*n*4);d.putImageData(u,0,0),p[f]=c.toDataURL(),r.remove(g)}return e.setRenderTarget(null),l.dispose(),p}capture(t){this.prev.clear();for(const e of t.units)this.prev.set(e.id,{x:e.x,y:e.y,f:e.facing});for(const e of t.projectiles)this.prev.set(e.id,{x:e.x,y:e.y,f:0});for(const e of t.mechs)this.prev.set(-1-e.owner,{x:e.x,y:e.y,f:e.facing})}lerped(t,e,n,i,r){const a=this.prev.get(t);return!a||Math.abs(a.x-e)+Math.abs(a.y-n)>60?{x:e,y:n,f:i}:{x:a.x+(e-a.x)*r,y:a.y+(n-a.y)*r,f:Qc(a.f,i,r)}}addShake(t){this.shake=Math.min(16,this.shake+t)}stickToWorld(t,e){return{x:(t+e)*Math.SQRT1_2,y:(e-t)*Math.SQRT1_2}}ring(t,e,n,i,r,a){const o=this.rings.find(l=>l.age>=l.life)??this.rings[0];o.mesh.position.set(t,e,n),o.mat.color.set(a),o.age=0,o.life=r,o.r=i,o.mesh.visible=!0}dust(t,e,n,i,r){for(let a=0;a<i;a++){const o=a/i*Math.PI*2+ce(.3);this.smoke.add(t+Math.cos(o)*9,e+4,n+Math.sin(o)*9,{v:[Math.cos(o)*r,16+ce(8),Math.sin(o)*r],life:.55+Math.random()*.35,size:[5,17],color:He.dust,alpha:.55,drag:3.5})}}blast(t,e,n,i){this.fire.add(t,e,n,{life:.16,size:[16*i,46*i],color:He.hot});for(let a=0;a<9*i;a++)this.fire.add(t+ce(5),e+ce(4),n+ce(5),{v:[ce(70*i),25+ce(55*i),ce(70*i)],life:.3+Math.random()*.3,size:[12*i,3],color:He.fire,drag:3.2});for(let a=0;a<7*i;a++)this.fire.add(t,e,n,{v:[ce(190),60+Math.random()*150,ce(190)],life:.4+Math.random()*.35,size:[2.6,1],color:He.hot,drag:1.2,grav:320});for(let a=0;a<4*i;a++)this.smoke.add(t+ce(7),e+4,n+ce(7),{v:[ce(20),30+Math.random()*25,ce(20)],life:.8+Math.random()*.7,size:[8*i,24*i],color:He.smoke,alpha:.5,drag:1.4});const r=this.flashes[0].intensity<this.flashes[1].intensity?this.flashes[0]:this.flashes[1];r.position.set(t,e+22,n),r.intensity=2600*i}onEvents(t,e){const n=this.ground;if(n){for(const i of t.events){if(!("x"in i))continue;const r=n.at(i.x,i.y);switch(i.t){case"explode":{const o=t.mechs.some(l=>l.alive&&l.mode==="JET"&&Math.hypot(l.x-i.x,l.y-i.y)<30)?_r:r+9;if(i.big)this.blast(i.x,o,i.y,.8);else for(let l=0;l<4;l++)this.fire.add(i.x,o,i.y,{v:[ce(80),ce(50)+40,ce(80)],life:.2,size:[4,1],color:He.hot});break}case"slam":this.ring(i.x,r+3,i.y,Ir*1.15,.42,he(i.owner).main),this.ring(i.x,r+2,i.y,Ir*.7,.3,"#ffffff"),this.dust(i.x,r,i.y,18,130),i.owner===e&&this.addShake(7);break;case"morph":{const a=r+24;for(let o=0;o<16;o++){const l=o/16*Math.PI*2;this.fire.add(i.x,a,i.y,{v:[Math.cos(l)*95,ce(45),Math.sin(l)*95],life:.32,size:[5,1],color:He.white,drag:3})}i.toJet&&this.dust(i.x,r,i.y,12,95);break}case"launch":this.ring(i.x,ze+3,i.y,46,.4,he(i.owner).main);for(let a=0;a<14;a++)this.fire.add(i.x+ce(7),ze+4,i.y+ce(7),{v:[ce(24),80+Math.random()*130,ce(24)],life:.4,size:[8,2],color:He.fire,drag:2.2});this.dust(i.x,ze,i.y,9,70);break;case"touchdown":this.dust(i.x,r,i.y,9,60),this.ring(i.x,r+2,i.y,26,.28,"#fff0c8");break;case"pickup":this.ring(i.x,r+4,i.y,34,.3,"#cfe3ff");break;case"capture":for(let a=0;a<3;a++)this.ring(i.x,ze+3+a*14,i.y,90-a*18,.7+a*.15,he(i.owner).main);break}}for(const i of t.mechs){const r=this.mechs[i.owner];if(r.wasAlive&&!i.alive){const a=r.model.root.position.y+14;this.blast(i.x,a,i.y,2.2),this.ring(i.x,a,i.y,150,.6,"#ffd9a0"),this.addShake(i.owner===e?14:6)}i.alive&&i.hp<r.hp-.5&&(r.flash=1),r.wasAlive=i.alive,r.hp=i.hp}}}draw(t,e,n,i,r){if(!this.ground)return;const a=Math.min(.05,r/1e3);this.adapt(r),this.ground.tick(n),this.drawBases(t,n);for(const o of t.mechs)this.drawMech(o,i,a);this.drawUnits(t,i,a,n),this.drawShots(t,i,a);for(const o of this.rings){if(o.age>=o.life){o.mesh.visible=!1;continue}o.age+=a;const l=Math.min(1,o.age/o.life);o.mesh.scale.setScalar(o.r*(.15+.85*Math.sqrt(l))),o.mat.opacity=(1-l)*.9}for(const o of this.flashes)o.intensity*=Math.exp(-a*13);this.fire.tick(a),this.smoke.tick(a),this.moveCamera(t.mechs[e],a),this.gl.render(this.scene,this.cam),this.drawOverlay(t,e,i)}adapt(t){t>200||(this.avg+=(t-this.avg)*.05,this.slow=this.avg>27?this.slow+1:0,!(this.slow<90||this.quality===0)&&(this.quality--,this.slow=0,this.avg=16,this.quality===0&&(this.sun.castShadow=!1),this.resize()))}moveCamera(t,e){const n=this.mechs[t.owner].model.root.position,i=t.mode==="JET";if(t.alive||this.snapCam){const c=i?24:12;this.v.set(n.x+t.vx*c,n.y*.45,n.z+t.vy*c),this.snapCam?(this.focus.copy(this.v),this.snapCam=!1):this.focus.lerp(this.v,1-Math.exp(-e*5.5))}const r=Math.max(1,1.45/this.cam.aspect);this.dist+=((i?590:440)*r-this.dist)*(1-Math.exp(-e*3));const a=Math.cos(Fa)*this.dist*Math.SQRT1_2;this.cam.position.set(this.focus.x+a,this.focus.y+Math.sin(Fa)*this.dist,this.focus.z+a),this.cam.lookAt(this.focus),this.shake*=Math.exp(-e*7),this.cam.position.x+=ce(this.shake),this.cam.position.y+=ce(this.shake),this.cam.updateMatrixWorld();const o=Math.round(this.focus.x/24)*24,l=Math.round(this.focus.z/24)*24;this.sun.position.set(o-330,760,l+190),this.sun.target.position.set(o,0,l)}drawBases(t,e){t.bases.forEach((n,i)=>{const r=this.bases[i];if(r.owner!==n.owner){r.owner=n.owner;const l=n.owner===-1?"#8b98aa":he(n.owner).main;r.tint.color.set(l),r.ring.color.set(l),r.beam.color.set(l),r.tint.emissive.set(n.owner===-1?"#000000":l),r.tint.emissiveIntensity=.45}const a=.5+.5*Math.sin(e*.003+n.id);r.ring.opacity=n.owner===-1?.3+a*.5:.8,r.beam.opacity=n.isHQ?0:n.owner===-1?.07+a*.1:.13,r.spin&&(r.spin.rotation.y=e*9e-4);const o=n.isHQ?0:Math.abs(n.capture)/Ur;r.arc.visible=o>0&&o<1,r.arc.visible&&(r.arc.geometry.setDrawRange(0,Math.ceil(o*48)*6),r.arcMat.color.set(he(n.capture>0?0:1).main))})}drawMech(t,e,n){const i=this.mechs[t.owner],r=i.model.root;if(r.visible=t.alive,!t.alive)return;const a=this.lerped(-1-t.owner,t.x,t.y,t.facing,e);let o=t.mode==="JET"?1:0;if(t.morph>0){const g=Ae(1-(t.morph-e)/Ri,0,1);o=(t.morph>Ri/2?t.mode!=="JET":t.mode==="JET")?g:1-g,i.t=o}else i.t+=(o-i.t)*(1-Math.exp(-n*25));const l=Math.hypot(t.vx,t.vy);i.gait+=l*n*5.2;const c=t.mode==="WALKER"?Math.min(1,l/1.5):0;i.model.pose(i.t,i.gait,c);const d=i.t*i.t*(3-2*i.t),u=this.ground.at(a.x,a.y),h=c*Math.abs(Math.sin(i.gait))*1.8+d*Math.sin(performance.now()*.003)*1.6,p=u*(1-d)+_r*d+h;r.position.set(a.x,p,a.y),r.rotation.y=-a.f;const f=Qc(0,a.f-i.lastF,1)/Math.max(n,.001);i.lastF=a.f,i.bank+=(Ae(f*.17,-.85,.85)*d-i.bank)*(1-Math.exp(-n*8));const _=(t.vx*Math.cos(a.f)+t.vy*Math.sin(a.f))/$r;if(i.model.body.rotation.set(i.bank,0,-_*(.1+.08*(1-d))),i.flash*=Math.exp(-n*14),i.model.flash(i.flash),i.t>.35&&l>.4){const g=this.c.set(he(t.owner).main).clone().multiplyScalar(1.5),x=Math.cos(a.f),v=Math.sin(a.f);for(const w of[-1,1]){const b=a.x-x*40-v*6.5*w,T=a.y-v*40+x*6.5*w;this.fire.add(b,p,T,{v:[-x*60,0,-v*60],life:.2+l*.05,size:[6.5,1.5],color:g,alpha:.8}),this.fire.add(b,p,T,{life:.07,size:[7,5],color:He.hot})}}}drawUnits(t,e,n,i){for(const a of this.units.values())a.count=0;const r=new Set;for(const a of t.units){const o=this.units.get(`${a.owner}${a.type}`);if(o.count>=Zc)continue;r.add(a.id);const l=this.lerped(a.id,a.x,a.y,a.facing,e),c=this.o;if(c.rotation.set(0,-l.f,0),c.scale.setScalar(1),a.carried){const h=this.mechs[a.owner].model.root,p=this.mechs[a.owner].t,f=(1-p)*4;c.position.set(h.position.x-Math.cos(-h.rotation.y)*f,h.position.y-22*p+(1-p)*47,h.position.z-Math.sin(-h.rotation.y)*f),c.rotation.set(Math.sin(i*.005)*.08,h.rotation.y,0),c.scale.setScalar(.85)}else{const h=this.ground.at(l.x,l.y);let p=h;if(a.airborne>0){const f=Ae(1-(a.airborne-e)/Jn,0,1);p=h+Math.sin(f*Math.PI)*46*(1-f*.35)+(1-f)*10,c.rotation.z=Math.cos(f*Math.PI)*.4,this.fire.add(l.x,p,l.y,{life:.22,size:[5,1],color:He.fire,alpha:.7})}else{const f=Math.cos(l.f)*11,_=Math.sin(l.f)*11;c.rotation.z=Math.atan2(this.ground.at(l.x+f,l.y+_)-this.ground.at(l.x-f,l.y-_),22)*.6,a.type==="INFANTRY"&&Math.hypot(a.vx,a.vy)>.1&&(p+=Math.abs(Math.sin(i*.012+a.id))*1.6)}c.position.set(l.x,p,l.y)}c.updateMatrix();const d=o.count++;o.setMatrixAt(d,c.matrix);let u=this.unitHp.get(a.id);u||this.unitHp.set(a.id,u={hp:a.hp,flash:0}),a.hp<u.hp-.5&&(u.flash=1),u.hp=a.hp,u.flash*=Math.exp(-n*14),o.setColorAt(d,this.c.setScalar(1+u.flash*2.5))}for(const a of this.units.values())a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0);for(const a of this.unitHp.keys())r.has(a)||this.unitHp.delete(a)}drawShots(t,e,n){let i=0;const r=new Set;for(const a of t.projectiles){if(i>=420)break;r.add(a.id);const o=this.lerped(a.id,a.x,a.y,0,e);let l=this.shotH.get(a.id);if(!l){const g=t.mechs[a.owner],x=t.mechs[a.owner===0?1:0],v=g.alive&&Math.hypot(g.x-a.x,g.y-a.y)<34,w=v&&g.mode==="JET",b=!a.hitsGround||v&&g.lockId===-2&&x.mode==="JET";l={h0:w?_r-3:this.ground.at(a.x,a.y)+(v?22:13),h1:b?_r+2:-1,x:a.x,y:a.y},this.shotH.set(a.id,l),this.fire.add(a.x,l.h0,a.y,{life:.07,size:[a.kind==="SHELL"?15:9,4],color:He.hot})}const c=Math.hypot(o.x-l.x,o.y-l.y),d=l.h1<0?this.ground.at(o.x,o.y)+13:l.h1;let u=l.h0+(d-l.h0)*Math.min(1,c/95);const h=a.kind==="MISSILE"&&a.hitsGround;h&&(u+=Math.sin(Math.min(1,c/230)*Math.PI)*52);const p=this.o;p.position.set(o.x,u,o.y),p.rotation.set(0,-Math.atan2(a.vy,a.vx),0);const f=a.kind==="BEAM"?15:a.kind==="SHELL"?8:a.kind==="MISSILE"?7:9,_=a.kind==="SHELL"?2.6:a.kind==="MISSILE"?2.2:1.7;p.scale.set(f,_,_),p.updateMatrix(),this.shots.setMatrixAt(i,p.matrix),this.shots.setColorAt(i++,this.c.set(he(a.owner).main).lerp(He.white,.45)),(a.kind==="MISSILE"||a.kind==="SHELL")&&(this.fire.add(o.x,u,o.y,{life:.16,size:[4.5,1],color:He.fire,alpha:.7}),h&&this.smoke.add(o.x,u,o.y,{life:.5,size:[3,8],color:He.white,alpha:.18}))}this.shots.count=i,this.shots.instanceMatrix.needsUpdate=!0,this.shots.instanceColor&&(this.shots.instanceColor.needsUpdate=!0);for(const a of this.shotH.keys())r.has(a)||this.shotH.delete(a)}project(t,e,n){this.v.set(t,e,n).project(this.cam);const i=(this.v.x*.5+.5)*this.w,r=(-this.v.y*.5+.5)*this.h;return{x:i,y:r,on:this.v.z<1&&i>0&&r>0&&i<this.w&&r<this.h}}drawOverlay(t,e,n){const i=this.ox;i.clearRect(0,0,this.w,this.h);const r=(h,p,f,_,g)=>{i.fillStyle="rgba(0,0,0,.6)",i.fillRect(h-f/2-1,p-1,f+2,5),i.fillStyle=g,i.fillRect(h-f/2,p,f*Ae(_,0,1),3)};for(const h of t.units){const p=se[h.type].hp;if(h.carried||h.hp>=p)continue;const f=this.lerped(h.id,h.x,h.y,0,n),_=this.project(f.x,this.ground.at(f.x,f.y)+30,f.y);_.on&&r(_.x,_.y,24,h.hp/p,he(h.owner).main)}for(const h of t.bases){if(h.hp>=h.maxHp||h.owner===-1)continue;const p=this.project(h.x,h.isHQ?96:40,h.y);p.on&&r(p.x,p.y,h.isHQ?90:46,h.hp/h.maxHp,h.hp>h.maxHp*.4?he(h.owner).main:ne.hpBad)}const a=e===0?1:0,o=t.mechs[a],l=t.mechs[e];if(o.alive){const h=this.mechs[a].model.root.position,p=this.project(h.x,h.y+54,h.z);p.on&&r(p.x,p.y,46,o.hp/ui,he(a).main)}if(l.alive&&l.lockId!==-1){let h=null;if(l.lockId===-2){const p=this.mechs[a].model.root.position;h=this.project(p.x,p.y+(1-this.mechs[a].t)*22,p.z)}else{const p=t.units.find(f=>f.id===l.lockId);if(p){const f=this.lerped(p.id,p.x,p.y,0,n);h=this.project(f.x,this.ground.at(f.x,f.y)+9,f.y)}}if(h?.on){const p=l.lockId===-2?27:18,f=p*.45;i.strokeStyle="#ffe27a",i.lineWidth=2,i.beginPath();for(const[_,g]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.moveTo(h.x+_*p,h.y+g*(p-f)),i.lineTo(h.x+_*p,h.y+g*p),i.lineTo(h.x+_*(p-f),h.y+g*p);i.stroke()}}const c=[];o.alive&&c.push({x:o.x,y:o.y,col:he(a).main});for(const h of t.bases)h.owner===e&&h.hp<h.maxHp*.75&&c.push({x:h.x,y:h.y,col:ne.hpBad});const d=this.w/2,u=this.h/2;for(const h of c){if(this.project(h.x,10,h.y).on)continue;const p=h.x-this.focus.x,f=h.y-this.focus.z,_=Math.atan2((p+f)*Math.sin(Fa),p-f),g=Math.min((d-26)/Math.abs(Math.cos(_)||1e-4),(u-26)/Math.abs(Math.sin(_)||1e-4));i.save(),i.translate(d+Math.cos(_)*g,u+Math.sin(_)*g),i.rotate(_),i.fillStyle=h.col,i.beginPath(),i.moveTo(11,0),i.lineTo(-7,-8),i.lineTo(-7,8),i.fill(),i.restore()}}}function __(s){let t=2166136261;const e=i=>{t^=i|0,t=Math.imul(t,16777619)>>>0},n=i=>e(Math.round(i*256));e(s.tick),e(s.rngState),e(s.units.length),e(s.projectiles.length);for(const i of s.players)n(i.money),e(i.unitsBuilt),e(i.unitsLost),e(i.queue.length),i.queue[0]&&e(i.queue[0].left);for(const i of s.mechs)n(i.x),n(i.y),n(i.vx),n(i.vy),n(i.facing),n(i.hp),n(i.fuel),n(i.ammo),e(i.mode==="JET"?1:0),e(i.morph),e(i.carryingUnitId),e(i.alive?1:0);for(const i of s.bases)e(i.owner),n(i.hp),n(i.capture);for(const i of s.units)e(i.id),n(i.x),n(i.y),n(i.hp),n(i.facing),e(i.targetId),e(i.targetBaseId),e(i.airborne);return t>>>0}const v_=(s,t)=>{let e=null,n=1/0;const i=s.mechs[t];for(const r of s.bases){if(r.isHQ||r.owner===t)continue;const a=ve(i.x,i.y,r.x,r.y);a<n&&(n=a,e=r)}return e},Ji=[{text:"Drag your left thumb anywhere on the left half of the screen to walk.",done:s=>ve(s.state.mechs[s.me].x,s.state.mechs[s.me].y,s.movedFrom.x,s.movedFrom.y)>70},{text:"Tap Infantry, first in the row at the bottom. It launches from your nearest pad.",done:s=>s.state.players[s.me].unitsBuilt>=1,hold:40},{text:"Your infantry lands near you. Walk onto it and tap LIFT to pick it up.",done:s=>s.state.mechs[s.me].carryingUnitId>=0},{text:"Tap JET and fly it to the pulsing outpost. Carrying costs extra fuel.",done:s=>{const t=v_(s.state,s.me),e=s.state.mechs[s.me];return!!t&&ve(e.x,e.y,t.x,t.y)<260}},{text:"Tap WALK to drop in: landing slams nearby enemies. Then LIFT again to throw the infantry.",done:s=>s.everCarried&&s.state.mechs[s.me].carryingUnitId<0,hold:40},{text:"Only infantry can take an outpost. Hold the ring and wait.",done:s=>s.state.bases.some(t=>!t.isHQ&&t.owner===s.me),hold:70},{text:"Outposts pay you every second. Take more, build an army, kill the enemy HQ.",done:()=>!1,hold:260}];class M_{index=0;holdLeft=0;ctx=null;el;textEl;stepEl;active=!1;constructor(t){this.el=document.createElement("div"),this.el.className="coach",this.stepEl=document.createElement("span"),this.stepEl.className="n",this.textEl=document.createElement("span"),this.textEl.className="t";const e=document.createElement("button");e.textContent="SKIP",e.onclick=n=>{n.stopPropagation(),this.stop()},this.el.append(this.stepEl,this.textEl,e),this.el.style.display="none",t.appendChild(this.el)}start(t,e){const n=t.mechs[e];this.ctx={state:t,me:e,movedFrom:{x:n.x,y:n.y},everCarried:!1},this.index=0,this.holdLeft=0,this.active=!0,this.el.style.display="flex",this.render()}stop(){this.active=!1,this.el.style.display="none"}tick(t){if(!this.active||!this.ctx)return;if(this.ctx.state=t,t.mechs[this.ctx.me].carryingUnitId>=0&&(this.ctx.everCarried=!0),this.holdLeft>0){--this.holdLeft===0&&this.advance();return}const e=Ji[this.index];if(!e){this.stop();return}e.done(this.ctx)&&(this.holdLeft=e.hold??1,this.el.classList.add("ok"))}advance(){if(this.el.classList.remove("ok"),this.index++,this.index>=Ji.length){this.stop();return}!Ji[this.index].done(this.ctx)||this.index===Ji.length-1?this.render():this.holdLeft=1}render(){const t=Ji[this.index];t&&(this.stepEl.textContent=`${this.index+1}/${Ji.length}`,this.textEl.textContent=t.text)}}const y_=`
:root{
  --ink:#cfe3ff; --dim:rgba(207,227,255,.55);
  --panel:rgba(8,13,22,.9); --edge:rgba(120,180,255,.22);
  --t0:#35e0c8; --t1:#ff6b4a;
  --safeT:env(safe-area-inset-top,0px); --safeB:env(safe-area-inset-bottom,0px);
  --safeL:env(safe-area-inset-left,0px); --safeR:env(safe-area-inset-right,0px);
}
#ui{font:600 13px/1.2 ui-monospace,"SF Mono",Menlo,Consolas,monospace;letter-spacing:.02em}

/* ---------------------------------------------------------------- stick --- */
.touchlayer{position:absolute;inset:0;z-index:1;touch-action:none}
.stick{position:absolute;width:104px;height:104px;margin:-52px 0 0 -52px;border-radius:50%;
  border:2px solid rgba(120,180,255,.28);background:rgba(10,18,32,.30);pointer-events:none;z-index:5}
.knob{position:absolute;left:50%;top:50%;width:46px;height:46px;border-radius:50%;
  background:rgba(53,224,200,.35);border:2px solid rgba(53,224,200,.8);
  box-shadow:0 0 18px rgba(53,224,200,.4)}

/* --------------------------------------------------------------- buttons --- */
.btn{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;
  border-radius:50%;border:2px solid var(--edge);background:var(--panel);color:var(--ink);
  font-weight:700;text-align:center;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  transition:transform .06s ease,background .06s ease;z-index:6;user-select:none}
.btn.down{transform:scale(.92);background:rgba(53,224,200,.28)}
.btn.fire{right:calc(18px + var(--safeR));bottom:calc(20px + var(--safeB));width:96px;height:96px;
  font-size:15px;border-color:rgba(255,107,74,.55);background:rgba(60,16,10,.65);color:#ffd9cf}
.btn.mode{right:calc(122px + var(--safeR));bottom:calc(88px + var(--safeB));width:66px;height:66px;font-size:11px}
.btn.grab{right:calc(122px + var(--safeR));bottom:calc(14px + var(--safeB));width:66px;height:66px;font-size:11px}
.btn.build{right:calc(18px + var(--safeR));bottom:calc(126px + var(--safeB));width:66px;height:66px;font-size:11px;
  border-color:rgba(255,209,102,.5);color:#ffe9b0}
.btn.build.ready{box-shadow:0 0 0 0 rgba(255,209,102,.55);animation:pulse 1.8s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(255,209,102,.5)}70%{box-shadow:0 0 0 14px rgba(255,209,102,0)}100%{box-shadow:0 0 0 0 rgba(255,209,102,0)}}
.btn .sub{display:block;font-size:9px;opacity:.6;font-weight:600;margin-top:2px}

/* ------------------------------------------------------------------ top --- */
.topbar{position:absolute;top:calc(6px + var(--safeT));left:calc(10px + var(--safeL));
  right:calc(10px + var(--safeR));display:flex;align-items:flex-start;gap:10px;pointer-events:none;z-index:4}
.money{background:var(--panel);border:1px solid var(--edge);border-radius:10px;padding:6px 10px;
  min-width:110px;backdrop-filter:blur(8px)}
.money b{font-size:18px;color:#ffd166;display:block;line-height:1.05}
.money span{font-size:10px;color:var(--dim)}
.hqs{background:rgba(8,13,22,.7);border-radius:9px;padding:5px 8px;flex:1;display:flex;flex-direction:column;gap:4px;max-width:280px;margin:0 auto}
.hqrow{display:flex;align-items:center;gap:6px;font-size:10px;color:var(--ink)}
.bar{flex:1;height:7px;border-radius:4px;background:rgba(0,0,0,.55);overflow:hidden;
  border:1px solid rgba(120,180,255,.18)}
.bar i{display:block;height:100%;transition:width .25s linear}
.clock{background:var(--panel);border:1px solid var(--edge);border-radius:10px;padding:6px 9px;font-size:12px}

/* -------------------------------------------------------------- minimap --- */
.minimap{position:absolute;top:calc(6px + var(--safeT));right:calc(10px + var(--safeR));
  width:132px;height:83px;border:1px solid var(--edge);border-radius:8px;background:rgba(4,8,14,.8);
  z-index:4;pointer-events:none}

/* --------------------------------------------------------------- status --- */
.status{position:absolute;left:calc(10px + var(--safeL));bottom:calc(10px + var(--safeB));
  width:132px;display:flex;flex-direction:column;gap:3px;pointer-events:none;z-index:4;background:rgba(8,13,22,.7);border-radius:9px;padding:6px 8px}
.status .row{display:flex;align-items:center;gap:5px;font-size:9px;color:var(--ink)}
.status .bar{height:6px}

/* ---------------------------------------------------------- carried chip --- */
.carry{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(98px + var(--safeB));
  display:flex;align-items:center;gap:8px;background:var(--panel);border:1px solid rgba(53,224,200,.5);
  border-radius:12px;padding:7px 10px;z-index:6;backdrop-filter:blur(8px)}
.carry .name{font-size:12px}
.carry .ord{font-size:10px;color:#ffd166}
.carry button{font:inherit;font-size:10px;padding:6px 9px;border-radius:8px;
  border:1px solid var(--edge);background:rgba(53,224,200,.16);color:var(--ink)}

/* ---------------------------------------------------------- quick deploy --- */
.deckwrap{position:absolute;left:50%;bottom:calc(8px + var(--safeB));transform:translateX(-50%);z-index:6;
  display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:none!important}
.deck{display:flex;gap:4px;pointer-events:auto}
.slot{position:relative;width:52px;height:60px;border-radius:9px;border:1px solid rgba(53,224,200,.45);
  background:linear-gradient(rgba(22,40,58,.92),rgba(8,14,24,.92));color:var(--ink);font:inherit;padding:0;overflow:hidden}
.slot.off{filter:saturate(.25) brightness(.62);border-color:var(--edge)}
.slot.hit{animation:hit .22s ease}
@keyframes hit{0%{transform:translateY(5px) scale(.92);background:rgba(53,224,200,.6)}100%{transform:none}}
.slot .k{position:absolute;left:4px;top:3px;font-size:9px;color:var(--dim)}
.slot .c{position:absolute;right:4px;top:3px;font-size:11px;color:#ffd166}
.slot .o{position:absolute;left:0;right:0;bottom:2px;font-size:9px;color:#bfeee6;text-align:center}
.slot .pic{position:absolute;inset:13px 0 12px;display:flex;align-items:center;justify-content:center;font-size:11px}
.slot .pic img{width:50px;height:38px;object-fit:contain;pointer-events:none}
.queue{display:flex;gap:4px;height:15px}
.queue span{position:relative;font-size:9px;padding:2px 7px;border-radius:5px;background:var(--panel);
  border:1px solid var(--edge);overflow:hidden}
.queue i{position:absolute;left:0;top:0;bottom:0;width:0;background:rgba(53,224,200,.45)}
.queue b{position:relative}
@media (max-width:800px){.deckwrap{left:calc(50% - 26px)}.slot{width:43px;height:56px}.slot .pic img{width:42px}.deck{gap:3px}}
@media (max-width:680px){.slot{width:39px}}
@media (orientation:portrait){.deckwrap{left:50%;bottom:calc(208px + var(--safeB))}.carry{bottom:calc(300px + var(--safeB))}}

/* -------------------------------------------------------------- fortuna --- */
.fortuna{position:absolute;left:calc(10px + var(--safeL));top:calc(56px + var(--safeT));width:186px;z-index:6;
  background:var(--panel);border:1px solid rgba(201,160,255,.4);border-radius:10px;padding:7px 8px}
.fortuna.urgent{border-color:rgba(255,107,74,.8)}
.fortuna .fh{display:flex;justify-content:space-between;align-items:center;font-size:10px;letter-spacing:.1em;color:#d9bcff}
.fortuna .ft{font-size:11px;line-height:1.35;margin:4px 0 6px}
.fortuna button{font:inherit;color:var(--ink);border-radius:7px;border:1px solid rgba(201,160,255,.45);background:rgba(160,110,240,.2)}
.fortuna .fa{font-size:9px;padding:6px 8px;color:var(--dim)}
.fortuna .fa.on{background:#c9a0ff;color:#160a26}
.fortuna .fg{width:100%;font-size:10px;padding:9px 4px}
.fortuna .fg:disabled{opacity:.45}
.titling>:not(.center):not(.touchlayer){visibility:hidden}

/* --------------------------------------------------------------- panels --- */
.sheet{position:absolute;inset:0;background:rgba(3,6,12,.82);backdrop-filter:blur(10px);
  -webkit-backdrop-filter:blur(10px);z-index:20;display:flex;flex-direction:column;
  padding:calc(12px + var(--safeT)) calc(14px + var(--safeR)) calc(12px + var(--safeB)) calc(14px + var(--safeL));
  overflow:hidden}
.sheet h2{font-size:13px;letter-spacing:.16em;color:var(--dim);font-weight:700;margin-bottom:8px;
  display:flex;justify-content:space-between;align-items:center}
.sheet h2 button{font:inherit;font-size:11px;padding:6px 12px;border-radius:8px;border:1px solid var(--edge);
  background:rgba(255,255,255,.06);color:var(--ink)}
.grid{flex:1;display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:8px;
  align-content:start;overflow-y:auto;-webkit-overflow-scrolling:touch}
.card{border:1px solid var(--edge);border-radius:10px;background:rgba(10,16,28,.85);padding:9px;
  display:flex;flex-direction:column;gap:3px;text-align:left;color:var(--ink);font:inherit;min-height:76px}
.card:disabled{opacity:.34}
.card.down{background:rgba(53,224,200,.2)}
.card .t{font-size:12px;font-weight:700;display:flex;justify-content:space-between;gap:6px}
.card .c{color:#ffd166;font-size:11px}
.card .b{font-size:9.5px;color:var(--dim);line-height:1.35;font-weight:500}
.card .stats{font-size:9px;color:rgba(120,180,255,.75);display:flex;gap:7px;flex-wrap:wrap}

/* ---------------------------------------------------------------- coach --- */
.coach{position:absolute;top:calc(78px + var(--safeT));left:50%;transform:translateX(-50%);
  display:flex;align-items:center;gap:11px;max-width:min(600px,calc(100vw - 210px));
  background:rgba(10,16,26,.96);border:2px solid #ffd166;border-radius:14px;
  padding:11px 14px;z-index:9;backdrop-filter:blur(8px);
  box-shadow:0 0 0 1px rgba(0,0,0,.5),0 8px 30px rgba(0,0,0,.6),0 0 22px rgba(255,209,102,.22);
  animation:coachIn .35s ease}
@keyframes coachIn{from{opacity:0;transform:translate(-50%,-10px)}to{opacity:1;transform:translate(-50%,0)}}
.coach.ok{border-color:#5df08a;box-shadow:0 0 0 1px rgba(0,0,0,.5),0 8px 30px rgba(0,0,0,.6),0 0 22px rgba(93,240,138,.3)}
.coach .n{font-size:11px;color:#ffd166;letter-spacing:.1em;flex:none;font-weight:700}
.coach.ok .n{color:var(--t0)}
.coach .t{font-size:13.5px;line-height:1.4;font-weight:600;color:#fff}
.coach button{font:inherit;font-size:10px;padding:6px 9px;border-radius:8px;flex:none;
  border:1px solid var(--edge);background:rgba(255,255,255,.06);color:var(--dim)}

/* --------------------------------------------------------------- toasts --- */
.toasts{position:absolute;top:calc(74px + var(--safeT));left:0;right:0;display:flex;
  flex-direction:column;align-items:center;gap:4px;pointer-events:none;z-index:8}
.toast{background:rgba(8,13,22,.9);border:1px solid var(--edge);border-radius:8px;padding:5px 11px;
  font-size:11px;animation:rise .3s ease}
@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}

.center.title{background:radial-gradient(ellipse at center,rgba(3,8,16,.80),rgba(3,8,16,.45));gap:11px}
.center.title .ver{font-size:.5em;letter-spacing:.08em;color:#ffd166}
.center.title p{color:#dbe8fb;text-shadow:0 1px 3px #000}
/* ------------------------------------------------------------ end / menu --- */
.center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;
  justify-content:center;gap:14px;background:rgba(3,6,12,.9);z-index:30;text-align:center;
  padding:calc(20px + var(--safeT)) 20px calc(20px + var(--safeB))}
.center h1{font-size:34px;letter-spacing:.24em;font-weight:800}
.center h1.win{color:var(--t0)} .center h1.lose{color:var(--t1)}
.center p{font-size:12px;color:var(--dim);max-width:460px;line-height:1.6}
.center .tag{font-size:10px;letter-spacing:.34em;color:var(--dim)}
.center button{font:inherit;font-size:13px;font-weight:700;padding:13px 26px;border-radius:12px;
  border:1px solid var(--edge);background:rgba(53,224,200,.18);color:var(--ink);min-width:200px}
.center button.ghost{background:rgba(255,255,255,.05)}
.center .stats{display:flex;gap:18px;font-size:11px;color:var(--dim)}
.rot{position:absolute;inset:0;display:none;align-items:center;justify-content:center;
  background:#05070d;z-index:40;font-size:13px;color:var(--dim);text-align:center;padding:24px}
`,bt=(s,t,e)=>{const n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n};class S_{constructor(t,e,n){this.controls=e,this.cb=n,this.root=t;const i=document.createElement("style");i.textContent=y_,document.head.appendChild(i),this.buildChrome()}root;moneyEl;incomeEl;clockEl;hqFill=[];statusFill={};minimap;mctx;carryEl;buildBtn;modeBtn;toasts;sheet=null;endEl=null;orderFor={INFANTRY:"CAPTURE",BIKE:"HUNT",ARMOR:"ESCORT",TANK:"ASSAULT",AA:"GUARD",ARTILLERY:"ASSAULT",SUPPLY:"SUPPORT"};deck=[];queueEl;fort;buildChrome(){const t=bt("div","topbar"),e=bt("div","money");this.moneyEl=bt("b",void 0,"0"),this.incomeEl=bt("span",void 0,"+0 /s"),e.append(this.moneyEl,this.incomeEl);const n=bt("div","hqs");for(const c of[0,1]){const d=bt("div","hqrow");d.append(bt("span",void 0,c===0?"YOU":"FOE"));const u=bt("div","bar"),h=bt("i");h.style.background=he(c).main,h.style.width="100%",u.appendChild(h),this.hqFill.push(h),d.appendChild(u),n.appendChild(d)}this.clockEl=bt("div","clock","0:00"),t.append(e,n,this.clockEl),this.root.appendChild(t),this.minimap=bt("canvas","minimap"),this.minimap.width=264,this.minimap.height=166,this.mctx=this.minimap.getContext("2d"),this.root.appendChild(this.minimap);const i=bt("div","status");for(const[c,d,u]of[["hp","HULL",ne.hpGood],["fuel","FUEL",ne.fuel],["ammo","AMMO",ne.ammo]]){const h=bt("div","row");h.append(bt("span",void 0,d));const p=bt("div","bar"),f=bt("i");f.style.background=u,p.appendChild(f),this.statusFill[c]=f,h.appendChild(p),i.appendChild(h)}this.root.appendChild(i);const r=bt("div","btn fire","FIRE"),a=bt("div","btn mode",'JET<span class="sub">morph</span>'),o=bt("div","btn grab",'LIFT<span class="sub">carry</span>'),l=bt("div","btn build ready",'BUILD<span class="sub">tap</span>');this.modeBtn=a,this.buildBtn=l,this.root.append(r,a,o,l),this.controls.bindButton(r,"fire",!0),this.controls.bindButton(a,"transform"),this.controls.bindButton(o,"grab"),this.controls.bindButton(l,"build"),this.carryEl=bt("div","carry"),this.carryEl.style.display="none",this.root.appendChild(this.carryEl),this.buildDeck(),this.buildFortuna(),this.toasts=bt("div","toasts"),this.root.appendChild(this.toasts)}buildDeck(){const t=bt("div","deckwrap");this.queueEl=bt("div","queue");const e=bt("div","deck");ns.forEach((n,i)=>{const r=se[n],a=bt("button","slot");a.setAttribute("aria-label",`Deploy ${r.name}, ${r.cost} credits`);const o=bt("span","o");a.append(bt("span","k",String(i+1)),bt("span","pic",r.name.slice(0,4)),bt("span","c",String(r.cost)),o),a.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),this.quickBuy(n)}),e.appendChild(a),this.deck.push({btn:a,ord:o,unit:n})}),t.append(this.queueEl,e),this.root.appendChild(t)}setPortraits(t){for(const e of this.deck)e.btn.querySelector(".pic").innerHTML=`<img alt="" draggable="false" src="${t[e.unit]}">`}quickBuy(t){const e=this.deck.find(n=>n.unit===t);e.btn.classList.remove("hit"),e.btn.offsetWidth,e.btn.classList.add("hit"),navigator.vibrate&&navigator.vibrate(8),this.cb.onBuy(t,this.orderFor[t])}buildFortuna(){const t=bt("div","fortuna"),e=bt("div","fh"),n=bt("button","fa","AUTO OFF");e.append(bt("span",void 0,"FORTUNA"),n);const i=bt("div","ft"),r=bt("button","fg");t.append(e,i,r),n.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.cb.onToggleAuto()}),this.root.appendChild(t),this.fort={box:t,text:i,go:r,auto:n,key:""}}updateFortuna(t,e,n){const i=this.fort,r=t.advice;if(i.box.style.display=n&&r?"block":"none",!r)return;const a=r.key+r.text;if(a!==i.key&&(i.key=a,i.text.textContent=r.text,i.box.classList.toggle("urgent",!!r.urgent),i.go.style.display=r.buy?"block":"none",r.buy)){const o=r.buy,l=se[o.unit];i.go.textContent=`DEPLOY ${l.name.toUpperCase()} · ${l.cost}`,i.go.onpointerdown=c=>{c.preventDefault(),c.stopPropagation(),this.cb.onBuy(o.unit,o.order)}}i.go.disabled=!r.buy||e<se[r.buy.unit].cost,i.auto.textContent=t.auto?"AUTO ON":"AUTO OFF",i.auto.classList.toggle("on",t.auto)}toast(t,e=1600){const n=bt("div","toast",t);this.toasts.appendChild(n),setTimeout(()=>n.remove(),e)}get sheetOpen(){return this.sheet!==null}closeSheet(){this.sheet?.remove(),this.sheet=null}openBuild(t,e){this.closeSheet();const n=bt("div","sheet"),i=bt("h2");i.append(bt("span",void 0,"CHOOSE A UNIT AND ITS STANDING ORDER"));const r=bt("button",void 0,"CLOSE");r.onclick=()=>this.closeSheet(),i.appendChild(r),n.appendChild(i);const a=bt("div","grid");for(const o of ns){const l=se[o],c=bt("button","card"),d=[l.canHitGround?"GND":null,l.canHitAir?"AIR":null].filter(Boolean).join("/")||"SUPPORT";c.innerHTML=`<div class="t"><span>${l.name}</span><span class="c">${l.cost}</span></div><div class="stats"><span>HP ${l.hp}</span><span>RNG ${l.range}</span><span>${d}</span>${l.canCapture?"<span>CAPTURES</span>":""}</div><div class="b">${l.blurb}</div>`,c.disabled=t.players[e].money<l.cost,c.onclick=()=>this.openOrderPicker(o),a.appendChild(c)}n.appendChild(a),this.root.appendChild(n),this.sheet=n}openOrderPicker(t){this.closeSheet();const e=bt("div","sheet"),n=bt("h2");n.append(bt("span",void 0,`${se[t].name.toUpperCase()} — STANDING ORDER`));const i=bt("button",void 0,"BACK");i.onclick=()=>this.closeSheet(),n.appendChild(i),e.appendChild(n);const r=bt("div","grid");for(const a of Vs){const o=bt("button","card");o.innerHTML=`<div class="t"><span>${a.name}</span><span class="c">${a.short}</span></div><div class="b">${a.blurb}</div>`,o.onclick=()=>{this.orderFor[t]=a.id,this.cb.onBuy(t,a.id),this.closeSheet()},r.appendChild(o)}e.appendChild(r),this.root.appendChild(e),this.sheet=e}openRewrite(t){this.closeSheet();const e=bt("div","sheet"),n=bt("h2");n.append(bt("span",void 0,`REWRITE ORDERS — ${Oa} CR`));const i=bt("button",void 0,"BACK");i.onclick=()=>this.closeSheet(),n.appendChild(i),e.appendChild(n);const r=bt("div","grid");for(const a of Vs){const o=bt("button","card");a.id===t&&o.classList.add("down"),o.innerHTML=`<div class="t"><span>${a.name}</span><span class="c">${a.short}</span></div><div class="b">${a.blurb}</div>`,o.onclick=()=>{this.cb.onRewriteOrder(a.id),this.closeSheet()},r.appendChild(o)}e.appendChild(r),this.root.appendChild(e),this.sheet=e}update(t,e){const n=t.players[e],i=t.mechs[e];this.moneyEl.textContent=String(Math.floor(n.money));const r=hs(t,e);this.incomeEl.textContent=`+${fu(t,e)} /s  ·  ${r}/${Ci} units`;const a=Math.floor(t.tick/In);this.clockEl.textContent=`${Math.floor(a/60)}:${String(a%60).padStart(2,"0")}`;for(const c of[0,1]){const d=t.bases.find(h=>h.isHQ&&h.owner===c),u=d?d.hp/d.maxHp:0;this.hqFill[c].style.width=`${Math.max(0,u)*100}%`,this.hqFill[c].style.background=u>.4?he(c).main:ne.hpBad}this.statusFill.hp.style.width=`${i.hp/ui*100}%`,this.statusFill.fuel.style.width=`${i.fuel/fi*100}%`,this.statusFill.ammo.style.width=`${i.ammo/Lr*100}%`,this.statusFill.fuel.style.background=i.fuel<fi*.2?ne.hpBad:ne.fuel,this.modeBtn.innerHTML=i.mode==="JET"?'WALK<span class="sub">morph</span>':'JET<span class="sub">morph</span>',this.buildBtn.classList.toggle("ready",n.queue.length===0&&n.money>=260);const o=n.queue.length>=Dr||r>=Ci;for(const c of this.deck){c.btn.classList.toggle("off",o||n.money<se[c.unit].cost);const d=Vs.find(u=>u.id===this.orderFor[c.unit]).short;c.ord.textContent!==d&&(c.ord.textContent=d)}const l=n.queue.map(c=>c.unit).join();if(this.queueEl.dataset.ids!==l&&(this.queueEl.dataset.ids=l,this.queueEl.innerHTML=n.queue.map(c=>`<span><i></i><b>${se[c.unit].name}</b></span>`).join("")),n.queue.length){const c=n.queue[0],d=this.queueEl.querySelector("i");d.style.width=`${(1-c.left/nh(se[c.unit].cost))*100}%`}if(i.carryingUnitId>=0){const c=t.units.find(d=>d.id===i.carryingUnitId);if(c){const d=Vs.find(u=>u.id===c.order);if(this.carryEl.dataset.for!==`${c.id}:${c.order}`){this.carryEl.dataset.for=`${c.id}:${c.order}`,this.carryEl.innerHTML=`<span class="name">${se[c.type].name}</span><span class="ord">${d.name}</span>`;const u=bt("button",void 0,"REORDER");u.onclick=h=>{h.stopPropagation(),this.openRewrite(c.order)},this.carryEl.appendChild(u)}this.carryEl.style.display="flex"}}else this.carryEl.style.display="none",this.carryEl.dataset.for="";this.drawMinimap(t,e)}drawMinimap(t,e){const n=this.mctx,i=this.minimap.width,r=this.minimap.height,a=Fs(t.map),o=Os(t.map),l=i/a,c=r/o;n.fillStyle="#060b14",n.fillRect(0,0,i,r),n.fillStyle="rgba(30,70,130,.55)";const d=t.map.tile;for(let u=0;u<t.map.h;u++)for(let h=0;h<t.map.w;h++)t.map.terrain[u*t.map.w+h]===2&&n.fillRect(h*d*l,u*d*c,d*l+1,d*c+1);for(const u of t.bases){n.fillStyle=u.owner===-1?ne.neutralDim:he(u.owner).main;const h=u.isHQ?5:3.2;n.beginPath(),n.arc(u.x*l,u.y*c,h,0,Math.PI*2),n.fill()}for(const u of t.units)u.carried||(n.fillStyle=he(u.owner).main,n.globalAlpha=.85,n.fillRect(u.x*l-1,u.y*c-1,2.2,2.2));n.globalAlpha=1;for(const u of t.mechs)u.alive&&(n.fillStyle="#fff",n.strokeStyle=he(u.owner).main,n.lineWidth=2,n.beginPath(),n.arc(u.x*l,u.y*c,3,0,Math.PI*2),n.fill(),n.stroke())}showEnd(t,e){if(this.endEl)return;this.closeSheet();const n=t.winner===e,i=t.winner===-1,r=bt("div","center"),a=t.players[e],o=Math.floor(t.tick/In);r.innerHTML=`<div class="tag">MATCH COMPLETE</div><h1 class="${n?"win":"lose"}">${i?"STALEMATE":n?"VICTORY":"DEFEAT"}</h1><div class="stats"><span>TIME ${Math.floor(o/60)}:${String(o%60).padStart(2,"0")}</span><span>BUILT ${a.unitsBuilt}</span><span>KILLS ${a.kills}</span><span>LOST ${a.unitsLost}</span></div>`;const l=bt("button",void 0,"FIGHT AGAIN");l.onclick=()=>{this.endEl?.remove(),this.endEl=null,this.cb.onRestart()},r.appendChild(l),this.root.appendChild(r),this.endEl=r}clearEnd(){this.endEl?.remove(),this.endEl=null}}let ws=document.getElementById("game");const wi=document.getElementById("ui");function E_(){if(!/[?&]2d\b/.test(location.search)&&Kr.supported())try{return new Kr(ws)}catch(s){console.warn("3D view unavailable, using sprites",s);const t=ws.cloneNode();ws.replaceWith(t),ws=t}return new Gu(ws)}const me=(s,t,e)=>{const n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n};class b_{state;sim;bot;demoBot;view=E_();fortuna=new gu;controls=new vu(wi);audio=new _u;hud;coach;me=0;mode="SOLO";net=null;stallTicks=0;buys=[];pendingOrder=null;acc=0;last=0;running=!1;difficulty="OFFICER";lobby=null;constructor(){this.hud=new S_(wi,this.controls,{onBuy:(t,e)=>{this.buys.length<Dr&&this.buys.push({unit:t,order:e})},onRewriteOrder:t=>{this.pendingOrder=t},onRestart:()=>this.leaveToTitle(),onToggleAuto:()=>this.toggleAuto()}),this.coach=new M_(wi),window.addEventListener("resize",()=>this.view.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.view.resize(),250)),document.addEventListener("visibilitychange",()=>{document.hidden||(this.last=performance.now(),this.audio.resume())}),this.view.resize(),this.view instanceof Kr&&this.hud.setPortraits(this.view.portraits(this.me)),this.showTitle()}toggleAuto(){this.fortuna.auto=!this.fortuna.auto,this.hud.toast(this.fortuna.auto?"FORTUNA IS DEPLOYING FOR YOU":"YOU HAVE THE DEPLOYMENTS")}showTitle(){this.startDemo();const t=me("div","center title");t.innerHTML='<div class="tag">CARRY &middot; COMMAND &middot; CONQUER</div><h1>EISENKRIEG <span class="ver">1.0</span></h1><p>You command the army, and you fight in it. <b>Launch</b> units from anywhere, <b>lift</b> them and throw them at the front. Fly as a <b>jet</b>, then drop into a <b>walker</b> and slam whatever is underneath. Take outposts to pay for it. Destroy the enemy HQ.</p>';const e=!localStorage.getItem("ek.played");e&&(this.difficulty="CADET");const n=me("div","stats"),i=(d,u)=>{const h=me("button","ghost",d);return h.style.minWidth="104px",h.style.padding="10px 12px",h.onclick=()=>{this.difficulty=u,[...n.children].forEach(p=>p.classList.add("ghost")),h.classList.remove("ghost")},u===this.difficulty&&h.classList.remove("ghost"),h};n.append(i("CADET","CADET"),i("OFFICER","OFFICER"),i("MARSHAL","MARSHAL")),t.appendChild(n);const r=me("button",void 0,e?"PLAY — LEARN IN 60 SECONDS":"SKIRMISH vs AI");r.id="play",r.onclick=()=>{this.audio.unlock(),t.remove(),this.startSolo(e)};const a=me("div","stats"),o=me("button","ghost","HOST A GAME");o.style.minWidth="150px",o.onclick=()=>{this.audio.unlock(),t.remove(),this.startNet("host")};const l=me("button","ghost","JOIN WITH CODE");l.style.minWidth="150px",l.onclick=()=>{this.audio.unlock(),t.remove(),this.startNet("join")},a.append(o,l),t.append(r,a);const c=me("p");c.style.fontSize="10px",c.innerHTML="Left thumb steers &middot; hold FIRE to lock on &middot; LIFT picks up and throws &middot; bottom row launches units<br>Desktop: WASD move &middot; J fire &middot; K morph &middot; L lift &middot; 1–7 launch &middot; B orders &middot; F take Fortuna's advice &middot; G auto",t.appendChild(c),wi.appendChild(t)}leaveToTitle(){this.net?.close(),this.net=null,this.coach.stop(),this.hud.clearEnd(),this.hud.closeSheet(),this.showTitle()}startNet(t){const e=new wu;this.net=e;const n=me("div","center");this.lobby=n,wi.appendChild(n);const i=(r,a)=>{n.innerHTML="";const o=me("div","tag",t==="host"?"HOSTING":"JOINING");n.appendChild(o),r==="waiting"?(n.appendChild(me("h1",void 0,e.code)),n.appendChild(me("p",void 0,"Read this code to the other player, or send it to them. The match starts the moment they join."))):r==="error"?(n.appendChild(me("h1","lose","NO LINK")),n.appendChild(me("p",void 0,`${a}. Head-to-head needs a lobby server running — two phones have to find each other somehow. Solo play works anywhere; tap BACK and pick SKIRMISH.`))):(n.appendChild(me("h1",void 0,r==="connecting"?"LINKING":"CONNECTING")),n.appendChild(me("p",void 0,a||"Contacting the lobby…")));const l=me("button","ghost","BACK");l.onclick=()=>{e.close(),n.remove(),this.lobby=null,this.showTitle()},n.appendChild(l)};e.onPhase=(r,a)=>{this.lobby&&i(r,a)},e.onReady=(r,a)=>{this.lobby?.remove(),this.lobby=null,this.startMatch(r,"NET",a)},t==="host"?(i("signalling",""),e.host()):this.askCode(n,e,i)}askCode(t,e,n){t.innerHTML="",t.appendChild(me("div","tag","JOIN A GAME")),t.appendChild(me("h1",void 0,"CODE"));const i=document.createElement("input");i.maxLength=4,i.autocapitalize="characters",i.autocomplete="off",i.spellcheck=!1,i.placeholder="####",Object.assign(i.style,{font:"700 34px ui-monospace, monospace",letterSpacing:".3em",textAlign:"center",width:"210px",padding:"12px",background:"rgba(255,255,255,.06)",color:"#cfe3ff",border:"1px solid rgba(120,180,255,.3)",borderRadius:"12px"}),t.appendChild(i);const r=me("button",void 0,"CONNECT");r.onclick=()=>{const o=i.value.trim().toUpperCase();if(o.length!==4){i.focus();return}n("signalling",`looking for ${o}`),e.join(o)},i.addEventListener("keydown",o=>{o.key==="Enter"&&r.click()}),t.appendChild(r);const a=me("button","ghost","BACK");a.onclick=()=>{e.close(),t.remove(),this.lobby=null,this.showTitle()},t.appendChild(a),setTimeout(()=>i.focus(),50)}startDemo(){wi.classList.add("titling");const t=Math.random()*4294967295>>>0;this.begin(t,"DEMO",0),this.demoBot=new Cl(0,"OFFICER",t^4660)}startSolo(t=!1){this.startMatch((Date.now()^Math.random()*4294967295)>>>0,"SOLO",0,t)}startMatch(t,e,n,i=!1){if(wi.classList.remove("titling"),this.hud.clearEnd(),this.hud.closeSheet(),this.view instanceof Kr&&this.hud.setPortraits(this.view.portraits(n)),this.begin(t,e,n),this.coach.stop(),i){this.coach.start(this.state,this.me);try{localStorage.setItem("ek.played","1")}catch{}}else this.hud.toast(e==="NET"?`LINK ESTABLISHED — YOU ARE ${n===0?"TEAL":"AMBER"}`:"TAKE OUTPOSTS. THEY PAY FOR THE WAR.",3200)}begin(t,e,n){this.mode=e,this.me=n,this.stallTicks=0,this.buys=[],this.pendingOrder=null,this.fortuna.reset(),this.state=Kd(t),this.sim=$d(this.state),this.bot=new Cl(1,this.difficulty,t^1542469173),this.view.reset(this.state),this.running||(this.running=!0,this.last=performance.now(),requestAnimationFrame(this.frame))}frame=t=>{requestAnimationFrame(this.frame);let e=t-this.last;this.last=t,e>250&&(e=250),this.acc+=e;let n=0;for(;this.acc>=na&&n++<6;)this.acc-=na,this.tick();if(!this.state)return;this.mode!=="DEMO"&&this.audio.tickMusic(e,Math.min(1,this.state.projectiles.length/26));const i=this.state.mechs[this.me],r=this.mode!=="DEMO"&&i.alive&&i.mode==="JET"&&this.state.winner===null;this.audio.engine(r?.35+.65*Math.min(1,Math.hypot(i.vx,i.vy)/$r):0);const a=this.stallTicks>0?1:Math.min(1,this.acc/na);this.view.draw(this.state,this.me,t,a,e)};readIntent(){this.controls.takeEdge("build")&&(this.hud.sheetOpen?this.hud.closeSheet():this.hud.openBuild(this.state,this.me)),this.controls.takeEdge("cancel")&&this.hud.closeSheet(),ns.forEach((o,l)=>{this.controls.takeEdge(`slot${l+1}`)&&this.hud.quickBuy(o)}),this.controls.takeEdge("auto")&&this.toggleAuto();const t=this.fortuna.advice?.buy;this.controls.takeEdge("fortuna")&&t&&this.buys.push(t);const e=this.controls.read(),n=this.hud.sheetOpen,i=this.view.stickToWorld(e.mx,e.my),r=Math.hypot(i.x,i.y),a=Math.min(1,Math.hypot(e.mx,e.my));return{mx:n||r<1e-4?0:i.x/r*a,my:n||r<1e-4?0:i.y/r*a,fire:!n&&e.fire,transform:!n&&e.transformEdge,grab:!n&&e.grabEdge}}tick(){if(this.mode==="NET"){this.tickNet();return}if(this.mode==="DEMO"){if(this.state.winner!==null){this.startDemo();return}this.view.capture(this.state),bl(this.state,[...this.demoBot.think(this.state),...this.bot.think(this.state)],this.sim),this.view.onEvents(this.state,this.me);return}const t=[{c:"INPUT",p:this.me,in:this.readIntent()}],e=this.buys.shift();e&&t.push({c:"BUY",p:this.me,...e}),this.pendingOrder&&(t.push({c:"ORDER",p:this.me,order:this.pendingOrder}),this.pendingOrder=null),t.push(...this.bot.think(this.state)),this.afterStep(t)}tickNet(){const t=this.net;if(!t)return;const e=this.state.tick+dh;if(!t.hasLocal(e)){const i=this.readIntent(),r=this.buys.shift()??null,a=this.pendingOrder;this.pendingOrder=null,t.submitLocal(yu(e,i,r,a))}const n=t.inputsFor(this.state.tick);if(!n){this.stallTicks++,this.stallTicks%6===0&&t.resend(),this.stallTicks===In&&this.hud.toast("WAITING FOR OPPONENT…",1500);return}this.stallTicks>0&&(this.stallTicks=0),this.afterStep(Su(n)),t.offerChecksum(this.state.tick,__(this.state)),t.prune(this.state.tick),t.desyncTick!==null&&this.state.winner===null&&(this.hud.toast(`DESYNC AT TICK ${t.desyncTick} — MATCH VOID`,6e3),this.state.winner=-1)}afterStep(t){this.view.capture(this.state),bl(this.state,t,this.sim),this.coach.tick(this.state),this.view.onEvents(this.state,this.me),this.consumeEvents();const e=this.fortuna.tick(this.state,this.me);e&&this.buys.length===0&&this.buys.push(e),this.hud.update(this.state,this.me),this.state.tick===sh&&this.hud.toast("SIEGE! BOTH HQs ARE FAILING. HOLD MORE OUTPOSTS.",5e3),this.hud.updateFortuna(this.fortuna,this.state.players[this.me].money,!this.coach.active),this.state.winner!==null&&(this.hud.showEnd(this.state,this.me),this.audio.fanfare(this.state.winner===this.me))}consumeEvents(){const t=this.state.mechs[this.me],e=n=>Math.max(0,1-ve(t.x,t.y,n.x,n.y)/750)**2;for(const n of this.state.events)switch(n.t){case"shot":this.audio.shot(n.kind,e(n));break;case"slam":this.audio.slam(e(n));break;case"launch":this.audio.launch(e(n));break;case"touchdown":this.audio.touchdown(e(n));break;case"morph":n.owner===this.me&&this.audio.morph(n.toJet);break;case"explode":{const i=e(n);this.audio.explode(n.big,i),n.big&&i>.25&&this.view.addShake(i*7);break}case"pickup":this.audio.pickup();break;case"drop":this.audio.drop();break;case"build":n.owner===this.me&&this.audio.build();break;case"denied":n.owner===this.me&&(this.audio.denied(),this.hud.toast(this.state.players[this.me].queue.length>=Dr?"BUILD QUEUE IS FULL":hs(this.state,this.me)>=Ci?"ARMY IS AT FULL STRENGTH":"NOT ENOUGH CREDITS"));break;case"capture":this.audio.capture(n.owner===this.me),this.hud.toast(n.owner===this.me?"OUTPOST SECURED":"OUTPOST LOST");break;case"hqhit":n.owner===this.me&&this.state.tick%30===0&&this.hud.toast("HQ UNDER FIRE",1e3);break}}}const w_=new b_;window.__EK=w_;const T_=window.__EK_SW!==!1;"serviceWorker"in navigator&&T_&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
