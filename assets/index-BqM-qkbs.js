(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const dn=n=>n.map(([e,t])=>({x:e,z:t})),To=n=>n.map(([e,t,...i])=>[-e||0,-t||0,...i]),hn=n=>[...n,...To(n)],Th={width:80,depth:52,fortresses:[],estates:[],keeps:dn([[-26,6],[26,-6]]),spawns:dn([[-21,6],[21,-6]]),plots:[dn([[-31,-1],[-23,-2],[-16,10]]),dn([[31,1],[23,2],[16,-10]])]},Eh=hn([[-38,16,5],[-32,21,5.5],[-23,23,4.5],[-6,24,3.5],[-38,-6,3.7],[-37,-21,7],[-27,-19,4]]);function Oo(n,e,t,i,r,s,o,a,l){const c=[];for(const[u,d]of Object.entries({trees:[...Eh,...hn(s)],rocks:hn(o)}))for(const[h,p,_]of d)c.push({family:u,x:h,z:p,r:_});return{...Th,name:n,theme:e,seed:t,description:i,towers:dn(r),obstacles:c,bridges:a,roads:l}}function Bo({name:n,theme:e,seed:t,description:i,width:r,depth:s,keep:o,towers:a,fortresses:l,estates:c,woods:u,rocks:d,roads:h,bridges:p=[]}){const[_,v]=o,m=[[-7,-5],[1,-8],[10,-6],[-6,6],[9,6]].map(([f,y])=>[_+f,v+y]);return{name:n,theme:e,seed:t,description:i,width:r,depth:s,keeps:dn(hn([o])),spawns:dn(hn([[_+5,v]])),plots:[dn(m),dn(To(m))],towers:dn(hn(a)),fortresses:dn(l),estates:c.map(dn),obstacles:[...hn(u).map(([f,y,g])=>({x:f,z:y,r:g,family:"trees"})),...hn(d).map(([f,y,g])=>({x:f,z:y,r:g,family:"rocks"}))],roads:[...Na(h),...c.flatMap((f,y)=>f.map(g=>[l[y],g])),...p.map(f=>[[-7,f],[7,f]])],bridges:p}}const lt={vale:Oo("The King’s Vale","summer",163,"Open fields and three towers. A good place to learn command.",[[-11,-6],[0,9],[11,5]],[[-17,-14,3.8],[-8,17,3.1],[4,20,2.3]],[[-5,1,1.65],[-28,13,1.9]],[],[[[-28,7],[-21,6],[-13,4],[-3,5],[4,6],[11,5],[17,0],[25,-6]],[[-21,6],[-15,-1],[-11,-6],[-4,-6],[6,-4],[16,-4],[26,-6]],[[-12,4],[-10,-3]],[[-5,5],[0,9],[7,6]]]),ford:Oo("Ember Crossing","autumn",2701,"Three bridges divide the valley. Hold the crossings to control the river.",[[-9,-11],[8,-3],[-8,4],[9,12]],[[-17,-7,3.9],[-13,16,4.1],[-6,-20,3.2]],[[-8,-4,1.8],[-21,14,2.1]],[-12,0,12],[...[-12,0,12].map(n=>[[-7,n],[7,n]]),...Na([[[-26,6],[-17,4],[-10,2],[-6,0]],[[-17,4],[-11,10],[-6,12]],[[-22,6],[-21,-9],[-13,-13],[-6,-12]],[[-7,-12],[-11,-7],[-11,0]]])]),frost:Oo("Frostfall Pass","winter",872,"A narrow pass and five towers reward flanking moves and split armies.",[[-16,-5],[0,-16],[0,0],[0,16],[16,5]],[[-5,-8,4.7],[-14,18,3.5],[-21,-12,3.4],[-9,-21,3.2]],[[-11,10,2.6],[-1,-7,2.75],[-9,-1,1.75]],[],Na([[[-26,6],[-18,5],[-10,3],[0,0]],[[-18,5],[-16,-5],[-13,-13],[0,-16]],[[-20,6],[-18,13],[-8,16],[0,16]]])),orchard:Bo({name:"Crownwood Basin",theme:"blossom",seed:6875,width:136,depth:90,description:"Orchards shelter the flanks. Seize the fortress where the four valley roads meet.",keep:[-44,7],towers:[[-28,-9],[-14,17]],fortresses:[[0,0]],estates:[hn([[-9,1],[-3,-8]])],woods:[[-65,-12,5.1],[-55,-38,6.8],[-23,42,5.1],[-58,20,6.4],[-54,30,5.9],[-46,34,4.5],[-31,36,5.6],[-13,35,3.6],[-59,-6,5.2],[-54,-24,6.9],[-48,-30,5.8],[-34,-35,5.4],[-18,-36,4.8],[-4,-34,4.3],[-39,-16,4.8],[-30,-24,5.8],[-30,22,4.6],[-21,25,3.7],[-14,-9,4.4],[-7,10,2.8]],rocks:[[-44,21,2.6],[-26,8,2.3],[-6,-19,3.4],[-18,-23,2.4],[-21,2,1.8]],roads:[[[-44,7],[-37,7],[-30,4],[-23,-2],[-14,-1],[-7,1],[0,0]],[[-30,4],[-28,-9],[-22,-14],[-13,-18],[-9,-25],[2,-26],[14,-17]],[[-37,7],[-31,13],[-21,16],[-14,17],[-5,18],[5,13],[16,11],[28,9]],[[-28,-9],[-23,-2]],[[-14,17],[-15,8],[-8,3],[0,0]]]}),delta:Bo({name:"Sunfire Delta",theme:"savanna",seed:2579,width:160,depth:104,description:"Two fortresses overlook four bridges. Outflank the garrisons along the coast.",keep:[-55,8],towers:[[-36,-11],[-24,22],[-9,-31]],fortresses:hn([[-12,11]]),estates:Sc([[-21,9],[-20,16],[-14,18],[-7,6]]),bridges:[-30,-12,12,30],woods:[[-77,35,5],[-75,-7,6],[-53,-50,5.2],[-70,1,5.9],[-68,23,5.3],[-64,35,7.5],[-55,43,6],[-37,42,5.4],[-23,43,5],[-10,42,4.7],[-68,-19,6],[-64,-35,7.6],[-56,-42,4.4],[-45,-40,5.8],[-29,-44,6],[-14,-42,4.3],[-47,-13,4.2],[-39,-29,6.2],[-54,25,4.2],[-32,15,4.6],[-25,-7,4.9],[-18,2,3.8],[-10,1,3.7],[-13,-21,3.6],[-10,22,3.2]],rocks:[[-28,-31,3.2],[-38,27,3.7],[-21,-18,2.3],[-49,34,3.1],[-24,34,2.7],[-52,-24,3.2]],roads:[[[-55,8],[-48,8],[-37,5],[-30,3],[-23,10],[-13,11],[-7,12]],[[-37,5],[-36,-11],[-31,-16],[-25,-14],[-17,-12],[-7,-12]],[[-31,-16],[-27,-23],[-19,-28],[-9,-31],[-7,-30]],[[-48,8],[-41,15],[-36,22],[-24,22],[-16,27],[-7,30]],[[-24,22],[-23,10]],[[-17,-12],[-14,-3],[-14,6],[-12,11]]]}),highlands:Bo({name:"Frostcrown Heights",theme:"winter",seed:9817,width:168,depth:110,description:"Three castles command the snowy passes. Build on the flanks or contest the central ridge.",keep:[-64,9],towers:[[-47,-7],[-33,27],[-9,-35]],fortresses:[[0,0],...hn([[-27,-21]])],estates:[hn([[-9,0],[0,-9]]),...Sc([[-36,-21],[-27,-30],[-18,-21],[-27,-12]])],woods:[[-82,15,7],[-73,34,7],[-61,46,8],[-38,51,6],[-12,50,9],[-79,-10,7],[-73,-32,9],[-61,-48,8],[-42,-46,7],[-22,-49,6],[-54,-22,7],[-46,30,5],[-33,10,5],[-16,18,5],[-5,30,4],[-12,-8,3.6],[-39,-33,4]],rocks:[[-63,26,4],[-48,2,2.5],[-39,-13,3],[-23,2,4],[-17,36,3],[-6,-19,3.5]],roads:[[[-64,9],[-49,10],[-40,2],[-31,-4],[-19,-4],[-12,2],[0,0]],[[-64,9],[-56,-5],[-47,-7],[-43,-20],[-27,-21]],[[-47,-7],[-35,-7],[-30,-15],[-27,-21]],[[-27,-21],[-21,-29],[-9,-35],[4,-38],[18,-32],[33,-27]],[[-27,-21],[-14,-16],[-5,-9],[0,0]],[[-49,10],[-43,19],[-33,27],[-24,21],[-19,9],[-12,2]]]})};function Sc(n){return[n,To(n)]}function Na(n){return[...n,...n.map(To)]}const Tc=Object.keys(lt);function Eo(n){return .82*Math.sin(n*Math.PI/12)}const ss=(n,e,t=2.18)=>n.bridges.some(i=>Math.abs(e-i)<=t);function wh(n){const e=n.obstacles.map(t=>({...t,r:t.r+.38}));for(const[t,i]of[[n.keeps,3.5],[n.fortresses,3.5],[n.towers,1.92],[n.plots.flat(),2.12],[n.estates.flat(),2.12]])for(const r of t)e.push({...r,r:i});return e}const Fa=(n,e,t)=>Math.min(t,Math.max(e,n)),ka=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),zo=new Map;function Ah(n){const e=lt[n],t=wh(e),i=e.width-1,r=e.width/2-1,s=e.depth/2-1,o=Array.from({length:i*(e.depth-1)},(l,c)=>({x:c%i-r,z:Math.floor(c/i)-s,i:c,neighbors:[]})),a={disks:t,level:e,nodes:o,width:i,maxX:r,maxZ:s};for(const l of o)l.free=_i(a,l,l,.09);for(const l of o)if(l.free)for(const c of[-i-1,-i,-i+1,-1,1,i-1,i,i+1]){const u=o[l.i+c];u?.free&&Math.abs(l.x-u.x)<=1&&_i(a,l,u,.045)&&l.neighbors.push(u.i)}return a}function Bl(n){return zo.has(n.map)||zo.set(n.map,Ah(n.map)),zo.get(n.map)}function ad(n,e,t,i=0){if(!n.bridges.length)return!1;const r=ss(n,t,3.2)?0:Eo(t);return Math.abs(e-r)<3.54+i&&!ss(n,t,2.18-i)}function _i(n,e,t,i=0){const r=t.x-e.x,s=t.z-e.z,o=r*r+s*s;for(const a of n.disks){const l=a.r+i;if(Math.abs(a.x-e.x)>Math.abs(r)+l||Math.abs(a.z-e.z)>Math.abs(s)+l)continue;const c=o?Fa(((a.x-e.x)*r+(a.z-e.z)*s)/o,0,1):0;if((e.x+c*r-a.x)**2+(e.z+c*s-a.z)**2<l*l-1e-5)return!1}if(n.level.bridges.length){const a=Math.max(1,Math.ceil(Math.sqrt(o)*3));for(let l=0;l<=a;l++)if(ad(n.level,e.x+r*l/a,e.z+s*l/a,i))return!1}return!0}function zl(n,e,t){const{level:i,maxX:r,maxZ:s}=n;for(let o=0;o<5;o++){let a=!1;if(e.x=Fa(e.x,-r,r),e.z=Fa(e.z,-s,s),ad(i,e.x,e.z,t)){const l=i.bridges.find(c=>Math.abs(c-e.z)<2.8);if(l!==void 0&&Math.abs(e.x)<3.3)e.z=l+Math.sign(e.z-l)*(2.16-t);else{const c=ss(i,e.z,3.2)?0:Eo(e.z);e.x=c+(e.x>=c?1:-1)*(3.55+t)}a=!0}for(const l of n.disks){const c=e.x-l.x,u=e.z-l.z,d=l.r+t;if(c*c+u*u>=d*d-1e-6)continue;const h=Math.sqrt(c*c+u*u);e.x=l.x+(h?c/h:1)*d,e.z=l.z+(h?u/h:0)*d,a=!0}if(!a)return e}if(!_i(n,e,e,0)||Math.abs(e.x)>r||Math.abs(e.z)>s){const o=uo(n,e,!1);e.x=o.x,e.z=o.z}return e}function ld(n,e){zl(Bl(n),e,0)}function Vi(n,e,t){return zl(Bl(n),{x:e,z:t},.12)}function uo(n,e,t=!0){let i=1/0,r;const{width:s,maxX:o,maxZ:a}=n,l=Math.round(e.x),c=Math.round(e.z);for(let u=1;u<=9&&!r;u+=2)for(let d=Math.max(-a,c-u);d<=Math.min(a,c+u);d++)for(let h=Math.max(-o,l-u);h<=Math.min(o,l+u);h++){const p=n.nodes[(d+a)*s+h+o],_=(e.x-h)**2+(e.z-d)**2;p.free&&_<i&&(!t||_i(n,e,p))&&(i=_,r=p)}return r||(t?uo(n,e,!1):n.nodes.find(u=>u.free))}function Rh(n,e,t){const i=uo(n,e),r=uo(n,t),s=new Float32Array(n.nodes.length).fill(1/0),o=new Int16Array(s.length).fill(-1),a=[i],l=new Float32Array(s.length);for(s[i.i]=0;a.length;){let h=0;for(let _=1;_<a.length;_++)l[a[_].i]<l[a[h].i]&&(h=_);const p=a[h];if(a[h]=a[a.length-1],a.pop(),p===r)break;for(const _ of p.neighbors){const v=n.nodes[_],m=s[p.i]+(v.x===p.x||v.z===p.z?1:Math.SQRT2);m+1e-4>=s[_]||(Number.isFinite(s[_])||a.push(v),s[_]=m,o[_]=p.i,l[_]=m+ka(v,r))}}const c=[t];for(let h=r.i;h!==-1;h=o[h]){const{x:p,z:_}=n.nodes[h];c.push({x:p,z:_})}const u=[];let d=e;for(;c.length;){let h=0;for(;h<c.length-1&&!_i(n,d,c[h]);)h++;d=c[h],u.push(d),c.length=h}return u}function Ch(n,e,t){const i=Bl(n);let r=t.x,s=t.z;if(t.kind&&["Keep","Tower","Fortress","Bastion","Mill","Barracks","Plot"].includes(t.kind)){const l=ka(t,e)||1;r+=(e.x-r)/l*.25,s+=(e.z-s)/l*.25}const o=zl(i,{x:r,z:s,final:!0},.095);if(_i(i,e,o))return e.path=null,o;let a=e.path;for((!a?.length||ka(a.at(-1),o)>1.8||!_i(i,e,a[0]))&&(a=e.path=Rh(i,e,o));a.length>1&&_i(i,e,a[1]);)a.shift();return a[0]||o}const Ot={Guard:45,Ranger:60,Knight:95,Cleric:80,Mill:130,Bastion:115,Barracks:120},cd=24,Oa=!0,Ph=42,os=6,ho=65,Ih=4.6,Yt=n=>n?.kind==="Tower"||n?.kind==="Fortress",as=n=>n.kind==="Fortress"?5.8:Ih,hi=n=>n&&!n.left&&(n.kind==="Keep"||n.kind==="Barracks"),Mr=(n,e="blue")=>cd+4*(n.sites[e==="blue"?0:1].rank??0),qn={vale:{name:"The Vale",short:"Vale",specialty:"Guards train in 5s. Knights and clerics support a fast-moving army."},rome:{name:"Rome",short:"Rome",specialty:"Legionaries have 20 extra health and train in 6s. Pairs within 3 metres block 2 extra ranged damage."}},Lh={Guard:"Legionary",Ranger:"Archer",Knight:"Equite",Cleric:"Augur",Keep:"Forum",Mill:"Granary",Barracks:"Castrum",Bastion:"Fort",Tower:"Outpost",Fortress:"Citadel",Plot:"Plot"},ni=(n,e)=>e==="red"?n.ai:n,Rt=n=>n?.civ==="rome",nt=(n,e)=>Rt(n)?Lh[e]??e:e,xi=["Drill","Shield","Armor","Helm"],ls=n=>xi.map(e=>dt(n,e)).join(""),rn={Drill:{title:"Weapons",ranks:["Tempered","Masterwork"],cost:[170,290],effect:"+2 attack",description:"Fighters gain 2 attack per rank. Healers restore 4 more health per cast."},Shield:{title:"Shields",ranks:["Bound","Heraldic"],cost:[105,185],effect:"−2 ranged",description:"Reduces damage from ranged troops, keeps and defensive towers by 2 per rank."},Armor:{title:"Armor",ranks:["Reinforced","Veteran"],cost:[160,265],effect:"+1 armor",description:"All current and future troops take 1 less damage per hit per rank."},Helm:{title:"Helmets",ranks:["Crested","Ceremonial"],cost:[120,210],effect:"+20 health",description:"Adds 20 current and maximum health per rank to every troop, including new recruits."},Repair:{title:"Repair",cost:[120],effect:"+900 HP",description:"Restore up to 900 health to your keep. Available every 45 seconds."}},Dh={rome:{Guard:[["Veteran","Centurion"],["Legion","Aquila"],["Iron bands","Lion mantle"],["Scarlet crest","Centurion crista"]],Ranger:[["Horn bow","Painted horn"],["Auxiliary","Laurel"],["Leather","Scale mantle"],["Plumed cap","Laurel helm"]],Knight:[["Vexillum","Eagle standard"],["Sunburst","Eagle rider"],["Horse armor","Parade tack"],["Red plume","Ivory bands"]],Cleric:[["Olive staff","Sun wheel"],["Sun disc","Solar seal"],["Purple stole","Temple robes"],["Olive wreath","Sacred veil"]]},vale:{Guard:[["Forged","Frost rune"],["Kite","Winged star"],["Iron plates","Frostguard"],["Visored","Ice wings"]],Ranger:[["Yew bow","Briar bow"],["Woodland","Oak leaf"],["Forester","Leaf mantle"],["Huntsman","Forest hood"]],Knight:[["Pennant","Star banner"],["Knight","Star crest"],["Barding","Royal barding"],["High plume","Winged helm"]],Cleric:[["Crystal staff","Moon staff"],["Star ward","Moon ward"],["Blue stole","Moon robes"],["Ivory mitre","Starlit halo"]]}},Uh=(n,e,t)=>Dh[Rt(n)?"rome":"vale"][e][xi.indexOf(t)];function dt(n,e){return n?.upgrades?.[e]??0}function Wi(n,e){return rn[e].cost[dt(n,e)]}function fo(n,e,t="blue"){if(n.result||!Object.hasOwn(rn,e))return"Unavailable";const i=t==="blue"?n:n.ai,r=n.sites[t==="blue"?0:1],s=Wi(i,e);if(s===void 0)return"Already at maximum rank";if(e==="Repair"){if(r.hp>=r.maxHp)return Rt(i)?"Your Forum is at full health":"Your keep is at full health";if(i.repairReady>n.time)return"Repairs available in "+Math.ceil(i.repairReady-n.time)+"s"}if(i.gold<s)return"More gold needed";if(i.gold-=s,e==="Repair")r.hp=Math.min(r.maxHp,r.hp+900),i.repairReady=n.time+45;else if(i.upgrades??={},i.upgrades[e]=dt(i,e)+1,e==="Helm")for(const o of cs(n,t))o.maxHp+=20,o.hp+=20;At(n,"upgrade",r,r,{improvement:e})}const jn={Guard:"Protector",Ranger:"Marksman",Knight:"Cavalry",Cleric:"Healer"},Nh=3,wo=4,ud=12,Fh=7;function Ao(n,e){if(!(e.kind!=="Ranger"&&e.kind!=="Cleric"))return n.units.find(t=>t.team===e.team&&t.kind==="Guard"&&t.hp>0&&(t.x-e.x)**2+(t.z-e.z)**2<=9)}function kh(n,e,t,i=Ao(n,t)){if(e.team==="neutral"&&Yt(e))return e.kind==="Tower"?2:4;const r=e.team==="blue"?n:n.ai,s=t.team==="blue"?n:n.ai,o=Ke[e.kind],a=Ke[t.kind];if(!o.damage)return 0;const l=o.damage+(o.speed?2*dt(r,"Drill"):5*(e.rank??0))+(a.speed?e.bonus??0:0);let c=a.armor+(a.speed?dt(s,"Armor"):0);return i&&(c+=Nh),a.speed&&o.range>3&&(c+=2*dt(s,"Shield"),dd(n,t)&&(c+=2)),Math.max(1,l-c)}function dd(n,e){return e.kind==="Guard"&&Rt(ni(n,e.team))&&n.units.some(t=>t.id!==e.id&&t.team===e.team&&t.kind==="Guard"&&t.hp>0&&(t.x-e.x)**2+(t.z-e.z)**2<=9)}const Hl=n=>Ke.Cleric.heal+4*dt(n,"Drill");function br(n,e){const t=Ke[e];if(!t.speed)return t;const i=Rt(n)&&e==="Guard";return{...t,hp:t.hp+(i?20:0)+20*dt(n,"Helm"),seconds:t.seconds+(i?1:0),armor:t.armor+dt(n,"Armor"),damage:t.heal?0:t.damage+2*dt(n,"Drill"),heal:t.heal?Hl(n):0,rangedBlock:dt(n,"Shield")*2}}const Ke={Guard:{hp:150,range:1.58,damage:15,speed:2.95,seconds:5,cooldown:1,armor:1},Ranger:{hp:85,range:7.2,damage:17,speed:2.9,seconds:6,cooldown:1.3,armor:0},Knight:{hp:235,range:1.82,damage:23,speed:4.5,seconds:9,cooldown:1.1,armor:4},Cleric:{hp:100,range:6,damage:0,speed:2.9,seconds:8,cooldown:1.3,armor:0,heal:20},Keep:{hp:4600,range:11,damage:24,speed:0,seconds:0,cooldown:1,armor:2},Bastion:{hp:880,range:10,damage:20,speed:0,seconds:12,cooldown:1,armor:2},Mill:{hp:560,range:0,damage:0,speed:0,seconds:15,armor:0},Barracks:{hp:750,range:0,damage:0,speed:0,seconds:14,armor:1},Plot:{hp:1,range:0,damage:0,speed:0,seconds:0,armor:0},Tower:{hp:1,range:0,damage:0,speed:0,seconds:0,armor:0},Fortress:{hp:1,range:9.5,damage:17,speed:0,seconds:0,cooldown:1.25,armor:0}},Ht=(n,e,t)=>Math.max(e,Math.min(t,n)),We=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),cs=(n,e)=>n.units.filter(t=>t.team===e);function vi(n,e="blue"){let t=2;for(const i of n.sites)i.team!==e||i.left||(i.kind==="Mill"&&(t+=2+(i.rank??0)),Yt(i)&&(t+=i.kind==="Fortress"?4:2));return t}const hd={Keep:{cost:[190,330],hp:650,vale:["Crown Hall","High Castle"],rome:["Praetorium","Imperial Palace"]},Mill:{cost:[140,240],hp:180,vale:["Gristmill","Royal Mill"],rome:["Horrea","Annona"]},Barracks:{cost:[130,225],hp:240,vale:["Knight Hall","Royal Academy"],rome:["Legion Camp","Praetorian Camp"]},Bastion:{cost:[125,220],hp:300,vale:["Gatehouse","Star Bastion"],rome:["Castellum","Eagle Fort"]}};function Ba(n,e){return hd[e.kind]?.[Rt(n)?"rome":"vale"][e.rank-1]??nt(n,e.kind)}function us(n,e){const t=hd[e?.kind],i=e?.rank??0;if(!t||e.left||!e.hp||i>=2)return null;const r={Keep:"+4 army · +5 attack",Mill:"+1 gold / s",Barracks:(i?"54%":"42%")+" less training time",Bastion:"+5 attack · +1 range"}[e.kind];return{name:t[Rt(ni(n,e.team))?"rome":"vale"][i],cost:t.cost[i],hp:t.hp,effect:r+" · +"+t.hp+" HP"}}function fd(n,e,t){const i=n.sites.find(o=>o.id===t);if(n.result||!["blue","red"].includes(e)||i?.team!==e)return"Choose your own building";const r=us(n,i);if(!r)return i.left?"Finish construction first":"No further upgrades";const s=ni(n,e);if(s.gold<r.cost)return"More gold needed";s.gold-=r.cost,i.rank=(i.rank??0)+1,i.hp+=r.hp,i.maxHp+=r.hp,At(n,"improve",i)}const Gl=n=>Ke[n.kind].range+(n.kind==="Bastion"?n.rank??0:0);function pd(n,e="blue"){let t;for(const i of n.sites)i.team===e&&i.kind==="Barracks"&&!i.left&&(!t||(i.rank??0)>(t.rank??0))&&(t=i);return t}const md=n=>n?[.7,.58,.46][n.rank??0]:1;function At(n,e,t,i=t,r={}){n.events.push({type:e,team:t.team,x:t.x,z:t.z,tx:i.x,tz:i.z,id:t.id,targetId:i.id,kind:t.kind,...r})}function vn(n,e,t,i,r){const{hp:s,speed:o}=br(ni(n,e),t),a={id:n.next++,team:e,kind:t,x:i,z:r,hp:s,maxHp:s,moving:!1,angle:0,cooldown:0};return o?(Object.assign(a,{angle:e==="blue"?1.95:-1.2,mode:"advance",goal:null,focus:null,target:null,windup:null,path:null}),n.units.push(a)):(Object.assign(a,{capture:0,left:0,total:0,generation:0,rank:0}),n.sites.push(a)),a}function za(n,e,t="blue",i=null){if(n.result||!Object.hasOwn(Ke,e)||!Ke[e].speed)return"Unavailable";const r=t==="blue"?n:n.ai,s=pd(n,t);if(!s&&(e==="Knight"||e==="Cleric"))return Rt(r)?"Build a castrum first":"Build a barracks first";const o=i!=null?n.sites.find(l=>l.id===i):!n.chapter&&s?s:n.sites[t==="blue"?0:1];if(!hi(o)||o.team!==t)return"Choose a completed training building";if(cs(n,t).length+r.queue.length>=Mr(n,t))return"Army at capacity";if(r.gold<Ot[e])return"More gold needed";const a=br(r,e).seconds*md(o.kind==="Barracks"?o:null);r.gold-=Ot[e],r.queue.push({kind:e,left:a,total:a,sourceId:o.id,generation:o.generation})}function Oh(n,e){if(n.result||!Number.isInteger(e)||!n.queue[e])return"No training at that position";const[t]=n.queue.splice(e,1);n.gold+=Ot[t.kind]}function Vl(n,e,t,i="blue"){const r=n.sites.find(l=>l.id===e);if(n.result||!["Mill","Bastion","Barracks"].includes(t))return"Unavailable";if(!r||r.team!==i||r.kind!=="Plot")return"Choose an empty plot at home";const s=i==="blue"?n:n.ai;if(s.gold<Ot[t])return"More gold needed";s.gold-=Ot[t];const{seconds:o,hp:a}=Ke[t];Object.assign(r,{kind:t,hp:a,maxHp:a,left:o,total:o,rank:0,route:null}),r.generation++}function gd(n,e,t,i){const r=Math.min(i,t.maxHp-t.hp);r<=0||(t.hp+=r,e.team==="blue"&&e.kind==="Cleric"&&(n.stats.healing=(n.stats.healing??0)+r),At(n,"heal",e,t,{amount:r}))}function _d(n,e,t,i="blue"){const r=lt[n.map];if(n.result||!Number.isFinite(e+t)||Math.abs(e)>(r.width??80)/2||Math.abs(t)>(r.depth??52)/2)return"Choose a point on the battlefield";const s=i==="blue"?n:n.ai;if(s.power>0)return"Healing is recharging";const o={x:e,z:t,team:i,id:0,kind:"Power"},a=n.units.filter(l=>l.team===i&&l.hp<l.maxHp&&We(l,o)<=os);if(!a.length)return"Target wounded allies";s.power=Ph,At(n,"cast",o);for(const l of a)gd(n,o,l,ho)}function ds(n,e){return e?.route??n.route??(n.rally?[n.rally]:[])}function Ho(n,e,t,i=!1){const r=e==null?null:n.sites.find(l=>l.id===e);if(n.result||e!=null&&(!hi(r)||r.team!=="blue"))return"Choose your keep or barracks";const s=r||n;if(!t){s.route=null,r||(n.rally=null);return}const o=i?[...ds(n,r)]:[];if(o.length>=9)return"Route full · Nine stops maximum";if(!Number.isFinite(t.x+t.z))return"Choose a destination";const a=n.sites.find(l=>Yt(l)&&We(l,t)<1.5);o.push(a?{x:a.x,z:a.z,captureId:a.id}:Vi(n,t.x,t.z)),s.route=o,r||(n.rally=o[0])}function Ec(n,e,t,i,r=null,s="advance",o=!1){(s==="hold"||s==="stop")&&(t=i=0),!(n.result||!Number.isFinite(t+i))&&Dr(n,n.units.filter(a=>a.team==="blue"&&e.includes(a.id)),t,i,r,s,o)}function Dr(n,e,t,i,r=null,s="advance",o=!1){if(!e.length)return;const a=e.length,l=Math.ceil(Math.sqrt(a*1.4)),c=Math.ceil(a/l),u=t-e.reduce((x,T)=>x+T.x,0)/a,d=i-e.reduce((x,T)=>x+T.z,0)/a,h=Math.hypot(u,d),p=h?u/h:1,_=h?d/h:0,v=x=>x.z*p-x.x*_,m=x=>Ke[x.kind].range>3?1:0,f=s==="advance"?n.sites.find(x=>Yt(x)&&Math.hypot(x.x-t,x.z-i)<1.5):null;e.sort((x,T)=>m(x)-m(T)||v(x)-v(T));const y=r&&n.units.find(x=>x.id===r&&x.team===e[0].team&&x.kind!=="Cleric"),g=e.filter(x=>x.kind!=="Cleric").map(x=>x.id);e.forEach((x,T)=>{const w=Math.floor(T/l),E=(T%l-(Math.min(l,a-w*l)-1)/2)*1.38,R=((c-1)/2-w)*1.48,b=s==="hold"||s==="stop",S=x.kind==="Cleric"&&s==="advance",U={goal:b?null:Vi(n,t+p*R-_*E,i+_*R+p*E),focus:b||s==="move"||S||y||f?null:r,escort:S&&y?y.id:null,company:S&&g.length?g:null,mode:s==="stop"?"advance":s,captureId:f?.id??null,waypoint:b?null:{x:t,z:i}};if(U.escort&&(U.goal=null),o&&!b&&(x.goal||x.focus||x.captureId||x.orders?.length)){x.orders??=[],x.orders.length<8&&x.orders.push(U);return}Object.assign(x,U),x.orders=[],x.path=null,x.target=null,x.moving=!1,(s!=="advance"||r&&x.windup?.id!==r)&&(x.windup=null)})}const Ro=[{at:8,line:["Guard","Ranger","Guard","Ranger"]},{at:31,line:["Knight","Guard","Guard","Ranger","Ranger","Cleric"]},{at:54,line:["Knight","Knight","Guard","Guard","Guard","Ranger","Ranger","Cleric"]}];function Bh(n,e){if(e.tutorial){n.practice={tutorial:!0,civ:n.civ},n.units=n.units.filter(o=>o.team==="blue");const r=n.sites.find(o=>o.kind==="Fortress");Object.assign(r,{team:"red",capture:-1});for(const o of n.sites)o.fortId===r.id&&(o.team=r.team);const s=n.units[1];vn(n,"blue","Cleric",s.x-4.5,s.z+3);return}n.practice={civ:n.civ,upgrades:{...e.upgrades}},n.upgrades={...e.upgrades},n.units=[];const t=n.sites.find(r=>r.kind==="Plot"&&r.team==="blue");Vl(n,t.id,"Barracks"),t.left=t.total=0,n.gold=1800;const i=[["Guard",-18,4],["Guard",-18,6],["Guard",-18,8],["Ranger",-20,5],["Ranger",-20,7],["Knight",-19,1.8],["Knight",-19,10.2],["Cleric",-22,6]];for(const[r,s,o]of i){const a=vn(n,"blue",r,s,o);a.angle=.65}n.units[1].hp-=55,n.nextRaid=Ro[0].at}function zh(n){if(n.practice.tutorial)return"Tutorial · No time limit · Your battle save is safe";const e=Ro[n.wave];return e?"Wave "+(n.wave+1)+" / 3 · Arrives in "+Math.ceil(e.at-n.time)+"s":"Final wave · Hold "+Math.ceil(90-n.time)+"s"}function Hh(n){if(n.practice.tutorial)return;Math.abs(n.time-90)<1e-8&&(n.time=90);const e=Ro[n.wave];if(!e||n.time+1e-8<e.at)return;const t=e.line.map((i,r)=>{const s=Vi(n,-5+Math.floor(r/5)*1.6,2+r%5*1.72),o=vn(n,"red",i,s.x,s.z);return At(n,"spawn",o),o});Dr(n,t,n.sites[0].x,n.sites[0].z),n.wave++,At(n,"raid",t[0],n.sites[0],{count:t.length})}function Gh(n){return n.practice.tutorial?!1:n.time>=90-1e-8||n.wave===Ro.length&&!n.units.some(e=>e.team==="red"&&Ke[e.kind].damage>0)}const ne=n=>document.querySelector(n),Ft=n=>[...document.querySelectorAll(n)],Zr=n=>[Math.floor(n/60),Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":"),Rn=n=>n.units.filter(e=>e.team==="blue"),pr={blue:"#70caff",red:"#ff6d56",neutral:"#ffdda0"},nn={get(n,e){try{return JSON.parse(localStorage.getItem("ironbound.3."+n))??e}catch{return e}},put(n,e){try{return localStorage.setItem("ironbound.3."+n,JSON.stringify(e)),!0}catch{return!1}},remove(n){try{localStorage.removeItem("ironbound.3."+n)}catch{}}},Vh={Guard:"Protects marksmen and healers within 3 metres, reducing each hit by 3.",Ranger:"Every third shot at the same troop deals 7 extra damage. Keep behind protectors.",Knight:"After riding 4 metres, the next hit on a troop deals 12 extra damage. Charge fades when idle.",Cleric:"Heals wounded allies within 6 metres and never attacks. Select healers and right-click an ally to follow.",Mill:"Adds 2 gold per second once built.",Barracks:"Unlocks knights and clerics. Its own queue takes 30% less time than the Keep.",Bastion:"Automatically attacks enemies within 10 metres.",Plot:"Build a mill, barracks or bastion here.",Fortress:"Capture for 4 gold per second and a defensive garrison.",Tower:"Stand within the circle to capture. Each tower adds 2 gold per second.",Keep:"Defends the realm and produces 2 gold per second."},Wh={Guard:"Within 3 metres, protects marksmen and healers for 3 per hit. Paired legionaries block 2 extra ranged damage.",Barracks:"Unlocks equites and augurs. Its own queue takes 30% less time than the Forum.",Plot:"Build a granary, castrum or fort here.",Keep:"The Forum defends your city and produces 2 gold per second."},$n=(n,e)=>Rt(n)&&Wh[e]||Vh[e],io=["Mill","Barracks","Bastion"],Oi=["Guard","Ranger","Knight","Cleric"],Go=["easy","normal","hard"],Rs=n=>n[0].toUpperCase()+n.slice(1);function mt(n,e=!1,t=3400){const i=document.createElement("div"),r=ne("#alerts");if(r.lastElementChild?.textContent!==n){for(e&&(i.className="warn"),i.textContent=n,r.append(i);r.childElementCount>3;)r.firstChild.remove();setTimeout(()=>i.remove(),t)}}const Xh={Keep:16,Tower:14,Fortress:17,Bastion:13,Mill:7,Barracks:7,Plot:0,Guard:12,Ranger:14,Knight:16,Cleric:13};function Wl(n){return n.hp>0&&!n.left?Xh[n.kind]??0:0}function xd(n,e,t,i){if(!n.fog)return!0;const r=s=>{if(s.team!==e)return!1;const o=Wl(s);return o>0&&(t-s.x)**2+(i-s.z)**2<=o*o};return n.sites.some(r)||n.units.some(r)}function Sn(n,e,t){return t.kind==="Plot"&&t.team==="neutral"?!1:!n.fog||t.team===e||t.kind==="Keep"||t.kind==="Tower"||t.kind==="Fortress"||xd(n,e,t.x,t.z)}function qh(n,e){const{game:t,view:i}=n,r=matchMedia("(pointer: coarse)").matches,s=r?"Tap":"Click",o=r?"Tap":"Right-click",a=N=>nt(t,N),l=t.units[1],c=t.units[4],u=t.units.find(N=>N.kind==="Cleric"),d=t.sites.find(N=>N.kind==="Tower"),h=t.sites.find(N=>N.kind==="Fortress"),p=t.sites.find(N=>N.fortId===h.id),_=t.sites.find(N=>N.team==="blue"&&N.kind==="Plot"&&N.x>l.x),v=t.sites[0],m=t.sites[1],[f,y]=t.sites.filter(N=>N.kind==="Plot"&&N.team==="blue"&&N!==_),g=N=>n.ids.includes(N.id),x=N=>n.ids.length===1&&g(N),T=()=>n.ids.length===t.units.length,w={x:l.x+5,z:l.z},E={x:l.x+8,z:l.z-3},R={x:d.x-4,z:d.z+7},b={x:_.x+5,z:_.z},S=N=>l.waypoint&&We(l.waypoint,N)<1.6,U=N=>ne("#squad-panel").hidden?"#squads":N,k=N=>ne("#squad-panel").hidden?"Tap Groups (three people).":N,F=N=>({title:"Select all",text:N,button:"#all",key:"KeyF",done:T}),q=(N,W)=>({title:"Upgrade "+W+" of 2",text:()=>{const O=us(t,N);return`${s} Upgrade for ${O.name} · ${O.cost} gold. ${O.effect}.`},button:"#improve",done:()=>N.rank===W}),B=(N,W)=>({title:"Claim the "+a(N.kind),target:N,text:W,rate:3,done:()=>N.team==="blue"});let G,ee,I=-1,z,Y=[];const ae=[{title:"Explore",target:l,text:(r?"Drag the field to pan.":"Pan with WASD or middle-drag.")+" Take your time. Practice keeps your save safe.",done:()=>We(i.cam,G)>.7},{title:"Zoom",text:r?"Pinch or tap + to zoom. Use − to see more terrain.":"Scroll the wheel over the field or press + or − to zoom.",button:r?"#closer":null,done:()=>Math.abs(i.cam.span-G.span)>.3},{title:"Your first gold",pick:f,text:`Protect your ${a("Keep")} and destroy the red headquarters. Start with 200 gold and +2/s. ${s} the marked plot to open Build.`,done:()=>n.plot===f.id},{title:"Build for income",button:"#Mill",text:`Choose ${a("Mill")} for ${Ot.Mill} gold. It earns +2/s once complete. Each upgrade adds another +1/s.`,done:()=>f.kind==="Mill"},{title:"Watch your treasury",target:f,rate:3,text:()=>`${Math.floor(t.gold)} gold · +${vi(t)}/s. Workers finish in ${Math.ceil(f.left)}s. Your income will double when this building opens.`,done:()=>!f.left},{title:"Choose a producer",pick:v,text:()=>`Now earning +${vi(t)}/s. ${s} the ${a("Keep")} to open Recruit. It trains troops and fires at nearby enemies.`,done:()=>n.estate===v.id},{title:"Recruit",button:"#Guard",text:`Choose ${a("Guard")} for ${Ot.Guard} gold. Each recruit reserves one army slot. The card shows training time at this building.`,done:()=>t.queue.length},{title:"First reinforcement",target:v,rate:1.5,text:"Watch the countdown. Each building trains one troop at a time. In battle, select a queued portrait to cancel and refund it.",done:()=>t.stats.trained===1},{title:a("Guard"),enter:()=>{e.choose([]),ne("#commands").classList.remove("expanded")},pick:l,text:`${s} the marked ${a("Guard")}. ${$n(t,"Guard")}`,done:()=>x(l)},{title:"Mixed selection",pick:c,box:!0,button:()=>r&&!n.intent?U("#add-unit"):null,text:()=>r&&!n.intent?k("Choose Add a troop to extend your selection."):(r?"Tap":"Drag a box around two troops or Shift-click")+" the "+a("Ranger")+". "+$n(t,"Ranger"),done:()=>n.ids.length>=2},{title:"Select by class",pick:l,byClass:!0,enter:()=>e.choose([]),text:`${r?"Double-tap":"Double-click"} the marked ${a("Guard")} to select every ${a("Guard")} on the map.`,done:()=>t.units.filter(N=>N.kind==="Guard").every(g)},{title:"Save a group",button:()=>U("#assign1"),key:"Digit1",ctrl:!0,text:()=>ne("#squad-panel").hidden?r?"Tap Groups (three people) to save a selection.":"Click Groups or press Ctrl + 1 to save this squad. Numbers 1–5 each remember a selection.":"Choose 1 beside Save. Each number remembers a different squad.",done:()=>n.groups[1]?.length},F(`${s} the selection count${r?"":" or press F"} to select your entire army. Your group stays saved.`),{title:"Recall group 1",key:"Digit1",button:()=>r?U("#recall1"):"#groups button",text:()=>r?k("Tap 1 beside Recall to select just your saved squad."):"Click group 1 or press 1 to recall it. Press twice to center the camera.",done:()=>n.ids.length===n.groups[1].length},{title:a("Cleric"),pick:u,text:`${s} the ${a("Cleric")}. This healer tends nearby allies within ${Ke.Cleric.range} metres and never attacks.`,done:()=>x(u)},{title:"Escort",order:l,text:`${o} the ${a("Guard")} to follow and heal that ally. A new order ends the escort.`,done:()=>u.escort===l.id},F(`${s} Select all to march together. A mixed squad keeps healers behind the front line.`),{title:"Advance",order:w,text:`${o} the gold circle. Advancing troops engage enemies and uncover fog as they travel.`,done:()=>S(w)},{title:"Scout through fog",target:w,rate:2,text:"Fog of war starts on in new skirmishes. Scout to reveal enemies. Flags and headquarters stay visible.",done:()=>t.time-ee>1.4},{title:"Move",intent:"move",order:E,key:"KeyM",text:`${s} Move, then ${s.toLowerCase()} the circle to ignore combat and healing on the way.`,done:()=>l.mode==="move"},{title:"Hold",target:l,button:"[data-action=hold]",key:"KeyH",text:`${s} Hold to stop and fight in place. Use Hold again to clear the stance.`,done:()=>l.mode==="hold"},{title:"Heal",order:l,intent:"heal",key:"KeyC",enter:()=>{l.hp-=ho},text:`A practice wound! ${s} Heal, then the injured ${a("Guard")}. Restore up to ${ho} HP within ${os} metres.`,done:()=>t.power>0&&l.hp===l.maxHp},{title:"Plan a route",order:R,intent:"route",text:`${s} Route, then the circle for your first stop. ${r?"Tap more stops to extend it.":"Shift + right-click also adds stops."}`,done:()=>S(R)},{title:"Add a waypoint",order:d,intent:"route",text:`${s} the ${a("Tower")} to queue a capture after the first stop. Troops wait for the flag before moving on.`,done:()=>l.orders?.some(N=>N.captureId===d.id)},{title:"Finish the route",button:"#intent",text:`${s} Done to leave Route mode. You can queue eight extra waypoints.`,done:()=>!n.intent},B(d,"Neutral flags fire lightly at troops inside the ring. Send three to capture fastest. Each captured flag here pays +2 gold/s."),{title:"Recapture",order:h,text:`${o} the red ${a("Fortress")}. Its garrison fires until you turn the flag neutral. Stay to claim it.`,done:()=>l.captureId===h.id},B(h,$n(t,"Fortress")+" Either side can take it back by holding the ring."),{title:"Castle plots",enter:()=>{t.gold+=2e3},pick:p,text:`Practice grant +2,000 gold. ${s} a marked castle plot. All four buildings are lost if the flag turns neutral.`,done:()=>n.plot===p.id},{title:"Defense or income",button:"#Bastion, #Mill",text:`Choose a ${a("Bastion")} to guard ${Ke.Bastion.range} metres or a ${a("Mill")} for 2 gold/s. Save another plot for training.`,done:()=>p.kind!=="Plot"},{title:"Castle works",target:p,rate:3,text:()=>`Your ${a(p.kind)} takes ${Ke[p.kind].seconds} seconds to build. Both upgrades improve its ${p.kind==="Mill"?"income":"attack and range"} and health.`,done:()=>!p.left},{title:"Home plots",pick:_,text:()=>`Income is now ${vi(t)} gold/s. ${s} the marked plot. ${a("Mill")} adds gold. ${a("Bastion")} defends a road.`,done:()=>n.plot===_.id},{title:a("Barracks"),button:"#Barracks",text:`Choose ${a("Barracks")} for ${Ot.Barracks} gold. ${$n(t,"Barracks")}`,done:()=>_.kind==="Barracks"},{title:"Construction",target:_,rate:3,text:"Watch the scaffolding. A building must finish before you can use or upgrade it.",done:()=>!_.left},{title:"Inspect",pick:_,text:`${s} your new ${a("Barracks")}. Every home building has two upgrades, including your ${a("Keep")}.`,done:()=>n.estate===_.id},q(_,1),q(_,2),{title:"Reinforcements",order:b,intent:"dispatch",text:`${s} Set route, then the circle. Each training building can override the army’s Rally point.`,done:()=>_.route?.length},{title:"Rally at a flag",order:d,intent:"dispatch",text:`${s} your blue ${a("Tower")} to add it. New recruits copy this route when they depart.`,done:()=>_.route?.length===2},{title:"Save the route",button:"#plan-rally",text:`${s} Done on the building panel. Clear removes its route and restores the default.`,done:()=>!n.intent},{title:"Train cavalry",button:"#Knight",text:`Recruit a ${a("Knight")} for ${Ot.Knight} gold. This upgraded building takes 54% less time than headquarters. Army limit: ${Mr(t)}.`,done:()=>t.queue.length},{title:"Cavalry",target:b,rate:2,text:`Your ${a("Knight")} scouts ${Wl({kind:"Knight",hp:1})} metres and charges for +${ud} damage after riding ${wo} metres.`,done:()=>t.stats.trained&&t.time-ee>5.5},{title:"Expand production",pick:y,text:`${s} this plot. A second ${a("Barracks")} adds a separate queue. Speed bonuses never stack.`,done:()=>n.plot===y.id},{title:"Second training site",button:"#Barracks",text:`Choose ${a("Barracks")}. The first building keeps both upgrades. This one starts at base speed.`,done:()=>y.kind==="Barracks"},{title:"Local upgrades",target:y,rate:3,text:"Training takes 30% less time here than at headquarters. Upgrade once for 42% less or twice for 54% less.",done:()=>!y.left},{title:"Select the new site",pick:y,text:`${s} your second ${a("Barracks")}. Its recruits will leave from here and follow its own route.`,done:()=>n.estate===y.id},{title:"Group production",button:"#batch",text:"Choose All ×2 to select both training buildings. Choose Single later to set individual routes or upgrades.",done:()=>n.batch},{title:"Order a pair",button:"#Ranger",text:`Choose ${a("Ranger")}. For ${2*Ot.Ranger} gold you get one at each building. They train at the same time.`,done:()=>t.queue.length===2},{title:"Army limit",pick:v,text:`${s} your ${a("Keep")}. Each upgrade adds four troop slots and strengthens its defenses.`,done:()=>n.estate===v.id},q(v,1),{title:"Three queues",button:"#Guard",text:`Recruit another ${a("Guard")} here. The ${a("Keep")} can train alongside both other buildings.`,done:()=>t.queue.length===3},{title:"Compare timers",target:v,rate:1,text:()=>`${t.queue.length} still training. Watch the three timers. The upgraded building finishes first. Headquarters uses full training time.`,done:()=>!t.queue.length},{title:"Field equipment",button:"#forge",key:"KeyG",enter:()=>{v.hp-=500},text:()=>`Your army can now reach ${Mr(t)}. Open Forge for repairs and equipment that lasts this battle.`,done:()=>n.tab==="forge"},{title:"Repairs",button:"#Repair",text:`Practice damage to your ${a("Keep")}! Choose Repair for ${Wi(t,"Repair")} gold. ${rn.Repair.effect} at most.`,done:()=>v.hp===v.maxHp},{title:"Equip the army",button:"#Drill",text:`Buy ${rn.Drill.title} rank I for ${Wi(t,"Drill")} gold. ${rn.Drill.description}`,done:()=>dt(t,"Drill")===1},{title:"Armory",button:"#inspect",key:"KeyI",text:"Open Armory, buy Weapons II, then return to battle. Each slot has two ranks for current and future troops.",done:()=>dt(t,"Drill")===2},{...F(`Your gear applies to current and future troops. ${s} Select all to unite the garrison and your new recruits.`),enter:()=>{e.choose([]),ne("#commands").classList.remove("expanded")}},{title:"Win the skirmish",order:m,enter:()=>{m.hp=500},text:`${o} the red headquarters to focus your attack. It starts damaged for practice. Destroy it to win.`,done:()=>t.units.some(N=>N.focus===m.id)},{title:"Final siege",target:m,rate:4,text:()=>`Enemy headquarters · ${Math.ceil(m.hp)} HP. Your troops are marching in. Keep sending reinforcements in a full match.`,done:()=>t.result==="victory"}],ve={rate:0,get target(){return z.pick||z.order||z.target},get box(){return z.box},get byClass(){return z.byClass},get pointOrder(){return!!z.order},pick(N,W){return!!N&&z.pick===N&&!!z.box==!!W},order(N,W,O,le,re){const me=z.order;return!me||le||re&&z.intent!=="route"||(z.intent??null)!==n.intent?!1:me.kind?O===me:!O&&We({x:N,z:W},me)<1.6},key(N){return N.code==="Escape"?(N.preventDefault(),n.menu.pause(),!1):N.code===z.key&&!!z.ctrl===N.ctrlKey?!0:!N.ctrlKey&&/^(Key[WASDP]|Arrow\w+|Equal|Minus|Space)$/.test(N.code)},update(){if(z.done()){if(I===ae.length-1)return n.menu.graduate();pe()}Z()},close(){Y.forEach(N=>N.classList.remove("lesson-target")),ne("#lesson").hidden=!0,ne("#hud").classList.remove("teaching"),ne("#locate").onclick=null,n.lesson=null}};function ye(){const N=ve.target;if(!N)return;const W=innerWidth<innerHeight?22:16;Object.assign(i.cam,{x:N.x,z:N.z,span:z.rate?W*1.4:W}),i.adjust()}function pe(){z=ae[++I],ve.rate=z.rate??0,ee=t.time,z.enter?.(),e.update(),ye(),G={...i.cam},ne("#lesson-name").textContent=I+1+" · "+z.title,ne("#progress").value=I+1,ne("#locate").hidden=!ve.target}function Z(){const N=typeof z.text=="function"?z.text():z.text;ne("#instruction").textContent!==N&&(ne("#instruction").textContent=N);let W=typeof z.button=="function"?z.button():z.button;z.intent&&!n.intent&&(W=z.intent==="dispatch"?"#plan-rally":"[data-action="+z.intent+"]");const O=W?Ft(W):[];(Y.length!==O.length||Y.some((le,re)=>le!==O[re]))&&(Y.forEach(le=>le.classList.remove("lesson-target")),Y=O,O.forEach(le=>le.classList.add("lesson-target")))}return ne("#hud").classList.add("teaching"),ne("#lesson").hidden=!1,ne("#progress").max=ae.length,ne("#locate").onclick=ye,pe(),Z(),ve}const Ha={easy:{first:100,interval:71,think:3,patrol:40,minRaid:5,builds:["Bastion","Mill","Barracks"]},normal:{first:78,interval:55,think:1.5,patrol:28,minRaid:6,builds:["Mill","Barracks","Bastion"]},hard:{first:62,interval:43,think:.8,patrol:19,minRaid:6,builds:["Mill","Barracks","Mill"]}};function Kh(n,e,t,i,r,s){const o=n.ai,a=n.sites.filter(f=>f.team==="red"&&["Plot","Barracks","Bastion","Mill"].includes(f.kind)),l=a.filter(f=>f.kind==="Plot").sort((f,y)=>f.x-y.x),c=e.builds.slice();if(!n.chapter&&a.length>3){n.difficulty==="hard"?c.push("Bastion","Bastion"):c.push("Mill","Bastion");const f=new Set(a.map(y=>y.fortId).filter(Boolean));for(let y=0;y<f.size;y++)c.push("Bastion","Mill");l.sort((y,g)=>We(y,n.sites[0])-We(g,n.sites[0]))}for(const f of a){const y=c.indexOf(f.kind);y>=0&&c.splice(y,1)}const u=a.some(f=>f.kind==="Barracks"&&!f.left),d=c[0],h=i.length>r.filter(f=>We(f,t)<15).length,p=!n.chapter&&r.filter(f=>f.kind!=="Cleric").length<3;if(d&&l.length&&!h&&!p&&(o.recruits>=2||l.length===a.length)&&(!i.length||d==="Bastion")){const f=d==="Bastion"?l[0]:l.at(-1);if(Vl(n,f.id,d,"red"))return;o.recruits=0}if(n.difficulty!=="easy"&&n.time>80&&(t.hp<=t.maxHp-900&&o.gold>=180&&fo(n,"Repair","red"),r.length>=10&&n.time>=(o.forgeAt??0))){const g=(s.filter(w=>w.kind==="Ranger").length>s.length*.4?["Shield","Drill","Helm","Armor"]:["Drill","Armor","Helm","Shield"]).sort((w,E)=>dt(o,w)-dt(o,E))[0],x=Wi(o,g),T=!n.chapter&&!i.length&&!d&&vi(n,"red")>=6;if(x&&T&&o.gold<x+45)return;x&&o.gold>=(T?x+45:Math.max(245,x+45))&&(fo(n,g,"red"),n.chapter||(o.forgeAt=n.time+(n.difficulty==="hard"?29:42)))}if(!n.chapter&&!i.length&&!d&&jh(n,t,r,a)||o.queue.length||n.difficulty==="easy"&&r.length>=15)return;const v=f=>r.filter(y=>y.kind===f).length;let m=v("Guard")+v("Knight")>v("Ranger")*1.65?"Ranger":"Guard";u&&!h&&!p&&(v("Cleric")<Math.floor((r.length+1)/6)?m="Cleric":v("Knight")<r.length*(s.filter(f=>f.kind==="Ranger").length>=4?.38:.23)&&(m="Knight")),p&&(m="Guard"),za(n,m,"red")||o.recruits++}function jh(n,e,t,i){const r=n.ai;if(t.length<8||n.time<(r.investAt??75))return!1;const s=t.length+r.queue.length>=Mr(n,"red")-3,o=vi(n,"red")<9,a=s?["Keep","Barracks","Mill","Bastion"]:o?["Mill","Barracks","Bastion","Keep"]:["Barracks","Mill","Bastion","Keep"],l=[e,...i].filter(p=>us(n,p)),c=p=>a.indexOf(p.kind)+(p.kind==="Keep"&&s?0:4*(p.rank??0)),u=l.sort((p,_)=>c(p)-c(_))[0];if(!u)return!1;const d=us(n,u).cost,h=s?0:60;return r.gold<d+h?(s||t.length>=12)&&d+h-r.gold<=vi(n,"red")*14:(fd(n,"red",u.id)||(r.investAt=n.time+(n.difficulty==="hard"?29:45)),!1)}function hr(n,e,t,i){for(const r of e)r.role=i,r.objective=t.id;Dr(n,e,t.x,t.z)}const wc=n=>n.kind==="Guard"||n.kind==="Knight";function Ga(n,e,t){const i=n.slice().sort((o,a)=>We(o,e)-We(a,e)),r=[];function s(o){const a=i.findIndex(o);a>=0&&r.length<t&&r.push(...i.splice(a,1))}s(wc),s(o=>o.kind==="Ranger"),s(wc),t>=4&&r.length&&s(o=>o.kind==="Cleric");for(const o of i)r.length<t&&o.kind!=="Cleric"&&r.push(o);return r}function Yh(n,e,t,i){for(const r of e){if(r.role==="return"){(!r.goal||We(r,i)<8)&&(r.role=null);continue}if(!["scout","raid"].includes(r.role)||We(r,i)<15||r.kind!=="Cleric"&&r.hp>r.maxHp*.32&&(r.goal||r.target))continue;const s=e.filter(l=>l.kind!=="Cleric"&&We(l,r)<10).length,o=r.hp<r.maxHp*.32&&t.filter(l=>We(r,l)<9).length>s,a=r.role==="raid"&&!r.goal&&!r.target&&We(r,n.sites[0])>11;!o&&!a&&(r.kind!=="Cleric"||s)||(r.role="return",r.objective=i.id,Dr(n,[r],i.x-5,i.z,null,"move"))}}function $h(n,e,t,i,r,s,o){const a=n.sites.filter(h=>h.kind==="Fortress");for(const h of a){if(h.team!=="red")continue;const p=i.filter(m=>We(m,h)<9);if(!p.length||t.length<5)continue;const _=e.filter(m=>m.role==="relief"&&m.objective===h.id),v=p.length+1-_.length;if(!(v<=0))return hr(n,Ga(t,h,Math.min(v,t.length-2)),h,"relief"),!0}const l=n.ai;if(n.time<l.nextScout||t.length<5)return!1;const c=[];for(const h of r){if(e.some(y=>y.role==="scout"&&y.objective===h.id))continue;const p=h.kind==="Fortress",_=i.filter(y=>We(y,h)<9).length,v=p?h.team==="blue"?6:4:3,m=Math.max(v,_+2);if(m>t.length-1)continue;const f=We(s,h)+_*6-(p?33:0)-(h.team==="blue"?6:0);c.push({site:h,size:m,score:f})}const u=c.sort((h,p)=>h.score-p.score)[0];if(!u)return!1;const d=Ga(t,u.site,u.size);return d.length<u.size?!1:(hr(n,d,u.site,"scout"),l.nextScout=n.time+o.patrol*.65,!0)}function Zh(n,e){if(n.difficulty==="easy"||n.ai.power>0)return;let t=n.difficulty==="hard"?88:155,i;for(const r of e){if(r.hp===r.maxHp)continue;let s=0;for(const o of e)We(r,o)<=os&&(s+=Math.min(ho,o.maxHp-o.hp));s>t&&(t=s,i=r)}i&&_d(n,i.x,i.z,"red")}function Jh(n){const e=n.ai,t=Ha[n.difficulty];e.nextThink=n.time+t.think;const[i,r]=n.sites,s=cs(n,"red"),o=cs(n,"blue").filter(v=>Sn(n,"red",v)),a=o.filter(v=>We(v,r)<15),l=!n.chapter&&n.sites.some(v=>v.kind==="Fortress"),c=!n.chapter&&(l||n.difficulty==="hard"),u=n.sites.filter(v=>Yt(v)&&v.team!=="red"&&Sn(n,"red",v));Kh(n,t,r,a,s,o),Zh(n,s),c&&n.difficulty!=="easy"&&Yh(n,s,o,r);for(const v of s)(v.role==="scout"&&!u.some(m=>m.id===v.objective)||v.role==="defend"&&!a.length||v.role==="relief"&&!n.sites.some(m=>m.id===v.objective&&m.team==="red"&&o.some(f=>We(f,m)<9)))&&(v.role=null);const d=s.filter(v=>!v.role);if(a.length){const v=s.filter(g=>g.role==="defend"),m=a.sort((g,x)=>We(g,r)-We(x,r))[0],f=Math.max(0,Math.ceil(a.length*1.3)+2-v.length),y=s.filter(g=>!g.role||g.role==="scout"||c&&g.role==="relief"||g.role==="raid"&&We(g,r)<19);y.sort((g,x)=>We(g,r)-We(x,r)),hr(n,y.slice(0,f),m,"defend"),hr(n,v.filter(g=>!g.goal&&!g.target),m,"defend");return}if(n.chapter!==2&&n.time>=n.nextRaid&&d.length>=t.minRaid){const v=Math.min(d.length-(n.difficulty==="hard"?1:2),t.minRaid+2*n.wave),m=c?Ga(d,i,v):d.sort((f,y)=>f.x-y.x).slice(0,v);if(!m.length)return;hr(n,m,i,"raid"),n.wave++,n.nextRaid=n.time+t.interval,At(n,"raid",m[0],i,{count:m.length});return}if(l)return $h(n,s,d,o,u,r,t);if(n.time<e.nextScout||d.length<5||!u.length)return;const h=v=>We(r,v)+o.filter(m=>We(m,v)<7).length*4-(v.team==="blue"&&n.difficulty==="hard"?12:0),p=u.filter(v=>!s.some(m=>m.role==="scout"&&m.objective===v.id)).sort((v,m)=>h(v)-h(m))[0];if(!p)return;const _=d.sort((v,m)=>We(v,p)-We(m,p)).slice(0,n.difficulty==="hard"?4:3);hr(n,_,p,"scout"),e.nextScout=n.time+t.patrol}const Cn=[{id:1,map:"vale",difficulty:"easy",name:"The First Banner",brief:"Raise your banners over the vale. Split your company between two towers and send fresh troops to guard them.",objective:"Hold two towers together for 45 seconds or destroy the red keep.",bonus:"Win with no more than three troops lost."},{id:2,map:"ford",difficulty:"normal",name:"Stand at Ember Ford",brief:"Four waves of enemy reinforcements are marching on the bridges. Build defenses near the crossings and keep a reserve at home.",objective:"Defend your keep for four minutes or destroy the red keep.",bonus:"Win with more than half your keep’s health."},{id:3,map:"frost",difficulty:"normal",name:"The Winter Crown",brief:"A runic ward protects the red keep. Hold three towers at once to break it forever, then lead your army through the pass.",objective:"Break the ward and destroy the red keep.",bonus:"Win within six minutes."}],po=45,mr=240,hs=[{time:38,z:0,kinds:["Guard","Guard","Ranger"]},{time:87,z:-12,kinds:["Guard","Ranger","Ranger","Knight","Guard"]},{time:136,z:12,kinds:["Guard","Guard","Ranger","Knight","Knight","Ranger","Cleric"]},{time:188,z:0,kinds:["Knight","Knight","Knight","Guard","Guard","Ranger","Ranger","Ranger","Cleric","Cleric"]}];function Qh(n){n.mission={progress:0,wardBroken:!1},n.chapter===2&&(n.nextRaid=hs[0].time),n.chapter===3&&(n.sites[1].warded=!0)}const mo=n=>n.sites.filter(e=>e.kind==="Tower"&&e.team==="blue").length;function vd(n){if(n.practice)return zh(n);if(n.chapter===1)return"Hold 2 towers · "+Math.min(2,mo(n))+"/2 · "+Math.floor(n.mission.progress)+"/"+po+"s";if(n.chapter===2){const e=Math.max(0,Math.ceil(mr-n.time-1e-8));return"Defend · "+(Math.floor(e/60)+":"+String(e%60).padStart(2,"0"))+" left · Wave "+n.wave+"/"+hs.length}return n.chapter===3&&!n.mission.wardBroken?"Break the ward · "+mo(n)+"/3 towers":n.ai.civ==="rome"?"Destroy the red Forum":"Destroy the red keep"}function Ac(n){return n.result!=="victory"?!1:n.chapter===1?n.stats.lost<=3:n.chapter===2?n.sites[0].hp>n.sites[0].maxHp/2:n.chapter===3&&n.time<=360+1e-8}function ef(n,e){const t=cs(n,"red"),i=cd-t.length-n.ai.queue.length,r=t.filter(s=>s.role!=="reinforcement").slice(0,Math.max(0,e.kinds.length-i));for(let s=0;s<Math.min(i,e.kinds.length);s++){const o=Vi(n,14+Math.floor(s/4)*1.6,e.z+(s%4-1.5)*1.45),a=vn(n,"red",e.kinds[s],o.x,o.z);At(n,"spawn",a),r.push(a)}for(const s of r)s.role="reinforcement";Dr(n,r,-7,e.z),n.wave++,n.nextRaid=hs[n.wave]?.time??mr,r.length&&At(n,"raid",r[0],n.sites[0],{count:r.length})}function tf(n,e){const t=n.mission;if(n.chapter===1)t.progress=mo(n)>=2?t.progress+e:0,t.progress>=po-1e-8&&(t.progress=po);else if(n.chapter===2){Math.abs(n.time-mr)<1e-8&&(n.time=mr),t.progress=Math.min(mr,n.time),hs[n.wave]&&n.time>=n.nextRaid-1e-8&&ef(n,hs[n.wave]);for(const i of n.units)i.role==="reinforcement"&&(!i.goal||i.x<-5)&&(i.role="raid",i.goal={x:n.sites[0].x,z:n.sites[0].z},i.path=null)}else if(n.chapter===3&&!t.wardBroken&&mo(n)>=3){t.wardBroken=!0;const i=n.sites[1];i.warded=!1,At(n,"ward",i,i,{team:"blue"})}}function nf(n){return n.chapter===1&&n.mission.progress>=po||n.chapter===2&&n.mission.progress>=mr}function rf(n="vale",e="normal",t=null,i="vale",r="vale",s=Oa){const o=Cn.find(u=>u.id===t);o&&(n=o.map,e=o.difficulty),Object.hasOwn(lt,n)||(n="vale"),Object.hasOwn(Ha,e)||(e="normal");const a=lt[n],l={map:n,civ:i==="rome"?"rome":"vale",difficulty:e,chapter:o?.id??null,fog:!o&&!!s,mission:null,time:0,next:1,gold:200,queue:[],power:0,rally:null,units:[],sites:[],result:null,events:[],shots:[],wave:0,nextRaid:Ha[e].first,stats:{kills:0,lost:0,earned:0,captures:0,trained:0},ai:{civ:r==="rome"?"rome":"vale",gold:200,queue:[],power:0,nextThink:1,nextScout:6,recruits:0}},c=["blue","red"];a.keeps.forEach(({x:u,z:d},h)=>vn(l,c[h],"Keep",u,d));for(const{x:u,z:d}of a.towers)vn(l,"neutral","Tower",u,d);for(const{x:u,z:d}of a.fortresses??[])vn(l,"neutral","Fortress",u,d);return a.plots.forEach((u,d)=>u.forEach(({x:h,z:p})=>vn(l,c[d],"Plot",h,p))),a.spawns.forEach(({x:u,z:d},h)=>{for(let p=0;p<6;p++){const _=vn(l,c[h],p<3?"Guard":"Ranger",u+(p<3?2.5:.3)*(h?-1:1),d+(p%3-1)*1.7);ld(l,_)}}),o&&Qh(l),yd(l),l}function yd(n){const e=n.sites.filter(t=>t.kind==="Fortress");lt[n.map].estates.forEach((t,i)=>{const r=e[i];if(!n.sites.some(s=>s.fortId===r.id))for(const s of t)vn(n,r.team,"Plot",s.x,s.z).fortId=r.id})}function sf(n,e){for(const t of n.sites)t.left>0&&(t.left=Math.max(0,t.left-e))<=1e-9&&(t.left=t.total=0,At(n,"build",t));for(const t of["blue","red"]){const i=t==="blue",r=i?n:n.ai,s=e*vi(n,t);r.gold+=s,i&&(n.stats.earned+=s),r.power=Math.max(0,r.power-e);const o=new Set;for(const a of[...r.queue]){const l=n.sites.find(_=>_.id===a.sourceId&&_.team===t&&hi(_)&&_.generation===a.generation)??n.sites[i?0:1];if(a.sourceId=l.id,a.generation=l.generation,o.has(l.id)||(o.add(l.id),(a.left-=e)>1e-9))continue;r.queue.splice(r.queue.indexOf(a),1);const c=i?1:-1,{x:u,z:d}=l.kind==="Keep"?lt[n.map].spawns[i?0:1]:Vi(n,l.x+c*2.6,l.z),h=vn(n,t,a.kind,u,d);i&&n.stats.trained++;const p=i?ds(n,l):[];p.length?p.forEach((_,v)=>Dr(n,[h],_.x,_.z,null,"advance",v>0)):h.goal=Vi(n,u+2.1*c,d+(h.id%5-2)*1.2),At(n,"spawn",h)}}}function of(n,e,t){let i=0;for(const s of n.units)s.hp>0&&We(e,s)<as(e)&&(i+=s.team==="blue"?1:-1);if(!i)return;e.capture=Ht(e.capture+Ht(i,-3,3)*t/(e.kind==="Fortress"?15:9),-1,1);let r=e.team;if(e.capture>=1-1e-9?(e.capture=1,r="blue"):e.capture<=-1+1e-9?(e.capture=-1,r="red"):(r==="blue"&&e.capture<=0||r==="red"&&e.capture>=0)&&(r="neutral"),e.team!==r){const s=e.team;if(e.team=r,e.kind==="Fortress")for(const o of n.sites)o.fortId===e.id&&(o.kind!=="Plot"&&Md(o),o.team=r);e.windup=e.target=null,e.cooldown=0,r==="blue"&&n.stats.captures++,At(n,"capture",e,e,{previous:s})}else if(r==="neutral"&&n.time>=(e.nextShot??0)){const s=n.units.find(a=>a.hp>0&&a.team===(i>0?"blue":"red")&&We(a,e)<as(e)),o=.2;e.nextShot=n.time+2,n.shots.push({x:e.x,z:e.z,id:e.id,kind:e.kind,team:r,targetId:s.id,generation:0,left:o}),At(n,"shot",e,s,{duration:o,bonus:0})}}function gr(n,e,t,i){const r=Ch(n,e,t),s=We(e,r);if(s<.3&&r.final||s<1e-7){t===e.goal&&r.final&&(e.goal=null,e.mode="advance");return}e.moving=!0,e.angle=Math.atan2(r.x-e.x,r.z-e.z);const o=Math.min(s,i*Ke[e.kind].speed);e.kind==="Knight"&&(e.ride=Math.min(wo,(e.ride??0)+o),e.rideTime=n.time),e.x+=Math.sin(e.angle)*o,e.z+=Math.cos(e.angle)*o}const fi=n=>n&&n.hp>0&&!n.warded&&!Yt(n)&&n.kind!=="Plot",go=(n,e)=>Gl(n)+(e.kind==="Keep"?2.8:Ke[e.kind].speed?0:1.48),Va=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z);function Wa(n,e,t){const i=Ao(n,e),r=Math.min(e.hp,kh(n,t,e,i));if(r){if(i&&(e.team==="blue"&&(n.stats.covered=(n.stats.covered??0)+1),At(n,"protect",i,e)),t.bonus&&t.team==="blue"&&Ke[e.kind].speed){const s=t.kind==="Knight"?"charges":"precision";n.stats[s]=(n.stats[s]??0)+1}t.bonus&&Ke[e.kind].speed&&At(n,t.kind==="Knight"?"charge":"precision",t,e,{bonus:t.bonus}),e.hp-=r,At(n,"hit",t,e,{damage:r}),!(e.hp>0)&&(At(n,"death",e),Ke[e.kind].speed?e.team==="red"?n.stats.kills++:n.stats.lost++:e.kind!=="Keep"&&Md(e))}}function Md(n){Object.assign(n,{kind:"Plot",rank:0,route:null,hp:1,maxHp:1,cooldown:0,windup:null,left:0,total:0,target:null}),n.generation++}function af(n,e,t){n.shots=n.shots.filter(i=>{if((i.left-=t)>1e-9)return!0;const r=e.get(i.targetId);return fi(r)&&(r.generation??0)===i.generation&&Wa(n,r,i),!1})}function lf(n,e,t){const{id:i,generation:r}=e.windup;e.windup=null;const s=t.get(i);if(!fi(s)||(s.generation??0)!==r||We(e,s)>go(e,s)+.55)return;const o=Ke[e.kind];if(o.heal){if(s.team!==e.team||s.hp>=s.maxHp||!Ke[s.kind].speed)return;e.cooldown=o.cooldown,gd(n,e,s,Hl(ni(n,e.team)));return}if(s.team!==e.team)if(e.cooldown=o.cooldown,o.range>3){let a=0;e.kind==="Ranger"&&(e.aim=Ke[s.kind].speed?e.aimId===s.id?(e.aim??0)+1:1:0,e.aimId=s.id,e.aim===3&&(e.aim=0,a=Fh));const l=Math.max(.16,We(e,s)/20);n.shots.push({x:e.x,z:e.z,id:e.id,targetId:s.id,kind:e.kind,team:e.team,left:l,bonus:a,rank:e.rank,generation:r}),At(n,"shot",e,s,{duration:l,bonus:a})}else if(e.kind==="Knight"){const a=e.ride>=wo&&n.time-e.rideTime<1.5?ud:0;e.ride=0,Wa(n,s,a?{...e,bonus:a}:e)}else Wa(n,s,e)}function cf(n,e,t){const i=Ke[e.kind],r=i.speed>0&&e.mode!=="hold";if(e.focus){const c=t.get(e.focus);if(fi(c)&&e.team!==c.team&&Sn(n,e.team,c))return c;e.focus=null}const s=t.get(e.target),o=r?8.25:Gl(e);if(e.kind==="Ranger"&&(!fi(s)||e.aimId!==s.id||!e.aim)){let c,u=1/0;for(const d of n.units){if(d.team===e.team||d.hp<=0||!["Ranger","Cleric"].includes(d.kind))continue;const h=We(e,d);if(h>i.range)continue;const p=h+(Ao(n,d)?2:0)-(d.kind==="Cleric"?2:0);p<u&&(u=p,c=d)}if(c)return c}if(fi(s)&&s.team!==e.team&&Ke[s.kind].speed&&We(e,s)<=(r?o+1.8:o))return s;let a=null,l=o;for(const c of n.units){if(c.team===e.team||c.hp<=0)continue;const u=We(e,c);u<=l&&(a=c,l=u)}if(a||!i.speed)return a;if(fi(s)&&s.team!==e.team&&We(e,s)<=go(e,s)+(r?5:0))return s;l=1/0;for(const c of n.sites){if(!fi(c)||c.team===e.team)continue;const u=We(e,c);u<l&&u<=go(e,c)+(r?5:0)&&(a=c,l=u)}return a}function uf(n,e,t,i){e.focus=null;const r=e.mode==="hold",s=Ke.Cleric.range,o=t.get(e.escort),a=Hl(ni(n,e.team));o?.hp||(e.escort=null);let l,c=1/0,u,d=1/0;for(const p of n.units){if(p.team!==e.team||p===e||p.hp<=0)continue;const _=We(e,p);if(p.kind!=="Cleric"&&p.target&&_<d&&(!e.company||e.company.includes(p.id))&&(u=p,d=_),p.hp>=p.maxHp||_>(r?s:9)||e.escort&&p!==o&&We(e,o)>s)continue;let v=p.hp;for(const f of n.units)f!==e&&f.hp>0&&f.kind==="Cleric"&&f.team===e.team&&f.windup?.id===p.id&&(v+=a);if(v>=p.maxHp)continue;const m=v/p.maxHp+(_>s?.3:0)-(p===o?.22:0);m<c&&(c=m,l=p)}if(e.target=l?.id??null,l){if(We(e,l)>s){r||gr(n,e,l,i);return}e.angle=Va(e,l),e.cooldown<=0&&(e.windup={id:l.id,generation:0,left:.23,duration:.23},At(n,"windup",e,l,{duration:.23}));return}if(r)return;const h=e.escort?o:u&&d<=10&&e.company?u:null;h?We(e,h)>(h.kind==="Guard"?2.7:3.8)?gr(n,e,h,i):e.angle=Va(e,h):e.goal&&gr(n,e,e.goal,i)}function df(n,e,t,i){const r=Ke[e.kind];if(e.team==="neutral"||e.hp<=0||!r.damage&&!r.heal||e.left>0)return;if(e.kind==="Knight"&&e.ride&&n.time-e.rideTime>=1.5&&(e.ride=0),e.moving=!1,e.cooldown=Math.max(0,e.cooldown-i),e.windup){(e.windup.left-=i)<=1e-9&&lf(n,e,t);return}if(e.orders?.length){const a=t.get(e.captureId);(a?a.team===e.team:!e.goal||We(e,e.goal)<1.25)&&!fi(t.get(e.focus))&&(Object.assign(e,e.orders.shift()),e.path=null,e.target=null)}if(e.captureId){const a=t.get(e.captureId);!a||a.team===e.team?e.captureId=null:!e.goal&&We(e,a)>=as(a)&&(e.goal=Vi(n,a.x,a.z))}if(e.mode==="move"&&e.goal)return gr(n,e,e.goal,i);if(r.heal)return uf(n,e,t,i);const s=cf(n,e,t);if(e.target=s?.id??null,!s){e.goal&&gr(n,e,e.goal,i);return}if(We(e,s)>go(e,s)){r.speed&&e.mode!=="hold"&&gr(n,e,s,i);return}if(r.speed&&(e.angle=Va(e,s)),e.cooldown>0)return;const o=r.range>3?.23:.32;e.windup={id:s.id,generation:s.generation??0,left:o,duration:o},At(n,"windup",e,s,{duration:o})}function hf(n){for(let e=0;e<n.units.length;e++){const t=n.units[e];for(let i=e+1;i<n.units.length;i++){const r=n.units[i];if(Math.abs(t.x-r.x)>1.25||Math.abs(t.z-r.z)>1.25)continue;const s=We(t,r),o=(t.kind==="Knight"||r.kind==="Knight"?1.22:1.04)-s;if(o<=0)continue;const a=(s?(t.x-r.x)/s:1)*o,l=(s?(t.z-r.z)/s:0)*o;let c=t.mode==="hold"?.08:r.mode==="hold"?.92:.5;if(lt[n.map].bridges.length&&Math.min(Math.abs(t.x),Math.abs(r.x))<5.5&&t.team===r.team&&c===.5&&!t.target&&!r.target&&!t.windup&&!r.windup){if(t.moving!==r.moving)c=t.moving?.18:.82;else if(t.moving&&Math.cos(t.angle-r.angle)<-.65){const u=Math.min(.55,.06/o);t.x+=l*u,t.z-=a*u,r.x-=l*u,r.z+=a*u}}t.x+=a*c,t.z+=l*c,r.x-=a*(1-c),r.z-=l*(1-c)}ld(n,t)}}function ff(n,e){if(n.result||!Number.isFinite(e)||e<=0)return;n.time+=e,sf(n,e);for(const r of n.sites)Yt(r)&&of(n,r,e);n.chapter&&tf(n,e),n.practice?Hh(n):n.time>=n.ai.nextThink&&Jh(n);const t=[...n.sites,...n.units],i=new Map(t.map(r=>[r.id,r]));af(n,i,e);for(const r of t)df(n,r,i,e);n.units=n.units.filter(r=>r.hp>0),hf(n),n.sites[0].hp?(!n.sites[1].hp||nf(n)||n.practice&&Gh(n))&&(n.result="victory"):n.result="defeat"}const Xl="180",pf=0,Rc=1,mf=2,bd=1,Sd=2,Xn=3,ti=0,Zt=1,Ln=2,yi=0,_r=1,Cc=2,Pc=3,Ic=4,gf=5,Bi=100,_f=101,xf=102,vf=103,yf=104,Mf=200,bf=201,Sf=202,Tf=203,Xa=204,qa=205,Ef=206,wf=207,Af=208,Rf=209,Cf=210,Pf=211,If=212,Lf=213,Df=214,Ka=0,ja=1,Ya=2,Sr=3,$a=4,Za=5,Ja=6,Qa=7,Co=0,Uf=1,Nf=2,Mi=0,Ff=1,kf=2,Of=3,Bf=4,zf=5,Hf=6,Gf=7,Lc="attached",Vf="detached",Td=300,Tr=301,Er=302,el=303,tl=304,Po=306,wr=1e3,mi=1001,_o=1002,Xt=1003,Ed=1004,Jr=1005,sn=1006,ro=1007,Zn=1008,Nn=1009,wd=1010,Ad=1011,fs=1012,ql=1013,Xi=1014,bn=1015,bs=1016,Kl=1017,jl=1018,ps=1020,Rd=35902,Cd=35899,Pd=1021,Id=1022,fn=1023,ms=1026,gs=1027,Yl=1028,$l=1029,Ld=1030,Zl=1031,Jl=1033,so=33776,oo=33777,ao=33778,lo=33779,nl=35840,il=35841,rl=35842,sl=35843,ol=36196,al=37492,ll=37496,cl=37808,ul=37809,dl=37810,hl=37811,fl=37812,pl=37813,ml=37814,gl=37815,_l=37816,xl=37817,vl=37818,yl=37819,Ml=37820,bl=37821,Sl=36492,Tl=36494,El=36495,wl=36283,Al=36284,Rl=36285,Cl=36286,_s=2300,xs=2301,Vo=2302,Dc=2400,Uc=2401,Nc=2402,Wf=2500,Xf=0,Dd=1,Pl=2,qf=3200,Kf=3201,Io=0,jf=1,pi="",Pt="srgb",qt="srgb-linear",xo="linear",pt="srgb",Ki=7680,Fc=519,Yf=512,$f=513,Zf=514,Ud=515,Jf=516,Qf=517,ep=518,tp=519,Il=35044,kc="300 es",Dn=2e3,vo=2001;class Ur{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Oc=1234567;const es=Math.PI/180,Ar=180/Math.PI;function Tn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Ql(n,e){return(n%e+e)%e}function np(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function ip(n,e,t){return n!==e?(t-n)/(e-n):0}function ts(n,e,t){return(1-t)*n+t*e}function rp(n,e,t,i){return ts(n,e,1-Math.exp(-t*i))}function sp(n,e=1){return e-Math.abs(Ql(n,e*2)-e)}function op(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ap(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function lp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function cp(n,e){return n+Math.random()*(e-n)}function up(n){return n*(.5-Math.random())}function dp(n){n!==void 0&&(Oc=n);let e=Oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hp(n){return n*es}function fp(n){return n*Ar}function pp(n){return(n&n-1)===0&&n!==0}function mp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _p(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),h=o((e-i)/2),p=s((i-e)/2),_=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*_,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*_,a*c);break;case"ZYZ":n.set(l*_,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function yn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ct(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Nd={DEG2RAD:es,RAD2DEG:Ar,generateUUID:Tn,clamp:Qe,euclideanModulo:Ql,mapLinear:np,inverseLerp:ip,lerp:ts,damp:rp,pingpong:sp,smoothstep:op,smootherstep:ap,randInt:lp,randFloat:cp,randFloatSpread:up,seededRandom:dp,degToRad:hp,radToDeg:fp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:gp,setQuaternionFromProperEuler:_p,normalize:ct,denormalize:yn};class Ye{constructor(e=0,t=0){Ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ti{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const h=s[o+0],p=s[o+1],_=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=_,e[t+3]=v;return}if(d!==v||l!==h||c!==p||u!==_){let m=1-a;const f=l*h+c*p+u*_+d*v,y=f>=0?1:-1,g=1-f*f;if(g>Number.EPSILON){const T=Math.sqrt(g),w=Math.atan2(T,f*y);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}const x=a*y;if(l=l*m+h*x,c=c*m+p*x,u=u*m+_*x,d=d*m+v*x,m===1-a){const T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],h=s[o+1],p=s[o+2],_=s[o+3];return e[t]=a*_+u*d+l*p-c*h,e[t+1]=l*_+u*h+c*d-a*p,e[t+2]=c*_+u*p+a*h-l*d,e[t+3]=u*_-a*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),h=l(i/2),p=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d-h*p*_;break;case"YXZ":this._x=h*u*d+c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d+h*p*_;break;case"ZXY":this._x=h*u*d-c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d-h*p*_;break;case"ZYX":this._x=h*u*d-c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d+h*p*_;break;case"YZX":this._x=h*u*d+c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d-h*p*_;break;case"XZY":this._x=h*u*d-c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d+h*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,i=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wo.copy(this).projectOnVector(e),this.sub(Wo)}reflect(e){return this.sub(Wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wo=new V,Bc=new Ti;class $e{constructor(e,t,i,r,s,o,a,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],_=i[8],v=r[0],m=r[3],f=r[6],y=r[1],g=r[4],x=r[7],T=r[2],w=r[5],E=r[8];return s[0]=o*v+a*y+l*T,s[3]=o*m+a*g+l*w,s[6]=o*f+a*x+l*E,s[1]=c*v+u*y+d*T,s[4]=c*m+u*g+d*w,s[7]=c*f+u*x+d*E,s[2]=h*v+p*y+_*T,s[5]=h*m+p*g+_*w,s[8]=h*f+p*x+_*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,p=c*s-o*l,_=t*d+i*h+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=d*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=h*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xo.makeScale(e,t)),this}rotate(e){return this.premultiply(Xo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xo=new $e;function Fd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xp(){const n=vs("canvas");return n.style.display="block",n}const zc={};function ys(n){n in zc||(zc[n]=!0,console.warn(n))}function vp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Hc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){const n={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=ei(r.r),r.g=ei(r.g),r.b=ei(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===pi?xo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qt]:{primaries:e,whitePoint:i,transfer:xo,toXYZ:Hc,fromXYZ:Gc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:Hc,fromXYZ:Gc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),n}const rt=yp();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ji;class Mp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ji===void 0&&(ji=vs("canvas")),ji.width=e.width,ji.height=e.height;const r=ji.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ji}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ei(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ei(t[i]/255)*255):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bp=0;class ec{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(qo(r[o].image)):s.push(qo(r[o]))}else s=qo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function qo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sp=0;const Ko=new V;class It extends Ur{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,i=mi,r=mi,s=sn,o=Zn,a=fn,l=Nn,c=It.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Tn(),this.name="",this.source=new ec(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ko).x}get height(){return this.source.getSize(Ko).y}get depth(){return this.source.getSize(Ko).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Td;It.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,i=0,r=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],_=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,x=(p+1)/2,T=(f+1)/2,w=(u+h)/4,E=(d+v)/4,R=(_+m)/4;return g>x&&g>T?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=w/i,s=E/i):x>T?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=w/r,s=R/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=E/s,r=R/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-_)*(m-_)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(d-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tp extends Ur{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new It(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ec(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends Tp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class kd extends It{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ep extends It{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ii{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gn):gn.fromBufferAttribute(s,o),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cs.copy(i.boundingBox)),Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),Ps.subVectors(this.max,zr),Yi.subVectors(e.a,zr),$i.subVectors(e.b,zr),Zi.subVectors(e.c,zr),ri.subVectors($i,Yi),si.subVectors(Zi,$i),Ai.subVectors(Yi,Zi);let t=[0,-ri.z,ri.y,0,-si.z,si.y,0,-Ai.z,Ai.y,ri.z,0,-ri.x,si.z,0,-si.x,Ai.z,0,-Ai.x,-ri.y,ri.x,0,-si.y,si.x,0,-Ai.y,Ai.x,0];return!jo(t,Yi,$i,Zi,Ps)||(t=[1,0,0,0,1,0,0,0,1],!jo(t,Yi,$i,Zi,Ps))?!1:(Is.crossVectors(ri,si),t=[Is.x,Is.y,Is.z],jo(t,Yi,$i,Zi,Ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bn=[new V,new V,new V,new V,new V,new V,new V,new V],gn=new V,Cs=new ii,Yi=new V,$i=new V,Zi=new V,ri=new V,si=new V,Ai=new V,zr=new V,Ps=new V,Is=new V,Ri=new V;function jo(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ri.fromArray(n,s);const a=r.x*Math.abs(Ri.x)+r.y*Math.abs(Ri.y)+r.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),u=i.dot(Ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const wp=new ii,Hr=new V,Yo=new V;class Fn{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):wp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Hr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Yo)),this.expandByPoint(Hr.copy(e.center).sub(Yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const zn=new V,$o=new V,Ls=new V,oi=new V,Zo=new V,Ds=new V,Jo=new V;class Lo{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$o.copy(e).add(t).multiplyScalar(.5),Ls.copy(t).sub(e).normalize(),oi.copy(this.origin).sub($o);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ls),a=oi.dot(this.direction),l=-oi.dot(Ls),c=oi.lengthSq(),u=Math.abs(1-o*o);let d,h,p,_;if(u>0)if(d=o*l-a,h=o*a-l,_=s*u,d>=0)if(h>=-_)if(h<=_){const v=1/u;d*=v,h*=v,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy($o).addScaledVector(Ls,h),p}intersectSphere(e,t){zn.subVectors(e.center,this.origin);const i=zn.dot(this.direction),r=zn.dot(zn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,i,r,s){Zo.subVectors(t,e),Ds.subVectors(i,e),Jo.crossVectors(Zo,Ds);let o=this.direction.dot(Jo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,e);const l=a*this.direction.dot(Ds.crossVectors(oi,Ds));if(l<0)return null;const c=a*this.direction.dot(Zo.cross(oi));if(c<0||l+c>o)return null;const u=-a*oi.dot(Jo);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,t,i,r,s,o,a,l,c,u,d,h,p,_,v,m){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,h,p,_,v,m)}set(e,t,i,r,s,o,a,l,c,u,d,h,p,_,v,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=_,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ji.setFromMatrixColumn(e,0).length(),s=1/Ji.setFromMatrixColumn(e,1).length(),o=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*u,p=o*d,_=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=_+p*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,p=l*d,_=c*u,v=c*d;t[0]=h+v*a,t[4]=_*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-_,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,p=l*d,_=c*u,v=c*d;t[0]=h-v*a,t[4]=-o*d,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,p=o*d,_=a*u,v=a*d;t[0]=l*u,t[4]=_*c-p,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=p*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*c,_=a*l,v=a*c;t[0]=l*u,t[4]=v-h*d,t[8]=_*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+_,t[10]=h-v*d}else if(e.order==="XZY"){const h=o*l,p=o*c,_=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=o*u,t[9]=p*d-_,t[2]=_*d-p,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ap,e,Rp)}lookAt(e,t,i){const r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),ai.crossVectors(i,en),ai.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ai.crossVectors(i,en)),ai.normalize(),Us.crossVectors(en,ai),r[0]=ai.x,r[4]=Us.x,r[8]=en.x,r[1]=ai.y,r[5]=Us.y,r[9]=en.y,r[2]=ai.z,r[6]=Us.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],_=i[2],v=i[6],m=i[10],f=i[14],y=i[3],g=i[7],x=i[11],T=i[15],w=r[0],E=r[4],R=r[8],b=r[12],S=r[1],U=r[5],k=r[9],F=r[13],q=r[2],B=r[6],G=r[10],ee=r[14],I=r[3],z=r[7],Y=r[11],ae=r[15];return s[0]=o*w+a*S+l*q+c*I,s[4]=o*E+a*U+l*B+c*z,s[8]=o*R+a*k+l*G+c*Y,s[12]=o*b+a*F+l*ee+c*ae,s[1]=u*w+d*S+h*q+p*I,s[5]=u*E+d*U+h*B+p*z,s[9]=u*R+d*k+h*G+p*Y,s[13]=u*b+d*F+h*ee+p*ae,s[2]=_*w+v*S+m*q+f*I,s[6]=_*E+v*U+m*B+f*z,s[10]=_*R+v*k+m*G+f*Y,s[14]=_*b+v*F+m*ee+f*ae,s[3]=y*w+g*S+x*q+T*I,s[7]=y*E+g*U+x*B+T*z,s[11]=y*R+g*k+x*G+T*Y,s[15]=y*b+g*F+x*ee+T*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],_=e[3],v=e[7],m=e[11],f=e[15];return _*(+s*l*d-r*c*d-s*a*h+i*c*h+r*a*p-i*l*p)+v*(+t*l*p-t*c*h+s*o*h-r*o*p+r*c*u-s*l*u)+m*(+t*c*d-t*a*p-s*o*d+i*o*p+s*a*u-i*c*u)+f*(-r*a*u-t*l*d+t*a*h+r*o*d-i*o*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],_=e[12],v=e[13],m=e[14],f=e[15],y=d*m*c-v*h*c+v*l*p-a*m*p-d*l*f+a*h*f,g=_*h*c-u*m*c-_*l*p+o*m*p+u*l*f-o*h*f,x=u*v*c-_*d*c+_*a*p-o*v*p-u*a*f+o*d*f,T=_*d*l-u*v*l-_*a*h+o*v*h+u*a*m-o*d*m,w=t*y+i*g+r*x+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=y*E,e[1]=(v*h*s-d*m*s-v*r*p+i*m*p+d*r*f-i*h*f)*E,e[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*f+i*l*f)*E,e[3]=(d*l*s-a*h*s-d*r*c+i*h*c+a*r*p-i*l*p)*E,e[4]=g*E,e[5]=(u*m*s-_*h*s+_*r*p-t*m*p-u*r*f+t*h*f)*E,e[6]=(_*l*s-o*m*s-_*r*c+t*m*c+o*r*f-t*l*f)*E,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*p+t*l*p)*E,e[8]=x*E,e[9]=(_*d*s-u*v*s-_*i*p+t*v*p+u*i*f-t*d*f)*E,e[10]=(o*v*s-_*a*s+_*i*c-t*v*c-o*i*f+t*a*f)*E,e[11]=(u*a*s-o*d*s-u*i*c+t*d*c+o*i*p-t*a*p)*E,e[12]=T*E,e[13]=(u*v*r-_*d*r+_*i*h-t*v*h-u*i*m+t*d*m)*E,e[14]=(_*a*r-o*v*r-_*i*l+t*v*l+o*i*m-t*a*m)*E,e[15]=(o*d*r-u*a*r+u*i*l-t*d*l-o*i*h+t*a*h)*E,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,p=s*u,_=s*d,v=o*u,m=o*d,f=a*d,y=l*c,g=l*u,x=l*d,T=i.x,w=i.y,E=i.z;return r[0]=(1-(v+f))*T,r[1]=(p+x)*T,r[2]=(_-g)*T,r[3]=0,r[4]=(p-x)*w,r[5]=(1-(h+f))*w,r[6]=(m+y)*w,r[7]=0,r[8]=(_+g)*E,r[9]=(m-y)*E,r[10]=(1-(h+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ji.set(r[0],r[1],r[2]).length();const o=Ji.set(r[4],r[5],r[6]).length(),a=Ji.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],_n.copy(this);const c=1/s,u=1/o,d=1/a;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,t.setFromRotationMatrix(_n),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Dn,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let _,v;if(l)_=s/(o-s),v=o*s/(o-s);else if(a===Dn)_=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===vo)_=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Dn,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let _,v;if(l)_=1/(o-s),v=o/(o-s);else if(a===Dn)_=-2/(o-s),v=-(o+s)/(o-s);else if(a===vo)_=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ji=new V,_n=new Je,Ap=new V(0,0,0),Rp=new V(1,1,1),ai=new V,Us=new V,en=new V,Vc=new Je,Wc=new Ti;class mn{constructor(e=0,t=0,i=0,r=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Od{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cp=0;const Xc=new V,Qi=new Ti,Hn=new Je,Ns=new V,Gr=new V,Pp=new V,Ip=new Ti,qc=new V(1,0,0),Kc=new V(0,1,0),jc=new V(0,0,1),Yc={type:"added"},Lp={type:"removed"},er={type:"childadded",child:null},Qo={type:"childremoved",child:null};class vt extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new V,t=new mn,i=new Ti,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new $e}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Od,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(jc,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ns.copy(e):Ns.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Gr,Ns,this.up):Hn.lookAt(Ns,Gr,this.up),this.quaternion.setFromRotationMatrix(Hn),r&&(Hn.extractRotation(r.matrixWorld),Qi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),er.child=e,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lp),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}vt.DEFAULT_UP=new V(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new V,Gn=new V,ea=new V,Vn=new V,tr=new V,nr=new V,$c=new V,ta=new V,na=new V,ia=new V,ra=new ot,sa=new ot,oa=new ot;class Mn{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),xn.subVectors(e,t),r.cross(xn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){xn.subVectors(r,t),Gn.subVectors(i,t),ea.subVectors(e,t);const o=xn.dot(xn),a=xn.dot(Gn),l=xn.dot(ea),c=Gn.dot(Gn),u=Gn.dot(ea),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(c*l-a*u)*h,_=(o*u-a*l)*h;return s.set(1-p-_,_,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return ra.setScalar(0),sa.setScalar(0),oa.setScalar(0),ra.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,i),oa.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ra,s.x),o.addScaledVector(sa,s.y),o.addScaledVector(oa,s.z),o}static isFrontFacing(e,t,i,r){return xn.subVectors(i,t),Gn.subVectors(e,t),xn.cross(Gn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),xn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Mn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;tr.subVectors(r,i),nr.subVectors(s,i),ta.subVectors(e,i);const l=tr.dot(ta),c=nr.dot(ta);if(l<=0&&c<=0)return t.copy(i);na.subVectors(e,r);const u=tr.dot(na),d=nr.dot(na);if(u>=0&&d<=u)return t.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(tr,o);ia.subVectors(e,s);const p=tr.dot(ia),_=nr.dot(ia);if(_>=0&&p<=_)return t.copy(s);const v=p*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(nr,a);const m=u*_-p*d;if(m<=0&&d-u>=0&&p-_>=0)return $c.subVectors(s,r),a=(d-u)/(d-u+(p-_)),t.copy(r).addScaledVector($c,a);const f=1/(m+v+h);return o=v*f,a=h*f,t.copy(i).addScaledVector(tr,o).addScaledVector(nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function aa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=Ql(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=aa(o,s,e+1/3),this.g=aa(o,s,e),this.b=aa(o,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Pt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const i=Bd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return rt.workingToColorSpace(zt.copy(this),e),Math.round(Qe(zt.r*255,0,255))*65536+Math.round(Qe(zt.g*255,0,255))*256+Math.round(Qe(zt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(zt.copy(this),t);const i=zt.r,r=zt.g,s=zt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Pt){rt.workingToColorSpace(zt.copy(this),e);const t=zt.r,i=zt.g,r=zt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Fs);const i=ts(li.h,Fs.h,t),r=ts(li.s,Fs.s,t),s=ts(li.l,Fs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new ze;ze.NAMES=Bd;let Dp=0;class pn extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=_r,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(i.blending=this.blending),this.side!==ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xa&&(i.blendSrc=this.blendSrc),this.blendDst!==qa&&(i.blendDst=this.blendDst),this.blendEquation!==Bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Un extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new V,ks=new Ye;let Up=0;class Lt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Il,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ks.fromBufferAttribute(this,t),ks.applyMatrix3(e),this.setXY(t,ks.x,ks.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Il&&(e.usage=this.usage),e}}class Np extends Lt{constructor(e,t,i){super(new Uint8Array(e),t,i)}}class zd extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Hd extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Fp=0;const ln=new Je,la=new vt,ir=new V,tn=new ii,Vr=new ii,Nt=new V;class Kt extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fd(e)?Hd:zd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return la.lookAt(e),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(tn.min,Vr.min),tn.expandByPoint(Nt),Nt.addVectors(tn.max,Vr.max),tn.expandByPoint(Nt)):(tn.expandByPoint(Vr.min),tn.expandByPoint(Vr.max))}tn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Nt.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(e,c),Nt.add(ir)),r=Math.max(r,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new V,l[R]=new V;const c=new V,u=new V,d=new V,h=new Ye,p=new Ye,_=new Ye,v=new V,m=new V;function f(R,b,S){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,S),h.fromBufferAttribute(s,R),p.fromBufferAttribute(s,b),_.fromBufferAttribute(s,S),u.sub(c),d.sub(c),p.sub(h),_.sub(h);const U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(U),a[R].add(v),a[b].add(v),a[S].add(v),l[R].add(m),l[b].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){const S=y[R],U=S.start,k=S.count;for(let F=U,q=U+k;F<q;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const g=new V,x=new V,T=new V,w=new V;function E(R){T.fromBufferAttribute(r,R),w.copy(T);const b=a[R];g.copy(b),g.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(w,b);const U=x.dot(l[R])<0?-1:1;o.setXYZW(R,g.x,g.y,g.z,U)}for(let R=0,b=y.length;R<b;++R){const S=y[R],U=S.start,k=S.count;for(let F=U,q=U+k;F<q;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let h=0,p=e.count;h<p;h+=3){const _=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let p=0,_=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let f=0;f<u;f++)h[_++]=c[p++]}return new Lt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zc=new Je,Ci=new Lo,Os=new Fn,Jc=new V,Bs=new V,zs=new V,Hs=new V,ca=new V,Gs=new V,Qc=new V,Vs=new V;class wt extends vt{constructor(e=new Kt,t=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Gs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(ca.fromBufferAttribute(d,e),o?Gs.addScaledVector(ca,u):Gs.addScaledVector(ca.sub(t),u))}t.add(Gs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Os.copy(i.boundingSphere),Os.applyMatrix4(s),Ci.copy(e.ray).recast(e.near),!(Os.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Os,Jc)===null||Ci.origin.distanceToSquared(Jc)>(e.far-e.near)**2))&&(Zc.copy(s).invert(),Ci.copy(e.ray).applyMatrix4(Zc),!(i.boundingBox!==null&&Ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const m=h[_],f=o[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,T=g;x<T;x+=3){const w=a.getX(x),E=a.getX(x+1),R=a.getX(x+2);r=Ws(this,f,e,i,c,u,d,w,E,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=_,f=v;m<f;m+=3){const y=a.getX(m),g=a.getX(m+1),x=a.getX(m+2);r=Ws(this,o,e,i,c,u,d,y,g,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const m=h[_],f=o[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,T=g;x<T;x+=3){const w=x,E=x+1,R=x+2;r=Ws(this,f,e,i,c,u,d,w,E,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=_,f=v;m<f;m+=3){const y=m,g=m+1,x=m+2;r=Ws(this,o,e,i,c,u,d,y,g,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function kp(n,e,t,i,r,s,o,a){let l;if(e.side===Zt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ti,a),l===null)return null;Vs.copy(a),Vs.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Vs);return c<t.near||c>t.far?null:{distance:c,point:Vs.clone(),object:n}}function Ws(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Bs),n.getVertexPosition(l,zs),n.getVertexPosition(c,Hs);const u=kp(n,e,t,i,Bs,zs,Hs,Qc);if(u){const d=new V;Mn.getBarycoord(Qc,Bs,zs,Hs,d),r&&(u.uv=Mn.getInterpolatedAttribute(r,a,l,c,d,new Ye)),s&&(u.uv1=Mn.getInterpolatedAttribute(s,a,l,c,d,new Ye)),o&&(u.normal=Mn.getInterpolatedAttribute(o,a,l,c,d,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new V,materialIndex:0};Mn.getNormal(Bs,zs,Hs,h.normal),u.face=h,u.barycoord=d}return u}class Ss extends Kt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,p=0;_("z","y","x",-1,-1,i,t,e,o,s,0),_("z","y","x",1,-1,i,t,-e,o,s,1),_("x","z","y",1,1,e,i,t,r,o,2),_("x","z","y",1,-1,e,i,-t,r,o,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(d,2));function _(v,m,f,y,g,x,T,w,E,R,b){const S=x/E,U=T/R,k=x/2,F=T/2,q=w/2,B=E+1,G=R+1;let ee=0,I=0;const z=new V;for(let Y=0;Y<G;Y++){const ae=Y*U-F;for(let ve=0;ve<B;ve++){const ye=ve*S-k;z[v]=ye*y,z[m]=ae*g,z[f]=q,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[f]=w>0?1:-1,u.push(z.x,z.y,z.z),d.push(ve/E),d.push(1-Y/R),ee+=1}}for(let Y=0;Y<R;Y++)for(let ae=0;ae<E;ae++){const ve=h+ae+B*Y,ye=h+ae+B*(Y+1),pe=h+(ae+1)+B*(Y+1),Z=h+(ae+1)+B*Y;l.push(ve,ye,Z),l.push(ye,pe,Z),I+=6}a.addGroup(p,I,b),p+=I,h+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Rr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Wt(n){const e={};for(let t=0;t<n.length;t++){const i=Rr(n[t]);for(const r in i)e[r]=i[r]}return e}function Op(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const Bp={clone:Rr,merge:Wt};var zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=Op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Vd extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new V,eu=new Ye,tu=new Ye;class $t extends Vd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,eu,tu),t.subVectors(tu,eu)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(es*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const rr=-90,sr=1;class Gp extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $t(rr,sr,e,t);r.layers=this.layers,this.add(r);const s=new $t(rr,sr,e,t);s.layers=this.layers,this.add(s);const o=new $t(rr,sr,e,t);o.layers=this.layers,this.add(o);const a=new $t(rr,sr,e,t);a.layers=this.layers,this.add(a);const l=new $t(rr,sr,e,t);l.layers=this.layers,this.add(l);const c=new $t(rr,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Wd extends It{constructor(e=[],t=Tr,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vp extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Wd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ss(5,5,5),s=new Si({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:yi});s.uniforms.tEquirect.value=t;const o=new wt(r,s),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=sn),new Gp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Jn extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wp={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Xd extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Xp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Il,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vt=new V;class tc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new tc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const nu=new V,iu=new ot,ru=new ot,qp=new V,su=new Je,Xs=new V,da=new Fn,ou=new Je,ha=new Lo;class Kp extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lc,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Xs),this.boundingBox.expandByPoint(Xs)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Xs),this.boundingSphere.expandByPoint(Xs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(r),e.ray.intersectsSphere(da)!==!1&&(ou.copy(r).invert(),ha.copy(e.ray).applyMatrix4(ou),!(this.boundingBox!==null&&ha.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ha)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;iu.fromBufferAttribute(r.attributes.skinIndex,e),ru.fromBufferAttribute(r.attributes.skinWeight,e),nu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=ru.getComponent(s);if(o!==0){const a=iu.getComponent(s);su.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(qp.copy(nu).applyMatrix4(su),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class qd extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Kd extends It{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Xt,u=Xt,d,h){super(null,o,a,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const au=new Je,jp=new Je;class nc{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new Je;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:jp;au.multiplyMatrices(a,t[s]),au.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new nc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Kd(t,e,e,fn,bn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new qd),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=i[r];e.boneInverses.push(a.toArray())}return e}}class yo extends Lt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const or=new Je,lu=new Je,qs=[],cu=new ii,Yp=new Je,Wr=new wt,Xr=new Fn;class jd extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Yp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),cu.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(cu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),Xr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(i),e.ray.intersectsSphere(Xr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,or),lu.multiplyMatrices(i,or),Wr.matrixWorld=lu,Wr.raycast(e,qs);for(let o=0,a=qs.length;o<a;o++){const l=qs[o];l.instanceId=s,l.object=this,t.push(l)}qs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kd(new Float32Array(r*this.count),r,this.count,Yl,bn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fa=new V,$p=new V,Zp=new $e;class Fi{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=fa.subVectors(i,t).cross($p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(fa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Zp.getNormalMatrix(e),r=this.coplanarPoint(fa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new Fn,Jp=new Ye(.5,.5),Ks=new V;class ic{constructor(e=new Fi,t=new Fi,i=new Fi,r=new Fi,s=new Fi,o=new Fi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Dn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],p=s[7],_=s[8],v=s[9],m=s[10],f=s[11],y=s[12],g=s[13],x=s[14],T=s[15];if(r[0].setComponents(c-o,p-u,f-_,T-y).normalize(),r[1].setComponents(c+o,p+u,f+_,T+y).normalize(),r[2].setComponents(c+a,p+d,f+v,T+g).normalize(),r[3].setComponents(c-a,p-d,f-v,T-g).normalize(),i)r[4].setComponents(l,h,m,x).normalize(),r[5].setComponents(c-l,p-h,f-m,T-x).normalize();else if(r[4].setComponents(c-l,p-h,f-m,T-x).normalize(),t===Dn)r[5].setComponents(c+l,p+h,f+m,T+x).normalize();else if(t===vo)r[5].setComponents(l,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);const t=Jp.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ks.x=r.normal.x>0?e.max.x:e.min.x,Ks.y=r.normal.y>0?e.max.y:e.min.y,Ks.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yd extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Mo=new V,bo=new V,uu=new Je,qr=new Lo,js=new Fn,pa=new V,du=new V;class rc extends vt{constructor(e=new Kt,t=new Yd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Mo.fromBufferAttribute(t,r-1),bo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Mo.distanceTo(bo);e.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere),js.applyMatrix4(r),js.radius+=s,e.ray.intersectsSphere(js)===!1)return;uu.copy(r).invert(),qr.copy(e.ray).applyMatrix4(uu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let v=p,m=_-1;v<m;v+=c){const f=u.getX(v),y=u.getX(v+1),g=Ys(this,e,qr,l,f,y,v);g&&t.push(g)}if(this.isLineLoop){const v=u.getX(_-1),m=u.getX(p),f=Ys(this,e,qr,l,v,m,_-1);f&&t.push(f)}}else{const p=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let v=p,m=_-1;v<m;v+=c){const f=Ys(this,e,qr,l,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){const v=Ys(this,e,qr,l,_-1,p,_-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ys(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Mo.fromBufferAttribute(a,r),bo.fromBufferAttribute(a,s),t.distanceSqToSegment(Mo,bo,pa,du)>i)return;pa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(pa);if(!(c<e.near||c>e.far))return{distance:c,point:du.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const hu=new V,fu=new V;class Qp extends rc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)hu.fromBufferAttribute(t,r),fu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+hu.distanceTo(fu);e.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class em extends rc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class $d extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const pu=new Je,Ll=new Lo,$s=new Fn,Zs=new V;class tm extends vt{constructor(e=new Kt,t=new $d){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(r),$s.radius+=s,e.ray.intersectsSphere($s)===!1)return;pu.copy(r).invert(),Ll.copy(e.ray).applyMatrix4(pu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=h,v=p;_<v;_++){const m=c.getX(_);Zs.fromBufferAttribute(d,m),mu(Zs,m,l,r,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=h,v=p;_<v;_++)Zs.fromBufferAttribute(d,_),mu(Zs,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function mu(n,e,t,i,r,s,o){const a=Ll.distanceSqToPoint(n);if(a<t){const l=new V;Ll.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class gu extends It{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zd extends It{constructor(e,t,i=Xi,r,s,o,a=Xt,l=Xt,c,u=ms,d=1){if(u!==ms&&u!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ec(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Jd extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sc extends Kt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],p=[];let _=0;const v=[],m=i/2;let f=0;y(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new kt(d,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(p,2));function y(){const x=new V,T=new V;let w=0;const E=(t-e)/i;for(let R=0;R<=s;R++){const b=[],S=R/s,U=S*(t-e)+e;for(let k=0;k<=r;k++){const F=k/r,q=F*l+a,B=Math.sin(q),G=Math.cos(q);T.x=U*B,T.y=-S*i+m,T.z=U*G,d.push(T.x,T.y,T.z),x.set(B,E,G).normalize(),h.push(x.x,x.y,x.z),p.push(F,1-S),b.push(_++)}v.push(b)}for(let R=0;R<r;R++)for(let b=0;b<s;b++){const S=v[b][R],U=v[b+1][R],k=v[b+1][R+1],F=v[b][R+1];(e>0||b!==0)&&(u.push(S,U,F),w+=3),(t>0||b!==s-1)&&(u.push(U,k,F),w+=3)}c.addGroup(f,w,0),f+=w}function g(x){const T=_,w=new Ye,E=new V;let R=0;const b=x===!0?e:t,S=x===!0?1:-1;for(let k=1;k<=r;k++)d.push(0,m*S,0),h.push(0,S,0),p.push(.5,.5),_++;const U=_;for(let k=0;k<=r;k++){const q=k/r*l+a,B=Math.cos(q),G=Math.sin(q);E.x=b*G,E.y=m*S,E.z=b*B,d.push(E.x,E.y,E.z),h.push(0,S,0),w.x=B*.5+.5,w.y=G*.5*S+.5,p.push(w.x,w.y),_++}for(let k=0;k<r;k++){const F=T+k,q=U+k;x===!0?u.push(q,q+1,F):u.push(q+1,q,F),R+=3}c.addGroup(f,R,x===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oc extends sc{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new oc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ac extends Kt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(s.slice(),3)),this.setAttribute("uv",new kt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const g=new V,x=new V,T=new V;for(let w=0;w<t.length;w+=3)p(t[w+0],g),p(t[w+1],x),p(t[w+2],T),l(g,x,T,y)}function l(y,g,x,T){const w=T+1,E=[];for(let R=0;R<=w;R++){E[R]=[];const b=y.clone().lerp(x,R/w),S=g.clone().lerp(x,R/w),U=w-R;for(let k=0;k<=U;k++)k===0&&R===w?E[R][k]=b:E[R][k]=b.clone().lerp(S,k/U)}for(let R=0;R<w;R++)for(let b=0;b<2*(w-R)-1;b++){const S=Math.floor(b/2);b%2===0?(h(E[R][S+1]),h(E[R+1][S]),h(E[R][S])):(h(E[R][S+1]),h(E[R+1][S+1]),h(E[R+1][S]))}}function c(y){const g=new V;for(let x=0;x<s.length;x+=3)g.x=s[x+0],g.y=s[x+1],g.z=s[x+2],g.normalize().multiplyScalar(y),s[x+0]=g.x,s[x+1]=g.y,s[x+2]=g.z}function u(){const y=new V;for(let g=0;g<s.length;g+=3){y.x=s[g+0],y.y=s[g+1],y.z=s[g+2];const x=m(y)/2/Math.PI+.5,T=f(y)/Math.PI+.5;o.push(x,1-T)}_(),d()}function d(){for(let y=0;y<o.length;y+=6){const g=o[y+0],x=o[y+2],T=o[y+4],w=Math.max(g,x,T),E=Math.min(g,x,T);w>.9&&E<.1&&(g<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function p(y,g){const x=y*3;g.x=e[x+0],g.y=e[x+1],g.z=e[x+2]}function _(){const y=new V,g=new V,x=new V,T=new V,w=new Ye,E=new Ye,R=new Ye;for(let b=0,S=0;b<s.length;b+=9,S+=6){y.set(s[b+0],s[b+1],s[b+2]),g.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),w.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),T.copy(y).add(g).add(x).divideScalar(3);const U=m(T);v(w,S+0,y,U),v(E,S+2,g,U),v(R,S+4,x,U)}}function v(y,g,x,T){T<0&&y.x===1&&(o[g]=y.x-1),x.x===0&&x.z===0&&(o[g]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ac(e.vertices,e.indices,e.radius,e.details)}}class lc extends ac{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lc(e.radius,e.detail)}}class gi extends Kt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,h=t/l,p=[],_=[],v=[],m=[];for(let f=0;f<u;f++){const y=f*h-o;for(let g=0;g<c;g++){const x=g*d-s;_.push(x,-y,0),v.push(0,0,1),m.push(g/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){const g=y+c*f,x=y+c*(f+1),T=y+1+c*(f+1),w=y+1+c*f;p.push(g,x,w),p.push(x,T,w)}this.setIndex(p),this.setAttribute("position",new kt(_,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.width,e.height,e.widthSegments,e.heightSegments)}}class cc extends Kt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let d=e;const h=(t-e)/r,p=new V,_=new Ye;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){const f=s+m/i*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,u.push(_.x,_.y)}d+=h}for(let v=0;v<r;v++){const m=v*(i+1);for(let f=0;f<i;f++){const y=f+m,g=y,x=y+i+1,T=y+i+2,w=y+1;a.push(g,x,w),a.push(x,T,w)}}this.setIndex(a),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class uc extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kn extends uc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class nm extends pn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ze(16777215),this.specular=new ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _u extends pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class im extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rm extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Js(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function om(n){function e(r,s){return n[r]-n[s]}const t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function xu(n,e,t){const i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){const a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=n[a+l]}return r}function Qd(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}class Ts{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){const a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class am extends Ts{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(e,t,i){const r=this.parameterPositions;let s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:s=e,a=2*t-i;break;case Nc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:o=e,l=2*i-t;break;case Nc:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,_=(i-t)/(r-t),v=_*_,m=v*_,f=-h*m+2*h*v-h*_,y=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*_+1,g=(-1-p)*m+(1.5+p)*v+.5*_,x=p*m-p*v;for(let T=0;T!==a;++T)s[T]=f*o[u+T]+y*o[c+T]+g*o[l+T]+x*o[d+T];return s}}class lm extends Ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}}class cm extends Ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class En{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new am(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _s:t=this.InterpolantFactoryMethodDiscrete;break;case xs:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return xs;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){const i=this.times,r=i.length;let s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&sm(r))for(let a=0,l=r.length;a!==l;++a){const c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Vo,s=e.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{const d=a*i,h=d-i,p=d+i;for(let _=0;_!==i;++_){const v=t[d+_];if(v!==t[h+_]||v!==t[p+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const d=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=xs;class Nr extends En{constructor(e,t,i){super(e,t,i)}}Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=_s;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class eh extends En{constructor(e,t,i,r){super(e,t,i,r)}}eh.prototype.ValueTypeName="color";class Cr extends En{constructor(e,t,i,r){super(e,t,i,r)}}Cr.prototype.ValueTypeName="number";class um extends Ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t);let c=e*a;for(let u=c+a;c!==u;c+=4)Ti.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Pr extends En{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new um(this.times,this.values,this.getValueSize(),e)}}Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;class Fr extends En{constructor(e,t,i){super(e,t,i)}}Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=_s;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ir extends En{constructor(e,t,i,r){super(e,t,i,r)}}Ir.prototype.ValueTypeName="vector";class dm{constructor(e="",t=-1,i=[],r=Wf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Tn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(fm(i[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(En.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){const s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const u=om(l);l=xu(l,1,u),c=xu(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Cr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(s);if(u&&u.length>1){const d=u[1];let h=r[d];h||(r[d]=h=[]),h.push(c)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(d,h,p,_,v){if(p.length!==0){const m=[],f=[];Qd(p,m,f,_),m.length!==0&&v.push(new d(h,m,f))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const p={};let _;for(_=0;_<h.length;_++)if(h[_].morphTargets)for(let v=0;v<h[_].morphTargets.length;v++)p[h[_].morphTargets[v]]=-1;for(const v in p){const m=[],f=[];for(let y=0;y!==h[_].morphTargets.length;++y){const g=h[_];m.push(g.time),f.push(g.morphTarget===v?1:0)}r.push(new Cr(".morphTargetInfluence["+v+"]",m,f))}l=p.length*o}else{const p=".bones["+t[d].name+"]";i(Ir,p+".position",h,"pos",r),i(Pr,p+".quaternion",h,"rot",r),i(Ir,p+".scale",h,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,r=e.length;i!==r;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function hm(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cr;case"vector":case"vector2":case"vector3":case"vector4":return Ir;case"color":return eh;case"quaternion":return Pr;case"bool":case"boolean":return Nr;case"string":return Fr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function fm(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=hm(n.type);if(n.times===void 0){const t=[],i=[];Qd(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const Qn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class pm{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const mm=new pm;class kr{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}kr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wn={};class gm extends Error{constructor(e,t){super(e),this.response=t}}class th extends kr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Qn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Wn[e]!==void 0){Wn[e].push({onLoad:t,onProgress:i,onError:r});return}Wn[e]=[],Wn[e].push({onLoad:t,onProgress:i,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Wn[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,_=p!==0;let v=0;const m=new ReadableStream({start(f){y();function y(){d.read().then(({done:g,value:x})=>{if(g)f.close();else{v+=x.byteLength;const T=new ProgressEvent("progress",{lengthComputable:_,loaded:v,total:p});for(let w=0,E=u.length;w<E;w++){const R=u[w];R.onProgress&&R.onProgress(T)}f.enqueue(x),y()}},g=>{f.error(g)})}}});return new Response(m)}else throw new gm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(_=>p.decode(_))}}}).then(c=>{Qn.add(`file:${e}`,c);const u=Wn[e];delete Wn[e];for(let d=0,h=u.length;d<h;d++){const p=u[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=Wn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Wn[e];for(let d=0,h=u.length;d<h;d++){const p=u[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ar=new WeakMap;class _m extends kr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Qn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=ar.get(o);d===void 0&&(d=[],ar.set(o,d)),d.push({onLoad:t,onError:r})}return o}const a=vs("img");function l(){u(),t&&t(this);const d=ar.get(this)||[];for(let h=0;h<d.length;h++){const p=d[h];p.onLoad&&p.onLoad(this)}ar.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),Qn.remove(`image:${e}`);const h=ar.get(this)||[];for(let p=0;p<h.length;p++){const _=h[p];_.onError&&_.onError(d)}ar.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qn.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class xm extends kr{constructor(e){super(e)}load(e,t,i,r){const s=new It,o=new _m(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Do extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class nh extends Do{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ma=new Je,vu=new V,yu=new V;class dc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ic,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(vu),yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yu),t.updateMatrixWorld(),ma.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ma,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class vm extends dc{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Ar*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ym extends Do{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new vm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Mu=new Je,Kr=new V,ga=new V;class Mm extends dc{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Kr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Kr),ga.copy(i.position),ga.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ga),i.updateMatrixWorld(),r.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Mu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu,i.coordinateSystem,i.reversedDepth)}}class bm extends Do{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Mm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Es extends Vd{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Sm extends dc{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class So extends Do{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Sm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ns{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const _a=new WeakMap;class Tm extends kr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Qn.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{if(_a.has(o)===!0)r&&r(_a.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),_a.set(l,c),Qn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Qn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Em extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const hc="\\[\\]\\.:\\/",wm=new RegExp("["+hc+"]","g"),fc="[^"+hc+"]",Am="[^"+hc.replace("\\.","")+"]",Rm=/((?:WC+[\/:])*)/.source.replace("WC",fc),Cm=/(WCOD+)?/.source.replace("WCOD",Am),Pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),Im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),Lm=new RegExp("^"+Rm+Cm+Pm+Im+"$"),Dm=["material","materials","bones","map"];class Um{constructor(e,t,i){const r=i||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class ut{constructor(e,t,i){this.path=t,this.parsedPath=i||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new ut.Composite(e,t,i):new ut(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){const t=Lm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);Dm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[r];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=Um;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function bu(n,e,t,i){const r=Nm(i);switch(t){case Pd:return n*e;case Yl:return n*e/r.components*r.byteLength;case $l:return n*e/r.components*r.byteLength;case Ld:return n*e*2/r.components*r.byteLength;case Zl:return n*e*2/r.components*r.byteLength;case Id:return n*e*3/r.components*r.byteLength;case fn:return n*e*4/r.components*r.byteLength;case Jl:return n*e*4/r.components*r.byteLength;case so:case oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ao:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:case sl:return Math.max(n,16)*Math.max(e,8)/4;case nl:case rl:return Math.max(n,8)*Math.max(e,8)/2;case ol:case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sl:case Tl:case El:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rl:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nm(n){switch(n){case Nn:case wd:return{byteLength:1,components:1};case fs:case Ad:case bs:return{byteLength:2,components:1};case Kl:case jl:return{byteLength:2,components:4};case Xi:case ql:case bn:return{byteLength:4,components:1};case Rd:case Cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xl);function ih(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Fm(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,_)=>p.start-_.start);let h=0;for(let p=1;p<d.length;p++){const _=d[h],v=d[p];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++h,d[h]=v)}d.length=h+1;for(let p=0,_=d.length;p<_;p++){const v=d[p];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,og=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ag=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,lg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Cg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Ng=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,M0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,w0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,X0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,e_=`#define MATCAP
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
}`,t_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,r_=`#define PHONG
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
}`,s_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,o_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,u_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,f_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:km,alphahash_pars_fragment:Om,alphamap_fragment:Bm,alphamap_pars_fragment:zm,alphatest_fragment:Hm,alphatest_pars_fragment:Gm,aomap_fragment:Vm,aomap_pars_fragment:Wm,batching_pars_vertex:Xm,batching_vertex:qm,begin_vertex:Km,beginnormal_vertex:jm,bsdfs:Ym,iridescence_fragment:$m,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:eg,clipping_planes_vertex:tg,color_fragment:ng,color_pars_fragment:ig,color_pars_vertex:rg,color_vertex:sg,common:og,cube_uv_reflection_fragment:ag,defaultnormal_vertex:lg,displacementmap_pars_vertex:cg,displacementmap_vertex:ug,emissivemap_fragment:dg,emissivemap_pars_fragment:hg,colorspace_fragment:fg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:_g,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Cg,envmap_vertex:vg,fog_vertex:yg,fog_pars_vertex:Mg,fog_fragment:bg,fog_pars_fragment:Sg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Eg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Rg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Lg,lights_phong_pars_fragment:Dg,lights_physical_fragment:Ug,lights_physical_pars_fragment:Ng,lights_fragment_begin:Fg,lights_fragment_maps:kg,lights_fragment_end:Og,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Gg,map_fragment:Vg,map_pars_fragment:Wg,map_particle_fragment:Xg,map_particle_pars_fragment:qg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:jg,morphinstance_vertex:Yg,morphcolor_vertex:$g,morphnormal_vertex:Zg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Qg,normal_fragment_begin:e0,normal_fragment_maps:t0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:r0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:u0,packing:d0,premultiplied_alpha_fragment:h0,project_vertex:f0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:v0,shadowmap_vertex:y0,shadowmask_pars_fragment:M0,skinbase_vertex:b0,skinning_pars_vertex:S0,skinning_vertex:T0,skinnormal_vertex:E0,specularmap_fragment:w0,specularmap_pars_fragment:A0,tonemapping_fragment:R0,tonemapping_pars_fragment:C0,transmission_fragment:P0,transmission_pars_fragment:I0,uv_pars_fragment:L0,uv_pars_vertex:D0,uv_vertex:U0,worldpos_vertex:N0,background_vert:F0,background_frag:k0,backgroundCube_vert:O0,backgroundCube_frag:B0,cube_vert:z0,cube_frag:H0,depth_vert:G0,depth_frag:V0,distanceRGBA_vert:W0,distanceRGBA_frag:X0,equirect_vert:q0,equirect_frag:K0,linedashed_vert:j0,linedashed_frag:Y0,meshbasic_vert:$0,meshbasic_frag:Z0,meshlambert_vert:J0,meshlambert_frag:Q0,meshmatcap_vert:e_,meshmatcap_frag:t_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:r_,meshphong_frag:s_,meshphysical_vert:o_,meshphysical_frag:a_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:u_,points_frag:d_,shadow_vert:h_,shadow_frag:f_,sprite_vert:p_,sprite_frag:m_},Ee={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},In={basic:{uniforms:Wt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Wt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Wt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Wt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Wt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Wt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Wt([Ee.points,Ee.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Wt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Wt([Ee.common,Ee.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Wt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Wt([Ee.sprite,Ee.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Wt([Ee.common,Ee.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Wt([Ee.lights,Ee.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};In.physical={uniforms:Wt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Qs={r:0,b:0,g:0},Ii=new mn,g_=new Je;function __(n,e,t,i,r,s,o){const a=new ze(0);let l=s===!0?0:1,c,u,d=null,h=0,p=null;function _(g){let x=g.isScene===!0?g.background:null;return x&&x.isTexture&&(x=(g.backgroundBlurriness>0?t:e).get(x)),x}function v(g){let x=!1;const T=_(g);T===null?f(a,l):T&&T.isColor&&(f(T,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(g,x){const T=_(x);T&&(T.isCubeTexture||T.mapping===Po)?(u===void 0&&(u=new wt(new Ss(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Rr(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ii.copy(x.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(Ii)),u.material.toneMapped=rt.getTransfer(T.colorSpace)!==pt,(d!==T||h!==T.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,h=T.version,p=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new wt(new gi(2,2),new Si({name:"BackgroundMaterial",uniforms:Rr(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=rt.getTransfer(T.colorSpace)!==pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,h=T.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function f(g,x){g.getRGB(Qs,Gd(n)),i.buffers.color.setClear(Qs.r,Qs.g,Qs.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,x=1){a.set(g),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,f(a,l)},render:v,addToRenderList:m,dispose:y}}function x_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(S,U,k,F,q){let B=!1;const G=d(F,k,U);s!==G&&(s=G,c(s.object)),B=p(S,F,k,q),B&&_(S,F,k,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(S,U,k,F),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function d(S,U,k){const F=k.wireframe===!0;let q=i[S.id];q===void 0&&(q={},i[S.id]=q);let B=q[U.id];B===void 0&&(B={},q[U.id]=B);let G=B[F];return G===void 0&&(G=h(l()),B[F]=G),G}function h(S){const U=[],k=[],F=[];for(let q=0;q<t;q++)U[q]=0,k[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:F,object:S,attributes:{},index:null}}function p(S,U,k,F){const q=s.attributes,B=U.attributes;let G=0;const ee=k.getAttributes();for(const I in ee)if(ee[I].location>=0){const Y=q[I];let ae=B[I];if(ae===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),Y===void 0||Y.attribute!==ae||ae&&Y.data!==ae.data)return!0;G++}return s.attributesNum!==G||s.index!==F}function _(S,U,k,F){const q={},B=U.attributes;let G=0;const ee=k.getAttributes();for(const I in ee)if(ee[I].location>=0){let Y=B[I];Y===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));const ae={};ae.attribute=Y,Y&&Y.data&&(ae.data=Y.data),q[I]=ae,G++}s.attributes=q,s.attributesNum=G,s.index=F}function v(){const S=s.newAttributes;for(let U=0,k=S.length;U<k;U++)S[U]=0}function m(S){f(S,0)}function f(S,U){const k=s.newAttributes,F=s.enabledAttributes,q=s.attributeDivisors;k[S]=1,F[S]===0&&(n.enableVertexAttribArray(S),F[S]=1),q[S]!==U&&(n.vertexAttribDivisor(S,U),q[S]=U)}function y(){const S=s.newAttributes,U=s.enabledAttributes;for(let k=0,F=U.length;k<F;k++)U[k]!==S[k]&&(n.disableVertexAttribArray(k),U[k]=0)}function g(S,U,k,F,q,B,G){G===!0?n.vertexAttribIPointer(S,U,k,q,B):n.vertexAttribPointer(S,U,k,F,q,B)}function x(S,U,k,F){v();const q=F.attributes,B=k.getAttributes(),G=U.defaultAttributeValues;for(const ee in B){const I=B[ee];if(I.location>=0){let z=q[ee];if(z===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(z=S.instanceColor)),z!==void 0){const Y=z.normalized,ae=z.itemSize,ve=e.get(z);if(ve===void 0)continue;const ye=ve.buffer,pe=ve.type,Z=ve.bytesPerElement,N=pe===n.INT||pe===n.UNSIGNED_INT||z.gpuType===ql;if(z.isInterleavedBufferAttribute){const W=z.data,O=W.stride,le=z.offset;if(W.isInstancedInterleavedBuffer){for(let re=0;re<I.locationSize;re++)f(I.location+re,W.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let re=0;re<I.locationSize;re++)m(I.location+re);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let re=0;re<I.locationSize;re++)g(I.location+re,ae/I.locationSize,pe,Y,O*Z,(le+ae/I.locationSize*re)*Z,N)}else{if(z.isInstancedBufferAttribute){for(let W=0;W<I.locationSize;W++)f(I.location+W,z.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let W=0;W<I.locationSize;W++)m(I.location+W);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let W=0;W<I.locationSize;W++)g(I.location+W,ae/I.locationSize,pe,Y,ae*Z,ae/I.locationSize*W*Z,N)}}else if(G!==void 0){const Y=G[ee];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(I.location,Y);break;case 3:n.vertexAttrib3fv(I.location,Y);break;case 4:n.vertexAttrib4fv(I.location,Y);break;default:n.vertexAttrib1fv(I.location,Y)}}}}y()}function T(){R();for(const S in i){const U=i[S];for(const k in U){const F=U[k];for(const q in F)u(F[q].object),delete F[q];delete U[k]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const U=i[S.id];for(const k in U){const F=U[k];for(const q in F)u(F[q].object),delete F[q];delete U[k]}delete i[S.id]}function E(S){for(const U in i){const k=i[U];if(k[S.id]===void 0)continue;const F=k[S.id];for(const q in F)u(F[q].object),delete F[q];delete k[S.id]}}function R(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function v_(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];t.update(p,i,1)}function l(c,u,d,h){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],u[_],h[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let _=0;for(let v=0;v<d;v++)_+=u[v]*h[v];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function y_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==fn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const R=E===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Nn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==bn&&!R)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function M_(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Fi,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const _=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{const y=s?0:i,g=y*4;let x=f.clippingState||null;l.value=x,x=u(_,h,g,p);for(let T=0;T!==g;++T)x[T]=t[T];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,_){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,_!==!0||m===null){const f=p+v*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let g=0,x=p;g!==v;++g,x+=4)o.copy(d[g]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function b_(n){let e=new WeakMap;function t(o,a){return a===el?o.mapping=Tr:a===tl&&(o.mapping=Er),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===el||a===tl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Vp(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const fr=4,Su=[.125,.215,.35,.446,.526,.582],zi=20,xa=new Es,Tu=new ze;let va=null,ya=0,Ma=0,ba=!1;const ki=(1+Math.sqrt(5))/2,lr=1/ki,Eu=[new V(-ki,lr,0),new V(ki,lr,0),new V(-lr,0,ki),new V(lr,0,ki),new V(0,ki,-lr),new V(0,ki,lr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],S_=new V;class wu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=S_}=s;va=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(va,ya,Ma),this._renderer.xr.enabled=ba,e.scissorTest=!1,eo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Tr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),va=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:bs,format:fn,colorSpace:qt,depthBuffer:!1},r=Au(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Au(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T_(s)),this._blurMaterial=E_(s,e,t)}return r}_compileMaterial(e){const t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,xa)}_sceneToCubeUV(e,t,i,r,s){const l=new $t(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Tu),d.toneMapping=Mi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const v=new Un({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),m=new wt(new Ss,v);let f=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,f=!0):(v.color.copy(Tu),f=!0);for(let g=0;g<6;g++){const x=g%3;x===0?(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[g],s.y,s.z)):x===1?(l.up.set(0,0,c[g]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[g],s.z)):(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[g]));const T=this._cubeSize;eo(r,x*T,g>2?T:0,T,T),d.setRenderTarget(r),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Tr||e.mapping===Er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ru());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new wt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;eo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,xa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Eu[(r-s-1)%Eu.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new wt(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*zi-1),v=s/_,m=isFinite(s)?1+Math.floor(u*v):zi;m>zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zi}`);const f=[];let y=0;for(let E=0;E<zi;++E){const R=E/v,b=Math.exp(-R*R/2);f.push(b),E===0?y+=b:E<m&&(y+=2*b)}for(let E=0;E<f.length;E++)f[E]=f[E]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:g}=this;h.dTheta.value=_,h.mipInt.value=g-i;const x=this._sizeLods[r],T=3*x*(r>g-fr?r-g+fr:0),w=4*(this._cubeSize-x);eo(t,T,w,3*x,2*x),l.setRenderTarget(t),l.render(d,xa)}}function T_(n){const e=[],t=[],i=[];let r=n;const s=n-fr+1+Su.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-fr?l=Su[o-n+fr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,v=3,m=2,f=1,y=new Float32Array(v*_*p),g=new Float32Array(m*_*p),x=new Float32Array(f*_*p);for(let w=0;w<p;w++){const E=w%3*2/3-1,R=w>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(b,v*_*w),g.set(h,m*_*w);const S=[w,w,w,w,w,w];x.set(S,f*_*w)}const T=new Kt;T.setAttribute("position",new Lt(y,v)),T.setAttribute("uv",new Lt(g,m)),T.setAttribute("faceIndex",new Lt(x,f)),e.push(T),r>fr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Au(n,e,t){const i=new bi(n,e,t);return i.texture.mapping=Po,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function eo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function E_(n,e,t){const i=new Float32Array(zi),r=new V(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Ru(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Cu(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function pc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function w_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===el||l===tl,u=l===Tr||l===Er;if(c||u){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new wu(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new wu(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function A_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ys("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function R_(n,e,t,i){const r={},s=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",o),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(d){const h=[],p=d.index,_=d.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let g=0,x=y.length;g<x;g+=3){const T=y[g+0],w=y[g+1],E=y[g+2];h.push(T,w,w,E,E,T)}}else if(_!==void 0){const y=_.array;v=_.version;for(let g=0,x=y.length/3-1;g<x;g+=3){const T=g+0,w=g+1,E=g+2;h.push(T,w,w,E,E,T)}}else return;const m=new(Fd(h)?Hd:zd)(h,1);m.version=v;const f=s.get(d);f&&e.remove(f),s.set(d,m)}function u(d){const h=s.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function C_(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,p){n.drawElements(i,p,s,h*o),t.update(p,i,1)}function c(h,p,_){_!==0&&(n.drawElementsInstanced(i,p,s,h*o,_),t.update(p,i,_))}function u(h,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,_);let m=0;for(let f=0;f<_;f++)m+=p[f];t.update(m,i,1)}function d(h,p,_,v){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,v,0,_);let f=0;for(let y=0;y<_;y++)f+=p[y]*v[y];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function P_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function I_(n,e,t){const i=new WeakMap,r=new ot;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var p=S;h!==void 0&&h.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],g=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const E=new Float32Array(T*w*4*d),R=new kd(E,T,w,d);R.type=bn,R.needsUpdate=!0;const b=x*4;for(let U=0;U<d;U++){const k=f[U],F=y[U],q=g[U],B=T*w*4*U;for(let G=0;G<k.count;G++){const ee=G*b;_===!0&&(r.fromBufferAttribute(k,G),E[B+ee+0]=r.x,E[B+ee+1]=r.y,E[B+ee+2]=r.z,E[B+ee+3]=0),v===!0&&(r.fromBufferAttribute(F,G),E[B+ee+4]=r.x,E[B+ee+5]=r.y,E[B+ee+6]=r.z,E[B+ee+7]=0),m===!0&&(r.fromBufferAttribute(q,G),E[B+ee+8]=r.x,E[B+ee+9]=r.y,E[B+ee+10]=r.z,E[B+ee+11]=q.itemSize===4?r.w:1)}}h={count:d,texture:R,size:new Ye(T,w)},i.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function L_(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const rh=new It,Pu=new Zd(1,1),sh=new kd,oh=new Ep,ah=new Wd,Iu=[],Lu=[],Du=new Float32Array(16),Uu=new Float32Array(9),Nu=new Float32Array(4);function Or(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Iu[r];if(s===void 0&&(s=new Float32Array(r),Iu[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uo(n,e){let t=Lu[e];t===void 0&&(t=new Int32Array(e),Lu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function D_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function U_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function N_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function F_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function k_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Nu.set(i),n.uniformMatrix2fv(this.addr,!1,Nu),Ut(t,i)}}function O_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Uu.set(i),n.uniformMatrix3fv(this.addr,!1,Uu),Ut(t,i)}}function B_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Du.set(i),n.uniformMatrix4fv(this.addr,!1,Du),Ut(t,i)}}function z_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function H_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function G_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function V_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function W_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function X_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function q_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function K_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function j_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Pu.compareFunction=Ud,s=Pu):s=rh,t.setTexture2D(e||s,r)}function Y_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||oh,r)}function $_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ah,r)}function Z_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||sh,r)}function J_(n){switch(n){case 5126:return D_;case 35664:return U_;case 35665:return N_;case 35666:return F_;case 35674:return k_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return H_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Z_}}function Q_(n,e){n.uniform1fv(this.addr,e)}function ex(n,e){const t=Or(e,this.size,2);n.uniform2fv(this.addr,t)}function tx(n,e){const t=Or(e,this.size,3);n.uniform3fv(this.addr,t)}function nx(n,e){const t=Or(e,this.size,4);n.uniform4fv(this.addr,t)}function ix(n,e){const t=Or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rx(n,e){const t=Or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sx(n,e){const t=Or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ox(n,e){n.uniform1iv(this.addr,e)}function ax(n,e){n.uniform2iv(this.addr,e)}function lx(n,e){n.uniform3iv(this.addr,e)}function cx(n,e){n.uniform4iv(this.addr,e)}function ux(n,e){n.uniform1uiv(this.addr,e)}function dx(n,e){n.uniform2uiv(this.addr,e)}function hx(n,e){n.uniform3uiv(this.addr,e)}function fx(n,e){n.uniform4uiv(this.addr,e)}function px(n,e,t){const i=this.cache,r=e.length,s=Uo(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||rh,s[o])}function mx(n,e,t){const i=this.cache,r=e.length,s=Uo(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||oh,s[o])}function gx(n,e,t){const i=this.cache,r=e.length,s=Uo(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ah,s[o])}function _x(n,e,t){const i=this.cache,r=e.length,s=Uo(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||sh,s[o])}function xx(n){switch(n){case 5126:return Q_;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return rx;case 35676:return sx;case 5124:case 35670:return ox;case 35667:case 35671:return ax;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return ux;case 36294:return dx;case 36295:return hx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return _x}}class vx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=J_(t.type)}}class yx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xx(t.type)}}class Mx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Sa=/(\w+)(\])?(\[|\.)?/g;function Fu(n,e){n.seq.push(e),n.map[e.id]=e}function bx(n,e,t){const i=n.name,r=i.length;for(Sa.lastIndex=0;;){const s=Sa.exec(i),o=Sa.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Fu(t,c===void 0?new vx(a,n,e):new yx(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Mx(a),Fu(t,d)),t=d}}}class co{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);bx(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function ku(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Sx=37297;let Tx=0;function Ex(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ou=new $e;function wx(n){rt._getMatrix(Ou,rt.workingColorSpace,n);const e=`mat3( ${Ou.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case xo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ex(n.getShaderSource(e),a)}else return s}function Ax(n,e){const t=wx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rx(n,e){let t;switch(e){case Ff:t="Linear";break;case kf:t="Reinhard";break;case Of:t="Cineon";break;case Bf:t="ACESFilmic";break;case Hf:t="AgX";break;case Gf:t="Neutral";break;case zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const to=new V;function Cx(){rt.getLuminanceCoefficients(to);const n=to.x.toFixed(4),e=to.y.toFixed(4),t=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Px(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function Ix(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Lx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Qr(n){return n!==""}function zu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(n){return n.replace(Dx,Nx)}const Ux=new Map;function Nx(n,e){let t=Ze[e];if(t===void 0){const i=Ux.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Dl(t)}const Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(n){return n.replace(Fx,kx)}function kx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Vu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ox(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Bx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Tr:case Er:e="ENVMAP_TYPE_CUBE";break;case Po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Er&&(e="ENVMAP_MODE_REFRACTION"),e}function Hx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Co:e="ENVMAP_BLENDING_MULTIPLY";break;case Uf:e="ENVMAP_BLENDING_MIX";break;case Nf:e="ENVMAP_BLENDING_ADD";break}return e}function Gx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Vx(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Ox(t),c=Bx(t),u=zx(t),d=Hx(t),h=Gx(t),p=Px(t),_=Ix(s),v=r.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Qr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Qr).join(`
`),f.length>0&&(f+=`
`)):(m=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),f=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ax("linearToOutputTexel",t.outputColorSpace),Cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),o=Dl(o),o=zu(o,t),o=Hu(o,t),a=Dl(a),a=zu(a,t),a=Hu(a,t),o=Gu(o),a=Gu(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const g=y+m+o,x=y+f+a,T=ku(r,r.VERTEX_SHADER,g),w=ku(r,r.FRAGMENT_SHADER,x);r.attachShader(v,T),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(U){if(n.debug.checkShaderErrors){const k=r.getProgramInfoLog(v)||"",F=r.getShaderInfoLog(T)||"",q=r.getShaderInfoLog(w)||"",B=k.trim(),G=F.trim(),ee=q.trim();let I=!0,z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,w);else{const Y=Bu(r,T,"vertex"),ae=Bu(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+B+`
`+Y+`
`+ae)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(G===""||ee==="")&&(z=!1);z&&(U.diagnostics={runnable:I,programLog:B,vertexShader:{log:G,prefix:m},fragmentShader:{log:ee,prefix:f}})}r.deleteShader(T),r.deleteShader(w),R=new co(r,v),b=Lx(r,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,Sx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}let Wx=0;class Xx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new qx(e),t.set(e,i)),i}}class qx{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}}function Kx(n,e,t,i,r,s,o){const a=new Od,l=new Xx,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,U,k,F){const q=k.fog,B=F.geometry,G=b.isMeshStandardMaterial?k.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),I=ee&&ee.mapping===Po?ee.image.height:null,z=_[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const Y=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ae=Y!==void 0?Y.length:0;let ve=0;B.morphAttributes.position!==void 0&&(ve=1),B.morphAttributes.normal!==void 0&&(ve=2),B.morphAttributes.color!==void 0&&(ve=3);let ye,pe,Z,N;if(z){const at=In[z];ye=at.vertexShader,pe=at.fragmentShader}else ye=b.vertexShader,pe=b.fragmentShader,l.update(b),Z=l.getVertexShaderID(b),N=l.getFragmentShaderID(b);const W=n.getRenderTarget(),O=n.state.buffers.depth.getReversed(),le=F.isInstancedMesh===!0,re=F.isBatchedMesh===!0,me=!!b.map,Re=!!b.matcap,C=!!ee,Fe=!!b.aoMap,Ue=!!b.lightMap,be=!!b.bumpMap,he=!!b.normalMap,D=!!b.displacementMap,X=!!b.emissiveMap,J=!!b.metalnessMap,Pe=!!b.roughnessMap,ce=b.anisotropy>0,P=b.clearcoat>0,M=b.dispersion>0,H=b.iridescence>0,$=b.sheen>0,oe=b.transmission>0,Q=ce&&!!b.anisotropyMap,Ce=P&&!!b.clearcoatMap,ge=P&&!!b.clearcoatNormalMap,Me=P&&!!b.clearcoatRoughnessMap,Le=H&&!!b.iridescenceMap,_e=H&&!!b.iridescenceThicknessMap,we=$&&!!b.sheenColorMap,He=$&&!!b.sheenRoughnessMap,ke=!!b.specularMap,Te=!!b.specularColorMap,je=!!b.specularIntensityMap,L=oe&&!!b.transmissionMap,se=oe&&!!b.thicknessMap,ue=!!b.gradientMap,Se=!!b.alphaMap,fe=b.alphaTest>0,de=!!b.alphaHash,Ie=!!b.extensions;let qe=Mi;b.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(qe=n.toneMapping);const ht={shaderID:z,shaderType:b.type,shaderName:b.name,vertexShader:ye,fragmentShader:pe,defines:b.defines,customVertexShaderID:Z,customFragmentShaderID:N,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:re,batchingColor:re&&F._colorsTexture!==null,instancing:le,instancingColor:le&&F.instanceColor!==null,instancingMorph:le&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:qt,alphaToCoverage:!!b.alphaToCoverage,map:me,matcap:Re,envMap:C,envMapMode:C&&ee.mapping,envMapCubeUVHeight:I,aoMap:Fe,lightMap:Ue,bumpMap:be,normalMap:he,displacementMap:h&&D,emissiveMap:X,normalMapObjectSpace:he&&b.normalMapType===jf,normalMapTangentSpace:he&&b.normalMapType===Io,metalnessMap:J,roughnessMap:Pe,anisotropy:ce,anisotropyMap:Q,clearcoat:P,clearcoatMap:Ce,clearcoatNormalMap:ge,clearcoatRoughnessMap:Me,dispersion:M,iridescence:H,iridescenceMap:Le,iridescenceThicknessMap:_e,sheen:$,sheenColorMap:we,sheenRoughnessMap:He,specularMap:ke,specularColorMap:Te,specularIntensityMap:je,transmission:oe,transmissionMap:L,thicknessMap:se,gradientMap:ue,opaque:b.transparent===!1&&b.blending===_r&&b.alphaToCoverage===!1,alphaMap:Se,alphaTest:fe,alphaHash:de,combine:b.combine,mapUv:me&&v(b.map.channel),aoMapUv:Fe&&v(b.aoMap.channel),lightMapUv:Ue&&v(b.lightMap.channel),bumpMapUv:be&&v(b.bumpMap.channel),normalMapUv:he&&v(b.normalMap.channel),displacementMapUv:D&&v(b.displacementMap.channel),emissiveMapUv:X&&v(b.emissiveMap.channel),metalnessMapUv:J&&v(b.metalnessMap.channel),roughnessMapUv:Pe&&v(b.roughnessMap.channel),anisotropyMapUv:Q&&v(b.anisotropyMap.channel),clearcoatMapUv:Ce&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:He&&v(b.sheenRoughnessMap.channel),specularMapUv:ke&&v(b.specularMap.channel),specularColorMapUv:Te&&v(b.specularColorMap.channel),specularIntensityMapUv:je&&v(b.specularIntensityMap.channel),transmissionMapUv:L&&v(b.transmissionMap.channel),thicknessMapUv:se&&v(b.thicknessMap.channel),alphaMapUv:Se&&v(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(he||ce),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(me||Se),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:O,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ve,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:me&&b.map.isVideoTexture===!0&&rt.getTransfer(b.map.colorSpace)===pt,decodeVideoTextureEmissive:X&&b.emissiveMap.isVideoTexture===!0&&rt.getTransfer(b.emissiveMap.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ln,flipSided:b.side===Zt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function f(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const U in b.defines)S.push(U),S.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(y(S,b),g(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function g(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=_[b.type];let U;if(S){const k=In[S];U=Bp.clone(k.uniforms)}else U=b.uniforms;return U}function T(b,S){let U;for(let k=0,F=u.length;k<F;k++){const q=u[k];if(q.cacheKey===S){U=q,++U.usedTimes;break}}return U===void 0&&(U=new Vx(n,S,b,s),u.push(U)),U}function w(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function E(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:R}}function jx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Yx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Wu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,h,p,_,v,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:_,renderOrder:d.renderOrder,z:v,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=_,f.renderOrder=d.renderOrder,f.z=v,f.group=m),e++,f}function a(d,h,p,_,v,m){const f=o(d,h,p,_,v,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(d,h,p,_,v,m){const f=o(d,h,p,_,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||Yx),i.length>1&&i.sort(h||Wu),r.length>1&&r.sort(h||Wu)}function u(){for(let d=e,h=n.length;d<h;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function $x(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Xu,n.set(i,[o])):r>=s.length?(o=new Xu,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Zx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new ze};break;case"SpotLight":t={position:new V,direction:new V,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function Jx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Qx=0;function ev(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tv(n){const e=new Zx,t=Jx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);const r=new V,s=new Je,o=new Je;function a(c){let u=0,d=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,_=0,v=0,m=0,f=0,y=0,g=0,x=0,T=0,w=0,E=0;c.sort(ev);for(let b=0,S=c.length;b<S;b++){const U=c[b],k=U.color,F=U.intensity,q=U.distance,B=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=k.r*F,d+=k.g*F,h+=k.b*F;else if(U.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(U.sh.coefficients[G],F);E++}else if(U.isDirectionalLight){const G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ee=U.shadow,I=t.get(U);I.shadowIntensity=ee.intensity,I.shadowBias=ee.bias,I.shadowNormalBias=ee.normalBias,I.shadowRadius=ee.radius,I.shadowMapSize=ee.mapSize,i.directionalShadow[p]=I,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=U.shadow.matrix,y++}i.directional[p]=G,p++}else if(U.isSpotLight){const G=e.get(U);G.position.setFromMatrixPosition(U.matrixWorld),G.color.copy(k).multiplyScalar(F),G.distance=q,G.coneCos=Math.cos(U.angle),G.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),G.decay=U.decay,i.spot[v]=G;const ee=U.shadow;if(U.map&&(i.spotLightMap[T]=U.map,T++,ee.updateMatrices(U),U.castShadow&&w++),i.spotLightMatrix[v]=ee.matrix,U.castShadow){const I=t.get(U);I.shadowIntensity=ee.intensity,I.shadowBias=ee.bias,I.shadowNormalBias=ee.normalBias,I.shadowRadius=ee.radius,I.shadowMapSize=ee.mapSize,i.spotShadow[v]=I,i.spotShadowMap[v]=B,x++}v++}else if(U.isRectAreaLight){const G=e.get(U);G.color.copy(k).multiplyScalar(F),G.halfWidth.set(U.width*.5,0,0),G.halfHeight.set(0,U.height*.5,0),i.rectArea[m]=G,m++}else if(U.isPointLight){const G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),G.distance=U.distance,G.decay=U.decay,U.castShadow){const ee=U.shadow,I=t.get(U);I.shadowIntensity=ee.intensity,I.shadowBias=ee.bias,I.shadowNormalBias=ee.normalBias,I.shadowRadius=ee.radius,I.shadowMapSize=ee.mapSize,I.shadowCameraNear=ee.camera.near,I.shadowCameraFar=ee.camera.far,i.pointShadow[_]=I,i.pointShadowMap[_]=B,i.pointShadowMatrix[_]=U.shadow.matrix,g++}i.point[_]=G,_++}else if(U.isHemisphereLight){const G=e.get(U);G.skyColor.copy(U.color).multiplyScalar(F),G.groundColor.copy(U.groundColor).multiplyScalar(F),i.hemi[f]=G,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const R=i.hash;(R.directionalLength!==p||R.pointLength!==_||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==y||R.numPointShadows!==g||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,R.directionalLength=p,R.pointLength=_,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=y,R.numPointShadows=g,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=E,i.version=Qx++)}function l(c,u){let d=0,h=0,p=0,_=0,v=0;const m=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const g=c[f];if(g.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(g.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(g.isRectAreaLight){const x=i.rectArea[_];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(g.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(g.width*.5,0,0),x.halfHeight.set(0,g.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(g.isPointLight){const x=i.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function qu(n){const e=new tv(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function nv(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new qu(n),e.set(r,[a])):s>=o.length?(a=new qu(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sv(n,e,t){let i=new ic;const r=new Ye,s=new Ye,o=new ot,a=new im({depthPacking:Kf}),l=new rm,c={},u=t.maxTextureSize,d={[ti]:Zt,[Zt]:ti,[Ln]:Ln},h=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:iv,fragmentShader:rv}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new Kt;_.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new wt(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bd;let f=this.type;this.render=function(w,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(yi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const F=f!==Xn&&this.type===Xn,q=f===Xn&&this.type!==Xn;for(let B=0,G=w.length;B<G;B++){const ee=w[B],I=ee.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const z=I.getFrameExtents();if(r.multiply(z),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/z.x),r.x=s.x*z.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/z.y),r.y=s.y*z.y,I.mapSize.y=s.y)),I.map===null||F===!0||q===!0){const ae=this.type!==Xn?{minFilter:Xt,magFilter:Xt}:{};I.map!==null&&I.map.dispose(),I.map=new bi(r.x,r.y,ae),I.map.texture.name=ee.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();const Y=I.getViewportCount();for(let ae=0;ae<Y;ae++){const ve=I.getViewport(ae);o.set(s.x*ve.x,s.y*ve.y,s.x*ve.z,s.y*ve.w),k.viewport(o),I.updateMatrices(ee,ae),i=I.getFrustum(),x(E,R,I.camera,ee,this.type)}I.isPointLightShadow!==!0&&this.type===Xn&&y(I,R),I.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,U)};function y(w,E){const R=e.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new bi(r.x,r.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,R,h,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,R,p,v,null)}function g(w,E,R,b){let S=null;const U=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)S=U;else if(S=R.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const k=S.uuid,F=E.uuid;let q=c[k];q===void 0&&(q={},c[k]=q);let B=q[F];B===void 0&&(B=S.clone(),q[F]=B,E.addEventListener("dispose",T)),S=B}if(S.visible=E.visible,S.wireframe=E.wireframe,b===Xn?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:d[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=n.properties.get(S);k.light=R}return S}function x(w,E,R,b,S){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Xn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const F=e.update(w),q=w.material;if(Array.isArray(q)){const B=F.groups;for(let G=0,ee=B.length;G<ee;G++){const I=B[G],z=q[I.materialIndex];if(z&&z.visible){const Y=g(w,z,b,S);w.onBeforeShadow(n,w,E,R,F,Y,I),n.renderBufferDirect(R,null,F,Y,w,I),w.onAfterShadow(n,w,E,R,F,Y,I)}}}else if(q.visible){const B=g(w,q,b,S);w.onBeforeShadow(n,w,E,R,F,B,null),n.renderBufferDirect(R,null,F,B,w,null),w.onAfterShadow(n,w,E,R,F,B,null)}}const k=w.children;for(let F=0,q=k.length;F<q;F++)x(k[F],E,R,b,S)}function T(w){w.target.removeEventListener("dispose",T);for(const R in c){const b=c[R],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const ov={[Ka]:ja,[Ya]:Ja,[$a]:Qa,[Sr]:Za,[ja]:Ka,[Ja]:Ya,[Qa]:$a,[Za]:Sr};function av(n,e){function t(){let L=!1;const se=new ot;let ue=null;const Se=new ot(0,0,0,0);return{setMask:function(fe){ue!==fe&&!L&&(n.colorMask(fe,fe,fe,fe),ue=fe)},setLocked:function(fe){L=fe},setClear:function(fe,de,Ie,qe,ht){ht===!0&&(fe*=qe,de*=qe,Ie*=qe),se.set(fe,de,Ie,qe),Se.equals(se)===!1&&(n.clearColor(fe,de,Ie,qe),Se.copy(se))},reset:function(){L=!1,ue=null,Se.set(-1,0,0,0)}}}function i(){let L=!1,se=!1,ue=null,Se=null,fe=null;return{setReversed:function(de){if(se!==de){const Ie=e.get("EXT_clip_control");de?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),se=de;const qe=fe;fe=null,this.setClear(qe)}},getReversed:function(){return se},setTest:function(de){de?W(n.DEPTH_TEST):O(n.DEPTH_TEST)},setMask:function(de){ue!==de&&!L&&(n.depthMask(de),ue=de)},setFunc:function(de){if(se&&(de=ov[de]),Se!==de){switch(de){case Ka:n.depthFunc(n.NEVER);break;case ja:n.depthFunc(n.ALWAYS);break;case Ya:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case $a:n.depthFunc(n.EQUAL);break;case Za:n.depthFunc(n.GEQUAL);break;case Ja:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=de}},setLocked:function(de){L=de},setClear:function(de){fe!==de&&(se&&(de=1-de),n.clearDepth(de),fe=de)},reset:function(){L=!1,ue=null,Se=null,fe=null,se=!1}}}function r(){let L=!1,se=null,ue=null,Se=null,fe=null,de=null,Ie=null,qe=null,ht=null;return{setTest:function(at){L||(at?W(n.STENCIL_TEST):O(n.STENCIL_TEST))},setMask:function(at){se!==at&&!L&&(n.stencilMask(at),se=at)},setFunc:function(at,On,wn){(ue!==at||Se!==On||fe!==wn)&&(n.stencilFunc(at,On,wn),ue=at,Se=On,fe=wn)},setOp:function(at,On,wn){(de!==at||Ie!==On||qe!==wn)&&(n.stencilOp(at,On,wn),de=at,Ie=On,qe=wn)},setLocked:function(at){L=at},setClear:function(at){ht!==at&&(n.clearStencil(at),ht=at)},reset:function(){L=!1,se=null,ue=null,Se=null,fe=null,de=null,Ie=null,qe=null,ht=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,p=[],_=null,v=!1,m=null,f=null,y=null,g=null,x=null,T=null,w=null,E=new ze(0,0,0),R=0,b=!1,S=null,U=null,k=null,F=null,q=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ee=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(I)[1]),G=ee>=1):I.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),G=ee>=2);let z=null,Y={};const ae=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),ye=new ot().fromArray(ae),pe=new ot().fromArray(ve);function Z(L,se,ue,Se){const fe=new Uint8Array(4),de=n.createTexture();n.bindTexture(L,de),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<ue;Ie++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(se+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return de}const N={};N[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),N[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),N[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(n.DEPTH_TEST),o.setFunc(Sr),be(!1),he(Rc),W(n.CULL_FACE),Fe(yi);function W(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function O(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function le(L,se){return d[L]!==se?(n.bindFramebuffer(L,se),d[L]=se,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=se),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=se),!0):!1}function re(L,se){let ue=p,Se=!1;if(L){ue=h.get(se),ue===void 0&&(ue=[],h.set(se,ue));const fe=L.textures;if(ue.length!==fe.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ie=fe.length;de<Ie;de++)ue[de]=n.COLOR_ATTACHMENT0+de;ue.length=fe.length,Se=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ue)}function me(L){return _!==L?(n.useProgram(L),_=L,!0):!1}const Re={[Bi]:n.FUNC_ADD,[_f]:n.FUNC_SUBTRACT,[xf]:n.FUNC_REVERSE_SUBTRACT};Re[vf]=n.MIN,Re[yf]=n.MAX;const C={[Mf]:n.ZERO,[bf]:n.ONE,[Sf]:n.SRC_COLOR,[Xa]:n.SRC_ALPHA,[Cf]:n.SRC_ALPHA_SATURATE,[Af]:n.DST_COLOR,[Ef]:n.DST_ALPHA,[Tf]:n.ONE_MINUS_SRC_COLOR,[qa]:n.ONE_MINUS_SRC_ALPHA,[Rf]:n.ONE_MINUS_DST_COLOR,[wf]:n.ONE_MINUS_DST_ALPHA,[Pf]:n.CONSTANT_COLOR,[If]:n.ONE_MINUS_CONSTANT_COLOR,[Lf]:n.CONSTANT_ALPHA,[Df]:n.ONE_MINUS_CONSTANT_ALPHA};function Fe(L,se,ue,Se,fe,de,Ie,qe,ht,at){if(L===yi){v===!0&&(O(n.BLEND),v=!1);return}if(v===!1&&(W(n.BLEND),v=!0),L!==gf){if(L!==m||at!==b){if((f!==Bi||x!==Bi)&&(n.blendEquation(n.FUNC_ADD),f=Bi,x=Bi),at)switch(L){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cc:n.blendFunc(n.ONE,n.ONE);break;case Pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ic:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,g=null,T=null,w=null,E.set(0,0,0),R=0,m=L,b=at}return}fe=fe||se,de=de||ue,Ie=Ie||Se,(se!==f||fe!==x)&&(n.blendEquationSeparate(Re[se],Re[fe]),f=se,x=fe),(ue!==y||Se!==g||de!==T||Ie!==w)&&(n.blendFuncSeparate(C[ue],C[Se],C[de],C[Ie]),y=ue,g=Se,T=de,w=Ie),(qe.equals(E)===!1||ht!==R)&&(n.blendColor(qe.r,qe.g,qe.b,ht),E.copy(qe),R=ht),m=L,b=!1}function Ue(L,se){L.side===Ln?O(n.CULL_FACE):W(n.CULL_FACE);let ue=L.side===Zt;se&&(ue=!ue),be(ue),L.blending===_r&&L.transparent===!1?Fe(yi):Fe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const Se=L.stencilWrite;a.setTest(Se),Se&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),X(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):O(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(L){S!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),S=L)}function he(L){L!==pf?(W(n.CULL_FACE),L!==U&&(L===Rc?n.cullFace(n.BACK):L===mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):O(n.CULL_FACE),U=L}function D(L){L!==k&&(G&&n.lineWidth(L),k=L)}function X(L,se,ue){L?(W(n.POLYGON_OFFSET_FILL),(F!==se||q!==ue)&&(n.polygonOffset(se,ue),F=se,q=ue)):O(n.POLYGON_OFFSET_FILL)}function J(L){L?W(n.SCISSOR_TEST):O(n.SCISSOR_TEST)}function Pe(L){L===void 0&&(L=n.TEXTURE0+B-1),z!==L&&(n.activeTexture(L),z=L)}function ce(L,se,ue){ue===void 0&&(z===null?ue=n.TEXTURE0+B-1:ue=z);let Se=Y[ue];Se===void 0&&(Se={type:void 0,texture:void 0},Y[ue]=Se),(Se.type!==L||Se.texture!==se)&&(z!==ue&&(n.activeTexture(ue),z=ue),n.bindTexture(L,se||N[L]),Se.type=L,Se.texture=se)}function P(){const L=Y[z];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(L){ye.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ye.copy(L))}function He(L){pe.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),pe.copy(L))}function ke(L,se){let ue=c.get(se);ue===void 0&&(ue=new WeakMap,c.set(se,ue));let Se=ue.get(L);Se===void 0&&(Se=n.getUniformBlockIndex(se,L.name),ue.set(L,Se))}function Te(L,se){const Se=c.get(se).get(L);l.get(se)!==Se&&(n.uniformBlockBinding(se,Se,L.__bindingPointIndex),l.set(se,Se))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},z=null,Y={},d={},h=new WeakMap,p=[],_=null,v=!1,m=null,f=null,y=null,g=null,x=null,T=null,w=null,E=new ze(0,0,0),R=0,b=!1,S=null,U=null,k=null,F=null,q=null,ye.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:O,bindFramebuffer:le,drawBuffers:re,useProgram:me,setBlending:Fe,setMaterial:Ue,setFlipSided:be,setCullFace:he,setLineWidth:D,setPolygonOffset:X,setScissorTest:J,activeTexture:Pe,bindTexture:ce,unbindTexture:P,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:Le,texImage3D:_e,updateUBOMapping:ke,uniformBlockBinding:Te,texStorage2D:ge,texStorage3D:Me,texSubImage2D:$,texSubImage3D:oe,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ce,scissor:we,viewport:He,reset:je}}function lv(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,M){return p?new OffscreenCanvas(P,M):vs("canvas")}function v(P,M,H){let $=1;const oe=ce(P);if((oe.width>H||oe.height>H)&&($=H/Math.max(oe.width,oe.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor($*oe.width),Ce=Math.floor($*oe.height);d===void 0&&(d=_(Q,Ce));const ge=M?_(Q,Ce):d;return ge.width=Q,ge.height=Ce,ge.getContext("2d").drawImage(P,0,0,Q,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Q+"x"+Ce+")."),ge}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(P,M,H,$,oe=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=M;if(M===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),M===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){const Ce=oe?xo:rt.getTransfer($);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=Ce===pt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(P,M){let H;return P?M===null||M===Xi||M===ps?H=n.DEPTH24_STENCIL8:M===bn?H=n.DEPTH32F_STENCIL8:M===fs&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Xi||M===ps?H=n.DEPTH_COMPONENT24:M===bn?H=n.DEPTH_COMPONENT32F:M===fs&&(H=n.DEPTH_COMPONENT16),H}function T(P,M){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xt&&P.minFilter!==sn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function w(P){const M=P.target;M.removeEventListener("dispose",w),R(M),M.isVideoTexture&&u.delete(M)}function E(P){const M=P.target;M.removeEventListener("dispose",E),S(M)}function R(P){const M=i.get(P);if(M.__webglInit===void 0)return;const H=P.source,$=h.get(H);if($){const oe=$[M.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&b(P),Object.keys($).length===0&&h.delete(H)}i.remove(P)}function b(P){const M=i.get(P);n.deleteTexture(M.__webglTexture);const H=P.source,$=h.get(H);delete $[M.__cacheKey],o.memory.textures--}function S(P){const M=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let oe=0;oe<M.__webglFramebuffer[$].length;oe++)n.deleteFramebuffer(M.__webglFramebuffer[$][oe]);else n.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)n.deleteFramebuffer(M.__webglFramebuffer[$]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=P.textures;for(let $=0,oe=H.length;$<oe;$++){const Q=i.get(H[$]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(H[$])}i.remove(P)}let U=0;function k(){U=0}function F(){const P=U;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),U+=1,P}function q(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function B(P,M){const H=i.get(P);if(P.isVideoTexture&&J(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(H,P,M);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function G(P,M){const H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){N(H,P,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function ee(P,M){const H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){N(H,P,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function I(P,M){const H=i.get(P);if(P.version>0&&H.__version!==P.version){W(H,P,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}const z={[wr]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[_o]:n.MIRRORED_REPEAT},Y={[Xt]:n.NEAREST,[Ed]:n.NEAREST_MIPMAP_NEAREST,[Jr]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[ro]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},ae={[Yf]:n.NEVER,[tp]:n.ALWAYS,[$f]:n.LESS,[Ud]:n.LEQUAL,[Zf]:n.EQUAL,[ep]:n.GEQUAL,[Jf]:n.GREATER,[Qf]:n.NOTEQUAL};function ve(P,M){if(M.type===bn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===sn||M.magFilter===ro||M.magFilter===Jr||M.magFilter===Zn||M.minFilter===sn||M.minFilter===ro||M.minFilter===Jr||M.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,z[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,z[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,z[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Y[M.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Y[M.minFilter]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ae[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Xt||M.minFilter!==Jr&&M.minFilter!==Zn||M.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ye(P,M){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",w));const $=M.source;let oe=h.get($);oe===void 0&&(oe={},h.set($,oe));const Q=q(M);if(Q!==P.__cacheKey){oe[Q]===void 0&&(oe[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),oe[Q].usedTimes++;const Ce=oe[P.__cacheKey];Ce!==void 0&&(oe[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&b(M)),P.__cacheKey=Q,P.__webglTexture=oe[Q].texture}return H}function pe(P,M,H){return Math.floor(Math.floor(P/H)/M)}function Z(P,M,H,$){const Q=P.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,$,M.data);else{Q.sort((_e,we)=>_e.start-we.start);let Ce=0;for(let _e=1;_e<Q.length;_e++){const we=Q[Ce],He=Q[_e],ke=we.start+we.count,Te=pe(He.start,M.width,4),je=pe(we.start,M.width,4);He.start<=ke+1&&Te===je&&pe(He.start+He.count-1,M.width,4)===Te?we.count=Math.max(we.count,He.start+He.count-we.start):(++Ce,Q[Ce]=He)}Q.length=Ce+1;const ge=n.getParameter(n.UNPACK_ROW_LENGTH),Me=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let _e=0,we=Q.length;_e<we;_e++){const He=Q[_e],ke=Math.floor(He.start/4),Te=Math.ceil(He.count/4),je=ke%M.width,L=Math.floor(ke/M.width),se=Te,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,je,L,se,ue,H,$,M.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function N(P,M,H){let $=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=n.TEXTURE_3D);const oe=ye(P,M),Q=M.source;t.bindTexture($,P.__webglTexture,n.TEXTURE0+H);const Ce=i.get(Q);if(Q.version!==Ce.__version||oe===!0){t.activeTexture(n.TEXTURE0+H);const ge=rt.getPrimaries(rt.workingColorSpace),Me=M.colorSpace===pi?null:rt.getPrimaries(M.colorSpace),Le=M.colorSpace===pi||ge===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let _e=v(M.image,!1,r.maxTextureSize);_e=Pe(M,_e);const we=s.convert(M.format,M.colorSpace),He=s.convert(M.type);let ke=g(M.internalFormat,we,He,M.colorSpace,M.isVideoTexture);ve($,M);let Te;const je=M.mipmaps,L=M.isVideoTexture!==!0,se=Ce.__version===void 0||oe===!0,ue=Q.dataReady,Se=T(M,_e);if(M.isDepthTexture)ke=x(M.format===gs,M.type),se&&(L?t.texStorage2D(n.TEXTURE_2D,1,ke,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,ke,_e.width,_e.height,0,we,He,null));else if(M.isDataTexture)if(je.length>0){L&&se&&t.texStorage2D(n.TEXTURE_2D,Se,ke,je[0].width,je[0].height);for(let fe=0,de=je.length;fe<de;fe++)Te=je[fe],L?ue&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Te.width,Te.height,we,He,Te.data):t.texImage2D(n.TEXTURE_2D,fe,ke,Te.width,Te.height,0,we,He,Te.data);M.generateMipmaps=!1}else L?(se&&t.texStorage2D(n.TEXTURE_2D,Se,ke,_e.width,_e.height),ue&&Z(M,_e,we,He)):t.texImage2D(n.TEXTURE_2D,0,ke,_e.width,_e.height,0,we,He,_e.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){L&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ke,je[0].width,je[0].height,_e.depth);for(let fe=0,de=je.length;fe<de;fe++)if(Te=je[fe],M.format!==fn)if(we!==null)if(L){if(ue)if(M.layerUpdates.size>0){const Ie=bu(Te.width,Te.height,M.format,M.type);for(const qe of M.layerUpdates){const ht=Te.data.subarray(qe*Ie/Te.data.BYTES_PER_ELEMENT,(qe+1)*Ie/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,qe,Te.width,Te.height,1,we,ht)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Te.width,Te.height,_e.depth,we,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,ke,Te.width,Te.height,_e.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Te.width,Te.height,_e.depth,we,He,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,ke,Te.width,Te.height,_e.depth,0,we,He,Te.data)}else{L&&se&&t.texStorage2D(n.TEXTURE_2D,Se,ke,je[0].width,je[0].height);for(let fe=0,de=je.length;fe<de;fe++)Te=je[fe],M.format!==fn?we!==null?L?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,ke,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ue&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Te.width,Te.height,we,He,Te.data):t.texImage2D(n.TEXTURE_2D,fe,ke,Te.width,Te.height,0,we,He,Te.data)}else if(M.isDataArrayTexture)if(L){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ke,_e.width,_e.height,_e.depth),ue)if(M.layerUpdates.size>0){const fe=bu(_e.width,_e.height,M.format,M.type);for(const de of M.layerUpdates){const Ie=_e.data.subarray(de*fe/_e.data.BYTES_PER_ELEMENT,(de+1)*fe/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,_e.width,_e.height,1,we,He,Ie)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,we,He,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,_e.width,_e.height,_e.depth,0,we,He,_e.data);else if(M.isData3DTexture)L?(se&&t.texStorage3D(n.TEXTURE_3D,Se,ke,_e.width,_e.height,_e.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,we,He,_e.data)):t.texImage3D(n.TEXTURE_3D,0,ke,_e.width,_e.height,_e.depth,0,we,He,_e.data);else if(M.isFramebufferTexture){if(se)if(L)t.texStorage2D(n.TEXTURE_2D,Se,ke,_e.width,_e.height);else{let fe=_e.width,de=_e.height;for(let Ie=0;Ie<Se;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,ke,fe,de,0,we,He,null),fe>>=1,de>>=1}}else if(je.length>0){if(L&&se){const fe=ce(je[0]);t.texStorage2D(n.TEXTURE_2D,Se,ke,fe.width,fe.height)}for(let fe=0,de=je.length;fe<de;fe++)Te=je[fe],L?ue&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,we,He,Te):t.texImage2D(n.TEXTURE_2D,fe,ke,we,He,Te);M.generateMipmaps=!1}else if(L){if(se){const fe=ce(_e);t.texStorage2D(n.TEXTURE_2D,Se,ke,fe.width,fe.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,He,_e)}else t.texImage2D(n.TEXTURE_2D,0,ke,we,He,_e);m(M)&&f($),Ce.__version=Q.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function W(P,M,H){if(M.image.length!==6)return;const $=ye(P,M),oe=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);const Q=i.get(oe);if(oe.version!==Q.__version||$===!0){t.activeTexture(n.TEXTURE0+H);const Ce=rt.getPrimaries(rt.workingColorSpace),ge=M.colorSpace===pi?null:rt.getPrimaries(M.colorSpace),Me=M.colorSpace===pi||Ce===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Le=M.isCompressedTexture||M.image[0].isCompressedTexture,_e=M.image[0]&&M.image[0].isDataTexture,we=[];for(let de=0;de<6;de++)!Le&&!_e?we[de]=v(M.image[de],!0,r.maxCubemapSize):we[de]=_e?M.image[de].image:M.image[de],we[de]=Pe(M,we[de]);const He=we[0],ke=s.convert(M.format,M.colorSpace),Te=s.convert(M.type),je=g(M.internalFormat,ke,Te,M.colorSpace),L=M.isVideoTexture!==!0,se=Q.__version===void 0||$===!0,ue=oe.dataReady;let Se=T(M,He);ve(n.TEXTURE_CUBE_MAP,M);let fe;if(Le){L&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,je,He.width,He.height);for(let de=0;de<6;de++){fe=we[de].mipmaps;for(let Ie=0;Ie<fe.length;Ie++){const qe=fe[Ie];M.format!==fn?ke!==null?L?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,0,0,qe.width,qe.height,ke,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,je,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,0,0,qe.width,qe.height,ke,Te,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,je,qe.width,qe.height,0,ke,Te,qe.data)}}}else{if(fe=M.mipmaps,L&&se){fe.length>0&&Se++;const de=ce(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,je,de.width,de.height)}for(let de=0;de<6;de++)if(_e){L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,we[de].width,we[de].height,ke,Te,we[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,je,we[de].width,we[de].height,0,ke,Te,we[de].data);for(let Ie=0;Ie<fe.length;Ie++){const ht=fe[Ie].image[de].image;L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,0,0,ht.width,ht.height,ke,Te,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,je,ht.width,ht.height,0,ke,Te,ht.data)}}else{L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ke,Te,we[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,je,ke,Te,we[de]);for(let Ie=0;Ie<fe.length;Ie++){const qe=fe[Ie];L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,0,0,ke,Te,qe.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,je,ke,Te,qe.image[de])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),Q.__version=oe.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function O(P,M,H,$,oe,Q){const Ce=s.convert(H.format,H.colorSpace),ge=s.convert(H.type),Me=g(H.internalFormat,Ce,ge,H.colorSpace),Le=i.get(M),_e=i.get(H);if(_e.__renderTarget=M,!Le.__hasExternalTextures){const we=Math.max(1,M.width>>Q),He=Math.max(1,M.height>>Q);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,Q,Me,we,He,M.depth,0,Ce,ge,null):t.texImage2D(oe,Q,Me,we,He,0,Ce,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),X(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,oe,_e.__webglTexture,0,D(M)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,oe,_e.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(P,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){const $=M.depthTexture,oe=$&&$.isDepthTexture?$.type:null,Q=x(M.stencilBuffer,oe),Ce=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=D(M);X(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,Q,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,P)}else{const $=M.textures;for(let oe=0;oe<$.length;oe++){const Q=$[oe],Ce=s.convert(Q.format,Q.colorSpace),ge=s.convert(Q.type),Me=g(Q.internalFormat,Ce,ge,Q.colorSpace),Le=D(M);H&&X(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Me,M.width,M.height):X(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Me,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Me,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function re(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);const oe=$.__webglTexture,Q=D(M);if(M.depthTexture.format===ms)X(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(M.depthTexture.format===gs)X(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function me(P){const M=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const oe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",oe)};$.addEventListener("dispose",oe),M.__depthDisposeCallback=oe}M.__boundDepthTexture=$}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?re(M.__webglFramebuffer[0],P):re(M.__webglFramebuffer,P)}else if(H){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=n.createRenderbuffer(),le(M.__webglDepthbuffer[$],P,!1);else{const oe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Q)}}else{const $=P.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),le(M.__webglDepthbuffer,P,!1);else{const oe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(P,M,H){const $=i.get(P);M!==void 0&&O($.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&me(P)}function C(P){const M=P.texture,H=i.get(P),$=i.get(M);P.addEventListener("dispose",E);const oe=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Ce=oe.length>1;if(Ce||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=M.version,o.memory.textures++),Q){H.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ge]=[];for(let Me=0;Me<M.mipmaps.length;Me++)H.__webglFramebuffer[ge][Me]=n.createFramebuffer()}else H.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)H.__webglFramebuffer[ge]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ge=0,Me=oe.length;ge<Me;ge++){const Le=i.get(oe[ge]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&X(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ge=0;ge<oe.length;ge++){const Me=oe[ge];H.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ge]);const Le=s.convert(Me.format,Me.colorSpace),_e=s.convert(Me.type),we=g(Me.internalFormat,Le,_e,Me.colorSpace,P.isXRRenderTarget===!0),He=D(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,we,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,H.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),le(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ve(n.TEXTURE_CUBE_MAP,M);for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)O(H.__webglFramebuffer[ge][Me],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Me);else O(H.__webglFramebuffer[ge],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ge=0,Me=oe.length;ge<Me;ge++){const Le=oe[ge],_e=i.get(Le);let we=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,_e.__webglTexture),ve(we,Le),O(H.__webglFramebuffer,P,Le,n.COLOR_ATTACHMENT0+ge,we,0),m(Le)&&f(we)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,$.__webglTexture),ve(ge,M),M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)O(H.__webglFramebuffer[Me],P,M,n.COLOR_ATTACHMENT0,ge,Me);else O(H.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,ge,0);m(M)&&f(ge),t.unbindTexture()}P.depthBuffer&&me(P)}function Fe(P){const M=P.textures;for(let H=0,$=M.length;H<$;H++){const oe=M[H];if(m(oe)){const Q=y(P),Ce=i.get(oe).__webglTexture;t.bindTexture(Q,Ce),f(Q),t.unbindTexture()}}}const Ue=[],be=[];function he(P){if(P.samples>0){if(X(P)===!1){const M=P.textures,H=P.width,$=P.height;let oe=n.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(P),ge=M.length>1;if(ge)for(let Le=0;Le<M.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Me=P.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Le=0;Le<M.length;Le++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);const _e=i.get(M[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,H,$,0,0,H,$,oe,n.NEAREST),l===!0&&(Ue.length=0,be.length=0,Ue.push(n.COLOR_ATTACHMENT0+Le),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ue.push(Q),be.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Le=0;Le<M.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);const _e=i.get(M[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function D(P){return Math.min(r.maxSamples,P.samples)}function X(P){const M=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function J(P){const M=o.render.frame;u.get(P)!==M&&(u.set(P,M),P.update())}function Pe(P,M){const H=P.colorSpace,$=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==qt&&H!==pi&&(rt.getTransfer(H)===pt?($!==fn||oe!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=ee,this.setTextureCube=I,this.rebindTextures=Re,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=O,this.useMultisampledRTT=X}function cv(n,e){function t(i,r=pi){let s;const o=rt.getTransfer(r);if(i===Nn)return n.UNSIGNED_BYTE;if(i===Kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wd)return n.BYTE;if(i===Ad)return n.SHORT;if(i===fs)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===bn)return n.FLOAT;if(i===bs)return n.HALF_FLOAT;if(i===Pd)return n.ALPHA;if(i===Id)return n.RGB;if(i===fn)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===gs)return n.DEPTH_STENCIL;if(i===Yl)return n.RED;if(i===$l)return n.RED_INTEGER;if(i===Ld)return n.RG;if(i===Zl)return n.RG_INTEGER;if(i===Jl)return n.RGBA_INTEGER;if(i===so||i===oo||i===ao||i===lo)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===so)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===so)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nl||i===il||i===rl||i===sl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===nl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ol||i===al||i===ll)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ol||i===al)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ll)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cl||i===ul||i===dl||i===hl||i===fl||i===pl||i===ml||i===gl||i===_l||i===xl||i===vl||i===yl||i===Ml||i===bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===cl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ml)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ml)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===Tl||i===El)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Sl)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Al||i===Rl||i===Cl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===wl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`;class hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Jd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Si({vertexShader:uv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fv extends Ur{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,_=null;const v=typeof XRWebGLBinding<"u",m=new hv,f={},y=t.getContextAttributes();let g=null,x=null;const T=[],w=[],E=new Ye;let R=null;const b=new $t;b.viewport=new ot;const S=new $t;S.viewport=new ot;const U=[b,S],k=new Em;let F=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let W=T[N];return W===void 0&&(W=new ua,T[N]=W),W.getTargetRaySpace()},this.getControllerGrip=function(N){let W=T[N];return W===void 0&&(W=new ua,T[N]=W),W.getGripSpace()},this.getHand=function(N){let W=T[N];return W===void 0&&(W=new ua,T[N]=W),W.getHandSpace()};function B(N){const W=w.indexOf(N.inputSource);if(W===-1)return;const O=T[W];O!==void 0&&(O.update(N.inputSource,N.frame,c||o),O.dispatchEvent({type:N.type,data:N.inputSource}))}function G(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ee);for(let N=0;N<T.length;N++){const W=w[N];W!==null&&(w[N]=null,T[N].disconnect(W))}F=null,q=null,m.reset();for(const N in f)delete f[N];e.setRenderTarget(g),p=null,h=null,d=null,r=null,x=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){s=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(N){if(r=N,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,le=null,re=null;y.depth&&(re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,O=y.stencil?gs:ms,le=y.stencil?ps:Xi);const me={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(me),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new bi(h.textureWidth,h.textureHeight,{format:fn,type:Nn,depthTexture:new Zd(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const O={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,O),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new bi(p.framebufferWidth,p.framebufferHeight,{format:fn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Z.setContext(r),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(N){for(let W=0;W<N.removed.length;W++){const O=N.removed[W],le=w.indexOf(O);le>=0&&(w[le]=null,T[le].disconnect(O))}for(let W=0;W<N.added.length;W++){const O=N.added[W];let le=w.indexOf(O);if(le===-1){for(let me=0;me<T.length;me++)if(me>=w.length){w.push(O),le=me;break}else if(w[me]===null){w[me]=O,le=me;break}if(le===-1)break}const re=T[le];re&&re.connect(O)}}const I=new V,z=new V;function Y(N,W,O){I.setFromMatrixPosition(W.matrixWorld),z.setFromMatrixPosition(O.matrixWorld);const le=I.distanceTo(z),re=W.projectionMatrix.elements,me=O.projectionMatrix.elements,Re=re[14]/(re[10]-1),C=re[14]/(re[10]+1),Fe=(re[9]+1)/re[5],Ue=(re[9]-1)/re[5],be=(re[8]-1)/re[0],he=(me[8]+1)/me[0],D=Re*be,X=Re*he,J=le/(-be+he),Pe=J*-be;if(W.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Pe),N.translateZ(J),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),re[10]===-1)N.projectionMatrix.copy(W.projectionMatrix),N.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const ce=Re+J,P=C+J,M=D-Pe,H=X+(le-Pe),$=Fe*C/P*ce,oe=Ue*C/P*ce;N.projectionMatrix.makePerspective(M,H,$,oe,ce,P),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function ae(N,W){W===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(W.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(r===null)return;let W=N.near,O=N.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(O=m.depthFar)),k.near=S.near=b.near=W,k.far=S.far=b.far=O,(F!==k.near||q!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),F=k.near,q=k.far),k.layers.mask=N.layers.mask|6,b.layers.mask=k.layers.mask&3,S.layers.mask=k.layers.mask&5;const le=N.parent,re=k.cameras;ae(k,le);for(let me=0;me<re.length;me++)ae(re[me],le);re.length===2?Y(k,b,S):k.projectionMatrix.copy(b.projectionMatrix),ve(N,k,le)};function ve(N,W,O){O===null?N.matrix.copy(W.matrixWorld):(N.matrix.copy(O.matrixWorld),N.matrix.invert(),N.matrix.multiply(W.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(W.projectionMatrix),N.projectionMatrixInverse.copy(W.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ar*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(N){l=N,h!==null&&(h.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(N){return f[N]};let ye=null;function pe(N,W){if(u=W.getViewerPose(c||o),_=W,u!==null){const O=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let le=!1;O.length!==k.cameras.length&&(k.cameras.length=0,le=!0);for(let C=0;C<O.length;C++){const Fe=O[C];let Ue=null;if(p!==null)Ue=p.getViewport(Fe);else{const he=d.getViewSubImage(h,Fe);Ue=he.viewport,C===0&&(e.setRenderTargetTextures(x,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(x))}let be=U[C];be===void 0&&(be=new $t,be.layers.enable(C),be.viewport=new ot,U[C]=be),be.matrix.fromArray(Fe.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Fe.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),C===0&&(k.matrix.copy(be.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),le===!0&&k.cameras.push(be)}const re=r.enabledFeatures;if(re&&re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const C=d.getDepthInformation(O[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(re&&re.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let C=0;C<O.length;C++){const Fe=O[C].camera;if(Fe){let Ue=f[Fe];Ue||(Ue=new Jd,f[Fe]=Ue);const be=d.getCameraImage(Fe);Ue.sourceTexture=be}}}}for(let O=0;O<T.length;O++){const le=w[O],re=T[O];le!==null&&re!==void 0&&re.update(le,W,c||o)}ye&&ye(N,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),_=null}const Z=new ih;Z.setAnimationLoop(pe),this.setAnimationLoop=function(N){ye=N},this.dispose=function(){}}}const Li=new mn,pv=new Je;function mv(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Gd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,y,g,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),_(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,g):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Zt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Zt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),g=y.envMap,x=y.envMapRotation;g&&(m.envMap.value=g,Li.copy(x),Li.x*=-1,Li.y*=-1,Li.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(Li)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,g){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=g*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Zt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function gv(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,g){const x=g.program;i.uniformBlockBinding(y,x)}function c(y,g){let x=r[y.id];x===void 0&&(_(y),x=u(y),r[y.id]=x,y.addEventListener("dispose",m));const T=g.program;i.updateUBOMapping(y,T);const w=e.render.frame;s[y.id]!==w&&(h(y),s[y.id]=w)}function u(y){const g=d();y.__bindingPointIndex=g;const x=n.createBuffer(),T=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,x),x}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const g=r[y.id],x=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let w=0,E=x.length;w<E;w++){const R=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,S=R.length;b<S;b++){const U=R[b];if(p(U,w,b,T)===!0){const k=U.__offset,F=Array.isArray(U.value)?U.value:[U.value];let q=0;for(let B=0;B<F.length;B++){const G=F[B],ee=v(G);typeof G=="number"||typeof G=="boolean"?(U.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,k+q,U.__data)):G.isMatrix3?(U.__data[0]=G.elements[0],U.__data[1]=G.elements[1],U.__data[2]=G.elements[2],U.__data[3]=0,U.__data[4]=G.elements[3],U.__data[5]=G.elements[4],U.__data[6]=G.elements[5],U.__data[7]=0,U.__data[8]=G.elements[6],U.__data[9]=G.elements[7],U.__data[10]=G.elements[8],U.__data[11]=0):(G.toArray(U.__data,q),q+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,g,x,T){const w=y.value,E=g+"_"+x;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{const R=T[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function _(y){const g=y.uniforms;let x=0;const T=16;for(let E=0,R=g.length;E<R;E++){const b=Array.isArray(g[E])?g[E]:[g[E]];for(let S=0,U=b.length;S<U;S++){const k=b[S],F=Array.isArray(k.value)?k.value:[k.value];for(let q=0,B=F.length;q<B;q++){const G=F[q],ee=v(G),I=x%T,z=I%ee.boundary,Y=I+z;x+=z,Y!==0&&T-Y<ee.storage&&(x+=T-Y),k.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=ee.storage}}}const w=x%T;return w>0&&(x+=T-w),y.__size=x,y.__cache={},this}function v(y){const g={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function m(y){const g=y.target;g.removeEventListener("dispose",m);const x=o.indexOf(g.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function f(){for(const y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}class _v{constructor(e={}){const{canvas:t=xp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const y=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Pt;let w=0,E=0,R=null,b=-1,S=null;const U=new ot,k=new ot;let F=null;const q=new ze(0);let B=0,G=t.width,ee=t.height,I=1,z=null,Y=null;const ae=new ot(0,0,G,ee),ve=new ot(0,0,G,ee);let ye=!1;const pe=new ic;let Z=!1,N=!1;const W=new Je,O=new V,le=new ot,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Re(){return R===null?I:1}let C=i;function Fe(A,K){return t.getContext(A,K)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xl}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",fe,!1),C===null){const K="webgl2";if(C=Fe(K,A),C===null)throw Fe(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ue,be,he,D,X,J,Pe,ce,P,M,H,$,oe,Q,Ce,ge,Me,Le,_e,we,He,ke,Te,je;function L(){Ue=new A_(C),Ue.init(),ke=new cv(C,Ue),be=new y_(C,Ue,e,ke),he=new av(C,Ue),be.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),D=new P_(C),X=new jx,J=new lv(C,Ue,he,X,be,ke,D),Pe=new b_(x),ce=new w_(x),P=new Fm(C),Te=new x_(C,P),M=new R_(C,P,D,Te),H=new L_(C,M,P,D),_e=new I_(C,be,J),ge=new M_(X),$=new Kx(x,Pe,ce,Ue,be,Te,ge),oe=new mv(x,X),Q=new $x,Ce=new nv(Ue),Le=new __(x,Pe,ce,he,H,p,l),Me=new sv(x,H,be),je=new gv(C,D,be,he),we=new v_(C,Ue,D),He=new C_(C,Ue,D),D.programs=$.programs,x.capabilities=be,x.extensions=Ue,x.properties=X,x.renderLists=Q,x.shadowMap=Me,x.state=he,x.info=D}L();const se=new fv(x,C);this.xr=se,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const A=Ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(A){A!==void 0&&(I=A,this.setSize(G,ee,!1))},this.getSize=function(A){return A.set(G,ee)},this.setSize=function(A,K,te=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,ee=K,t.width=Math.floor(A*I),t.height=Math.floor(K*I),te===!0&&(t.style.width=A+"px",t.style.height=K+"px"),this.setViewport(0,0,A,K)},this.getDrawingBufferSize=function(A){return A.set(G*I,ee*I).floor()},this.setDrawingBufferSize=function(A,K,te){G=A,ee=K,I=te,t.width=Math.floor(A*te),t.height=Math.floor(K*te),this.setViewport(0,0,A,K)},this.getCurrentViewport=function(A){return A.copy(U)},this.getViewport=function(A){return A.copy(ae)},this.setViewport=function(A,K,te,ie){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,K,te,ie),he.viewport(U.copy(ae).multiplyScalar(I).round())},this.getScissor=function(A){return A.copy(ve)},this.setScissor=function(A,K,te,ie){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,K,te,ie),he.scissor(k.copy(ve).multiplyScalar(I).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(A){he.setScissorTest(ye=A)},this.setOpaqueSort=function(A){z=A},this.setTransparentSort=function(A){Y=A},this.getClearColor=function(A){return A.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(A=!0,K=!0,te=!0){let ie=0;if(A){let j=!1;if(R!==null){const xe=R.texture.format;j=xe===Jl||xe===Zl||xe===$l}if(j){const xe=R.texture.type,Ae=xe===Nn||xe===Xi||xe===fs||xe===ps||xe===Kl||xe===jl,Ne=Le.getClearColor(),De=Le.getClearAlpha(),Ve=Ne.r,Xe=Ne.g,Oe=Ne.b;Ae?(_[0]=Ve,_[1]=Xe,_[2]=Oe,_[3]=De,C.clearBufferuiv(C.COLOR,0,_)):(v[0]=Ve,v[1]=Xe,v[2]=Oe,v[3]=De,C.clearBufferiv(C.COLOR,0,v))}else ie|=C.COLOR_BUFFER_BIT}K&&(ie|=C.DEPTH_BUFFER_BIT),te&&(ie|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Le.dispose(),Q.dispose(),Ce.dispose(),X.dispose(),Pe.dispose(),ce.dispose(),H.dispose(),Te.dispose(),je.dispose(),$.dispose(),se.dispose(),se.removeEventListener("sessionstart",wn),se.removeEventListener("sessionend",_c),Ei.stop()};function ue(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=D.autoReset,K=Me.enabled,te=Me.autoUpdate,ie=Me.needsUpdate,j=Me.type;L(),D.autoReset=A,Me.enabled=K,Me.autoUpdate=te,Me.needsUpdate=ie,Me.type=j}function fe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function de(A){const K=A.target;K.removeEventListener("dispose",de),Ie(K)}function Ie(A){qe(A),X.remove(A)}function qe(A){const K=X.get(A).programs;K!==void 0&&(K.forEach(function(te){$.releaseProgram(te)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,K,te,ie,j,xe){K===null&&(K=re);const Ae=j.isMesh&&j.matrixWorld.determinant()<0,Ne=xh(A,K,te,ie,j);he.setMaterial(ie,Ae);let De=te.index,Ve=1;if(ie.wireframe===!0){if(De=M.getWireframeAttribute(te),De===void 0)return;Ve=2}const Xe=te.drawRange,Oe=te.attributes.position;let tt=Xe.start*Ve,ft=(Xe.start+Xe.count)*Ve;xe!==null&&(tt=Math.max(tt,xe.start*Ve),ft=Math.min(ft,(xe.start+xe.count)*Ve)),De!==null?(tt=Math.max(tt,0),ft=Math.min(ft,De.count)):Oe!=null&&(tt=Math.max(tt,0),ft=Math.min(ft,Oe.count));const Tt=ft-tt;if(Tt<0||Tt===1/0)return;Te.setup(j,ie,Ne,te,De);let xt,_t=we;if(De!==null&&(xt=P.get(De),_t=He,_t.setIndex(xt)),j.isMesh)ie.wireframe===!0?(he.setLineWidth(ie.wireframeLinewidth*Re()),_t.setMode(C.LINES)):_t.setMode(C.TRIANGLES);else if(j.isLine){let Ge=ie.linewidth;Ge===void 0&&(Ge=1),he.setLineWidth(Ge*Re()),j.isLineSegments?_t.setMode(C.LINES):j.isLineLoop?_t.setMode(C.LINE_LOOP):_t.setMode(C.LINE_STRIP)}else j.isPoints?_t.setMode(C.POINTS):j.isSprite&&_t.setMode(C.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))_t.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Ge=j._multiDrawStarts,bt=j._multiDrawCounts,st=j._multiDrawCount,Jt=De?P.get(De).bytesPerElement:1,qi=X.get(ie).currentProgram.getUniforms();for(let Qt=0;Qt<st;Qt++)qi.setValue(C,"_gl_DrawID",Qt),_t.render(Ge[Qt]/Jt,bt[Qt])}else if(j.isInstancedMesh)_t.renderInstances(tt,Tt,j.count);else if(te.isInstancedBufferGeometry){const Ge=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,bt=Math.min(te.instanceCount,Ge);_t.renderInstances(tt,Tt,bt)}else _t.render(tt,Tt)};function ht(A,K,te){A.transparent===!0&&A.side===Ln&&A.forceSinglePass===!1?(A.side=Zt,A.needsUpdate=!0,As(A,K,te),A.side=ti,A.needsUpdate=!0,As(A,K,te),A.side=Ln):As(A,K,te)}this.compile=function(A,K,te=null){te===null&&(te=A),f=Ce.get(te),f.init(K),g.push(f),te.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(f.pushLight(j),j.castShadow&&f.pushShadow(j))}),A!==te&&A.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(f.pushLight(j),j.castShadow&&f.pushShadow(j))}),f.setupLights();const ie=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const xe=j.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){const Ne=xe[Ae];ht(Ne,te,j),ie.add(Ne)}else ht(xe,te,j),ie.add(xe)}),f=g.pop(),ie},this.compileAsync=function(A,K,te=null){const ie=this.compile(A,K,te);return new Promise(j=>{function xe(){if(ie.forEach(function(Ae){X.get(Ae).currentProgram.isReady()&&ie.delete(Ae)}),ie.size===0){j(A);return}setTimeout(xe,10)}Ue.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let at=null;function On(A){at&&at(A)}function wn(){Ei.stop()}function _c(){Ei.start()}const Ei=new ih;Ei.setAnimationLoop(On),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(A){at=A,se.setAnimationLoop(A),A===null?Ei.stop():Ei.start()},se.addEventListener("sessionstart",wn),se.addEventListener("sessionend",_c),this.render=function(A,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(K),K=se.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,K,R),f=Ce.get(A,g.length),f.init(K),g.push(f),W.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),pe.setFromProjectionMatrix(W,Dn,K.reversedDepth),N=this.localClippingEnabled,Z=ge.init(this.clippingPlanes,N),m=Q.get(A,y.length),m.init(),y.push(m),se.enabled===!0&&se.isPresenting===!0){const xe=x.xr.getDepthSensingMesh();xe!==null&&Fo(xe,K,-1/0,x.sortObjects)}Fo(A,K,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(z,Y),me=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,me&&Le.addToRenderList(m,A),this.info.render.frame++,Z===!0&&ge.beginShadows();const te=f.state.shadowsArray;Me.render(te,A,K),Z===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=m.opaque,j=m.transmissive;if(f.setupLights(),K.isArrayCamera){const xe=K.cameras;if(j.length>0)for(let Ae=0,Ne=xe.length;Ae<Ne;Ae++){const De=xe[Ae];vc(ie,j,A,De)}me&&Le.render(A);for(let Ae=0,Ne=xe.length;Ae<Ne;Ae++){const De=xe[Ae];xc(m,A,De,De.viewport)}}else j.length>0&&vc(ie,j,A,K),me&&Le.render(A),xc(m,A,K);R!==null&&E===0&&(J.updateMultisampleRenderTarget(R),J.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(x,A,K),Te.resetDefaultState(),b=-1,S=null,g.pop(),g.length>0?(f=g[g.length-1],Z===!0&&ge.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Fo(A,K,te,ie){if(A.visible===!1)return;if(A.layers.test(K.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(K);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||pe.intersectsSprite(A)){ie&&le.setFromMatrixPosition(A.matrixWorld).applyMatrix4(W);const Ae=H.update(A),Ne=A.material;Ne.visible&&m.push(A,Ae,Ne,te,le.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||pe.intersectsObject(A))){const Ae=H.update(A),Ne=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),le.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),le.copy(Ae.boundingSphere.center)),le.applyMatrix4(A.matrixWorld).applyMatrix4(W)),Array.isArray(Ne)){const De=Ae.groups;for(let Ve=0,Xe=De.length;Ve<Xe;Ve++){const Oe=De[Ve],tt=Ne[Oe.materialIndex];tt&&tt.visible&&m.push(A,Ae,tt,te,le.z,Oe)}}else Ne.visible&&m.push(A,Ae,Ne,te,le.z,null)}}const xe=A.children;for(let Ae=0,Ne=xe.length;Ae<Ne;Ae++)Fo(xe[Ae],K,te,ie)}function xc(A,K,te,ie){const j=A.opaque,xe=A.transmissive,Ae=A.transparent;f.setupLightsView(te),Z===!0&&ge.setGlobalState(x.clippingPlanes,te),ie&&he.viewport(U.copy(ie)),j.length>0&&ws(j,K,te),xe.length>0&&ws(xe,K,te),Ae.length>0&&ws(Ae,K,te),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function vc(A,K,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ie.id]===void 0&&(f.state.transmissionRenderTarget[ie.id]=new bi(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?bs:Nn,minFilter:Zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const xe=f.state.transmissionRenderTarget[ie.id],Ae=ie.viewport||U;xe.setSize(Ae.z*x.transmissionResolutionScale,Ae.w*x.transmissionResolutionScale);const Ne=x.getRenderTarget(),De=x.getActiveCubeFace(),Ve=x.getActiveMipmapLevel();x.setRenderTarget(xe),x.getClearColor(q),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),me&&Le.render(te);const Xe=x.toneMapping;x.toneMapping=Mi;const Oe=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),f.setupLightsView(ie),Z===!0&&ge.setGlobalState(x.clippingPlanes,ie),ws(A,te,ie),J.updateMultisampleRenderTarget(xe),J.updateRenderTargetMipmap(xe),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ft=0,Tt=K.length;ft<Tt;ft++){const xt=K[ft],_t=xt.object,Ge=xt.geometry,bt=xt.material,st=xt.group;if(bt.side===Ln&&_t.layers.test(ie.layers)){const Jt=bt.side;bt.side=Zt,bt.needsUpdate=!0,yc(_t,te,ie,Ge,bt,st),bt.side=Jt,bt.needsUpdate=!0,tt=!0}}tt===!0&&(J.updateMultisampleRenderTarget(xe),J.updateRenderTargetMipmap(xe))}x.setRenderTarget(Ne,De,Ve),x.setClearColor(q,B),Oe!==void 0&&(ie.viewport=Oe),x.toneMapping=Xe}function ws(A,K,te){const ie=K.isScene===!0?K.overrideMaterial:null;for(let j=0,xe=A.length;j<xe;j++){const Ae=A[j],Ne=Ae.object,De=Ae.geometry,Ve=Ae.group;let Xe=Ae.material;Xe.allowOverride===!0&&ie!==null&&(Xe=ie),Ne.layers.test(te.layers)&&yc(Ne,K,te,De,Xe,Ve)}}function yc(A,K,te,ie,j,xe){A.onBeforeRender(x,K,te,ie,j,xe),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(x,K,te,ie,A,xe),j.transparent===!0&&j.side===Ln&&j.forceSinglePass===!1?(j.side=Zt,j.needsUpdate=!0,x.renderBufferDirect(te,K,ie,j,A,xe),j.side=ti,j.needsUpdate=!0,x.renderBufferDirect(te,K,ie,j,A,xe),j.side=Ln):x.renderBufferDirect(te,K,ie,j,A,xe),A.onAfterRender(x,K,te,ie,j,xe)}function As(A,K,te){K.isScene!==!0&&(K=re);const ie=X.get(A),j=f.state.lights,xe=f.state.shadowsArray,Ae=j.state.version,Ne=$.getParameters(A,j.state,xe,K,te),De=$.getProgramCacheKey(Ne);let Ve=ie.programs;ie.environment=A.isMeshStandardMaterial?K.environment:null,ie.fog=K.fog,ie.envMap=(A.isMeshStandardMaterial?ce:Pe).get(A.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&A.envMap===null?K.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",de),Ve=new Map,ie.programs=Ve);let Xe=Ve.get(De);if(Xe!==void 0){if(ie.currentProgram===Xe&&ie.lightsStateVersion===Ae)return bc(A,Ne),Xe}else Ne.uniforms=$.getUniforms(A),A.onBeforeCompile(Ne,x),Xe=$.acquireProgram(Ne,De),Ve.set(De,Xe),ie.uniforms=Ne.uniforms;const Oe=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Oe.clippingPlanes=ge.uniform),bc(A,Ne),ie.needsLights=yh(A),ie.lightsStateVersion=Ae,ie.needsLights&&(Oe.ambientLightColor.value=j.state.ambient,Oe.lightProbe.value=j.state.probe,Oe.directionalLights.value=j.state.directional,Oe.directionalLightShadows.value=j.state.directionalShadow,Oe.spotLights.value=j.state.spot,Oe.spotLightShadows.value=j.state.spotShadow,Oe.rectAreaLights.value=j.state.rectArea,Oe.ltc_1.value=j.state.rectAreaLTC1,Oe.ltc_2.value=j.state.rectAreaLTC2,Oe.pointLights.value=j.state.point,Oe.pointLightShadows.value=j.state.pointShadow,Oe.hemisphereLights.value=j.state.hemi,Oe.directionalShadowMap.value=j.state.directionalShadowMap,Oe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Oe.spotShadowMap.value=j.state.spotShadowMap,Oe.spotLightMatrix.value=j.state.spotLightMatrix,Oe.spotLightMap.value=j.state.spotLightMap,Oe.pointShadowMap.value=j.state.pointShadowMap,Oe.pointShadowMatrix.value=j.state.pointShadowMatrix),ie.currentProgram=Xe,ie.uniformsList=null,Xe}function Mc(A){if(A.uniformsList===null){const K=A.currentProgram.getUniforms();A.uniformsList=co.seqWithValue(K.seq,A.uniforms)}return A.uniformsList}function bc(A,K){const te=X.get(A);te.outputColorSpace=K.outputColorSpace,te.batching=K.batching,te.batchingColor=K.batchingColor,te.instancing=K.instancing,te.instancingColor=K.instancingColor,te.instancingMorph=K.instancingMorph,te.skinning=K.skinning,te.morphTargets=K.morphTargets,te.morphNormals=K.morphNormals,te.morphColors=K.morphColors,te.morphTargetsCount=K.morphTargetsCount,te.numClippingPlanes=K.numClippingPlanes,te.numIntersection=K.numClipIntersection,te.vertexAlphas=K.vertexAlphas,te.vertexTangents=K.vertexTangents,te.toneMapping=K.toneMapping}function xh(A,K,te,ie,j){K.isScene!==!0&&(K=re),J.resetTextureUnits();const xe=K.fog,Ae=ie.isMeshStandardMaterial?K.environment:null,Ne=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:qt,De=(ie.isMeshStandardMaterial?ce:Pe).get(ie.envMap||Ae),Ve=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Xe=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Oe=!!te.morphAttributes.position,tt=!!te.morphAttributes.normal,ft=!!te.morphAttributes.color;let Tt=Mi;ie.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Tt=x.toneMapping);const xt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,_t=xt!==void 0?xt.length:0,Ge=X.get(ie),bt=f.state.lights;if(Z===!0&&(N===!0||A!==S)){const Gt=A===S&&ie.id===b;ge.setState(ie,A,Gt)}let st=!1;ie.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==bt.state.version||Ge.outputColorSpace!==Ne||j.isBatchedMesh&&Ge.batching===!1||!j.isBatchedMesh&&Ge.batching===!0||j.isBatchedMesh&&Ge.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ge.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ge.instancing===!1||!j.isInstancedMesh&&Ge.instancing===!0||j.isSkinnedMesh&&Ge.skinning===!1||!j.isSkinnedMesh&&Ge.skinning===!0||j.isInstancedMesh&&Ge.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ge.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ge.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ge.instancingMorph===!1&&j.morphTexture!==null||Ge.envMap!==De||ie.fog===!0&&Ge.fog!==xe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ge.numPlanes||Ge.numIntersection!==ge.numIntersection)||Ge.vertexAlphas!==Ve||Ge.vertexTangents!==Xe||Ge.morphTargets!==Oe||Ge.morphNormals!==tt||Ge.morphColors!==ft||Ge.toneMapping!==Tt||Ge.morphTargetsCount!==_t)&&(st=!0):(st=!0,Ge.__version=ie.version);let Jt=Ge.currentProgram;st===!0&&(Jt=As(ie,K,j));let qi=!1,Qt=!1,Br=!1;const St=Jt.getUniforms(),on=Ge.uniforms;if(he.useProgram(Jt.program)&&(qi=!0,Qt=!0,Br=!0),ie.id!==b&&(b=ie.id,Qt=!0),qi||S!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(C,"projectionMatrix",A.projectionMatrix),St.setValue(C,"viewMatrix",A.matrixWorldInverse);const jt=St.map.cameraPosition;jt!==void 0&&jt.setValue(C,O.setFromMatrixPosition(A.matrixWorld)),be.logarithmicDepthBuffer&&St.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&St.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Qt=!0,Br=!0)}if(j.isSkinnedMesh){St.setOptional(C,j,"bindMatrix"),St.setOptional(C,j,"bindMatrixInverse");const Gt=j.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),St.setValue(C,"boneTexture",Gt.boneTexture,J))}j.isBatchedMesh&&(St.setOptional(C,j,"batchingTexture"),St.setValue(C,"batchingTexture",j._matricesTexture,J),St.setOptional(C,j,"batchingIdTexture"),St.setValue(C,"batchingIdTexture",j._indirectTexture,J),St.setOptional(C,j,"batchingColorTexture"),j._colorsTexture!==null&&St.setValue(C,"batchingColorTexture",j._colorsTexture,J));const an=te.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&_e.update(j,te,Jt),(Qt||Ge.receiveShadow!==j.receiveShadow)&&(Ge.receiveShadow=j.receiveShadow,St.setValue(C,"receiveShadow",j.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(on.envMap.value=De,on.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&K.environment!==null&&(on.envMapIntensity.value=K.environmentIntensity),Qt&&(St.setValue(C,"toneMappingExposure",x.toneMappingExposure),Ge.needsLights&&vh(on,Br),xe&&ie.fog===!0&&oe.refreshFogUniforms(on,xe),oe.refreshMaterialUniforms(on,ie,I,ee,f.state.transmissionRenderTarget[A.id]),co.upload(C,Mc(Ge),on,J)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(co.upload(C,Mc(Ge),on,J),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&St.setValue(C,"center",j.center),St.setValue(C,"modelViewMatrix",j.modelViewMatrix),St.setValue(C,"normalMatrix",j.normalMatrix),St.setValue(C,"modelMatrix",j.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Gt=ie.uniformsGroups;for(let jt=0,ko=Gt.length;jt<ko;jt++){const wi=Gt[jt];je.update(wi,Jt),je.bind(wi,Jt)}}return Jt}function vh(A,K){A.ambientLightColor.needsUpdate=K,A.lightProbe.needsUpdate=K,A.directionalLights.needsUpdate=K,A.directionalLightShadows.needsUpdate=K,A.pointLights.needsUpdate=K,A.pointLightShadows.needsUpdate=K,A.spotLights.needsUpdate=K,A.spotLightShadows.needsUpdate=K,A.rectAreaLights.needsUpdate=K,A.hemisphereLights.needsUpdate=K}function yh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,K,te){const ie=X.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),X.get(A.texture).__webglTexture=K,X.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:te,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,K){const te=X.get(A);te.__webglFramebuffer=K,te.__useDefaultFramebuffer=K===void 0};const Mh=C.createFramebuffer();this.setRenderTarget=function(A,K=0,te=0){R=A,w=K,E=te;let ie=!0,j=null,xe=!1,Ae=!1;if(A){const De=X.get(A);if(De.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(C.FRAMEBUFFER,null),ie=!1;else if(De.__webglFramebuffer===void 0)J.setupRenderTarget(A);else if(De.__hasExternalTextures)J.rebindTextures(A,X.get(A.texture).__webglTexture,X.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Oe=A.depthTexture;if(De.__boundDepthTexture!==Oe){if(Oe!==null&&X.has(Oe)&&(A.width!==Oe.image.width||A.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(A)}}const Ve=A.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ae=!0);const Xe=X.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[K])?j=Xe[K][te]:j=Xe[K],xe=!0):A.samples>0&&J.useMultisampledRTT(A)===!1?j=X.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?j=Xe[te]:j=Xe,U.copy(A.viewport),k.copy(A.scissor),F=A.scissorTest}else U.copy(ae).multiplyScalar(I).floor(),k.copy(ve).multiplyScalar(I).floor(),F=ye;if(te!==0&&(j=Mh),he.bindFramebuffer(C.FRAMEBUFFER,j)&&ie&&he.drawBuffers(A,j),he.viewport(U),he.scissor(k),he.setScissorTest(F),xe){const De=X.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+K,De.__webglTexture,te)}else if(Ae){const De=K;for(let Ve=0;Ve<A.textures.length;Ve++){const Xe=X.get(A.textures[Ve]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ve,Xe.__webglTexture,te,De)}}else if(A!==null&&te!==0){const De=X.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,De.__webglTexture,te)}b=-1},this.readRenderTargetPixels=function(A,K,te,ie,j,xe,Ae,Ne=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){he.bindFramebuffer(C.FRAMEBUFFER,De);try{const Ve=A.textures[Ne],Xe=Ve.format,Oe=Ve.type;if(!be.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=A.width-ie&&te>=0&&te<=A.height-j&&(A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ne),C.readPixels(K,te,ie,j,ke.convert(Xe),ke.convert(Oe),xe))}finally{const Ve=R!==null?X.get(R).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,K,te,ie,j,xe,Ae,Ne=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De)if(K>=0&&K<=A.width-ie&&te>=0&&te<=A.height-j){he.bindFramebuffer(C.FRAMEBUFFER,De);const Ve=A.textures[Ne],Xe=Ve.format,Oe=Ve.type;if(!be.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.bufferData(C.PIXEL_PACK_BUFFER,xe.byteLength,C.STREAM_READ),A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ne),C.readPixels(K,te,ie,j,ke.convert(Xe),ke.convert(Oe),0);const ft=R!==null?X.get(R).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,ft);const Tt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await vp(C,Tt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,xe),C.deleteBuffer(tt),C.deleteSync(Tt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,K=null,te=0){const ie=Math.pow(2,-te),j=Math.floor(A.image.width*ie),xe=Math.floor(A.image.height*ie),Ae=K!==null?K.x:0,Ne=K!==null?K.y:0;J.setTexture2D(A,0),C.copyTexSubImage2D(C.TEXTURE_2D,te,0,0,Ae,Ne,j,xe),he.unbindTexture()};const bh=C.createFramebuffer(),Sh=C.createFramebuffer();this.copyTextureToTexture=function(A,K,te=null,ie=null,j=0,xe=null){xe===null&&(j!==0?(ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=j,j=0):xe=0);let Ae,Ne,De,Ve,Xe,Oe,tt,ft,Tt;const xt=A.isCompressedTexture?A.mipmaps[xe]:A.image;if(te!==null)Ae=te.max.x-te.min.x,Ne=te.max.y-te.min.y,De=te.isBox3?te.max.z-te.min.z:1,Ve=te.min.x,Xe=te.min.y,Oe=te.isBox3?te.min.z:0;else{const an=Math.pow(2,-j);Ae=Math.floor(xt.width*an),Ne=Math.floor(xt.height*an),A.isDataArrayTexture?De=xt.depth:A.isData3DTexture?De=Math.floor(xt.depth*an):De=1,Ve=0,Xe=0,Oe=0}ie!==null?(tt=ie.x,ft=ie.y,Tt=ie.z):(tt=0,ft=0,Tt=0);const _t=ke.convert(K.format),Ge=ke.convert(K.type);let bt;K.isData3DTexture?(J.setTexture3D(K,0),bt=C.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(J.setTexture2DArray(K,0),bt=C.TEXTURE_2D_ARRAY):(J.setTexture2D(K,0),bt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,K.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,K.unpackAlignment);const st=C.getParameter(C.UNPACK_ROW_LENGTH),Jt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),qi=C.getParameter(C.UNPACK_SKIP_PIXELS),Qt=C.getParameter(C.UNPACK_SKIP_ROWS),Br=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,xt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,xt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ve),C.pixelStorei(C.UNPACK_SKIP_ROWS,Xe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Oe);const St=A.isDataArrayTexture||A.isData3DTexture,on=K.isDataArrayTexture||K.isData3DTexture;if(A.isDepthTexture){const an=X.get(A),Gt=X.get(K),jt=X.get(an.__renderTarget),ko=X.get(Gt.__renderTarget);he.bindFramebuffer(C.READ_FRAMEBUFFER,jt.__webglFramebuffer),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,ko.__webglFramebuffer);for(let wi=0;wi<De;wi++)St&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,X.get(A).__webglTexture,j,Oe+wi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,X.get(K).__webglTexture,xe,Tt+wi)),C.blitFramebuffer(Ve,Xe,Ae,Ne,tt,ft,Ae,Ne,C.DEPTH_BUFFER_BIT,C.NEAREST);he.bindFramebuffer(C.READ_FRAMEBUFFER,null),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||X.has(A)){const an=X.get(A),Gt=X.get(K);he.bindFramebuffer(C.READ_FRAMEBUFFER,bh),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,Sh);for(let jt=0;jt<De;jt++)St?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,an.__webglTexture,j,Oe+jt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,an.__webglTexture,j),on?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Gt.__webglTexture,xe,Tt+jt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Gt.__webglTexture,xe),j!==0?C.blitFramebuffer(Ve,Xe,Ae,Ne,tt,ft,Ae,Ne,C.COLOR_BUFFER_BIT,C.NEAREST):on?C.copyTexSubImage3D(bt,xe,tt,ft,Tt+jt,Ve,Xe,Ae,Ne):C.copyTexSubImage2D(bt,xe,tt,ft,Ve,Xe,Ae,Ne);he.bindFramebuffer(C.READ_FRAMEBUFFER,null),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else on?A.isDataTexture||A.isData3DTexture?C.texSubImage3D(bt,xe,tt,ft,Tt,Ae,Ne,De,_t,Ge,xt.data):K.isCompressedArrayTexture?C.compressedTexSubImage3D(bt,xe,tt,ft,Tt,Ae,Ne,De,_t,xt.data):C.texSubImage3D(bt,xe,tt,ft,Tt,Ae,Ne,De,_t,Ge,xt):A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,xe,tt,ft,Ae,Ne,_t,Ge,xt.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,xe,tt,ft,xt.width,xt.height,_t,xt.data):C.texSubImage2D(C.TEXTURE_2D,xe,tt,ft,Ae,Ne,_t,Ge,xt);C.pixelStorei(C.UNPACK_ROW_LENGTH,st),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Jt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,qi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Qt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Br),xe===0&&K.generateMipmaps&&C.generateMipmap(bt),he.unbindTexture()},this.initRenderTarget=function(A){X.get(A).__webglFramebuffer===void 0&&J.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?J.setTextureCube(A,0):A.isData3DTexture?J.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?J.setTexture2DArray(A,0):J.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,he.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}function xv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Kt;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const d=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let _=0;_<p.count;++_)d.push(p.getX(_)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(const u in s){const d=Ku(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const p=[];for(let v=0;v<o[u].length;++v)p.push(o[u][v][h]);const _=Ku(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function Ku(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new Lt(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,p=u.count;h<p;h++)for(let _=0;_<t;_++){const v=u.getComponent(h,_);a.setComponent(h+d,_,v)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function vv(n){const e=n.data.array.constructor,t=n.count,i=n.itemSize,r=n.normalized,s=new e(t*i);let o;n.isInstancedInterleavedBufferAttribute?o=new yo(s,i,r,n.meshPerAttribute):o=new Lt(s,i,r);for(let a=0;a<t;a++)o.setX(a,n.getX(a)),i>=2&&o.setY(a,n.getY(a)),i>=3&&o.setZ(a,n.getZ(a)),i>=4&&o.setW(a,n.getW(a));return o}function ju(n,e){if(e===Xf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Pl||e===Dd){let t=n.getIndex();if(t===null){const o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,r=[];if(e===Pl)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class yv extends kr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ev(t)}),this.register(function(t){return new wv(t)}),this.register(function(t){return new Nv(t)}),this.register(function(t){return new Fv(t)}),this.register(function(t){return new kv(t)}),this.register(function(t){return new Rv(t)}),this.register(function(t){return new Cv(t)}),this.register(function(t){return new Pv(t)}),this.register(function(t){return new Iv(t)}),this.register(function(t){return new Tv(t)}),this.register(function(t){return new Lv(t)}),this.register(function(t){return new Av(t)}),this.register(function(t){return new Uv(t)}),this.register(function(t){return new Dv(t)}),this.register(function(t){return new bv(t)}),this.register(function(t){return new Ov(t)}),this.register(function(t){return new Bv(t)})}load(e,t,i,r){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=ns.extractUrlBase(e);o=ns.resolveURL(c,this.path)}else o=ns.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new th(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s;const o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===lh){try{o[et.KHR_BINARY_GLTF]=new zv(e)}catch(d){r&&r(d);return}s=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Qv(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const d=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(d){case et.KHR_MATERIALS_UNLIT:o[d]=new Sv;break;case et.KHR_DRACO_MESH_COMPRESSION:o[d]=new Hv(s,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[d]=new Gv;break;case et.KHR_MESH_QUANTIZATION:o[d]=new Vv;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,r)}parseAsync(e,t){const i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}}function Mv(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bv{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let r=t.cache.get(i);if(r)return r;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new ze(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],qt);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new So(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new bm(u),c.distance=d;break;case"spot":c=new ym(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}}class Sv{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Un}extendParams(e,t,i){const r=[];e.color=new ze(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Pt))}return Promise.all(r)}}class Tv{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class Ev{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(a,a)}return Promise.all(s)}}class wv{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Av{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class Rv{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Pt)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Cv{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class Pv{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(a[0],a[1],a[2],qt),Promise.all(s)}}class Iv{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Lv{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(a[0],a[1],a[2],qt),o.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Pt)),Promise.all(s)}}class Dv{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class Uv{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Nv{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class Fv{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}}class kv{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}}class Ov{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=r.byteOffset||0,c=r.byteLength||0,u=r.count,d=r.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(p),u,d,h,r.mode,r.filter),p})})}else return null}}class Bv{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const c of r.primitives)if(c.mode!==un.TRIANGLES&&c.mode!==un.TRIANGLE_STRIP&&c.mode!==un.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=i.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,p=[];for(const _ of d){const v=new Je,m=new V,f=new Ti,y=new V(1,1,1),g=new jd(_.geometry,_.material,h);for(let x=0;x<h;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),g.setMatrixAt(x,v.compose(m,f,y));for(const x in l)if(x==="_COLOR_0"){const T=l[x];g.instanceColor=new yo(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&_.geometry.setAttribute(x,l[x]);vt.prototype.copy.call(g,_),this.parser.assignFinalMaterial(g),p.push(g)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const lh="glTF",jr=12,Yu={JSON:1313821514,BIN:5130562};class zv{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,jr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-jr,s=new DataView(e,jr);let o=0;for(;o<r;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===Yu.JSON){const c=new Uint8Array(e,jr+o,a);this.content=i.decode(c)}else if(l===Yu.BIN){const c=jr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Hv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const d=Ul[u]||u.toLowerCase();a[d]=o[u]}for(const u in e.attributes){const d=Ul[u]||u.toLowerCase();if(o[u]!==void 0){const h=i.accessors[e.attributes[u]],p=vr[h.componentType];c[d]=p.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,h){r.decodeDracoFile(u,function(p){for(const _ in p.attributes){const v=p.attributes[_],m=l[_];m!==void 0&&(v.normalized=m)}d(p)},a,c,qt,h)})})}}class Gv{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Vv{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class ch extends Ts{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,d=(i-t)/u,h=d*d,p=h*d,_=e*c,v=_-c,m=-2*p+3*h,f=p-h,y=1-m,g=f-h+d;for(let x=0;x!==a;x++){const T=o[v+x+a],w=o[v+x+l]*u,E=o[_+x+a],R=o[_+x]*u;s[x]=y*T+g*w+m*E+f*R}return s}}const Wv=new Ti;class Xv extends ch{interpolate_(e,t,i,r){const s=super.interpolate_(e,t,i,r);return Wv.fromArray(s).normalize().toArray(s),s}}const un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$u={9728:Xt,9729:sn,9984:Ed,9985:ro,9986:Jr,9987:Zn},Zu={33071:mi,33648:_o,10497:wr},Ta={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ul={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qv={CUBICSPLINE:void 0,LINEAR:xs,STEP:_s},Ea={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Kv(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new uc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),n.DefaultMaterial}function Di(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Pn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jv(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const d=e[c];if(i){const h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(h)}if(r){const h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;a.push(h)}if(s){const h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],d=c[1],h=c[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=d),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function Yv(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $v(n){let e;const t=n.extensions&&n.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wa(t.attributes):e=n.indices+":"+wa(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+wa(n.targets[i]);return e}function wa(n){let e="";const t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Nl(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zv(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Jv=new Je;class Qv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?this.textureLoader=new xm(this.options.manager):this.textureLoader=new Tm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new th(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Di(s,a,r),Pn(a,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const r=i.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())s(u,a.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=e(t[i]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){i.load(ns.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){const t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=Ta[r.type],a=vr[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Lt(c,o,l))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Ta[r.type],c=vr[r.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,_=r.normalized===!0;let v,m;if(p&&p!==d){const f=Math.floor(h/p),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count;let g=t.cache.get(y);g||(v=new c(a,f*p,r.count*p/u),g=new Xp(v,p/u),t.cache.add(y,g)),m=new tc(g,l,h%p/u,_)}else a===null?v=new c(r.count*l):v=new c(a,h,r.count*l),m=new Lt(v,l,_);if(r.sparse!==void 0){const f=Ta.SCALAR,y=vr[r.sparse.indices.componentType],g=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,T=new y(o[1],g,r.sparse.count*f),w=new c(o[2],x,r.sparse.count*l);a!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,R=T.length;E<R;E++){const b=T[E];if(m.setX(b,w[E*l]),l>=2&&m.setY(b,w[E*l+1]),l>=3&&m.setZ(b,w[E*l+2]),l>=4&&m.setW(b,w[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){const r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(s.samplers||{})[o.sampler]||{};return u.magFilter=$u[h.magFilter]||sn,u.minFilter=$u[h.minFilter]||Zn,u.wrapS=Zu[h.wrapS]||wr,u.wrapT=Zu[h.wrapT]||wr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Xt&&u.minFilter!==sn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=r.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const h=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(d){return new Promise(function(h,p){let _=h;t.isImageBitmapLoader===!0&&(_=function(v){const m=new It(v);m.needsUpdate=!0,h(m)}),t.load(ns.resolveURL(d,s.path),_,void 0,p)})}).then(function(d){return c===!0&&a.revokeObjectURL(l),Pn(d,o),d.userData.mimeType=o.mimeType||Zv(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){const s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[et.KHR_TEXTURE_TRANSFORM]){const a=i.extensions!==void 0?i.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new $d,pn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){const a="LineBasicMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new Yd,pn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return uc}loadMaterial(e){const t=this,i=this.json,r=this.extensions,s=i.materials[e];let o;const a={},l=s.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){const d=r[et.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,s,t))}else{const d=s.pbrMetallicRoughness||{};if(a.color=new ze(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],qt),a.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Pt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ln);const u=s.alphaMode||Ea.OPAQUE;if(u===Ea.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ea.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Un&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ye(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==Un&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Un){const d=s.emissiveFactor;a.emissive=new ze().setRGB(d[0],d[1],d[2],qt)}return s.emissiveTexture!==void 0&&o!==Un&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Pt)),Promise.all(c).then(function(){const d=new o(a);return s.name&&(d.name=s.name),Pn(d,s),t.associations.set(d,{materials:e}),s.extensions&&Di(r,d,s),d})}createUniqueName(e){const t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Ju(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=$v(c),d=r[u];if(d)o.push(d.promise);else{let h;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=Ju(new Kt,c,t),r[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?Kv(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let p=0,_=u.length;p<_;p++){const v=u[p],m=o[p];let f;const y=c[p];if(m.mode===un.TRIANGLES||m.mode===un.TRIANGLE_STRIP||m.mode===un.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new Kp(v,y):new wt(v,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===un.TRIANGLE_STRIP?f.geometry=ju(f.geometry,Dd):m.mode===un.TRIANGLE_FAN&&(f.geometry=ju(f.geometry,Pl));else if(m.mode===un.LINES)f=new Qp(v,y);else if(m.mode===un.LINE_STRIP)f=new rc(v,y);else if(m.mode===un.LINE_LOOP)f=new em(v,y);else if(m.mode===un.POINTS)f=new tm(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Yv(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),Pn(f,s),m.extensions&&Di(r,f,m),t.assignFinalMaterial(f),d.push(f)}for(let p=0,_=d.length;p<_;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&Di(r,d[0],s),d[0];const h=new Jn;s.extensions&&Di(r,h,s),t.associations.set(h,{meshes:e});for(let p=0,_=d.length;p<_;p++)h.add(d[p]);return h})}loadCamera(e){let t;const i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new $t(Nd.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Es(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Pn(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const d=o[c];if(d){a.push(d);const h=new Je;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new nc(a,l)})}loadAnimation(e){const t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,h=r.channels.length;d<h;d++){const p=r.channels[d],_=r.samplers[p.sampler],v=p.target,m=v.node,f=r.parameters!==void 0?r.parameters[_.input]:_.input,y=r.parameters!==void 0?r.parameters[_.output]:_.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(_),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){const h=d[0],p=d[1],_=d[2],v=d[3],m=d[4],f=[];for(let g=0,x=h.length;g<x;g++){const T=h[g],w=p[g],E=_[g],R=v[g],b=m[g];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const S=i._createAnimationTracks(T,w,E,R,b);if(S)for(let U=0;U<S.length;U++)f.push(S[U])}const y=new dm(s,void 0,f);return Pn(y,r),y})}createNodeMesh(e){const t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){const o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){const t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,Jv)});for(let p=0,_=d.length;p<_;p++)u.add(d[p]);return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new qd:c.length>1?u=new Jn:c.length===1?u=c[0]:u=new vt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(s.name&&(u.userData.name=s.name,u.name=o),Pn(u,s),s.extensions&&Di(i,u,s),s.matrix!==void 0){const d=new Je;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],r=this,s=new Jn;i.name&&(s.name=r.createUniqueName(i.name)),Pn(s,i),i.extensions&&Di(t,s,i);const o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++)s.add(l[u]);const c=u=>{const d=new Map;for(const[h,p]of r.associations)(h instanceof pn||h instanceof It)&&d.set(h,p);return u.traverse(h=>{const p=r.associations.get(h);p!=null&&d.set(h,p)}),d};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){const o=[],a=e.name?e.name:e.uuid,l=[];ui[s.path]===ui.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(ui[s.path]){case ui.weights:c=Cr;break;case ui.rotation:c=Pr;break;case ui.translation:case ui.scale:c=Ir;break;default:i.itemSize===1?c=Cr:c=Ir;break}const u=r.interpolation!==void 0?qv[r.interpolation]:xs,d=this._getArrayFromAccessor(i);for(let h=0,p=l.length;h<p;h++){const _=new c(l[h]+"."+ui[s.path],t.array,d,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Nl(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const r=this instanceof Pr?Xv:ch;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ey(n,e,t){const i=e.attributes,r=new ii;if(i.POSITION!==void 0){const a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){const u=Nl(vr[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new V,l=new V;for(let c=0,u=s.length;c<u;c++){const d=s[c];if(d.POSITION!==void 0){const h=t.json.accessors[d.POSITION],p=h.min,_=h.max;if(p!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),h.normalized){const v=Nl(vr[h.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;const o=new Fn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function Ju(n,e,t){const i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(const o in i){const a=Ul[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){const o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return rt.workingColorSpace!==qt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Pn(n,e),ey(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?jv(n,e.targets,t):n})}const mc={blossom:{grass:"#77aa68",light:"#b0d67e",shade:"#45856a",path:"#e4bb84",water:"#2a8799",pine:"#174f40",wood:"#c56081",bank:"#f2ce94",flowers:[16748725,16774615,13215727]},savanna:{grass:"#cfa862",light:"#f7ce80",shade:"#a4734a",path:"#e7c593",water:"#137d95",pine:"#565837",wood:"#894821",bank:"#ffe1a0",flowers:[16738860,16767826,16775615]},summer:{grass:"#91b756",light:"#c5cd69",shade:"#57934e",path:"#d2a56b",water:"#318d9a",pine:"#064f41",wood:"#44732c",bank:"#ebcc94",flowers:[16765513,16768693,10848970]},autumn:{grass:"#c39e4c",light:"#debe61",shade:"#748345",path:"#edc789",water:"#378490",pine:"#494829",wood:"#b24916",bank:"#f3ce93",flowers:[15106340,16772010,10883876]},winter:{grass:"#cee2e8",light:"#f9f4e9",shade:"#89aeca",path:"#a7b4b6",water:"#568ea7",pine:"#2c4f65",wood:"#7293a9",bank:"#ebefef",flowers:[15990015,8165822,8950488]}};function No(n){return()=>(n=n*16807%2147483647)/2147483647}const ty=(n,e,t)=>Math.max(e,Math.min(t,n));function uh(n){const e=[...n.roads];for(const[i,r]of n.plots.entries()){const s=n.keeps[i];for(const o of r)e.push([[o.x,o.z],[s.x,s.z]])}const t=[];for(const i of e)for(let r=1;r<i.length;r++){const[s,o]=i[r-1],a=i[r][0]-s,l=i[r][1]-o;t.push({x:s,z:o,dx:a,dz:l,den:1/(a*a+l*l)})}return(i,r)=>{let s=100;for(const o of t){const a=i-o.x,l=r-o.z,c=ty((a*o.dx+l*o.dz)*o.den,0,1),u=(a-c*o.dx)**2+(l-c*o.dz)**2;u<s&&(s=u)}return Math.sqrt(s)}}function dr(n,e,t){const i=Math.min(n.width/2-Math.abs(e),n.depth/2-Math.abs(t));if(!n.bridges.length)return i;const r=Math.abs(e-(ss(n,t,3.2)?0:Eo(t)))-3.1;return Math.min(i,r)}function dh(n,e=12){const{width:t,depth:i}=n,r=t/2,s=i/2,o=t*i/4160,a=mc[n.theme],l=No(n.seed),c=document.createElement("canvas"),u=c.width=t*e,d=c.height=i*e,h=c.getContext("2d");h.translate(u/2,d/2),h.scale(e,e),h.fillStyle=a.grass,h.fillRect(-r,-s,t,i);function p(m,f,y,g,x){const T=h.createRadialGradient(m,f,0,m,f,y);T.addColorStop(0,g),T.addColorStop(1,g+"00"),h.globalAlpha=x,h.fillStyle=T,h.fillRect(m-y,f-y,y*2,y*2)}for(let m=0;m<450*o;m++)p(l()*t-r,l()*i-s,.5+l()*6,l()<.45?a.shade:a.light,.28+l()*.45);for(const m of n.obstacles)p(m.x,m.z,m.r*1.75,a.pine,.76);const _=uh(n);function v(m,f){h.lineJoin=h.lineCap="round",h.beginPath();for(let y=0;y<m.length;y++){const[g,x]=m[y];if(!y)h.moveTo(g,x);else{const[T,w]=m[y-1],E=g-T,R=x-w;h.bezierCurveTo(T+E*.35+.26,w+R*.35-.25,g-E*.35-.26,x-R*.35+.25,g,x)}}for(const[y,g]of[[1.75,.12],[1.44,.18],[1.21,.24],[1,.52],[.83,.36]])h.lineWidth=y*f,h.globalAlpha=g,h.strokeStyle=a.path,h.stroke()}n.roads.forEach(m=>v(m,2.15)),n.plots.forEach((m,f)=>{const y=n.keeps[f];for(const g of m)v([[g.x,g.z],[y.x,y.z]],1.24)});for(const m of[...n.keeps,...n.towers,...n.plots.flat(),...n.fortresses,...n.estates.flat()]){const f=n.keeps.includes(m)||n.fortresses.includes(m)?4.3:2.7;p(m.x,m.z,f*1.35,a.path,.97),p(m.x,m.z,f,"#765233",.6)}for(let m=0;m<19e3*Math.sqrt(o);m++){const f=l()*t-r,y=l()*i-s,g=_(f,y);h.fillStyle=g<1.4?l()<.5?"#fff0cd":"#844d32":l()<.5?a.light:a.shade,h.globalAlpha=.08+l()*.18,h.beginPath(),h.ellipse(f,y,.05+l()*.23,.04+l()*.08,l()*2,0,6.29),h.fill()}h.globalAlpha=1;for(let m=0;m<d;m++){const f=m/e-s;for(let y=0;y<u;y++){const g=y/e-r,x=dr(n,g,f)+Math.sin(g*3+f*2)*.05+l()*.05;x<.28&&(h.fillStyle=x<-.46?a.water:x<-.25?"#77bbc1":a.bank,h.fillRect(g,f,1.2/e,1.2/e))}}return c}function ny(n,e,t){const{width:i,depth:r}=e,s=i/2,o=r/2,a=i*r/4160,l=No(e.seed+179),c={},u=mc[e.theme],d=e.theme==="winter",h=e.theme==="autumn",p=e.theme==="blossom",_=e.theme==="savanna",v=dh(e,Math.min(20,Math.floor(2048/i))),m=new gu(v);m.colorSpace=Pt,m.anisotropy=4;const f=[-s,-s+.52],y=[-o,-o+.52];if(e.bridges.length){for(let O=-21;O<=21;O++)f.push(O*.22);for(let O=-3*o+2;O<=3*o-2;O++)y.push(O/3)}f.push(s-.52,s),y.push(o-.52,o);const g=new gi(i,r,f.length-1,y.length-1).rotateX(-Math.PI/2),x=g.attributes.position,T=g.attributes.uv;for(let O=0;O<x.count;O++){const le=f[O%f.length],re=y[Math.floor(O/f.length)],me=dr(e,le,re),Re=Math.min(0,me-.18)*.8;x.setXYZ(O,le,Math.max(-.9,Re)-.03,re),T.setXY(O,le/i+.5,.5-re/r)}g.computeVertexNormals();const w=new wt(g,new _u({map:m}));w.receiveShadow=!0,n.add(w);const E={value:0},R=new nm({color:u.water,shininess:10,specular:3361369});R.onBeforeCompile=O=>{O.uniforms.seconds=E,O.uniforms.ford={value:e.bridges.length?1:0},O.uniforms.shore={value:new Ye(s,o)},O.vertexShader=`varying vec2 groundCoord;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundCoord=position.xz;`),O.fragmentShader=`varying vec2 groundCoord; uniform float seconds,ford; uniform vec2 shore;
`+O.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float x=groundCoord.x,z=groundCoord.y;
   float river=2.9-abs(x-.72*sin(z*.2618));
   float depth=max(abs(x)-shore.x,abs(z)-shore.y);
   if(ford>.5)depth=max(depth,river);
   float q=.12*sin(2.7*z+seconds)+.09*cos(3.4*x+seconds);
   float coast=1.-smoothstep(-.13,1.5,depth+q);
   float current=sin(z*6.+x*.8+sin(x*2.+seconds*.44)+seconds*.9);
   float foam=smoothstep(.90,1.,current)*smoothstep(.14,.97,sin(x*1.8-z*4.1+seconds*1.5));
   diffuseColor.rgb*=.90+.07*current+.09*sin(z*.75+x*.44+seconds*.33);
   diffuseColor.rgb+=vec3(.12,.24,.17)*coast+vec3(.17,.26,.24)*foam;
  `)};const b=new wt(new gi(480,260).rotateX(-Math.PI/2),R);b.position.y=-.31,b.receiveShadow=!0,n.add(b);const S=uh(e),U=[],k=[],F=[],q=[],B=[];function G(O,le,re,me,Re=l()*6.28,C=0,Fe=16777215,Ue=me){(c[O]??=[]).push([le,C,re,me,Ue,me,Re,Fe]),["pine","oak","rock","cottage","ruin"].includes(O)&&(U.push({key:O,x:le,z:re,size:me}),B.push([le,.003,re,me*1.45,1,me*1.45,Re,16777215]))}for(const O of e.obstacles){const le=O.family==="trees",re=Math.round(O.r*O.r*(le?1.07:.94)),me=le&&Math.abs(O.x)>s*.65&&O.z>o*.5&&O.x<0&&O.z<o-3&&O.x>-s+3;if(me){G("cottage",O.x,O.z,1.2,.45),G("cart",O.x+2,O.z+.5,1,-.8);for(let Re=-1;Re<=1;Re++)G("fence",O.x+Re*1.7,O.z-2.2,.8,0)}for(let Re=0;Re<re;Re++){const C=Re*2.399,Fe=Math.sqrt(Re/re)*O.r*.94,Ue=O.x+Math.cos(C)*Fe,be=O.z+Math.sin(C)*Fe;if(dr(e,Ue,be)<.45||me&&Fe<3.2)continue;let he="rock",D=.75+l()*.76;if(le){const J=l();he=J<.09?"stump":J<.2?"shrub":J<(d?.94:h||p||_?.4:.66)?"pine":"oak",D*=.62+.37*(1-Fe/O.r)+l()*.25}else Re===0?he=d?"crystal":"ruin":D*=.63;const X=he==="oak"&&p?[16750552,16763102,16773855][Re%3]:he==="oak"&&_?[16759400,16552523,16766570][Re%3]:he==="oak"&&h?[16738097,16749358,16760650][Re%3]:he==="pine"&&d?12050167:16777215;G(he,Ue,be,D,void 0,0,X)}for(let Re=0;Re<O.r*2;Re++){const C=l()*6.28,Fe=O.r*(.8+l()*.26),Ue=O.x+Fe*Math.cos(C),be=O.z+Fe*Math.sin(C);dr(e,Ue,be)>.25&&G(l()<.5?"rock":"shrub",Ue,be,.24+l()*.52)}}for(const O of e.bridges)G("bridge",0,O,1,0);for(let O=0;O<580*Math.sqrt(a);O++){const le=l()<.5?-1:1;let re=le*(s-.5+l()*.95),me=l()*r-o;if(O%2&&(re=l()*i-s,me=le*(o-.45+l()*.84)),e.bridges.length&&O%3===0){if(ss(e,me,3.5))continue;re=Eo(me)+le*(2.95+l()*.68)}const Re=.19+l()*.53;G(O%4===0?"reeds":"rock",re,me,Re,void 0,-.29,16777215,Re*.82)}for(let O=0;O<4500*a;O++){const le=l()*i-s,re=l()*r-o;if(dr(e,le,re)<.4)continue;if(S(le,re)<1.4){l()<.14&&G("rock",le,re,.055+l()*.14,void 0,-.035,16772297,.07);continue}const me=l()<.106,Re=u.flowers[O%3];for(let C=0;C<4;C++){const Fe=le+l()*.5,Ue=re+l()*.5,be=.08+l()*.17;k.push([Fe,.016,Ue,be,be*1.35,be,l()*6.28,d?9482171:h||_?10055725:O%2?6522932:8758840]),me&&q.push([Fe,be*.59,Ue,.082,.07,.082,l()*4,Re])}}for(let O=0;O<2400;O++){const le=(l()-.5)*(i+40),re=(l()-.5)*(r+26);dr(e,le,re)>-.48||F.push([le,-.295,re,.14+l()*1.2,1,.024+l()*.04,0,13303039])}const ee=new vt,I=new ze;function z(O,le,re=!0){const me=new jd(O.geometry,O.material,le.length);return le.forEach(([Re,C,Fe,Ue,be,he,D,X],J)=>{ee.position.set(Re,C,Fe),ee.rotation.y=D,ee.scale.set(Ue,be,he),ee.updateMatrix(),me.setMatrixAt(J,ee.matrix),me.setColorAt(J,I.set(X))}),me.castShadow=re,me.receiveShadow=re,n.add(me),me}function Y(O,le,re=!0){if((O.geometry.index?.count??O.geometry.attributes.position.count)/3*le.length<11e3)return z(O,le,re);const Re=new Map;for(const C of le){const Fe=Math.floor((C[0]+s)/20)+16*Math.floor((C[2]+o)/17.34);Re.has(Fe)||Re.set(Fe,[]),Re.get(Fe).push(C)}for(const C of Re.values())z(O,C,re)}for(const[O,le]of Object.entries(c)){let re=t.getObjectByName(O);if((O==="pine"||O==="oak")&&(d||h||p&&O==="oak"||_)){const me=re.geometry.clone(),Re=me.getAttribute("color");for(let C=0;C<Re.count;C++){const Fe=Re.getX(C),Ue=Re.getZ(C),be=Re.getY(C);if(be<Fe*.88)continue;const he=.55+be*.75;p?Re.setXYZ(C,he,he*.86,he*.95):d?Re.setXYZ(C,he*.65,he*.85,he):O==="oak"?Re.setXYZ(C,he,.58*he,.22*he):Re.setXYZ(C,Fe*1.8,be*.87,Ue*.52)}re=new wt(me,re.material)}Y(re,le)}const ae=new _u;Y(new wt(new oc(.36,1.35,3),ae),k,!1),Y(new wt(new lc(1,0),ae),q,!1);const ve=z(new wt(new gi(1,1).rotateX(-Math.PI/2),new Un({transparent:!0,opacity:.46,depthWrite:!1})),F,!1),ye=document.createElement("canvas");ye.width=ye.height=64;const pe=ye.getContext("2d"),Z=pe.createRadialGradient(32,32,0,32,32,32);Z.addColorStop(0,"#15211dc4"),Z.addColorStop(1,"#15211d00"),pe.fillStyle=Z,pe.fillRect(0,0,64,64);const N=new Un({map:new gu(ye),transparent:!0,depthWrite:!1}),W=new gi(2,2).rotateX(-Math.PI/2);return z(new wt(W,N),B,!1),{atlas:v,scenery:U,shadowMat:N,plane:W,animate(O){E.value=O,ve.position.x=.13*Math.sin(O*1.7),ve.material.opacity=.37+Math.sin(O*1.9)*.1}}}function iy(n,e,t,i){const r=new Map(n.children.map(R=>[R.name,R])),s=new Map;for(const R of r.values()){const b=R.geometry.attributes._slot;b&&(s.set(R.geometry,Uint8Array.from({length:b.count},(U,k)=>b.getX(k))),R.geometry.deleteAttribute("_slot"));const S=R.geometry.attributes._motion;S?.isInterleavedBufferAttribute&&R.geometry.setAttribute("_motion",vv(S))}const o=new Map,a=new Map,l=(R,b,S)=>b+(b!=="neutral"&&Rt(R)?"Roman":"")+S,c=(R,b,S,U)=>"Kit"+(Rt(R)?"Roman":"Vale")+b+S+U;function u(R,b,S){return l(R,b,S)+(Ke[S].speed?ls(R):"")}for(const R of["vale","rome"]){for(const b of["blue","red"])for(const S of[...t.troops,...t.structures]){const U=l({civ:R},b,S);if(!r.get(U)?.geometry.attributes.color)throw Error("Missing faction asset "+U)}for(const b of t.troops)for(const S of xi)for(const U of[1,2]){const k=c({civ:R},b,S,U),F=r.get(k)?.geometry;if(!F)throw Error("Missing equipment "+k);F.attributes._motion||F.setAttribute("_motion",new Np(new Uint8Array(F.attributes.position.count),1))}}function d(R,b){const S=s.get(R);if(!S)return R;const U=[0,...xi.map(q=>dt(b,q))],k=R.index.array.filter(q=>!U[S[q]]),F=new Kt;for(const[q,B]of Object.entries(R.attributes))F.setAttribute(q,B);return F.setIndex(new Lt(k,1)),F}function h(R,b,S){const U=u(R,b,S),k=r.get(l(R,b,S)).clone();if(!Ke[S].speed||ls(R)==="0000")return k;if(!o.has(U)){const F=[d(k.geometry,R)];for(const z of xi){const Y=dt(R,z);Y&&F.push(r.get(c(R,S,z,Y)).geometry)}const q=xv(F);if(!q)throw Error("Incompatible equipment on "+U);let B=0;const G=new ze(b==="red"?14756403:1599195),ee=new ze(b==="red"?7543090:1257843),I=q.attributes.color;for(const z of F){const Y=s.get(z);if(Y){for(let ae=0;ae<Y.length;ae++)if(Y[ae]>=5){const ve=Y[ae]===5?G:ee;I.setXYZ(B+ae,ve.r,ve.g,ve.b)}}B+=z.attributes.position.count}q.computeBoundingSphere(),o.set(U,q)}return k.geometry=o.get(U),k}function p(){for(const R of o.values())R.dispose();o.clear(),a.clear()}const _=new Xd,v=new Es(-1,1,1,-1,.1,65),m=new So(16770501,2.24),f=new So(12970751,1.8);m.position.set(-4,7,5),f.position.set(2,4,-4),_.add(m,f,new nh(15660543,15652526,1.75));const y=new Map;function g(R,b,S,U=0,k=!1){const F=R.width;if(!y.has(F)){const pe=new bi(F,F,{colorSpace:Pt,samples:4});y.set(F,{buffer:pe,bytes:new Uint8Array(F*F*4)})}const{buffer:q,bytes:B}=y.get(F),G=h(b,"blue",S);if(S==="Mill"&&!Rt(b)){const pe=r.get("rotor").clone();pe.position.set(0,2.13,1.16),pe.rotation.z=.45,G.add(pe)}const ee=Ke[S].speed>0,I=S==="Knight";let z=S==="Plot"?.22:i[S]*.42,Y=S==="Plot"?2.5:i[S]*.56;if(ee){const pe=dt(b,"Helm")||dt(b,"Drill");z=k?I?1.58:1.14:I?1.41:1.04,Y=k?(I?1.16:.93)+(pe?.19:0):I?1.75:1.4}G.rotation.y=U,_.add(G),v.position.set(0,z+(ee?2.35:5.5),10),v.lookAt(0,z,0),Object.assign(v,{left:-Y,right:Y,top:Y,bottom:-Y}),v.updateProjectionMatrix();const ae=e.getRenderTarget();e.setRenderTarget(q),e.render(_,v),e.readRenderTargetPixels(q,0,0,F,F,B),e.setRenderTarget(ae),_.remove(G);const ve=R.getContext("2d"),ye=ve.createImageData(F,F);for(let pe=0;pe<F;pe++)ye.data.set(B.subarray(pe*F*4,(pe+1)*F*4),(F-1-pe)*F*4);ve.putImageData(ye,0,0)}function x(R,b){const S=u(R,"blue",b);if(!a.has(S)){const U=document.createElement("canvas");U.width=U.height=128,g(U,R,b,.32,!0),a.set(S,U.toDataURL("image/png"))}return a.get(S)}let T="",w={};function E(R){const b=u(R,"blue","Guard");return b!==T&&(w=Object.fromEntries([...t.troops,...t.structures].map(S=>[S,x(R,S)])),T=b),w}return{key:u,piece:h,clear:p,paint:g,portrait:x,portraits:E}}const di={library:"./models.glb",troops:["Guard","Ranger","Knight","Cleric"],structures:["Keep","Tower","Fortress","Plot","Barracks","Mill","Bastion"],upgradable:["Keep","Mill","Barracks","Bastion"],scenery:["pine","oak","rock","rotor","cottage","cart","fence","ruin","crystal","shrub","stump","reeds","bridge"]},hh={Keep:7.35,Tower:5.15,Fortress:6.7,Plot:.6,Barracks:3.85,Mill:3.85,Bastion:4.85,Guard:1.9,Ranger:1.9,Knight:2.56,Cleric:2.1};function fh(n){return n.kind==="Barracks"&&n.rank?4.15:n.kind==="Bastion"&&n.rank===2?5.5:n.kind==="Mill"&&n.rank===2?4.15:hh[n.kind]}const Hi=.762,Fl=Math.sqrt(1-Hi*Hi),ry=Fl,sy=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n));function Qu(n,e){const t=n.material=n.material.clone(),i={walk:{value:0},strike:{value:0},wind:{value:0},hip:{value:e==="Knight"?.75:.4}};n.geometry.attributes._motion&&(t.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=`attribute float _motion; uniform float walk, strike, wind, hip;
`+r.vertexShader.replace("#include <begin_vertex>",`
    vec3 transformed=position;
    if(_motion>3.5){
      transformed.z+=.102*sin(wind*3.8+position.x*3.2)*clamp(position.x,0.,1.);
    }else if(_motion>.5){
      float theta=_motion<2.5?(_motion<1.5?walk:-walk):strike;
      vec2 pivot=_motion<2.5?vec2(hip,0.):vec2(.92,.02);
      float c=cos(theta),s=sin(theta);
      transformed.yz=mat2(c,s,-s,c)*(transformed.yz-pivot)+pivot;
    }`)},t.customProgramCacheKey=()=>"ironbound-rig-v1"),n.userData.pose=i}async function oy(n){const e=new _v({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Sd;const t=new yv,i=document.getElementById("model-library"),s=(i?await t.parseAsync(Uint8Array.from(atob(i.textContent),Z=>Z.charCodeAt(0)).buffer,""):await t.loadAsync(di.library)).scene,o=["neutralTower","neutralFortress",...["neutral","blue","red"].map(Z=>Z+"Beacon"),...["blue","red","blueRoman","redRoman"].flatMap(Z=>di.upgradable.flatMap(N=>[1,2].map(W=>Z+N+"Rank"+W))),...di.scenery,...["blue","red"].flatMap(Z=>[...di.troops,...di.structures].map(N=>Z+N))];for(const Z of o)if(!s.getObjectByName(Z)?.geometry.attributes.color)throw Error("Missing asset "+Z);const a=iy(s,e,di,hh);e.setClearColor(0,0);const l=new Xd,c=new Es(-1,1,1,-1,.1,215),u=new So(16772295,2.05),d=new nh(15332351,12827297,1.63);u.position.set(-39,60,21),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-49,right:49,top:50,bottom:-50,near:.1,far:160}),u.shadow.mapSize.set(2048,2048),u.shadow.normalBias=.028,u.shadow.bias=-14e-5,u.shadow.radius=2,l.add(u,d);const h={x:-21,z:3,span:26},p=new Map,_=[];let v,m,f,y="high",g=0;const x=()=>Math.min(58,Math.max(innerHeight<=550?24:26.5,36*innerHeight/innerWidth)),T=()=>lt[f]??lt.vale;let w=innerWidth/innerHeight;function E(){const Z=innerWidth/innerHeight,N=T(),W=N.keeps[0],O=N.width>80;Object.assign(h,{x:W.x+(O?2.6:Z<.85?5.5:5.9),z:W.z-(O?1.65:Z<.85?4:3.35),span:x()+(O?3:0)}),b()}function R(){const Z=innerWidth/innerHeight,N=Z<1!=w<1,W=T().keeps[0],O=h.x<W.x+13&&Math.abs(h.z-W.z+3.35)<6;N&&O?E():N&&(h.span=Ht(h.span*w/Z,21,x())),w=Z,e.setPixelRatio(Math.min(devicePixelRatio,y==="high"?1.65:1)),e.setSize(innerWidth,innerHeight,!1),b()}function b(){const Z=h.span/2,N=Z*innerWidth/innerHeight,W=T(),O=Math.max(0,W.width/2+3-N),le=Math.max(0,W.depth/2+5-Z/Hi);h.x=Ht(h.x,-O,O),h.z=Ht(h.z,-le,le),Object.assign(c,{left:-N,right:N,top:Z,bottom:-Z}),c.position.set(h.x,100*Hi,h.z+100*Fl),c.lookAt(h.x,0,h.z),c.updateProjectionMatrix()}function S(Z){y=Z,e.shadowMap.enabled=Z!=="low",R()}window.addEventListener("resize",R),R();function U(Z,N,W=0){const O=innerHeight/h.span;return[innerWidth/2+(Z-h.x)*O,innerHeight/2+((N-h.z)*Hi-W*Fl)*O]}function k(Z,N){const W=innerHeight/h.span;return[h.x+(Z-innerWidth/2)/W,h.z+(N-innerHeight/2)/W/Hi]}function F(Z,N=innerWidth/2,W=innerHeight/2){const[O,le]=k(N,W);h.span=Ht(h.span*Z,12,Math.max(45,T().depth*.86,Math.min(85,innerHeight/innerWidth*42)));const[re,me]=k(N,W);h.x+=O-re,h.z+=le-me,b()}const q=new Set(s.children.map(Z=>Z.geometry)),B=new Set(s.children.map(Z=>Z.material));function G(Z){const N=p.get(Z);N&&(l.remove(N),N.children[0].material.dispose(),N.userData.wing?.material.dispose(),N.userData.beacon?.material.dispose(),p.delete(Z))}function ee(Z,N){if(!Ke[Z.kind].speed)return;const W=p.get(Z.id);if(!W)return;p.delete(Z.id);const[O,,le]=W.children;le.visible=!1,O.userData.pose.walk.value=0,O.userData.pose.strike.value=0,_.push({root:W,start:N,side:Z.id%2?1:-1,y:W.position.y})}function I(Z){for(let N=_.length-1;N>=0;N--){const{root:W,start:O,side:le,y:re}=_[N],me=Math.min(1,(Z-O)/.88),[Re,C]=W.children;if(me>=1){l.remove(W),Re.material.dispose(),_.splice(N,1);continue}const Fe=Math.min(1,me*2.05);Re.rotation.z=le*Fe*Fe*1.47,Re.position.y=.28*Fe-Math.max(0,me-.54)*2,Re.position.z=-.28*Fe,Re.material.emissive.setRGB(.22*(1-Fe),.075*(1-Fe),0),C.scale.setScalar(.85*(1-me)),W.position.y=re}}function z(Z){I(1/0);for(const O of p.keys())G(O);if(a.clear(),g=0,f===Z)return;if(m){const O=new Set,le=new Set;m.traverse(re=>{re.geometry&&!q.has(re.geometry)&&O.add(re.geometry),re.material&&!B.has(re.material)&&le.add(re.material),re.isInstancedMesh&&re.dispose()});for(const re of O)re.dispose();for(const re of le)re.map?.dispose(),re.dispose();l.remove(m)}f=Z;const N=lt[Z],W=N.width/80;u.position.set(-39,60,21).multiplyScalar(W),Object.assign(u.shadow.camera,{left:-49*W,right:49*W,top:50*W,bottom:-50*W,far:160*W}),u.shadow.camera.updateProjectionMatrix(),u.color.set(Z==="frost"?16774109:Z==="ford"?16768690:16772548),d.color.set(Z==="frost"?14937087:15136255),d.intensity=Z==="frost"?1.45:1.62,l.background=new ze(4556947),m=new Jn,l.add(m),v=ny(m,N,s)}const Y=new cc(.91,1,56).rotateX(-Math.PI/2),ae=new Un({color:9892863,transparent:!0,opacity:.94,depthWrite:!1});function ve(Z,N,W){const O=new Jn,le=a.piece(W,Z.team,Z.kind);if(le.castShadow=le.receiveShadow=!0,Qu(le,Z.kind),Z.kind==="Mill"&&!Rt(W)){const me=s.getObjectByName("rotor").clone();me.position.set(0,2.13,1.16),me.castShadow=me.receiveShadow=!0,le.add(me)}if(Z.rank&&di.upgradable.includes(Z.kind)){const me=s.getObjectByName(N).clone();me.castShadow=me.receiveShadow=!0,Qu(me,Z.kind),O.userData.wing=me,le.add(me)}if(Z.kind==="Fortress"){const me=s.getObjectByName(Z.team+"Beacon").clone();me.material=me.material.clone(),me.material.emissive.set(Z.team==="blue"?2403583:Z.team==="red"?16734513:6668230),me.position.set(0,4.42,-.163),O.userData.beacon=me,le.add(me)}const re=new wt(v.plane,v.shadowMat);if(re.scale.setScalar(Z.kind==="Keep"||Z.kind==="Fortress"?4.6:Ke[Z.kind].speed?Z.kind==="Knight"?1.19:.85:2.25),O.add(le,re),Ke[Z.kind].speed){const me=new wt(Y,ae);me.scale.setScalar(Z.kind==="Knight"?.86:.68),me.position.y=.024,O.add(me)}return O.name=N,O.userData.yaw=Z.angle||0,p.set(Z.id,O),l.add(O),O}function ye(Z,N,W=!1,O=[],le=0){b();const re=Z.time+le,me=Ht(re-g,0,.09);g=re,I(re);const Re=new Set;for(const C of[...Z.sites,...Z.units]){if(!le&&!Sn(Z,"blue",C))continue;const Fe=ni(Z,C.team),Ue=a.key(Fe,C.team,C.kind)+(C.rank&&di.upgradable.includes(C.kind)?"Rank"+C.rank:"");Re.add(C.id);let be=p.get(C.id);if(be?.name!==Ue){const M=be?.userData;G(C.id),be=ve(C,Ue,Fe),M&&Ke[C.kind].speed&&Object.assign(be.userData,M)}const[he,D]=be.children,X=he.userData.pose,J=!!Ke[C.kind].speed,Pe=Math.abs(C.x)<4.05&&lt[f].bridges.some(M=>Math.abs(M-C.z)<2.82);be.position.set(C.x,Pe?.061:0,C.z),D.position.y=.01;const ce=be.userData;if(X.wind.value=W?0:re+C.id,J){be.children[2].visible=O.includes(C.id);const M=C.kind==="Knight",H=M?14:11,$=W?Number(C.moving):Nd.damp(ce.stride??0,Number(C.moving),16,me);ce.stride=$;const oe=$*Math.sin(re*H+C.id*1.43),Q=!W&&!C.target&&!C.windup?(1-$)*Math.sin(re*1.78+C.id*2.73):0,Ce=C.windup?1-C.windup.left/C.windup.duration:0,ge=Ht(1-(Ke[C.kind].cooldown-C.cooldown)*5,0,1),Me=Ce?Math.sin(Ce*Math.PI*.93):0;ce.yaw+=sy(ce.yaw,C.angle)*Math.min(1,me*18),be.rotation.y=ce.yaw+Q*.046,X.walk.value=oe*.54,X.strike.value=(Me*-.68+ge*1.14)*(C.kind==="Guard"?1:.36)+Q*.056,he.rotation.x=oe*.039-Me*.13+ge*.21,he.rotation.z=oe*.046+Q*.012,he.position.y=Math.abs(oe)*.066+(W?0:.012*Math.sin(re*2.7+C.id)),he.position.z=ge*.22-Me*.08}else if(be.rotation.y=(C.team==="red"?-1:1)*(C.kind==="Keep"?.43:C.kind==="Plot"?0:.21),he.scale.y=C.left?.12+.88*(1-C.left/C.total):1,C.kind==="Mill"&&!Rt(Fe)&&(he.children[0].rotation.z=W?.25:re*.73),ce.beacon){const M=W?0:Math.sin(re*2.21+C.id);ce.beacon.position.y=4.42+.093*M,ce.beacon.rotation.y=W?.43:.71*re,ce.beacon.material.emissiveIntensity=.67+M*.19}const P=Math.max(0,1-(re-(ce.hitAt??-1))/.18);if(he.material.emissive.setRGB(.88*P,.22*P,.1*P),N===C.id&&he.material.emissive.addScalar(.075),ce.wing&&(ce.wing.userData.pose.wind.value=X.wind.value,ce.wing.material.emissive.copy(he.material.emissive)),C.kind==="Keep"&&!C.hp){const M=W?1:Math.min(1,le/1.1);he.position.y=-4.5*M*M,he.rotation.z=.19*M,he.rotation.x=.08*M,he.position.x=Math.sin(le*43)*.05}}for(const C of p.keys())Re.has(C)||G(C);W||v.animate(re),e.render(l,c)}function pe(Z,N){const W=p.get(Z);W&&(W.userData.hitAt=N)}return{cam:h,screen:U,ground:k,home:E,zoom:F,setup:z,render:ye,adjust:b,hit:pe,fall:ee,setQuality:S,wardrobe:a,renderer:e,get terrain(){return v},get tilt(){return Hi}}}const Yn=4,is=Math.max(...Object.values(lt).map(n=>n.width))+40,rs=Math.max(...Object.values(lt).map(n=>n.depth))+44,ph="rgba(5,16,36,.63)";let Ui,Aa,ed,Ra=-1;function td(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function ay(n){if(!Ui){Ui=td(is*Yn,rs*Yn),Aa=td(160,160);const t=Aa.getContext("2d"),i=t.createRadialGradient(80,80,0,80,80,80);i.addColorStop(0,"#000"),i.addColorStop(.83,"#000"),i.addColorStop(1,"#0000"),t.fillStyle=i,t.fillRect(0,0,160,160)}if(ed===n&&n.time>=Ra&&n.time-Ra<.05)return Ui;const e=Ui.getContext("2d");e.globalCompositeOperation="copy",e.fillStyle=ph,e.fillRect(0,0,Ui.width,Ui.height),e.globalCompositeOperation="destination-out";for(const t of[...n.sites,...n.units]){if(t.team!=="blue")continue;const i=Wl(t)*Yn*1.08;i&&e.drawImage(Aa,(t.x+is/2)*Yn-i,(t.z+rs/2)*Yn-i,2*i,2*i)}return ed=n,Ra=n.time,Ui}function mh(n,e,t){const i=ay(e);if(!t){const l=lt[e.map];n.drawImage(i,(is-l.width)/2*Yn,(rs-l.depth)/2*Yn,l.width*Yn,l.depth*Yn,0,0,n.canvas.width,n.canvas.height);return}const[r,s]=t(-is/2,-rs/2),[o,a]=t(is/2,rs/2);n.drawImage(i,r,s,o-r,a-s),n.fillStyle=ph,r>0&&n.fillRect(0,0,r,innerHeight),o<innerWidth&&n.fillRect(o,0,innerWidth-o,innerHeight),s>0&&n.fillRect(r,0,o-r,s),a<innerHeight&&n.fillRect(r,a,o-r,innerHeight-a)}const Ca=new Map;function ly(n){if(Ca.has(n))return Ca.get(n);const e=dh(n,6),t=e.getContext("2d"),i=No(n.seed);t.setTransform(6,0,0,6,e.width/2,e.height/2);for(const r of n.obstacles){t.fillStyle=mc[n.theme].pine+"ad";for(let s=0;s<r.r*r.r*3;s++){const o=i()*6.28,a=Math.sqrt(i())*r.r;t.beginPath(),t.arc(r.x+a*Math.cos(o),r.z+a*Math.sin(o),.36+i()*.63,0,6.29),t.fill()}}for(const r of n.bridges)t.fillStyle="#965f36",t.fillRect(-4,r-2.5,8,5),t.fillStyle="#d6a967",t.fillRect(-4,r-2.15,8,4.3);return t.fillStyle="#17202d40",t.fillRect(-n.width/2,-n.depth/2,n.width,n.depth),Ca.set(n,e),e}function kl(n,e,t,i,r,s=null){const o=n.getContext("2d"),a=n.width/e.width,l=n.height/e.depth,c=f=>n.width/2+f*a,u=f=>n.height/2+f*l;o.drawImage(ly(e),0,0,n.width,n.height),t?.fog&&mh(o,t);const d=t?t.sites:[...e.keeps.map((f,y)=>({...f,kind:"Keep",team:y?"red":"blue"})),...e.towers.map(f=>({...f,kind:"Tower",team:"neutral"})),...e.fortresses.map(f=>({...f,kind:"Fortress",team:"neutral"}))];for(const f of d){if(f.kind==="Plot"||t&&!Sn(t,"blue",f))continue;const y=f.kind==="Keep",g=f.kind==="Tower",x=f.kind==="Fortress",T=y||x?15:g?11:7;if(o.save(),o.translate(c(f.x),u(f.z)),g&&o.rotate(Math.PI/4),o.fillStyle=pr[f.team],o.strokeStyle="#141c2a",o.lineWidth=3,o.fillRect(-T,-T,2*T,2*T),o.strokeRect(-T,-T,2*T,2*T),x){o.fillStyle="#182538",o.fillRect(-10,-9,20,6),o.fillRect(-8,-4,16,13);for(const w of[-6,2])o.fillRect(w,-9,4,3);o.fillStyle=pr[f.team],o.fillRect(-3,3,6,8);for(const w of[-6,2])o.fillRect(w,-9,4,3)}y&&(o.fillStyle="#172c40",o.beginPath(),o.moveTo(-10,-7),o.lineTo(-5,-2),o.lineTo(0,-9),o.lineTo(5,-2),o.lineTo(10,-7),o.lineTo(7,7),o.lineTo(-7,7),o.fill()),o.restore()}if(!t)return;const h=t.units.find(f=>r.includes(f.id)&&(f.orders?.length||f.captureId)),p=s?s.route??t.route:h?[h,...h.orders??[]]:t.route;if(p?.length){const f=s||h||t.sites[0];o.save(),o.lineWidth=4,o.strokeStyle=o.fillStyle=h?"#ffeba9":"#98f0ff",o.shadowColor="#081221",o.shadowBlur=4;let y=f;for(const g of p){const x=g.waypoint||g.goal||g;Number.isFinite(x.x+x.z)&&(o.beginPath(),o.moveTo(c(y.x),u(y.z)),o.lineTo(c(x.x),u(x.z)),o.stroke(),o.beginPath(),o.arc(c(x.x),u(x.z),6,0,Math.PI*2),o.fill(),y=x)}o.restore()}if(t.rally&&!s?.route){const f=c(t.rally.x),y=u(t.rally.z);o.fillStyle="#baf4ff",o.strokeStyle="#16365c",o.lineWidth=2,o.beginPath(),o.moveTo(f,y),o.lineTo(f,y-26),o.lineTo(f+19,y-19),o.lineTo(f,y-10),o.closePath(),o.fill(),o.stroke()}const _=t.sites[0];_.hp<_.maxHp&&t.units.some(f=>f.team==="red"&&Math.hypot(f.x-_.x,f.z-_.z)<11)&&(o.strokeStyle="#ffe3a0",o.lineWidth=4,o.beginPath(),o.arc(c(_.x),u(_.z),27+5*Math.sin(t.time*5),0,2*Math.PI),o.stroke());for(const f of t.units){if(!Sn(t,"blue",f))continue;const y=c(f.x),g=u(f.z);o.fillStyle=pr[f.team],o.lineWidth=1.8,o.strokeStyle=r.includes(f.id)?"#fffed9":"#10243b",o.beginPath(),o.arc(y,g,5,0,Math.PI*2),o.fill(),o.stroke()}const[v,m]=i.ground(0,0);o.lineWidth=3,o.strokeStyle="#fff8d9",o.strokeRect(c(v),u(m),(i.cam.x-v)*2*a,(i.cam.z-m)*2*l)}const gh={Drill:"blade",Shield:"hold",Armor:"armor",Helm:"helm",Repair:"home"},cy={atlas:"M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17",expand:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",route:"M7 19H17a4 4 0 0 0 0-8H8a3 3 0 0 1 0-6H19m-4-3 4 3-4 3M7 19a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0",staff:"M12 2a5 5 0 1 0 .01 10A5 5 0 0 0 12 2M12 5v4M10 7h4M12 12v10M9 15h6",blade:"M7 14 17 4l5-2-2 5-10 10M4 12l8 8M3 21l5-5M2 19l3 3M13 11l5-5",armor:"M3 5l5-3q1 6 8 0l5 3q-4 4-1 8l-2 8-6-2-6 2-2-8Q7 9 3 5ZM5 11l7 3 7-3M12 14v5",helm:"M4 13v-2a8 8 0 0 1 16 0v2l-3 8-3-2v-5l4-2M4 13l3 8 3-2v-5l-4-2M3 11h18M12 3v13",army:"M12 3a3 3 0 1 0 .01 6A3 3 0 0 0 12 3M5 21v-4a7 6 0 0 1 14 0v4ZM4 7a2 2 0 1 0 .01 4A2 2 0 0 0 4 7M5 14q-4 0-4 5h4M20 7a2 2 0 1 0 .01 4A2 2 0 0 0 20 7M19 14q4 0 4 5h-4",tower:"M5 3v5l2 3-1 9H4v2h16v-2h-2l-1-9 2-3V3h-3v3h-3V3h-2v3H8V3ZM12 14v3M7 10h10",move:"M3 12h17m-6-6 6 6-6 6M4 5l5 7-5 7",hold:"M12 2Q9 5 3 5v7q0 6 9 10 9-4 9-10V5q-6 0-9-3ZM12 6v12",heal:"M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z",flag:"M5 22V3c6-4 8 5 15 1v10c-6 4-9-5-15-1",pause:"M7 5h2v14H7ZM15 5h2v14h-2Z",home:"M2 11 12 3l10 8-3-1v11h-5v-7h-4v7H5V10Z",book:"M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15M5 9l4 1M15 10l4-1M5 13l4 1M15 14l4-1",cog:"M10 2h4l1 3 2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-4 2-2v-2L2 9l2-4 3 1 2-1ZM12 8a4 4 0 1 0 .01 8A4 4 0 0 0 12 8",close:"M5 5 19 19M19 5 5 19",lock:"M5 10h14v11H5ZM8 10V6a4 4 0 1 1 8 0v4M12 14v3",play:"M6 3 21 12 6 21Z",back:"M21 12H3L11 4M3 12l8 8",check:"M3 12l6 6L21 5"},Ms=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+cy[n]+'"/></svg>';function uy(){document.querySelectorAll("[data-icon]").forEach(n=>n.innerHTML=Ms(n.dataset.icon))}let gt,Lr,Gi,Ol,Pa=0,Ia=0,yr;const La={};function gc(n){yr=n,gt&&(Lr.gain.setTargetAtTime(yr.effects/100,gt.currentTime,.04),Gi.gain.setTargetAtTime(yr.music/100,gt.currentTime,.15))}function _h(){if(window.AudioContext){if(!gt){gt=new AudioContext,Lr=gt.createGain(),Gi=gt.createGain();const n=gt.createDynamicsCompressor();n.connect(gt.destination),Lr.connect(n),Gi.connect(n),gc(yr),Ol=gt.createBuffer(1,Math.round(gt.sampleRate*.5),gt.sampleRate);const e=Ol.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}gt.state==="suspended"&&gt.resume().catch(()=>{})}}function Mt(n,e,t,i="triangle",r=0,s=0,o=Lr,a=.009){const l=gt.currentTime+r,c=gt.createOscillator(),u=gt.createGain();c.type=i,c.frequency.setValueAtTime(n,l),s&&c.frequency.exponentialRampToValueAtTime(s,l+t),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(e,l+a),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(u).connect(o),c.start(l),c.stop(l+t+.01)}function cr(n,e,t){const i=gt.currentTime,r=gt.createBufferSource(),s=gt.createBiquadFilter(),o=gt.createGain();r.buffer=Ol,s.type="bandpass",s.frequency.value=n,s.Q.value=1.25,o.gain.setValueAtTime(t,i),o.gain.exponentialRampToValueAtTime(.001,i+e),r.connect(s).connect(o).connect(Lr),r.start(),r.stop(i+e)}function Et(n){if(!gt||!yr.effects||gt.state!=="running")return;const e=gt.currentTime;if(!(La[n]!=null&&e-La[n]<(n==="hit"?.075:.095)))switch(La[n]=e,n){case"select":Mt(350,.055,.09),Mt(525,.035,.11,"sine",.045);break;case"order":cr(840,.13,.16),Mt(190,.14,.16,"triangle",0,105);break;case"error":Mt(164,.1,.28,"triangle",0,92);break;case"forge":cr(2480,.12,.14),Mt(214,.12,.13,"sine",0,89);for(const t of[659,1330,1977])Mt(t,.052,.43,"sine");Mt(988,.063,.52,"sine",.095);break;case"blessing":Mt(622,.052,.32,"sine"),Mt(932,.032,.36,"sine",.055);break;case"impact":cr(810,.2,.25),Mt(134,.15,.17,"sine",0,46);break;case"buy":Mt(784,.075,.23),Mt(1175,.07,.3,"sine",.07);break;case"spawn":case"build":Mt(293,.11,.42),Mt(440,.12,.52,"triangle",.13);break;case"hit":cr(1750,.16,.25),Mt(124,.14,.11,"sine",0,50),Mt(1730,.024,.22,"sine");break;case"death":cr(330,.32,.32),Mt(108,.17,.34,"triangle",0,39);break;case"shot":cr(3100,.21,.12),Mt(758,.023,.21,"sine",0,302);break;case"raid":for(const t of[110,165,220])Mt(t,.063,1.9,"triangle",0,t*.94,Lr,.09);break;case"cast":case"capture":case"victory":case"defeat":{({victory:[293,440,587,740,880,1175],defeat:[293,277,220,164,147],capture:[392,494,587],cast:[659,784,988,1175]})[n].forEach((i,r)=>Mt(i,.095,1.4,"triangle",r*.143));break}}}function dy(n){if(!gt||gt.state!=="running"||!yr.music||document.hidden||Ia>gt.currentTime+.06)return;const e=Pa%8,t=Math.floor(Pa/8)%8,i=[146.83,130.81,98,110,146.83,174.61,130.81,110][t],r=[0,3,4,7].includes(t),s=r?1.1892:1.2599,o=[1,1.498,2,s*2,1.498,2,2.996,2];if(!e)for(const a of[.5,1,1.498,s])Mt(i*a,.073,5.9,"sine",0,0,Gi,.82);(e%2===0||n)&&Mt(i*o[e],.085,1.85,"triangle",0,0,Gi,.026),[0,3,6].includes(e)&&t%2&&Mt(i*[2.996,2*s,2][e/3],.069,2.3,"sine",0,0,Gi,.21),n&&e%4===0&&Mt(97,.093,.5,"sine",0,46,Gi),Ia=Math.max(gt.currentTime,Ia)+(n?.42:.55),Pa++}const Da=["Base","I","II"];function hy(n,e,t,i,r,s,o){const a=r?n.game:null,l=n.view.wardrobe,c={civ:a?.civ??s?.civ??i,upgrades:{...a?.upgrades??s?.upgrades}};let u=a?.units.find(y=>y.team==="blue"&&n.ids.includes(y.id))?.kind??"Guard",d=.38;const h=(y,g)=>'<button data-nation="'+y+'">'+g+"</button>";e("armory",`
    <div class="armoryHead"><h2 id="heading">Armory</h2>
    ${a?'<div class="purse">'+qn[a.civ].name+' · <i class="coin"></i><span id="purse"></span></div>':'<div class="options">'+Object.entries(qn).map(([y,g])=>h(y,g.name)).join("")+"</div>"}</div>
    <div class="unitTabs">${Oi.map(y=>'<button data-role="'+y+'"></button>').join("")}</div>
    <div class="bench">
      <div class="display">
        <div class="turntable">
          <canvas width="464" height="464" id="mannequin"></canvas>
          <button aria-label="Rotate left" id="turnLeft">‹</button><button aria-label="Rotate right" id="turnRight">›</button>
          <small>Drag to rotate</small>
        </div>
        <div class="attributes"></div>
      </div>
      <div class="outfit">
        <div class="outfitTitle"><h3 id="gearStatus"></h3><button id="baseSet">${a?"Show owned":"Reset"}</button><button id="maxSet">${a?"Preview II":"Max all"}</button></div>
        ${xi.map(y=>`<div class="item" id="item${y}">
          ${Ms(gh[y])}
          <div><strong>${rn[y].title}</strong> <em></em><small></small></div>
          <div class="rankChoice">${Da.map((g,x)=>'<button aria-label="'+rn[y].title+" "+g+'" data-piece="'+y+'" data-rank="'+x+'">'+g+"</button>").join("")}</div>
          ${a?'<button class="purchase" data-buy="'+y+'"></button>':""}
        </div>`).join("")}
      </div>
    </div>
    <div class="armoryNote"><span id="armoryHelp"></span>
    <div class="armoryActions">
    ${a?"":'<button id="trySquad" class="primary">Try squad</button>'}
    <button id="leaveArmory" class="${a?"primary":"action"}">${a?"Return to battle":"Done"}</button></div></div>`);const p=ne("#mannequin"),_=()=>l.paint(p,c,u,d),v=(y,g)=>{y.classList.toggle("active",g),y.setAttribute("aria-pressed",String(g))};function m(){_();const y=a&&ls(a)!==ls(c);if(ne("#gearStatus").textContent=!a||y?"Preview":"Equipped",ne("#armoryHelp").textContent=a?y?"Preview only. Buy the next rank to equip it on all troops this battle.":"Battle paused. Purchases equip your whole army. "+$n(c,u):$n(c,u),a&&(ne("#purse").textContent=Math.floor(a.gold)+" gold"),n.lesson){const T=dt(a,"Drill")===2;ne("#armoryHelp").textContent=T?"Rank II equipped. Return to battle to finish the tutorial.":"Preview the ranks, then buy Weapons II for your army.",ne("#leaveArmory").classList.toggle("lesson-target",T),ne('[data-buy="Drill"]').classList.toggle("lesson-target",!T)}p.setAttribute("aria-label",nt(c,u)+" equipment preview");for(const T of Ft("[data-nation]"))v(T,T.dataset.nation===c.civ);for(const T of Ft("[data-role]")){const w=T.dataset.role;v(T,w===u),T.dataset.civ!==c.civ&&(T.dataset.civ=c.civ,T.innerHTML='<img alt="" src="'+l.portrait({civ:c.civ},w)+'"><span>'+nt(c,w)+"<small>"+jn[w]+"</small></span>")}for(const T of Ft("[data-piece]")){const w=T.dataset.piece,E=Number(T.dataset.rank);v(T,E===dt(c,w)),T.classList.toggle("owned",!!a&&E===dt(a,w))}const g=br(c,u),x=br(a??{civ:c.civ},u);ne(".attributes").innerHTML=[["hp","Health"],g.heal?["heal","Healing"]:["damage","Attack"],["armor","Armor"],["rangedBlock","Ranged block"]].map(([T,w])=>"<div>"+w+'<b class="'+(g[T]===x[T]?"":g[T]>x[T]?"gain":"loss")+'">'+g[T]+"</b></div>").join("");for(const T of xi){const w=ne("#item"+T),E=rn[T],R=dt(c,T),b=Uh(c,u,T);w.querySelector("em").textContent=b[R-1]??"Standard";const S=u==="Cleric"&&T==="Drill";if(T==="Drill"){w.querySelector("svg").outerHTML=Ms(S?"staff":"blade");for(const U of w.querySelectorAll("[data-rank]"))U.setAttribute("aria-label",(S?"Staves":E.title)+" "+Da[U.dataset.rank])}if(w.querySelector("strong").textContent=S?"Staves":E.title,w.querySelector("small").textContent=(S?"+4 healing":E.effect)+" per rank",a){const U=w.querySelector(".purchase"),k=Wi(a,T);U.disabled=!k||a.gold<k||!!n.lesson&&T!=="Drill",U.title=k?b[dt(a,T)]+" · "+E.description:"Fully upgraded",U.innerHTML=k?"<span>Buy "+Da[dt(a,T)+1]+'</span><span><i class="coin"></i>'+k+"</span>":"Max"}}}for(const y of Ft("[data-nation]"))y.onclick=()=>{c.civ=y.dataset.nation,m()};for(const y of Ft("[data-role]"))y.onclick=()=>{u=y.dataset.role,m()};for(const y of Ft("[data-piece]"))y.onclick=()=>{c.upgrades[y.dataset.piece]=Number(y.dataset.rank),Et("select"),m()};for(const y of Ft("[data-buy]"))y.onclick=()=>{const g=y.dataset.buy;n.lesson&&g!=="Drill"||fo(a,g)||(c.upgrades={...a.upgrades},Et("forge"),n.redraw(),n.save(),m())};ne("#baseSet").onclick=()=>{c.upgrades={...a?.upgrades},m()},ne("#maxSet").onclick=()=>{c.upgrades=Object.fromEntries(xi.map(y=>[y,2])),m()},a||(ne("#trySquad").onclick=()=>o(c)),ne("#leaveArmory").onclick=t,ne("#turnLeft").onclick=()=>{d-=Math.PI/4,_()},ne("#turnRight").onclick=()=>{d+=Math.PI/4,_()};let f;p.onpointerdown=y=>{p.setPointerCapture(y.pointerId),f=y.clientX},p.onpointermove=y=>{p.hasPointerCapture(y.pointerId)&&(d+=(y.clientX-f)*.018,f=y.clientX,_())},m()}const fy={easy:"The opponent attacks less often, fields fewer troops and skips mass healing.",normal:"Balanced raids and scouting. Both commanders play by the same economy.",hard:"Earlier assaults and faster reactions. Expect aggressive tower contests."},Ni=ne("#dialog"),nd=ne("#content"),cn=(n,e)=>'<div class="eyebrow">'+n+'</div><h2 id="heading">'+e+"</h2>",yt=(n,e,t=!1)=>'<button id="'+n+'" class="'+(t?"primary":"action")+'">'+e+"</button>",An=(...n)=>'<div class="actions">'+n.join("")+"</div>",id=(n,e)=>'<div class="options">'+e.map(([t,i])=>"<button data-"+n+'="'+t+'">'+i+"</button>").join("")+"</div>";function Yr(n,e){Ft("[data-"+n+"]").forEach(t=>{const i=t.dataset[n]===e;t.classList.toggle("active",i),t.setAttribute("aria-pressed",i)})}function it(n,e){ne("#"+n).onclick=e}function py(n){let e="",t="",i="vale",r=nn.get("civilization","vale")==="rome"?"rome":"vale",s="vale",o=Oa,a="normal",l="basics",c=null;const u=()=>{const I=nn.get("battle",null);return I?.game?.units&&Object.hasOwn(lt,I.game.map)&&Go.includes(I.game.difficulty)&&!I.game.result?I:null};function d(){const I=u();ne("#continue").hidden=!I,ne("#campaign").classList.toggle("primary",!I),I&&(ne("#continue small").textContent=(I.game.chapter?"Chapter "+I.game.chapter:lt[I.game.map].name)+"  ·  "+qn[I.game.civ??"vale"].short+" · "+Rs(I.game.difficulty)+"  ·  "+Zr(I.game.time))}function h(){Ni.open&&Ni.close(),e=""}function p(){h(),n.lesson?.close(),n.phase="title",n.resetInput(),d(),ne("#title").hidden=!1,ne("#hud").hidden=!0,ne("#fx").hidden=!0}function _(){h(),n.phase="playing",n.resetInput(),n.resetClock()}function v(){if(!(e==="result"||e==="lost")){if(e==="pause"||e==="armory"&&t==="battle")return _();if(e==="replace")return c?S(c):U();if(e==="again"||t==="pause"&&e!=="setup")return B();h()}}function m(I,z,Y=!1){e=I,Ni.dataset.page=I,nd.innerHTML=z,ne("#back").hidden=Y,ne("#tip").hidden=!0,Ni.open||Ni.showModal(),Ni.scrollTop=0,nd.querySelector(".primary")?.focus({preventScroll:!0})}function f(I){h(),I&&(r=I.game.civ??"vale",s=I.game.ai.civ??"vale",o=!!I.game.fog),nn.put("civilization",r),n.start(i,a,I,c,r,c?"vale":s,o)}function y(){if(!u())return f();m("replace",cn("New battle","Replace saved battle?")+"<p>You have a battle in progress. Starting a new one replaces that save. Completed chapters and medals are kept.</p>"+An(yt("replace","Start new battle",!0),yt("cancel","Go back"))),it("replace",()=>f()),it("cancel",v)}function g(I){h(),n.start("vale","normal",null,null,I.civ,I.civ==="rome"?"vale":"rome",!1,I)}function x(){h(),n.lesson?.close(),n.start("orchard","normal",null,null,r,r==="rome"?"vale":"rome",!0,{tutorial:!0})}function T(){p(),t="title",m("graduation",cn(qn[r].name,"Tutorial complete")+"<p>Your saved battle and medals are unchanged.</p>"+F({civ:r})+An(yt("finish-lesson","Return to title",!0),yt("repeat-lesson","Replay tutorial"))),it("finish-lesson",p),it("repeat-lesson",x)}function w(I){p(),E({civ:I.civ,upgrades:I.upgrades})}function E(I=null){const z=n.phase==="playing";t=z?"battle":"title",z&&(n.phase="paused",n.resetInput(),n.save()),hy(n,m,v,r,z,I,g)}function R(){return'<div class="allegiance"><h3>Your army</h3>'+Object.entries(qn).map(([I,z])=>'<button data-civ="'+I+'"><img alt="" src="'+n.view.wardrobe.portrait({civ:I},"Guard")+'"><span>'+z.name+"</span></button>").join("")+'<span id="specialty"></span></div>'}function b(I){const z=()=>{Yr("civ",r),ne("#specialty").textContent=qn[r].specialty,I?.()};for(const Y of Ft("[data-civ]"))Y.onclick=()=>{r=Y.dataset.civ,z(),Et("select")};z()}function S(I){t="title";const z=nn.get("campaign",{}),Y=Cn.find(ye=>!z[ye.id])?.id??3;c=I??Y;const ae=Cn.map(ye=>{const pe=z[ye.id],Z=pe?.bonus?"★  Medal earned":pe?"✓  Completed":ye.id>Y?"Locked":"Available";return'<button data-chapter="'+ye.id+'" '+(ye.id>Y?"disabled":"")+'><canvas width="480" height="312"></canvas><b>'+ye.name+"</b><small>"+Z+"</small></button>"}).join("");m("campaign",cn("Campaign","War for the Vale")+'<div class="maps">'+ae+'</div><div id="brief"></div>'+R()+yt("begin","Begin chapter",!0));function ve(ye){c=ye;const pe=Cn[ye-1];Yr("chapter",String(ye)),ne("#brief").innerHTML="<h3>Chapter "+ye+" · "+pe.name+"</h3><p>"+pe.brief+"</p><strong>"+(r==="rome"?pe.objective.replace("your keep","your Forum"):pe.objective)+'</strong><p class="bonus">★ &nbsp; '+(r==="rome"?pe.bonus.replace("keep","Forum"):pe.bonus)+"</p>"}Ft("[data-chapter]").forEach(ye=>{const pe=Number(ye.dataset.chapter);kl(ye.querySelector("canvas"),lt[Cn[pe-1].map]),ye.onclick=()=>{ve(pe),Et("select")}}),b(()=>ve(c)),it("begin",y)}function U(){e!=="replace"&&(o=Oa),t="title",c=null;const I=nn.get("victories",{}),z=Tc.map(ae=>{const ve=lt[ae],ye=Go.filter(pe=>I[ae+"-"+pe]).at(-1);return'<button data-map="'+ae+'"><canvas width="480" height="312"></canvas><b>'+ve.name+"</b><small>"+(ye?"Won on "+Rs(ye):ve.fortresses.length?ve.width+" × "+ve.depth+" · "+ve.fortresses.length+" fort"+(ve.fortresses.length>1?"s":""):ve.towers.length+" towers")+"</small></button>"}).join("");m("setup",cn("New skirmish","Choose a battlefield")+'<div class="maps">'+z+'</div><p class="map-desc"></p>'+R()+'<div class="rival"><h3>Opponent</h3><select id="rival" aria-label="Opponent civilization"><option value="vale">The Vale</option><option value="rome">Rome</option></select>'+id("difficulty",Go.map(ae=>[ae,Rs(ae)]))+'</div><p id="difficultyText"></p><div class="deploy"><label for="fog"><input type="checkbox" id="fog">Fog of war</label>'+yt("begin","Start battle",!0)+"</div>");const Y=()=>{Yr("map",i),Yr("difficulty",a),ne(".map-desc").textContent=lt[i].description,ne("#difficultyText").textContent=fy[a]+(o?" Both sides must scout.":" Both sides see the whole map.")};Ft("[data-map]").forEach(ae=>{kl(ae.querySelector("canvas"),lt[ae.dataset.map]),ae.onclick=()=>{i=ae.dataset.map,Y(),Et("select")}}),Ft("[data-difficulty]").forEach(ae=>ae.onclick=()=>{a=ae.dataset.difficulty,Y(),Et("select")}),b(),ne("#fog").checked=o,ne("#fog").onchange=ae=>{o=ae.target.checked,Y()},ne("#rival").value=s,ne("#rival").onchange=ae=>{s=ae.target.value},Y(),it("begin",y)}function k(){const I=n.prefs;m("settings",cn("Ironbound · "+ne("#version").textContent,"Settings")+'<hr><div class="settings">'+[["music","Music"],["effects","Sound effects"]].map(([z,Y])=>"<label>"+Y+'<input data-pref="'+z+'" type="range" min="0" max="100" value="'+I[z]+'"></label>').join("")+'<label>Graphics<select data-pref="quality"><option value="high">High</option><option value="standard">Standard</option><option value="low">Low · no shadows</option></select></label>'+[["hints","Battlefield tips"],["health","Always show health bars"],["reduce","Reduce motion"],["edges","Pan at screen edges"]].map(([z,Y])=>"<label>"+Y+'<input data-pref="'+z+'" type="checkbox" '+(I[z]?"checked":"")+"></label>").join("")+"</div>"+An(yt("done","Done",!0))),ne("[data-pref=quality]").value=I.quality,Ft("[data-pref]").forEach(z=>z.oninput=()=>{I[z.dataset.pref]=z.type==="checkbox"?z.checked:z.type==="range"?Number(z.value):z.value,nn.put("preferences",I),gc(I),document.body.classList.toggle("reduce",I.reduce),z.dataset.pref==="quality"&&(n.view?.setQuality(I.quality),n.redraw()),z.dataset.pref==="effects"&&Et("select")}),it("done",v)}function F(I){const z=nt(I,"Keep");return`<p><b>Skirmish</b> · Defend your ${z} and destroy the enemy headquarters. Choose a map, opponent and difficulty. Fog of war starts on.</p>
      <p><b>Campaign</b> · Check your objective and medal challenge in Pause.</p>
      ${Cn.map(Y=>`<p><b>${Y.id} · ${Y.name}</b> · ${Y.objective.replace("your keep","your "+z)}</p>`).join("")}
      <p><b>Armory</b> · Try squad tests equipment against three waves without replacing a save.</p>`}function q(){const I=t==="pause"?n.game:{civ:r};m("guide",cn("Field guide","Command "+qn[I.civ??"vale"].name)+id("part",[["basics","First steps"],["roster","Army & buildings"],["controls","Controls"]])+'<div class="guide"></div>'+An(yt("done","Back")));function z(){Yr("part",l),ne(".guide").innerHTML=l==="basics"?`
    <p><b>Tutorial</b> · Choose Tutorial on the title screen for guided practice with your blue army. Focus finds the target. Restart or Skip anytime. Practice awards no medals and keeps your saved battle.</p>
    ${F(I)}
    <p><b>1 &nbsp; Take a tower.</b> Your six starting troops are selected. Right-click a neutral tower, or tap it on a touchscreen. Stand nearby until the flag turns blue. Three soldiers capture as fast as a full army.</p>
    <p><b>2 &nbsp; Fund the army.</b> Select a marked building plot and build a mill. Every completed mill or held tower adds two gold per second. A barracks unlocks advanced troops. A bastion guards a route.</p>
    <p><b>3 &nbsp; Reinforce.</b> Recruit troops, then set a rally point for new arrivals. Use Heal on a wounded group. Send guards and knights ahead of rangers, then press F to regroup and attack the red keep.</p>
    <p><b>4 &nbsp; Upgrade.</b> The Forge improves every current and future troop for this battle. Weapons add attack or improve healing staves, shields block ranged hits, armor reduces all hits and helmets add health. Press I to inspect both ranks and buy equipment while paused.</p>
    <p><b>${nt(I,"Fortress")} territory.</b> ${Tc.filter(Y=>lt[Y].fortresses.length).map(Y=>lt[Y].name).join(", ")} each have five home plots. Three uncontested troops claim a neutral castle in five seconds. Its garrison defends the ring and earns four gold per second.</p>
    <p><b>Castle plots.</b> Each castle unlocks four nearby plots. Build a ${nt(I,"Bastion")} for defense, a ${nt(I,"Mill")} for income or a ${nt(I,"Barracks")} to train reinforcements. Both upgrade ranks work here. If the flag turns neutral these buildings are lost. The next owner gets empty plots.</p>
    <p><b>Recruit.</b> Select a ${nt(I,"Keep")} or finished ${nt(I,"Barracks")}, then choose a troop card. Each building runs its own queue and deploys troops at its own door. Queue portraits show seconds left. Select one to cancel and refund it.</p>
    <p><b>Parallel training.</b> Select a ${nt(I,"Barracks")} and choose All ×N to order one troop from each completed training building of that type. Single returns to local upgrades and routes. Headquarters can recruit alongside them. Without a selection, skirmishes favor your highest ranked training building.</p>
    <p><b>Building upgrades.</b> Each ${nt(I,"Barracks")} takes 30%, 42% or 54% less time than headquarters for new orders depending on its rank. Bonuses never stack. Upgrade headquarters to raise the army limit to 32. Mills earn more and bastions guard a wider area.</p>
    <p><b>Neutral guards.</b> Towers and castles fire light shots at the side gaining ground inside the capture ring. Bring three troops to claim a point quickly.</p>
    <p><b>Plan a march.</b> Select troops, then use Route to add ground stops or flags. Tap Done to finish. A capture order waits for ownership before the next stop. Hold clears orders.</p>
    <p><b>Recruit routes.</b> Select a keep or barracks, choose Set route, place stops, then Done. Recruit while it is selected to send troops from that building. Right-click replaces its route. Shift + right-click adds stops. Rally sets the default for buildings with no route.</p>
    <p><b>Repairs</b> · Forge restores up to 900 health to your ${nt(I,"Keep")} every 45 seconds.</p>
    <p><b>Healers never attack.</b> Select a cleric or augur, then right-click an ally to follow them. On touch, tap that ally. Use Hold to keep a healer in place. Move orders override healing.</p>
    <p><b>Rome</b> fields legionaries, archers, equites and augurs. Keep two legionaries within 3 metres for extra ranged protection. Your Forum is your keep. Build a granary for gold, a castrum for training or a fort for defense.</p>
    <p><b>Fog of war</b> starts on in new skirmishes. Uncheck it before starting to reveal the map to both armies. With fog on, troops, completed buildings and captured flags reveal nearby ground. Cavalry sees the farthest. Headquarters and flag ownership stay visible.</p>
    <p>One battle saves automatically in this browser. Pause to save and leave.</p>`:l==="roster"?[...Oi,...io].map(Y=>'<div class="row"><img alt="" src="'+n.view.wardrobe.portrait(I,Y)+'"><div><b>'+nt(I,Y)+(jn[Y]?" · "+jn[Y]:"")+" · "+Ot[Y]+" gold · "+br(I,Y).seconds+"s</b>"+$n(I,Y)+"</div></div>").join(""):[["Select / add","Click or drag / Shift"],["Select same type","Double-click a unit"],["Select army / home","F / Space"],["Advance or focus","Right-click"],["Healer follow","Right-click or tap an ally"],["Queue up to eight waypoints","Shift + right-click"],["Force move / hold / stop","M / H / X"],["Set rally / heal area","V / C"],["Assign / select group","Ctrl + 1–5 / 1–5"],["Recruit in card order","Q / E / R / T"],["Build / Forge / Armory","B / G / I"],["Forge purchases in order","Q / E / R / T / Y"],["Pan / zoom","WASD, middle drag / wheel"],["Cancel / pause","Esc"],["Touch orders","Tap unit, then target"],["Touch camera","Drag to pan · Pinch or use + / −"],["Tactical map","Tap the map icon, then a destination"],["Hide or restore panels","Tap the four corners icon"],["Select same type on touch","Double-tap a unit"],["Add a single troop","Groups → Add a troop → select unit"],["Groups (three people)","Save or Recall → 1–5"]].map(([Y,ae])=>"<label>"+Y+"<b>"+ae+"</b></label>").join("")}Ft("[data-part]").forEach(Y=>Y.onclick=()=>{l=Y.dataset.part,z()}),z(),it("done",v)}function B(){if(!n.game||n.game.result||n.phase==="title")return;n.phase==="playing"&&n.save(),n.phase="paused",t="pause",n.resetInput();const I=n.game;m("pause",cn((n.lesson?"Tutorial":I.practice?"Training grounds":lt[I.map].name)+" · "+Zr(I.time)+" · "+ne("#version").textContent,"Battle paused")+"<p>"+qn[I.civ].name+" vs "+qn[I.ai.civ].name+" · "+Rs(I.difficulty)+(I.fog?" · Fog of war":"")+" · "+I.stats.kills+' enemies defeated</p><p class="notice">'+vd(I)+"</p>"+(I.chapter?"<p>"+Cn[I.chapter-1].objective+"<br>★ "+Cn[I.chapter-1].bonus+"</p>":"")+An(yt("resume","Resume",!0),yt("fieldguide","Field guide"),yt("options","Settings"),yt("restart",n.lesson?"Restart tutorial":"Restart battle"),yt("exit",n.lesson?"Skip tutorial":I.practice?"End practice & return to Armory":"Save & return to title"))),it("resume",_),it("fieldguide",q),it("options",k),it("restart",()=>{if(n.lesson)return x();if(I.practice)return g(I.practice);m("again",cn("Restart battle","Start over?")+"<p>This will replace your current progress on "+lt[I.map].name+".</p>"+An(yt("again","Restart",!0),yt("cancel","Go back"))),it("again",()=>{i=I.map,a=I.difficulty,c=I.chapter,f()}),it("cancel",B)}),it("exit",()=>{if(n.lesson)return p();if(I.practice)return w(I);n.save()?p():(m("again",cn("Storage unavailable","Leave without saving?")+"<p>This browser could not save the battle.</p>"+An(yt("leave","Leave battle"),yt("cancel","Go back",!0))),it("leave",p),it("cancel",B))})}function G(){if(n.lesson)return n.game.result==="victory"?T():p();n.phase="finished",n.resetInput();const I=n.game,z=I.result==="victory";if(I.practice){const ye=[["Troops lost",I.stats.lost],["Hits covered",I.stats.covered],["Precision shots",I.stats.precision],["Charges",I.stats.charges],["HP healed",I.stats.healing]];m("result",cn("Training grounds · "+Zr(I.time),z?"Practice complete":"Practice ended")+"<p>"+(z?"Your squad held the field.":"Your base fell. Keep your healers near the fighting line.")+' Your saved battle is unchanged.</p><hr><div class="results">'+ye.map(([pe,Z])=>"<span><strong>"+(Z??0)+"</strong>"+pe+"</span>").join("")+"</div>"+An(yt("review","Back to Armory",!0),yt("rematch","Repeat practice"),yt("exit","Main menu")),!0),it("review",()=>w(I)),it("rematch",()=>g(I.practice)),it("exit",p);return}if(nn.remove("battle"),z&&I.chapter){const ye=nn.get("campaign",{}),pe=ye[I.chapter];ye[I.chapter]={time:Math.min(pe?.time??1/0,I.time),bonus:Ac(I)||pe?.bonus||!1},nn.put("campaign",ye)}else if(z){const ye=I.map+"-"+I.difficulty,pe=nn.get("victories",{});pe[ye]=Math.min(pe[ye]||1/0,I.time),nn.put("victories",pe)}const Y=[["Defeated",I.stats.kills],["Lost",I.stats.lost],["Trained",I.stats.trained],["HP healed",I.stats.healing??0],["Captures",I.stats.captures],["Gold",Math.floor(I.stats.earned)]],ae=z&&I.chapter&&I.chapter<3,ve=["","Your banners fly over the Vale. The crossing lies ahead.","You held the ford. The road to Frostfall is open.","The Winter Crown is yours. The campaign is complete."];m("result",cn(lt[I.map].name+" · "+Zr(I.time),z?"Victory":"Defeat")+"<p>"+(z?ve[I.chapter]||"The red "+nt(I.ai,"Keep")+" has fallen. The Vale is yours.":"The blue "+nt(I,"Keep")+" has fallen. Try holding a tower and setting a rally point near home.")+"</p>"+(z&&I.chapter?'<p class="bonus">'+(Ac(I)?"★ Medal earned":"☆ Medal challenge")+" · "+Cn[I.chapter-1].bonus+"</p>":"")+'<hr><div class="results">'+Y.map(([ye,pe])=>"<span><strong>"+pe+"</strong>"+ye+"</span>").join("")+"</div>"+An(ae?yt("next","Next chapter",!0):"",yt("rematch","Play again",!ae),yt("exit","Main menu")),!0),ae&&it("next",()=>{p(),S(I.chapter+1)}),it("rematch",()=>{i=I.map,a=I.difficulty,c=I.chapter,f()}),it("exit",p)}function ee(){n.phase==="playing"&&n.save(),n.phase="lost",n.resetInput(),m("lost",cn("Display interrupted","Restoring graphics")+"<p>WebGL was interrupted. The battle is suspended.</p>"+An(yt("reload","Reload game")),!0),it("reload",()=>location.reload())}return Ni.oncancel=I=>{I.preventDefault(),v()},it("back",v),it("campaign",()=>S()),it("skirmish",U),it("tutorial",x),it("retry",x),it("skip",p),it("continue",()=>{const I=u();I?f(I):d()}),it("pause",B),it("armory",()=>E()),it("inspect",()=>E()),Ft("[data-open]").forEach(I=>I.onclick=()=>{t="title",I.dataset.open==="guide"?q():k()}),ne("#skirmish").disabled=!1,ne("#tutorial").disabled=!1,ne("#campaign").disabled=!1,ne("#campaign").textContent="Campaign",d(),{pause:B,resume:_,finish:G,title:p,lost:ee,close:h,setup:U,armory:E,graduate:T}}const rd={add:"Add a friendly troop",move:"Choose a destination",heal:"Choose wounded allies",rally:"Choose a rally point",route:"Add waypoints",dispatch:"Route for new troops",build:"Choose a blue building plot"},$r=["KeyQ","KeyE","KeyR","KeyT","KeyY"],my={Fortress:3.1,Keep:2.9,Plot:1.95,Mill:1.8,Barracks:1.8,Bastion:1.5,Tower:1.4,Knight:.89},Ua=[.5,1,1.5,2];function gy(n){const{view:e}=n,{cam:t,ground:i,screen:r}=e,s=ne("#field"),o=ne("#mini"),a=ne("#tip"),l=new Set,c=new Map;let u=null,d=null,h="",p="",_="",v=0,m,f,y="",g=null;const x=()=>n.phase==="playing",T=()=>Rn(n.game).filter(D=>n.ids.includes(D.id)),w=()=>n.game.sites.find(D=>D.id===n.estate&&D.team==="blue"&&D.kind!=="Plot"),E=()=>hi(w())?w():null,R=()=>n.game.sites.filter(D=>D.team==="blue"&&D.kind==="Barracks"&&hi(D)),b=()=>n.batch&&E()?.kind==="Barracks"?R():[],S=()=>n.game.sites.filter(D=>D.team==="blue"&&D.kind==="Plot"),U=()=>n.tab==="build"?io:n.tab==="forge"?Object.keys(rn):Oi,k=()=>n.tab==="build";function F(D="recruit",X=null){n.batch=!1,D!=="recruit"&&(n.estate=null),ne("#commands").classList.add("expanded"),n.tab=D,n.plot=X?.id??null,B(),k()&&!X&&(S().length?q():mt("All plots are in use")),he()}function q(){const D=S();if(D.some(X=>!X.fortId))e.home();else if(D.length){const X=n.game.sites.find(J=>J.id===D[0].fortId);Object.assign(t,{x:X.x,z:X.z}),e.adjust()}}function B(D=null){n.intent=D;const X=ne("#intent");if(X.hidden=!D,X.classList.toggle("route-editor",D==="dispatch"||D==="route"),D==="route"||D==="dispatch"){X.textContent=rd[D]+" · Ground or flags · Done ✓",s.style.cursor="crosshair";return}D&&(X.textContent=(rd[D]||"Choose a plot for the "+nt(n.game,D).toLowerCase())+"  ·  Cancel ×"),s.style.cursor=D?"crosshair":"default"}function G(D){Et("error"),mt(D,!0,2200)}function ee(D){n.batch=!1,n.estate=null,n.ids=D,n.plot=null,B(),D.length?Et("select"):k()&&F(),he()}function I(){ee(Rn(n.game).map(D=>D.id)),n.ids.length||mt("Recruit troops at your "+nt(n.game,"Keep"))}function z(D){if(D==="route"&&!n.ids.length)return G("Select troops first");if(D==="hold"&&n.ids.length&&T().every(X=>X.mode==="hold")&&(D="stop"),D==="hold"||D==="stop"){if(!n.ids.length)return G("Select troops first");Ec(n.game,n.ids,0,0,null,D),Et("order"),B(),mt(D==="hold"?"Holding position":"Orders cleared",!1,1600)}else D==="move"&&!n.ids.length?G("Select troops first"):D==="heal"&&n.game.power>0?G("Healing ready in "+Math.ceil(n.game.power)+"s"):B(n.intent===D?null:D);he()}function Y(D,X){const J=Vl(n.game,X,D);if(J)return G(J);Et("buy"),mt("Building "+nt(n.game,D)+" · "+Ke[D].seconds+"s"),F(),ne("#commands").classList.remove("expanded"),he()}function ae(D){if(Object.hasOwn(rn,D)){const X=fo(n.game,D);if(X)return G(X);Et(D==="Repair"?"build":"forge"),n.save(),he();return}if(Oi.includes(D)){const X=b();if(X.length&&n.game.gold<Ot[D]*X.length)return G("More gold needed for all buildings");if(X.length&&Rn(n.game).length+n.game.queue.length+X.length>Mr(n.game))return G("Not enough free army slots");const J=X.length?X.map(Pe=>za(n.game,D,"blue",Pe.id)).find(Boolean):za(n.game,D,"blue",E()?.id);if(J)return G(J);Et("buy"),he()}else{if(Ot[D]>n.game.gold)return G("More gold needed");const X=S();if(!X.length)return G("All building plots are occupied");if(n.plot)return Y(D,n.plot);if(X.length===1)return Y(D,X[0].id);q(),B(n.intent===D?null:D),he()}}function ve(D,X,J,Pe=!1,ce=!1){const P=n.game,M=n.intent;if(M==="add"){if(J?.team!=="blue"||!Ke[J.kind].speed)return G("Choose a friendly troop");(!n.lesson||n.lesson.pick(J,!0))&&ee([...new Set([...n.ids,J.id])]);return}if(n.lesson&&!n.lesson.order(D,X,J,Pe,ce))return;if(M==="heal"){const Me=_d(P,D,X);if(Me)return G(Me);B();return}if(M==="rally"||M==="dispatch"||!M&&E()){const Me=E();if(M==="dispatch"&&!Me)return B();const Le=Ho(P,Me?.id,Yt(J)?J:{x:D,z:X},ce||M==="dispatch");if(Le)return G(Le);M!=="dispatch"&&B(),he(),Et("order"),M!=="dispatch"&&mt("Recruit route · "+ds(P,Me).length+" stops · Shift + right-click to add"),n.save();return}if(io.includes(M))return J?.kind!=="Plot"||J.team!=="blue"?G("Choose a blue building plot"):Y(M,J.id);if(!n.ids.length)return G("Select troops first · Use Select all");ce||=M==="route";const H=Pe||M==="move";J&&!H&&(D=J.x,X=J.z);const{width:$,depth:oe}=lt[P.map];D=Ht(D,1-$/2,$/2-1),X=Ht(X,1-oe/2,oe/2-1);const Q=!H&&J?.team==="red"&&!Yt(J)&&J.kind!=="Plot",Ce=!H&&T().every(Me=>Me.kind==="Cleric"),ge=Ce&&J?.team==="blue"&&J.kind!=="Cleric"&&!!Ke[J.kind].speed;if(Q&&Ce)return G("Healers cannot attack · Choose an ally to follow");if(ce&&T().some(Me=>Me.orders?.length>=8))return G("Eight waypoints already queued");if(J?.warded&&!H)return G("Break the ward by holding three towers");Ec(P,n.ids,D,X,Q||ge?J.id:null,H?"move":"advance",ce),ge?mt("Healers following "+nt(P,J.kind)+" · New orders end follow",!1,2200):ce&&M!=="route"&&mt("Waypoint added · Shift + right-click to extend",!1,1450),n.effects.push({type:"go",x:D,z:X,t:P.time,attack:Q}),M!=="route"&&B(),Et("order")}function ye(D,X){const J=innerHeight/t.span,Pe=n.markers?.find(M=>Math.abs(M.x-D)<=M.width/2&&Math.abs(M.y-X)<13);if(Pe)return Pe.site;let ce=1/0,P=null;for(const M of[...n.game.units,...n.game.sites]){if(!Sn(n.game,"blue",M))continue;const H=fh(M),$=(my[M.kind]||.6)*J,[oe,Q]=r(M.x,M.z),Ce=Q-H*ry*J,ge=X-Ht(X,Ce+J*.17,Q),Me=Math.hypot((oe-D)/Math.max($,12),ge/Math.max(11,$*.76));if(M.kind==="Plot"&&M.team==="blue"&&Math.hypot(oe-D,Q-X)<17)return M;Me<=1&&Me<ce&&(P=M,ce=Me)}return P}function pe(D,X,J,Pe){const ce=ye(D,X);if(n.intent)return ve(...i(D,X),ce,!1,Pe);if(n.lesson&&!n.lesson.pick(ce,Pe)){J&&n.lesson.pointOrder&&ve(...i(D,X),ce);return}if(J&&ce?.team==="blue"&&!Ke[ce.kind].speed&&!Yt(ce)&&le(!1),ce?.team==="blue"&&ce.kind==="Plot"){F("build",ce),mt("Choose a building for this plot",!1,2300);return}if(ce&&ce.team==="blue"&&Ke[ce.kind].speed){if(J&&ce.kind!=="Cleric"&&n.ids.length&&T().every(P=>P.kind==="Cleric"&&P.escort!==ce.id))return ve(ce.x,ce.z,ce);if(J&&g?.id===ce.id&&performance.now()-g.at<450){g=null,ee(Rn(n.game).filter(P=>P.kind===ce.kind).map(P=>P.id)),mt(nt(n.game,ce.kind)+" group selected",!1,1250);return}g=J?{id:ce.id,at:performance.now()}:null,ee(Pe?n.ids.includes(ce.id)?n.ids.filter(P=>P!==ce.id):[...n.ids,ce.id]:[ce.id]);return}if(ce&&ce.team==="blue"&&(ce.kind==="Keep"||io.includes(ce.kind))){n.estate=ce.id,n.ids=[],F(),hi(ce)&&mt(J?"Recruit here · Tap Set route to direct troops":"Recruit here · Right-click for rally · Shift to add stops",!1,2e3);return}if(J&&E())return ve(...i(D,X),ce);if(J||ce){if(n.ids.length)return ve(...i(D,X),ce,!1,Pe);if(ce)return mt($n(ni(n.game,ce.team),ce.kind))}ee([])}function Z(D){if(c.delete(D.pointerId),u){if(n.drag=null,c.size===1){const[[$,{x:oe,y:Q}]]=c;n.drag={x:oe,y:Q,a:oe,b:Q,cx:t.x,cz:t.z,pan:!0,touch:!0,pid:$,afterPinch:!0}}c.size<2&&(u=null);return}if(!x()||!n.drag||n.drag.pid!==D.pointerId)return;const{x:X,y:J,a:Pe,b:ce,pan:P,touch:M,afterPinch:H}=n.drag;if(n.drag=null,Math.hypot(Pe-X,ce-J)<6)D.button===0&&!H&&pe(Pe,ce,M,D.shiftKey);else if(!P&&(!n.lesson||n.lesson.box)){const $=Rn(n.game).filter(oe=>{const[Q,Ce]=r(oe.x,oe.z,.85);return(X-Q)*(Pe-Q)<=0&&(J-Ce)*(ce-Ce)<=0});(!n.lesson||$.length+Number(D.shiftKey)>=2)&&ee([...new Set([...D.shiftKey?n.ids:[],...$.map(oe=>oe.id)])])}}s.oncontextmenu=o.oncontextmenu=D=>D.preventDefault(),s.onpointerdown=D=>{if(!x())return;const{clientX:X,clientY:J}=D,Pe=D.pointerType==="touch";if(D.button===2)return!n.lesson&&n.intent&&!["route","dispatch","rally"].includes(n.intent)?B():ve(...i(X,J),ye(X,J),D.altKey,D.shiftKey);if(s.setPointerCapture(D.pointerId),c.set(D.pointerId,{x:X,y:J}),c.size===2){const[ce,P]=[...c.values()];u={d:Math.hypot(ce.x-P.x,ce.y-P.y)||1,x:(ce.x+P.x)/2,y:(ce.y+P.y)/2},n.drag=null;return}n.drag={x:X,y:J,a:X,b:J,cx:t.x,cz:t.z,pan:D.button===1||Pe,touch:Pe,pid:D.pointerId}},s.onpointermove=D=>{if(!x())return;const X=D.clientX,J=D.clientY;if(d={x:X,y:J,touch:D.pointerType==="touch"},c.has(D.pointerId)&&c.set(D.pointerId,{x:X,y:J}),u&&c.size===2){const[ce,P]=[...c.values()],M=Math.max(1,Math.hypot(ce.x-P.x,ce.y-P.y)),H=(ce.x+P.x)/2,$=(ce.y+P.y)/2;e.zoom(u.d/M,u.x,u.y),t.x+=(u.x-H)*t.span/innerHeight,t.z+=(u.y-$)*t.span/innerHeight/e.tilt,e.adjust(),u={d:M,x:H,y:$};return}const Pe=n.drag;Pe&&(Pe.a=X,Pe.b=J,Pe.pan&&(t.x=Pe.cx+(Pe.x-X)*t.span/innerHeight,t.z=Pe.cz+(Pe.y-J)*t.span/innerHeight/e.tilt))},s.onpointerleave=()=>d=null,s.onpointercancel=()=>{n.drag=null,c.clear(),u=null},s.onpointerup=Z,s.ondblclick=D=>{if(!x()||n.intent||D.pointerType==="touch"||n.lesson&&!n.lesson.byClass)return;const X=ye(D.clientX,D.clientY);X?.team==="blue"&&Ke[X.kind].speed&&(!n.lesson||n.lesson.pick(X))&&ee(Rn(n.game).filter(J=>J.kind===X.kind).map(J=>J.id))},s.onwheel=D=>{x()&&(D.preventDefault(),e.zoom(Math.exp(D.deltaY*.001),D.clientX,D.clientY))};const N=ne("#hud");N.addEventListener("click",D=>{n.lesson&&!D.target.closest("#lesson, .lesson-target, #pause, #closer, #farther, #home")&&D.stopPropagation()},!0);function W(D){ne("#squad-panel").hidden=!D,ne("#squads").setAttribute("aria-expanded",String(D))}ne("#squads").onclick=()=>W(ne("#squad-panel").hidden),ne("#add-unit").onclick=()=>{W(!1),B("add")};for(let D=1;D<=5;D++)for(const X of["assign","recall"]){const J=document.createElement("button");J.textContent=D,J.id=X+D,J.onclick=()=>{W(!1),X==="assign"?Re(String(D)):C(String(D))},ne("#"+X).append(J)}const O=D=>N.classList.toggle("atlas-open",D),le=D=>{N.classList.toggle("clear-view",D),ne("#clearView").setAttribute("aria-pressed",String(D)),ne("#clearView").setAttribute("aria-label",D?"Restore command panels":"Hide command panels")};ne("#atlas").onclick=()=>{ne("#closeAtlas").textContent=n.intent?"Place orders · Done ✓":"Tap to jump · Close ×",O(!0)},ne("#closeAtlas").onclick=()=>O(!1),ne("#closer").onclick=()=>e.zoom(.78),ne("#farther").onclick=()=>e.zoom(1/.78),ne("#clearView").onclick=()=>{W(!1),le(!N.classList.contains("clear-view"))};function re(D){if(!x())return;const X=o.getBoundingClientRect(),J=lt[n.game.map],Pe=((D.clientX-X.left)/X.width-.5)*J.width,ce=((D.clientY-X.top)/X.height-.5)*J.depth;if(D.button===2||n.intent&&D.type==="pointerdown"){const P=n.game.sites.find(M=>Sn(n.game,"blue",M)&&Math.hypot(M.x-Pe,M.z-ce)<(Yt(M)?Math.max(2.6,J.width*5/X.width):2.6));ve(Pe,ce,P,D.altKey,D.shiftKey)}else Object.assign(t,{x:Pe,z:ce});e.adjust()}o.onpointerdown=D=>{o.setPointerCapture(D.pointerId),re(D)},o.onpointermove=D=>{D.buttons===1&&!n.intent&&re(D)},o.onpointerup=()=>{n.intent||O(!1)},ne("#all").onclick=I,ne("#batch").onclick=()=>{n.batch=!n.batch,B(),he()},ne("#estate-close").onclick=()=>ee([]),ne("#improve").onclick=()=>{const D=w();if(!D)return;const X=fd(n.game,"blue",D.id);if(X)return G(X);mt(Ba(n.game,D)+" · Upgrade complete"),Et("forge"),n.save(),he()},ne("#plan-rally").onclick=()=>z("dispatch"),ne("#clear-rally").onclick=()=>{const D=E();D&&(!D.route&&n.game.rally?Ho(n.game,null,null):Ho(n.game,D.id,null),B(),n.save(),he())},ne("#home").onclick=e.home,ne("#keepAlert").onclick=e.home;for(const[D,X]of[["recruit","recruit"],["construct","build"],["forge","forge"]])ne("#"+D).onclick=()=>{const J=ne("#commands");matchMedia("(pointer:coarse), (max-width:680px)").matches&&n.tab===X&&J.classList.contains("expanded")?(J.classList.remove("expanded"),B(),n.plot=null):F(X)};ne("#intent").onclick=()=>B(),ne("#speed").onclick=()=>{n.speed=Ua[(Ua.indexOf(n.speed)+1)%Ua.length],he()},Ft("[data-action]").forEach(D=>D.onclick=()=>z(D.dataset.action));const me={KeyF:I,Space:e.home,KeyB:()=>F(k()?"recruit":"build"),KeyX:()=>z("stop"),KeyI:()=>n.menu.armory(),KeyG:()=>F(n.tab==="forge"?"recruit":"forge"),KeyM:()=>z("move"),KeyH:()=>z("hold"),KeyV:()=>z("rally"),KeyC:()=>z("heal"),Escape:()=>N.classList.contains("atlas-open")?O(!1):N.classList.contains("clear-view")?le(!1):n.intent?B():n.estate?ee([]):n.menu.pause(),KeyP:()=>n.menu.pause(),Equal:()=>e.zoom(.82),Minus:()=>e.zoom(1.2)};function Re(D){W(!1),n.groups[D]=[...n.ids],mt("Group "+D+" · "+n.ids.length+" assigned",!1,1500),he()}function C(D){W(!1);const X=Rn(n.game).filter(J=>n.groups[D]?.includes(J.id)).map(J=>J.id);if(!X.length)return mt("Select troops and press Ctrl + "+D+" to assign");if(ee(X),m===D&&performance.now()-v<400){const J=T();t.x=J.reduce((Pe,ce)=>Pe+ce.x,0)/J.length,t.z=J.reduce((Pe,ce)=>Pe+ce.z,0)/J.length}m=D,v=performance.now()}window.addEventListener("keydown",D=>{if(!x()||D.metaKey||D.altKey)return;const X=D.code;if(!(n.lesson&&!n.lesson.key(D))){if(/^Digit[1-5]$/.test(X)){const J=X.at(-1);if(D.preventDefault(),D.repeat)return;D.ctrlKey?Re(J):C(J);return}if(!D.ctrlKey&&((me[X]||X.startsWith("Arrow")||$r.includes(X))&&D.preventDefault(),l.add(X),!D.repeat))if(_h(),$r.includes(X)){const J=U()[$r.indexOf(X)];J&&ae(J)}else me[X]?.()}}),window.addEventListener("keyup",D=>l.delete(D.code));function Fe(){W(!1),O(!1),le(!1),l.clear(),n.drag=null,u=null,c.clear(),d=null,n.pointer=null,n.hover=null,a.hidden=!0,f=null,g=null,B()}window.addEventListener("blur",Fe);function Ue(D){const X=(ce,P)=>Number(l.has(ce)||l.has(P));let J=X("KeyD","ArrowRight")-X("KeyA","ArrowLeft"),Pe=X("KeyS","ArrowDown")-X("KeyW","ArrowUp");n.prefs.edges&&d&&!d.touch&&!n.drag&&(d.x<9&&J--,d.x>innerWidth-9&&J++,d.y<9&&Pe--,d.y>innerHeight-9&&Pe++),t.x+=D*t.span*J*.89,t.z+=D*t.span*Pe*.89,e.adjust(),n.pointer=d,n.hover=d&&!d.touch&&!n.drag?ye(d.x,d.y):null,s.style.cursor=n.intent?"crosshair":n.hover?"pointer":n.drag?.pan?"grabbing":"default"}function be(D){if(D.pointerType==="touch")return;const X=D.target.closest("[data-tip]");if(X===f)return;if(f=X,!X||!x()){a.hidden=!0;return}a.textContent=X.dataset.tip,a.hidden=!1;const J=X.getBoundingClientRect();a.style.left=Ht(J.x+J.width/2-a.offsetWidth/2,10,innerWidth-a.offsetWidth-10)+"px",a.style.top=(J.top<innerHeight*.5?J.bottom+15:J.top-a.offsetHeight-15)+"px"}document.addEventListener("pointerover",be);function he(){const D=n.game,X=Rn(D),J=e.wardrobe.portraits(D),Pe=D.civ+ls(D),ce=X.filter(L=>n.ids.includes(L.id));n.plot&&!S().some(L=>L.id===n.plot)&&(n.plot=null),n.ids=ce.map(L=>L.id);const P=pd(D),M=!!P,H=(L,se)=>{const ue=ne(L);ue.textContent!==String(se)&&(ue.textContent=se)};H("#gold",Math.floor(D.gold)),H("#rate","+"+vi(D)+"/s"),H("#pop",X.length+"/"+Mr(D));const $=w();n.estate&&!$&&(n.estate=null,B()),ne("#estate").hidden=!$;const Q=b().length,Ce=E()??(D.chapter?null:P),ge=md(Ce?.kind==="Barracks"?Ce:null);if($){const L=us(D,$);H("#estate-name",Ba(D,$)+" · "+["I","II","III"][$.rank??0]),H("#estate-hp",Math.ceil($.hp)+" / "+$.maxHp),ne("#batch").hidden=$.kind!=="Barracks"||R().length<2,H("#batch",Q?"Single":"All ×"+R().length),ne("#plan-rally").hidden=ne("#clear-rally").hidden=!!Q,ne("#improve").hidden=!!Q,Q&&H("#estate-name",Q+" × "+nt(D,"Barracks")+" · Recruit one each"),H("#improve b",L?"Upgrade · "+L.name:$.left?"Building · "+Math.ceil($.left)+"s":"Maximum rank"),H("#improve small",L?.effect??($.left?"Available when built":$.kind==="Mill"?"+4 gold / s":$.kind==="Barracks"?"54% less training time":$.kind==="Keep"?"32 troops · 34 attack":"30 attack · 12 range")),H("#improve em",L?L.cost+" g":""),ne("#improve").disabled=!L,ne("#improve").classList.toggle("poor",L?.cost>D.gold),ne("#dispatch").hidden=!hi($);const se=ds(D,$).length;H("#plan-rally span",n.intent==="dispatch"?"Done · "+se:se?"Extend route · "+se:"Set route"),H("#clear-rally",!$.route&&D.rally?"Clear default":"Clear"),ne("#clear-rally").disabled=!se}H("#level",D.practice?"Training grounds":D.chapter?Cn[D.chapter-1].name:lt[D.map].name),H("#goal",vd(D));const Me=D.sites[0];ne("#keepAlert").hidden=Me.hp>=Me.maxHp,H("#keepAlert span",nt(D,"Keep")+" · "+Math.ceil(100*Me.hp/Me.maxHp)+"%"),H("#towers",D.sites.filter(L=>Yt(L)&&L.team==="blue").length+"/"+D.sites.filter(Yt).length),H("time",Zr(D.time)),H("#pace",n.speed+"×"),H("#count",n.ids.length?n.ids.length+" selected":"Select all"),H("#openplots",S().length),ne("#recruit").classList.toggle("active",n.tab==="recruit"),ne("#forge").classList.toggle("active",n.tab==="forge"),ne("#construct").classList.toggle("active",k());const Le=Oi.map(L=>ce.filter(se=>se.kind===L).length),_e=Object.keys(n.groups).map(L=>[L,X.filter(se=>n.groups[L].includes(se.id))]).filter(([,L])=>L.length),we=Pe+_e.map(([L,se])=>L+"-"+se.length+"-"+se[0].kind).join();if(y!==we){y=we,ne("#groups").replaceChildren();for(let L=1;L<=5;L++)ne("#recall"+L).disabled=!_e.some(([se])=>se===String(L));for(const[L,se]of _e){const ue=document.createElement("button");ue.innerHTML="<b>"+L+'</b><img src="'+J[se[0].kind]+'" alt="">'+se.length,ue.dataset.tip="Group "+L+" · Press twice to center",ue.onclick=()=>C(L),ne("#groups").append(ue)}}Pe+Le.join()!==h&&(h=Pe+Le.join(),ne("#squad").replaceChildren(),Le.forEach((L,se)=>{if(!L)return;const ue=Oi[se],Se=document.createElement("button");Se.innerHTML='<img alt="" src="'+J[ue]+'">'+L,Se.dataset.tip=nt(D,ue)+" · Select this troop type",Se.onclick=()=>ee(T().filter(fe=>fe.kind===ue).map(fe=>fe.id)),ne("#squad").append(Se)}));const He=n.tab==="forge"&&ce.length>0&&ce.every(L=>L.kind==="Cleric"),ke=[n.tab,ge,Q,M,Pe,He].join();ne("#inspect").hidden=n.tab!=="forge",_!==ke&&(_=ke,ne("#cards").replaceChildren(),a.hidden=!0,f=null,U().forEach((L,se)=>{const ue=document.createElement("button"),Se=!M&&["Cleric","Knight"].includes(L);if(ue.id=L,n.tab==="forge"){const de=He&&L==="Drill",Ie=rn[L],qe=Wi(D,L);ue.className="tech",ue.dataset.tip=(L==="Repair"&&Rt(D)?Ie.description.replace("keep","Forum"):Ie.description)+(L==="Repair"?"":`
`+(Ie.ranks[dt(D,L)]??"Fully upgraded")+" · Rank "+dt(D,L)+" of 2 · Lasts for this battle."),ue.innerHTML=Ms(de?"staff":gh[L])+(L==="Repair"?"":'<div class="pips" aria-label="Rank '+dt(D,L)+' of 2">'+[1,2].map(ht=>'<i class="'+(ht<=dt(D,L)?"full":"")+'"></i>').join("")+"</div>")+"<span>"+(de?"Staves":Ie.title)+"</span><em>"+(de?"+4 healing":Ie.effect)+"</em><small>"+(qe?'<i class="coin"></i>'+qe:"Max rank")+"</small><kbd>"+$r[se].at(-1)+"</kbd>",ue.onclick=()=>ae(L),ne("#cards").append(ue);return}const fe=br(D,L);ue.dataset.tip=nt(D,L)+(jn[L]?" · "+jn[L]:"")+" · "+Ot[L]+" gold · "+(fe.seconds*(k()?1:ge)).toFixed(1).replace(".0","")+`s
`+$n(D,L)+(Oi.includes(L)?`
`+fe.hp+" HP · "+(fe.heal?fe.heal+" healing":fe.damage+" attack")+" · "+fe.armor+" armor":"")+(Se?`
Requires a `+nt(D,"Barracks").toLowerCase()+".":""),Se&&(ue.className="locked"),ue.innerHTML='<img alt="" src="'+J[L]+'">'+(Se?Ms("lock"):"")+"<span>"+nt(D,L)+"</span>"+(jn[L]?'<em class="job">'+jn[L]+"</em>":"")+'<small><i class="coin"></i>'+Ot[L]*(Q||1)+(jn[L]?" · "+(Q?"×"+Q:Number((fe.seconds*ge).toFixed(1))+"s"):"")+"</small><kbd>"+$r[se].at(-1)+"</kbd>",ue.onclick=()=>ae(L),ne("#cards").append(ue)}));for(const L of ne("#cards").children)L.classList.toggle("poor",(n.tab==="forge"?Wi(D,L.id):Ot[L.id])>D.gold),L.classList.toggle("active",n.intent===L.id),L.id==="Repair"&&H("#Repair em",D.repairReady>D.time?"Ready in "+Math.ceil(D.repairReady-D.time)+"s":rn.Repair.effect);const Te=Pe+D.queue.map(L=>L.kind+L.sourceId).join();Te!==p&&(p=Te,ne("#queue").replaceChildren(),D.queue.forEach((L,se)=>{const ue=document.createElement("button"),Se=D.sites.find(fe=>fe.id===L.sourceId&&fe.generation===L.generation&&hi(fe))??D.sites[0];ue.dataset.tip=nt(D,Se.kind)+" · Cancel "+nt(D,L.kind)+" · Refund "+Ot[L.kind]+" gold",ue.setAttribute("aria-label",ue.dataset.tip),ue.innerHTML='<img alt="" src="'+J[L.kind]+'"><span></span><b></b>',ue.onclick=()=>{Oh(D,se),Et("buy"),a.hidden=!0,he()},ne("#queue").append(ue)})),D.queue.forEach((L,se)=>{const ue=D.queue.findIndex(fe=>fe.sourceId===L.sourceId)===se,Se=ne("#queue").children[se];Se.querySelector("span").textContent=ue?Math.ceil(L.left)+"s":"…",Se.querySelector("b").style.width=(ue?100*(1-L.left/L.total):0)+"%"});const je=ne("[data-action=heal]");H("[data-action=heal] span",D.power?Math.ceil(D.power)+"s":"Heal"),je.classList.toggle("cooling",D.power>0),Ft("[data-action]").forEach(L=>L.classList.toggle("active",L.dataset.action===n.intent||L.dataset.action==="hold"&&!!n.ids.length&&ce.every(se=>se.mode==="hold"))),kl(o,lt[D.map],D,e,n.ids,E())}return{update:he,reset:Fe,move:Ue,choose:ee,pick:ye,changeTab:F,setIntent:B}}const ur={blue:"#b2eeff",red:"#ff8771",neutral:"#ffe09b"},_y={Fortress:3.3,Keep:3.35,Tower:1.75,Plot:1.92,Barracks:2,Mill:1.68,Bastion:1.62,Knight:.83},xy=(n,e)=>[Math.round(n),Math.round(e)],no=No(4327),sd=Array.from({length:180},()=>[no(),no(),no(),no()]);function vy(n){const{view:e}=n,{screen:t,ground:i,tilt:r}=e,s=ne("#fx"),o=s.getContext("2d");let a,l=0,c=-20;function u(){l=Math.min(window.devicePixelRatio,n.prefs.quality==="high"?2:1),s.width=Math.round(innerWidth*l),s.height=Math.round(innerHeight*l),o.setTransform(l,0,0,l,0,0)}window.addEventListener("resize",u);function d(g,x,T,w,E=2,R="",b=1){const[S,U]=t(g,x);o.beginPath(),o.ellipse(S,U,T*a,T*r*a,0,-Math.PI*.5,Math.PI*(2*b-.5)),R&&(o.fillStyle=R,o.fill()),o.lineWidth=E,o.strokeStyle=w,o.stroke()}function h(g,x,T,w,E,R){o.beginPath(),o.moveTo(g,x),o.lineTo(T,w),o.strokeStyle=E,o.lineWidth=R,o.stroke()}function p(g,x,T,w="#fff2d2",E=15,R=null){o.font="600 "+E+'px "Barlow Condensed", sans-serif',o.textAlign="center",o.textBaseline="middle";const b=Math.ceil(o.measureText(T).width)+15;R&&n.markers.push({x:g,y:x,width:b,site:R}),o.fillStyle="#0c1827e0",o.fillRect(g-b/2,x-E*.72,b,E*1.44),o.fillStyle=w,o.fillText(T,g,x+.5)}function _(g){const{x,z:T,team:w,kind:E}=g,R=ni(n.game,w),b=w==="neutral"?E:Ba(R,g),S=Ke[E].speed>0,U=E==="Keep",k=Yt(g),F=E==="Plot",q=n.hover?.id===g.id,B=n.plot===g.id||n.estate===g.id,[G,ee]=t(x,T);if(G<-110||G>innerWidth+110||ee<-40||ee>innerHeight+240)return;const I=pr[w],z=_y[E]||.63;if(S&&!n.ids.includes(g.id)&&(o.beginPath(),o.ellipse(G,ee,z*a,z*a*r,0,.19*Math.PI,.81*Math.PI),o.strokeStyle="#111d2ca6",o.lineWidth=3.4,o.stroke(),o.strokeStyle=I,o.lineWidth=1.9,o.stroke()),S&&q){const pe={Cleric:Ke.Cleric.range,Guard:3,Ranger:Ke.Ranger.range}[E];if(pe){const Z=E==="Cleric"?"#8dffb5":ur[w];o.setLineDash([4,6]),d(x,T,pe,Z+"be",1.5,Z+"12"),o.setLineDash([])}if(E==="Guard")for(const Z of n.game.units)Z.team===w&&["Ranger","Cleric"].includes(Z.kind)&&(Z.x-x)**2+(Z.z-T)**2<=9&&Sn(n.game,"blue",Z)&&d(Z.x,Z.z,.72,"#ffe5a1",2)}if(S&&w==="blue"&&(q||n.ids.includes(g.id))&&a>=15){if(E==="Knight"&&g.ride>=wo){const pe=Math.sin(g.angle),Z=Math.cos(g.angle);for(const N of[-.32,.32])h(...t(x+Z*N,T-pe*N,.2),...t(x+Z*N-pe*1.5,T-pe*N-Z*1.5,.2),"#ffdf82ce",2.4)}if(E==="Ranger"&&g.aim===2&&g.target===g.aimId&&d(x,T,.7,"#ffdf82",2.1),E==="Cleric"&&g.escort){const pe=n.game.units.find(Z=>Z.id===g.escort);pe&&(o.setLineDash([4,5]),h(G,ee,...t(pe.x,pe.z),"#95ffdcb0",1.8),o.setLineDash([]))}}if(g.warded){const pe=n.prefs.reduce?0:Math.sin(n.game.time*2);d(x,T,3.7+.15*pe,"#d2baff",2.2,"#836bf82a"),d(x,T,4.1-.15*pe,"#bcf1ffac",1.35)}if(U&&g.hp<g.maxHp*.55&&!n.prefs.reduce){for(let pe=0;pe<8;pe++){const Z=(n.game.time*.42+pe/8)%1,[N,W]=t(x+Math.sin(pe*17)+Z*1.4,T+.72,3+Z*5);o.globalAlpha=.58*(1-Z),o.fillStyle=Z<.29?"#ffb02f":"#333343",o.beginPath(),o.arc(N,W,a*(.15+Z*.55),0,Math.PI*2),o.fill()}o.globalAlpha=1}if((k&&(q||Math.abs(g.capture)>0&&Math.abs(g.capture)<1)||(q||B)&&(E==="Bastion"||U))&&(o.setLineDash([6,5]),d(x,T,k?as(g):Gl(g),I+"ca",1.5,I+"14"),o.setLineDash([])),(q&&!S||B)&&(d(x,T,z,"#0a273991",3.6),d(x,T,z,B?"#fff1a5":ur[w],q||B?2.6:1.7)),F){if(w==="blue"){const pe=B?16:n.tab==="build"?14:11;n.tab==="build"&&!B&&d(x,T,z,"#fbe1a2",2,"#ffd87426"),o.fillStyle=B?"#f4c36f":"#133657",o.lineWidth=1.6,o.strokeStyle="#f5d288",o.beginPath(),o.arc(G,ee,pe,0,6.29),o.fill(),o.stroke(),h(G-5,ee,G+5,ee,B?"#172d3c":"#fff0c5",2.2),h(G,ee-5,G,ee+5,B?"#172d3c":"#fff0c5",2.2),(q||B)&&p(G,ee+29,B?"Building plot":"Build here")}return}let[Y,ae]=xy(...t(x,T,fh(g)+.35));if(!S&&ae<(innerHeight<560?79:106)&&ee>35&&(ae=Math.round(ee+z*r*a+29)),!S&&(G<0||G>innerWidth||ee<0))return;S||(Y=Ht(Y,52,innerWidth-52));const ve=g.hp<g.maxHp,ye=(pe,Z,N,W=4)=>{o.fillStyle="#0a1421ee",o.fillRect(Y-N/2-1.5,ae-1.5,N+3,W+3),o.fillStyle=Z,o.fillRect(Y-N/2,ae,Math.max(0,N*pe),W)};if(k){const pe=Math.abs(g.capture),Z=pe>0&&pe<.9999;Z&&ye(pe,g.capture>0?pr.blue:pr.red,48);const N=E==="Fortress",W=N?"+4 / s":"+2 / s",O=Z?Math.round(pe*100)+"%":q||N?(w==="neutral"?"◆  ":w==="red"?"Red ":"")+b+" · "+W:w==="neutral"?"◆  Capture":w==="blue"?W:"Red "+b.toLowerCase();p(Y,ae-13,O,ur[w],14,g)}else if(g.left)ye(1-g.left/g.total,"#f8c56a",61,5),p(Y,ae-15,b+" · "+Math.ceil(g.left)+"s",ur[w],14,g);else if((!S||n.prefs.health||ve||q)&&ye(g.hp/g.maxHp,I,U?79:S?Ht(a*.85,14,35):51,U?5:S?3:4),U&&(a>18||ve||g.warded)||q){const pe=g.warded?"Ward active":q?b+(S?" · "+(dd(n.game,g)?"Shield wall":Ao(n.game,g)?"Protected":g.escort?"Following":jn[E])+"  ":"  ")+Math.ceil(g.hp)+" / "+g.maxHp:w==="blue"?"Blue "+(Rt(R)?b:b.toLowerCase()):"Red "+(Rt(R)?b:b.toLowerCase());p(Y,ae-15,pe,g.warded?"#e7cbff":ur[w],15,S?null:g)}}function v(g,x,T){const w=Ht((x-g.t)/g.life,0,1);if(o.globalAlpha=Math.min(1,(1-w)*2),g.type==="go"){const E=g.attack?"#ff7f68":"#feee95";d(g.x,g.z,.35+1.1*(1-w),E,2.7),d(g.x,g.z,.19,E,1.7,E+"7e")}else if(g.type==="shot"){const E=T.get(g.targetId),R=F=>{const q=g.kind==="Keep"||g.kind==="Fortress"?4.6:g.kind==="Bastion"?3.2:1.16,B=E?.kind==="Keep"?2.6:1;return t(g.x+((E?.x??g.tx)-g.x)*F,g.z+((E?.z??g.tz)-g.z)*F,q+(B-q)*F+5.5*F*(1-F))},[b,S]=R(w),[U,k]=R(Math.max(0,w-.2));h(U,k,b,S,"#24150d",3.2),h(U,k,b,S,g.bonus?"#ffe879":ur[g.team],g.bonus?3.5:1.7),o.fillStyle="#fff0b3",o.beginPath(),o.arc(b,S,g.bonus?4:2.4,0,6.29),o.fill()}else if(g.type==="protect"){const[E,R]=t(g.tx,g.tz,1.42);w<.52&&h(...t(g.x,g.z,1.1),E,R,"#ffe499bd",2),o.beginPath(),o.moveTo(E-6,R-5),o.lineTo(E,R-8),o.lineTo(E+6,R-5),o.quadraticCurveTo(E+6,R+3,E,R+7),o.quadraticCurveTo(E-6,R+3,E-6,R-5),o.fillStyle="#214b76",o.fill(),o.strokeStyle="#ffe195",o.lineWidth=1.7,o.stroke()}else if(g.type==="charge"||g.type==="precision"){const[E,R]=t(g.tx,g.tz,1.85+w*1.05);d(g.tx,g.tz,.4+w*1.2,"#ffdb78",2.6),o.textAlign="center",o.font='600 15px "Barlow Condensed"';const b=(g.type==="charge"?"Charge +":"Precision +")+g.bonus;o.strokeStyle="#152233",o.lineWidth=3,o.strokeText(b,E,R),o.fillStyle="#ffebac",o.fillText(b,E,R)}else if(g.type==="equip")d(g.x,g.z,.45+.72*w,"#ffdb83",2);else if(g.type==="cast")d(g.x,g.z,os*(.87+w*.13),"#76ffc0",3,"#56edb03a");else if(g.type==="heal"){const[E,R]=t(g.tx,g.tz,1.5+1.3*w);g.kind==="Cleric"&&(!n.prefs.reduce&&w<.63&&(h(...t(g.x,g.z,1.8),...t(g.tx,g.tz,1.1),"#63ffae80",4),h(...t(g.x,g.z,1.8),...t(g.tx,g.tz,1.1),"#d2ffce",1.5)),o.textAlign="left",o.font='600 15px "Barlow Condensed"',o.lineWidth=3,o.strokeStyle="#14283b",o.fillStyle="#abffc6",o.strokeText(Math.ceil(g.amount),E+8,R+4),o.fillText(Math.ceil(g.amount),E+8,R+4)),h(E-5,R,E+5,R,"#aaffba",3),h(E,R-5,E,R+5,"#aaffba",3)}else if(g.type==="spawn"||g.type==="build"||g.type==="capture")d(g.x,g.z,.7+2.7*w,"#ffe4a9",2);else{const E=g.type==="death",[R,b]=t(E?g.x:g.tx,E?g.z:g.tz,.9),S=a*(E?1.04:.54);for(let U=0;U<(E?12:6);U++){const k=U*2.399+g.t*3,F=Math.cos(k)*S,q=Math.sin(k)*S,B=E?w*w*a*.4:0;h(R+F*w,b+q*w+B,R+F*(w+.28),b+q*(w+.28)+B,E?"#ffc178":"#ffe5a1",E?4:2)}}o.globalAlpha=1}function m(g){if(n.prefs.reduce||n.prefs.quality==="low"||g.map==="vale")return;const x=g.map==="frost",T=x?150:21;for(let w=0;w<T;w++){const[E,R,b,S]=sd[w],U=g.time*(1+S),k=(E*innerWidth+Math.sin(U*.84+w)*13+U*9)%innerWidth,F=(R*innerHeight+U*18)%innerHeight;o.fillStyle=x?"#ffffffa1":"#ffc355b9",o.beginPath(),o.ellipse(k,F,(x?1.4:3)*(1+b),1+b,U,0,6.3),o.fill()}}function f(g=0){l!==Math.min(window.devicePixelRatio,n.prefs.quality==="high"?2:1)&&u(),o.clearRect(0,0,innerWidth,innerHeight);const x=n.game;n.markers=[],a=innerHeight/e.cam.span,x.fog&&!g&&mh(o,x,t);const T=[...x.sites,...x.units].filter(F=>Sn(x,"blue",F)),w=new Map(T.map(F=>[F.id,F])),E=x.units.filter(F=>n.ids.includes(F.id)&&F.goal),R=w.get(n.estate),b=ds(x,R),S=x.units.find(F=>n.ids.includes(F.id)&&(F.orders?.length||F.captureId)),U=(F,q,B)=>{let G=F;for(const[ee,I]of q.entries()){const z=w.get(I.captureId)||I.waypoint||I.goal||I;if(!Number.isFinite(z.x+z.z))continue;const[Y,ae]=t(z.x,z.z);o.setLineDash([7,5]),h(...t(G.x,G.z),Y,ae,B,1.9),o.setLineDash([]);const ve=z.kind?as(z)*a*r:0;o.beginPath(),o.arc(Y,ae+ve,10,0,Math.PI*2),o.fillStyle="#0d2035",o.fill(),o.strokeStyle=B,o.stroke(),o.fillStyle=B,o.font='600 14px "Barlow Condensed"',o.textAlign="center",o.textBaseline="middle",o.fillText(ee+1,Y,ae+ve+.5),G=z}};if(S&&U(S,[S,...S.orders||[]],"#ffe6a1"),(R&&["Keep","Barracks"].includes(R.kind)||n.intent==="rally"||n.intent==="dispatch")&&U(R||x.sites[0],b,"#9ce6ff"),E.length&&!n.prefs.reduce){o.setLineDash([4,7]);for(const F of E.slice(0,6)){if(F.target||F.focus)continue;const q=F.path?.[0]||F.goal;h(...t(F.x,F.z),...t(q.x,q.z),"#f9ffec74",1)}o.setLineDash([])}if(x.rally&&!R){const[F,q]=t(x.rally.x,x.rally.z);d(x.rally.x,x.rally.z,.6,"#b1e5ff",1.5),h(F,q,F,q-26,"#343746",3),o.fillStyle="#55c9ff",o.beginPath(),o.moveTo(F,q-26),o.lineTo(F+17,q-20),o.lineTo(F,q-15),o.fill()}if(!g)for(const F of T)_(F);if(n.effects=n.effects.filter(F=>(F.life||(F.life=F.duration||{go:.72,cast:1,heal:.55,hit:.23,death:.45}[F.type]||.54),x.time+g-F.t>=F.life?!1:(v(F,x.time+g,w),!0))),g){const F=x.sites.slice(0,2).find(B=>B.hp===0),q=F?[F]:x.sites.filter(B=>B.kind==="Tower"&&B.team==="blue");for(const B of q)if(F){for(let G=0;G<52;G++){const[ee,I,z]=sd[G],Y=Ht((g-.2*I)/1.45,0,1),ae=B.x+(ee-.5)*Y*10,ve=B.z+(I-.5)*Y*7,[ye,pe]=t(ae,ve,(1-Y)*2+Y*(1-Y)*z*10);o.globalAlpha=(1-Y)*.86,o.fillStyle=G%4===0?"#ffbc4f":G%3===0?"#5a4540":"#b09776",o.beginPath(),o.arc(ye,pe,a*(.08+Y*z*.59),0,Math.PI*2),o.fill()}o.globalAlpha=1}else d(B.x,B.z,2+g*2,"#ffe789",2.8,"#ffea9924")}if(n.intent==="heal"&&n.pointer){const{x:F,y:q}=n.pointer;d(...i(F,q),os,"#8dffd4",2,"#63e6aa44")}m(x);const k=n.lesson?.target;if(k){const[F,q]=t(k.x,k.z,k.kind?.65:0),B=Math.max(19,Math.min(50,a*(Ke[k.kind]?.speed?.82:1.55)));o.save(),o.translate(F,q),o.beginPath(),o.arc(0,0,B,0,Math.PI*2),o.moveTo(-10,-B-15),o.lineTo(0,-B-6),o.lineTo(10,-B-15);for(const[G,ee]of[["#261805",6],["#ffe78d",3]])o.strokeStyle=G,o.lineWidth=ee,o.stroke();o.restore()}if(n.drag&&!n.drag.pan){const{x:F,y:q,a:B,b:G}=n.drag;o.fillStyle="#86eaff33",o.strokeStyle="#cbf8ff",o.lineWidth=1,o.fillRect(F,q,B-F,G-q),o.strokeRect(F,q,B-F,G-q)}}function y(g){const x=n.game,T=g.team==="blue";if(g.type==="windup"||x.fog&&!T&&g.type!=="capture"&&(g.type==="raid"||!xd(x,"blue",g.x,g.z))||["protect","charge","precision"].includes(g.type)&&n.prefs.reduce)return;if(g.type==="upgrade"){if(!n.prefs.reduce&&g.improvement!=="Repair")for(const b of x.units)b.team===g.team&&Sn(x,"blue",b)&&n.effects.push({type:"equip",x:b.x,z:b.z,t:x.time,life:.56});T&&mt(g.improvement==="Repair"?nt(x,"Keep")+" repaired":(g.improvement==="Drill"?"Weapons and staves":rn[g.improvement].title)+" upgraded · All troops equipped");return}const[w,E]=t(g.x,g.z),R=w>-30&&w<innerWidth+30&&E>-30&&E<innerHeight+70;if(g.type==="hit"&&(e.hit(g.targetId,x.time),g.targetId===x.sites[0].id&&(x.time<c||x.time-c>12)&&(c=x.time,mt("Your "+nt(x,"Keep")+" is under attack! · Return home",!0),Et("raid"))),g.type==="death"&&!n.prefs.reduce&&e.fall(g,x.time),g.type==="raid"&&mt("Red army advancing · "+g.count+" troops",!0),g.type==="ward"){mt("Ward broken · Destroy the red keep",!1,5500),Et("capture");return}if(g.type==="capture"&&g.team==="neutral"&&g.previous==="blue"&&g.kind==="Fortress"&&mt(nt(x,g.kind)+" lost · Castle plots cleared",!0),g.type==="capture"&&g.team!=="neutral"&&mt(T?nt(x,g.kind)+" secured · "+(g.kind==="Fortress"?"+4 gold / s · Garrison and 4 plots":"+2 gold / s"):"Red has captured a "+nt(x.ai,g.kind).toLowerCase(),!T),g.type==="improve"){!n.prefs.reduce&&R&&n.effects.push({...g,type:"build",t:x.time});return}g.type==="build"&&T&&mt(nt(x,g.kind)+" complete"+(g.kind==="Barracks"?Rt(x)?" · Equites and augurs unlocked":" · Knights and clerics unlocked":"")),g.type==="spawn"&&T&&n.prefs.hints&&!x.rally&&!x.sites.some(b=>b.route?.length)&&x.stats.trained===1&&mt("Reinforcement ready · Use Rally to direct recruits"),(R||g.type==="raid"||g.type==="capture"||T&&["build","spawn","cast"].includes(g.type))&&Et(g.type==="heal"?"blessing":g.type==="hit"&&(g.kind==="Knight"||g.kind==="Bastion"||g.kind==="Keep")?"impact":g.type),g.type!=="raid"&&(R||g.type==="shot"||g.type==="heal")&&n.effects.push({...g,t:x.time})}return{draw:f,event:y}}const yy="0.4.0";ne("#version").textContent="v"+yy;const od=matchMedia("(pointer:coarse), (max-width:680px)"),Kn={effects:53,music:25,hints:!0,quality:"high",health:!1,edges:!1,reduce:matchMedia("(prefers-reduced-motion:reduce)").matches,...nn.get("preferences",{})};document.body.classList.toggle("reduce",Kn.reduce);uy();for(let n=0;n<38;n++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*96+"%;top:"+Math.random()*110+"%;animation-delay:-"+Math.random()*9+"s",ne("#motes").append(e)}gc(Kn);window.addEventListener("pointerdown",_h);let Be;async function My(){const n=ne("#field"),e=await oy(n);e.setQuality(Kn.quality);let t=0,i=0,r=0,s=0,o=null;const a=()=>{t=performance.now(),i=0,r=0};Be={view:e,prefs:Kn,phase:"title",game:null,resetClock:a,start:h,save:d,redraw:u};const l=gy(Be),c=vy(Be);Be.resetInput=l.reset,Be.menu=py(Be);function u(){!Be.game||Be.phase==="title"||Be.phase==="lost"||(e.render(Be.game,Be.hover?.id,Kn.reduce,Be.ids),c.draw(),l.update())}function d(){return!Be.game||Be.game.result?!1:(s=Be.game.time,Be.game.practice?!0:nn.put("battle",{game:Be.game,cam:e.cam,ids:Be.ids,groups:Be.groups,speed:Be.speed}))}function h(v,m,f,y,g,x,T,w){const E=f?.game??rf(v,m,y,g,x,T);if(f&&yd(E),w&&Bh(E,w),E.civ??="vale",E.ai.civ??="vale",ne(".objective").classList.toggle("roman",Rt(E)),ne(".economy span").dataset.tip=Rt(E)?"Gold • Income comes from your Forum, granaries and outposts":"Gold • Income comes from your keep, mills and captured towers",Be.resetInput(),ne("#commands").classList.remove("expanded"),Object.assign(Be,{game:E,phase:"playing",ids:w?.tutorial?[]:f?.ids??Rn(E).map(R=>R.id),tab:"recruit",plot:null,estate:null,batch:!1,groups:f?.groups??{},speed:f?.speed??1,effects:[]}),e.setup(E.map),f?Object.assign(e.cam,f.cam):(e.home(),od.matches?e.zoom(innerWidth>innerHeight?1.46:1.24):w&&innerWidth>innerHeight&&Object.assign(e.cam,{span:22,x:-17.2,z:4.6})),ne("#title").hidden=!0,ne("#hud").inert=!1,ne("#hud").classList.remove("fading"),ne("#hud").hidden=ne("#fx").hidden=!1,ne("#alerts").replaceChildren(),w?.tutorial)Be.lesson=qh(Be,l);else if(f)mt("Battle resumed · "+Math.floor(E.gold)+" gold");else if(od.matches&&Kn.hints)mt("Pinch or tap + / − to zoom in and out · Drag to pan",!1,6e3);else if(E.practice)mt("Hold for 90s or clear all three waves · Practice won’t replace your save",!1,5800);else if(Kn.hints){const R=matchMedia("(pointer:coarse)").matches,b=E.chapter===2?"Build a bastion on the eastern plot to defend your keep":E.chapter===1?R?"Double-tap a guard, then tap a tower. Send rangers to the next.":"Double-click a guard, then right-click a tower. Send rangers to the next.":R?"Tap a tower to capture it with your army":"Right-click a tower to capture it with your troops";mt(Rt(E)?b.replace("guard","legionary").replace("rangers","archers").replace("bastion","fort").replace("keep","Forum"):b,!1,6400)}u(),a(),Et("capture"),d()||mt("Browser storage unavailable · This battle will not save",!0)}function p(v){const m=Be.game;for(i+=v*(Be.lesson?.rate??Be.speed);i>=1/30&&!m.result;)ff(m,1/30),i-=1/30;for(const f of m.events)c.event(f);if(m.events.length=0,m.result)if(Et(m.result),Kn.reduce)u(),Be.menu.finish();else{Be.phase="ending",Be.resetInput();const f=m.sites.slice(0,2).find(g=>g.hp===0),y=m.sites.find(g=>g.team==="blue"&&g.kind==="Tower");o={elapsed:0,initial:{...e.cam},target:f??(m.practice?Rn(m)[0]:m.chapter===1?y:null)??m.sites[0]},ne("#hud").inert=!0,ne("#hud").classList.add("fading")}else m.time-s>8&&d()}function _(v){const m=Math.max(0,Math.min(.2,(v-t)/1e3));if(t=v,dy(Be.phase==="playing"),Be.phase==="playing"&&(l.move(m),Be.lesson?.update(),Be.phase==="playing"&&p(m),Be.phase==="playing"&&(v>=r&&(l.update(),r=v+100),e.render(Be.game,Be.hover?.id,Kn.reduce,Be.ids),c.draw())),Be.phase==="ending"){const{target:f,initial:y}=o;o.elapsed+=m;const g=1-(1-Math.min(1,o.elapsed/.76))**3;e.cam.x=y.x+(f.x-y.x)*g,e.cam.z=y.z+(f.z-1.9-y.z)*g,e.cam.span=y.span+(16-y.span)*g,e.render(Be.game,null,!1,[],o.elapsed),c.draw(o.elapsed),o.elapsed>=1.65&&(Be.menu.finish(),o=null)}requestAnimationFrame(_)}document.addEventListener("visibilitychange",()=>{document.hidden&&Be.phase==="playing"&&Be.menu.pause(),document.hidden&&Be.phase==="ending"&&Be.menu.finish()}),window.addEventListener("pagehide",()=>{Be.phase==="playing"&&d()}),window.addEventListener("resize",()=>{!Be.game||Be.phase==="title"||u()}),n.addEventListener("webglcontextlost",v=>{v.preventDefault(),Be.menu.lost()}),n.addEventListener("webglcontextrestored",()=>{Be.game&&!Be.game.result?(Be.menu.pause(),u()):Be.menu.title()}),requestAnimationFrame(_)}My().catch(n=>{console.error(n),ne("#campaign").textContent="Retry loading",ne("#campaign").disabled=!1,ne("#campaign").onclick=()=>location.reload(),ne("#loaderror").textContent="The battlefield could not load. Check that hardware acceleration and WebGL 2 are enabled, then retry."});
