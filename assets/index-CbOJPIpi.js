(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const pn=n=>n.map(([e,t])=>({x:e,z:t})),Ba=n=>n.map(([e,t,...i])=>[-e||0,-t||0,...i]),mn=n=>[...n,...Ba(n)],$h={width:80,depth:52,fortresses:[],estates:[],keeps:pn([[-26,6],[26,-6]]),spawns:pn([[-21,6],[21,-6]]),plots:[pn([[-31,-1],[-23,-2],[-16,10]]),pn([[31,1],[23,2],[16,-10]])]},Yh=mn([[-38,16,5],[-32,21,5.5],[-23,23,4.5],[-6,24,3.5],[-38,-6,3.7],[-37,-21,7],[-27,-19,4]]);function Ja(n,e,t,i,r,s,a,o,l){const c=[];for(const[u,d]of Object.entries({trees:[...Yh,...mn(s)],rocks:mn(a)}))for(const[h,p,_]of d)c.push({family:u,x:h,z:p,r:_});return{...$h,name:n,theme:e,seed:t,description:i,towers:pn(r),obstacles:c,bridges:o,roads:l}}function Qa({name:n,theme:e,seed:t,description:i,width:r,depth:s,keep:a,towers:o,fortresses:l,estates:c,woods:u,rocks:d,roads:h,bridges:p=[]}){const[_,x]=a,m=[[-7,-5],[1,-8],[10,-6],[-6,6],[9,6]].map(([f,y])=>[_+f,x+y]);return{name:n,theme:e,seed:t,description:i,width:r,depth:s,keeps:pn(mn([a])),spawns:pn(mn([[_+5,x]])),plots:[pn(m),pn(Ba(m))],towers:pn(mn(o)),fortresses:pn(l),estates:c.map(pn),obstacles:[...mn(u).map(([f,y,g])=>({x:f,z:y,r:g,family:"trees"})),...mn(d).map(([f,y,g])=>({x:f,z:y,r:g,family:"rocks"}))],roads:[...Ko(h),...c.flatMap((f,y)=>f.map(g=>[l[y],g])),...p.map(f=>[[-7,f],[7,f]])],bridges:p}}const et={vale:Ja("The King’s Vale","summer",163,"Open fields and three towers. A good place to learn command.",[[-11,-6],[0,9],[11,5]],[[-17,-14,3.8],[-8,17,3.1],[4,20,2.3]],[[-5,1,1.65],[-28,13,1.9]],[],[[[-28,7],[-21,6],[-13,4],[-3,5],[4,6],[11,5],[17,0],[25,-6]],[[-21,6],[-15,-1],[-11,-6],[-4,-6],[6,-4],[16,-4],[26,-6]],[[-12,4],[-10,-3]],[[-5,5],[0,9],[7,6]]]),ford:Ja("Ember Crossing","autumn",2701,"Three bridges divide the valley. Hold the crossings to control the river.",[[-9,-11],[8,-3],[-8,4],[9,12]],[[-17,-7,3.9],[-13,16,4.1],[-6,-20,3.2]],[[-8,-4,1.8],[-21,14,2.1]],[-12,0,12],[...[-12,0,12].map(n=>[[-7,n],[7,n]]),...Ko([[[-26,6],[-17,4],[-10,2],[-6,0]],[[-17,4],[-11,10],[-6,12]],[[-22,6],[-21,-9],[-13,-13],[-6,-12]],[[-7,-12],[-11,-7],[-11,0]]])]),frost:Ja("Frostfall Pass","winter",872,"Snowbound pass · Five towers. Use the outer trails to flank the mountain road.",[[-16,-5],[0,-16],[0,0],[0,16],[16,5]],[[-5,-8,4.7],[-14,18,3.5],[-21,-12,3.4],[-9,-21,3.2],[-49,-28,6],[-47,8,4],[-23,33,4.5],[-7,-34,4]],[[-11,10,2.6],[-1,-7,2.75],[-9,-1,1.75],[-48,26,5],[-32,-32,4]],[],Ko([[[-26,6],[-32,13],[-24,16],[-16,22],[-12,28],[0,29],[8,28],[14,21],[18,16]],[[-26,6],[-18,5],[-10,3],[0,0]],[[-18,5],[-16,-5],[-13,-13],[0,-16]],[[-20,6],[-18,13],[-8,16],[0,16]]])),orchard:Qa({name:"Crownwood Basin",theme:"blossom",seed:6875,width:136,depth:90,description:"Orchards shelter the flanks. Seize the fortress where the four valley roads meet.",keep:[-44,7],towers:[[-28,-9],[-14,17]],fortresses:[[0,0]],estates:[mn([[-9,1],[-3,-8]])],woods:[[-65,-12,5.1],[-55,-38,6.8],[-23,42,5.1],[-58,20,6.4],[-54,30,5.9],[-46,34,4.5],[-31,36,5.6],[-13,35,3.6],[-59,-6,5.2],[-54,-24,6.9],[-48,-30,5.8],[-34,-35,5.4],[-18,-36,4.8],[-4,-34,4.3],[-39,-16,4.8],[-30,-24,5.8],[-30,22,4.6],[-21,25,3.7],[-14,-9,4.4],[-7,10,2.8]],rocks:[[-44,21,2.6],[-26,8,2.3],[-6,-19,3.4],[-18,-23,2.4],[-21,2,1.8]],roads:[[[-44,7],[-37,7],[-30,4],[-23,-2],[-14,-1],[-7,1],[0,0]],[[-30,4],[-28,-9],[-22,-14],[-13,-18],[-9,-25],[2,-26],[14,-17]],[[-37,7],[-31,13],[-21,16],[-14,17],[-5,18],[5,13],[16,11],[28,9]],[[-28,-9],[-23,-2]],[[-14,17],[-15,8],[-8,3],[0,0]]]}),delta:Qa({name:"Sunfire Delta",theme:"savanna",seed:2579,width:160,depth:104,description:"Two fortresses overlook four bridges. Outflank the garrisons along the coast.",keep:[-55,8],towers:[[-36,-11],[-24,22],[-9,-31]],fortresses:mn([[-12,11]]),estates:zc([[-21,9],[-20,16],[-14,18],[-7,6]]),bridges:[-30,-12,12,30],woods:[[-77,35,5],[-75,-7,6],[-53,-50,5.2],[-70,1,5.9],[-68,23,5.3],[-64,35,7.5],[-55,43,6],[-37,42,5.4],[-23,43,5],[-10,42,4.7],[-68,-19,6],[-64,-35,7.6],[-56,-42,4.4],[-45,-40,5.8],[-29,-44,6],[-14,-42,4.3],[-47,-13,4.2],[-39,-29,6.2],[-54,25,4.2],[-32,15,4.6],[-25,-7,4.9],[-18,2,3.8],[-10,1,3.7],[-13,-21,3.6],[-10,22,3.2]],rocks:[[-28,-31,3.2],[-38,27,3.7],[-21,-18,2.3],[-49,34,3.1],[-24,34,2.7],[-52,-24,3.2]],roads:[[[-55,8],[-48,8],[-37,5],[-30,3],[-23,10],[-13,11],[-7,12]],[[-37,5],[-36,-11],[-31,-16],[-25,-14],[-17,-12],[-7,-12]],[[-31,-16],[-27,-23],[-19,-28],[-9,-31],[-7,-30]],[[-48,8],[-41,15],[-36,22],[-24,22],[-16,27],[-7,30]],[[-24,22],[-23,10]],[[-17,-12],[-14,-3],[-14,6],[-12,11]]]}),highlands:Qa({name:"Frostcrown Heights",theme:"winter",seed:9817,width:168,depth:110,description:"Three castles command the snowy passes. Build on the flanks or contest the central ridge.",keep:[-64,9],towers:[[-47,-7],[-33,27],[-9,-35]],fortresses:[[0,0],...mn([[-27,-21]])],estates:[mn([[-9,0],[0,-9]]),...zc([[-36,-21],[-27,-30],[-18,-21],[-27,-12]])],woods:[[-82,15,7],[-73,34,7],[-61,46,8],[-38,51,6],[-12,50,9],[-79,-10,7],[-73,-32,9],[-61,-48,8],[-42,-46,7],[-22,-49,6],[-54,-22,7],[-46,30,5],[-33,10,5],[-16,18,5],[-5,30,4],[-12,-8,3.6],[-39,-33,4]],rocks:[[-63,26,4],[-48,2,2.5],[-39,-13,3],[-23,2,4],[-17,36,3],[-6,-19,3.5]],roads:[[[-64,9],[-49,10],[-40,2],[-31,-4],[-19,-4],[-12,2],[0,0]],[[-64,9],[-56,-5],[-47,-7],[-43,-20],[-27,-21]],[[-47,-7],[-35,-7],[-30,-15],[-27,-21]],[[-27,-21],[-21,-29],[-9,-35],[4,-38],[18,-32],[33,-27]],[[-27,-21],[-14,-16],[-5,-9],[0,0]],[[-49,10],[-43,19],[-33,27],[-24,21],[-19,9],[-12,2]]]})};function zc(n){return[n,Ba(n)]}function Ko(n){return[...n,...n.map(Ba)]}Object.assign(et.frost,{width:112,depth:74});const ss=Object.keys(et),Zh=n=>et[n].width<=80?"Small":et[n].width<150?"Medium":"Large";function za(n){return .82*Math.sin(n*Math.PI/12)}const hs=(n,e,t=2.18)=>n.bridges.some(i=>Math.abs(e-i)<=t);function Jh(n){const e=n.obstacles.map(t=>({...t,r:t.r+.38}));for(const[t,i]of[[n.keeps,3.5],[n.fortresses,3.5],[n.towers,1.92],[n.plots.flat(),2.12],[n.estates.flat(),2.12]])for(const r of t)e.push({...r,r:i});return e}const jo=(n,e,t)=>Math.min(t,Math.max(e,n)),$o=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),eo=new Map;function Qh(n){const e=et[n],t=Jh(e),i=e.width-1,r=e.width/2-1,s=e.depth/2-1,a=Array.from({length:i*(e.depth-1)},(l,c)=>({x:c%i-r,z:Math.floor(c/i)-s,i:c,neighbors:[]})),o={disks:t,level:e,nodes:a,width:i,maxX:r,maxZ:s};for(const l of a)l.free=vi(o,l,l,.09);for(const l of a)if(l.free)for(const c of[-i-1,-i,-i+1,-1,1,i-1,i,i+1]){const u=a[l.i+c];u?.free&&Math.abs(l.x-u.x)<=1&&vi(o,l,u,.045)&&l.neighbors.push(u.i)}return o}function ec(n){return eo.has(n.map)||eo.set(n.map,Qh(n.map)),eo.get(n.map)}function Rd(n,e,t,i=0){if(!n.bridges.length)return!1;const r=hs(n,t,3.2)?0:za(t);return Math.abs(e-r)<3.54+i&&!hs(n,t,2.18-i)}function vi(n,e,t,i=0){const r=t.x-e.x,s=t.z-e.z,a=r*r+s*s;for(const o of n.disks){const l=o.r+i;if(Math.abs(o.x-e.x)>Math.abs(r)+l||Math.abs(o.z-e.z)>Math.abs(s)+l)continue;const c=a?jo(((o.x-e.x)*r+(o.z-e.z)*s)/a,0,1):0;if((e.x+c*r-o.x)**2+(e.z+c*s-o.z)**2<l*l-1e-5)return!1}if(n.level.bridges.length){const o=Math.max(1,Math.ceil(Math.sqrt(a)*3));for(let l=0;l<=o;l++)if(Rd(n.level,e.x+r*l/o,e.z+s*l/o,i))return!1}return!0}function tc(n,e,t){const{level:i,maxX:r,maxZ:s}=n;for(let a=0;a<5;a++){let o=!1;if(e.x=jo(e.x,-r,r),e.z=jo(e.z,-s,s),Rd(i,e.x,e.z,t)){const l=i.bridges.find(c=>Math.abs(c-e.z)<2.8);if(l!==void 0&&Math.abs(e.x)<3.3)e.z=l+Math.sign(e.z-l)*(2.16-t);else{const c=hs(i,e.z,3.2)?0:za(e.z);e.x=c+(e.x>=c?1:-1)*(3.55+t)}o=!0}for(const l of n.disks){const c=e.x-l.x,u=e.z-l.z,d=l.r+t;if(c*c+u*u>=d*d-1e-6)continue;const h=Math.sqrt(c*c+u*u);e.x=l.x+(h?c/h:1)*d,e.z=l.z+(h?u/h:0)*d,o=!0}if(!o)return e}if(!vi(n,e,e,0)||Math.abs(e.x)>r||Math.abs(e.z)>s){const a=Ta(n,e,!1);e.x=a.x,e.z=a.z}return e}function Cd(n,e){tc(ec(n),e,0)}function Vi(n,e,t){return tc(ec(n),{x:e,z:t},.12)}function Ta(n,e,t=!0){let i=1/0,r;const{width:s,maxX:a,maxZ:o}=n,l=Math.round(e.x),c=Math.round(e.z);for(let u=1;u<=9&&!r;u+=2)for(let d=Math.max(-o,c-u);d<=Math.min(o,c+u);d++)for(let h=Math.max(-a,l-u);h<=Math.min(a,l+u);h++){const p=n.nodes[(d+o)*s+h+a],_=(e.x-h)**2+(e.z-d)**2;p.free&&_<i&&(!t||vi(n,e,p))&&(i=_,r=p)}return r||(t?Ta(n,e,!1):n.nodes.find(u=>u.free))}function ef(n,e,t){const i=Ta(n,e),r=Ta(n,t),s=new Float32Array(n.nodes.length).fill(1/0),a=new Int16Array(s.length).fill(-1),o=[i],l=new Float32Array(s.length);for(s[i.i]=0;o.length;){let h=0;for(let _=1;_<o.length;_++)l[o[_].i]<l[o[h].i]&&(h=_);const p=o[h];if(o[h]=o[o.length-1],o.pop(),p===r)break;for(const _ of p.neighbors){const x=n.nodes[_],m=s[p.i]+(x.x===p.x||x.z===p.z?1:Math.SQRT2);m+1e-4>=s[_]||(Number.isFinite(s[_])||o.push(x),s[_]=m,a[_]=p.i,l[_]=m+$o(x,r))}}const c=[t];for(let h=r.i;h!==-1;h=a[h]){const{x:p,z:_}=n.nodes[h];c.push({x:p,z:_})}const u=[];let d=e;for(;c.length;){let h=0;for(;h<c.length-1&&!vi(n,d,c[h]);)h++;d=c[h],u.push(d),c.length=h}return u}function tf(n,e,t){const i=ec(n);let r=t.x,s=t.z;if(t.kind&&["Keep","Tower","Fortress","Bastion","Mill","Barracks","Plot"].includes(t.kind)){const l=$o(t,e)||1;r+=(e.x-r)/l*.25,s+=(e.z-s)/l*.25}const a=tc(i,{x:r,z:s,final:!0},.095);if(vi(i,e,a))return e.path=null,a;let o=e.path;for((!o?.length||$o(o.at(-1),a)>1.8||!vi(i,e,o[0]))&&(o=e.path=ef(i,e,a));o.length>1&&vi(i,e,o[1]);)o.shift();return o[0]||a}const Bt={Guard:45,Ranger:60,Knight:95,Cleric:80,Mill:130,Bastion:115,Barracks:120},Pd=24,Yo=!0,nf=42,fs=6,Ea=65,rf=4.6,Wt=n=>n?.kind==="Tower"||n?.kind==="Fortress",wr=n=>n.kind==="Fortress"?5.8:rf,fi=n=>n&&!n.left&&(n.kind==="Keep"||n.kind==="Barracks"),ps=(n,e="blue")=>Pd+4*(n.sites[e==="blue"?0:1].rank??0),Ot={vale:{name:"The Vale",short:"Vale",specialty:"Volley · Rangers within 3 m of a Guard gain +4 damage on every third shot at the same troop."},rome:{name:"Rome",short:"Rome",specialty:"Centurion wall · Legionaries within 3 m of each other block 2 ranged damage. +20 health, 6s training."},vikings:{name:"Vikings",short:"Vikings",specialty:"Fury · Huskarls and Raiders at half health or less deal 20% extra base damage to troops."},japan:{name:"Japan",short:"Japan",specialty:"Combined arms · A different combat class within 4 m increases class bonuses by 10 percentage points."}},sf={Guard:"Legionary",Ranger:"Archer",Knight:"Equite",Cleric:"Augur",Keep:"Forum",Mill:"Granary",Barracks:"Castrum",Bastion:"Fort",Tower:"Outpost",Fortress:"Citadel",Plot:"Plot"},Yt=(n,e)=>e==="red"?n.ai:n,Wi=n=>n?.civ==="rome",af={rome:sf,vikings:{Guard:"Huskarl",Ranger:"Hunter",Knight:"Raider",Cleric:"Seer",Keep:"Longhall",Mill:"Smokehouse",Barracks:"War Hall",Bastion:"Watchpost",Tower:"Beacon",Fortress:"Ringfort"},japan:{Guard:"Nobushi",Ranger:"Yumi Archer",Knight:"Samurai",Cleric:"Sōhei",Keep:"Tenshu",Mill:"Rice Mill",Barracks:"Dojo",Bastion:"Yagura",Tower:"Lookout",Fortress:"Shiro"}},ms=n=>typeof n=="string"&&Object.hasOwn(Ot,n)?n:"vale",ze=(n,e)=>af[n?.civ]?.[e]??e,Id=()=>Object.entries(Ot).map(([n,e])=>`<option value="${n}">${e.name}</option>`).join(""),Hc={Guard:"Infantry",Ranger:"Archers",Knight:"Cavalry",Cleric:"Support"},gs={Guard:"Knight",Knight:"Ranger",Ranger:"Guard"},Ld={Guard:40,Knight:30,Ranger:20},of=n=>gs[n]?`${Hc[n]} · +${Ld[n]}% vs ${Hc[gs[n]].toLowerCase()}`:"Support · Heals allies",yi=["Drill","Shield","Armor","Helm"],_s=n=>yi.map(e=>mt(n,e)).join(""),ln={Drill:{title:"Weapons",ranks:["Tempered","Masterwork"],cost:[170,290],effect:"+2 attack",description:"Fighters gain 2 attack per rank. Healers restore 4 more health per cast."},Shield:{title:"Shields",ranks:["Bound","Heraldic"],cost:[105,185],effect:"−2 ranged",description:"Reduces damage from ranged troops, keeps and defensive towers by 2 per rank."},Armor:{title:"Armor",ranks:["Reinforced","Veteran"],cost:[160,265],effect:"+1 armor",description:"All current and future troops take 1 less damage per hit per rank."},Helm:{title:"Helmets",ranks:["Crested","Ceremonial"],cost:[120,210],effect:"+20 health",description:"Adds 20 current and maximum health per rank to every troop, including new recruits."},Repair:{title:"Repair",cost:[120],effect:"+900 HP",description:"Restore up to 900 health to your keep. Available every 45 seconds."}},lf={rome:{Guard:[["Veteran","Centurion"],["Legion","Aquila"],["Iron bands","Lion mantle"],["Scarlet crest","Centurion crista"]],Ranger:[["Horn bow","Painted horn"],["Auxiliary","Laurel"],["Leather","Scale mantle"],["Plumed cap","Laurel helm"]],Knight:[["Vexillum","Eagle standard"],["Sunburst","Eagle rider"],["Horse armor","Parade tack"],["Red plume","Ivory bands"]],Cleric:[["Olive staff","Sun wheel"],["Sun disc","Solar seal"],["Purple stole","Temple robes"],["Olive wreath","Sacred veil"]]},vale:{Guard:[["Forged","Frost rune"],["Kite","Winged star"],["Iron plates","Frostguard"],["Visored","Ice wings"]],Ranger:[["Yew bow","Briar bow"],["Woodland","Oak leaf"],["Forester","Leaf mantle"],["Huntsman","Forest hood"]],Knight:[["Pennant","Star banner"],["Knight","Star crest"],["Barding","Royal barding"],["High plume","Winged helm"]],Cleric:[["Crystal staff","Moon staff"],["Star ward","Moon ward"],["Blue stole","Moon robes"],["Ivory mitre","Starlit halo"]]}},cf=(n,e,t)=>{const i=n.civ==="vikings"?["Fjord","Raven"]:n.civ==="japan"?["Pine","Crane"]:null;if(i){const r={Drill:e==="Cleric"?"staff":e==="Ranger"?"bow":"blade",Shield:"guard",Armor:"mail",Helm:"crest"}[t];return i.map(s=>s+" "+r)}return lf[Wi(n)?"rome":"vale"][e][yi.indexOf(t)]};function mt(n,e){return n?.upgrades?.[e]??0}function Xi(n,e){return ln[e].cost[mt(n,e)]}function Zo(n,e,t="blue"){if(n.result||!Object.hasOwn(ln,e))return"Unavailable";const i=t==="blue"?n:n.ai,r=n.sites[t==="blue"?0:1],s=Xi(i,e);if(s===void 0)return"Already at maximum rank";if(e==="Repair"){if(r.hp>=r.maxHp)return"Your "+ze(i,"Keep")+" is at full health";if(i.repairReady>n.time)return"Repairs available in "+Math.ceil(i.repairReady-n.time)+"s"}if(i.gold<s)return"More gold needed";if(i.gold-=s,e==="Repair")r.hp=Math.min(r.maxHp,r.hp+900),i.repairReady=n.time+45;else if(i.upgrades??={},i.upgrades[e]=mt(i,e)+1,e==="Helm")for(const a of xs(n,t))a.maxHp+=20,a.hp+=20;At(n,"upgrade",r,r,{improvement:e})}const gi={Guard:"Protector",Ranger:"Marksman",Knight:"Cavalry",Cleric:"Healer"},uf=3,Ha=4,Dd=12,df=7;function Ls(n,e){if(!(e.kind!=="Ranger"&&e.kind!=="Cleric"))return n.units.find(t=>t.team===e.team&&t.kind==="Guard"&&t.hp>0&&(t.x-e.x)**2+(t.z-e.z)**2<=9)}function nc(n,e){const t=Yt(n,e.team).civ;return t==="vikings"&&["Guard","Knight"].includes(e.kind)&&e.hp*2<=e.maxHp?"Fury":t==="japan"&&gs[e.kind]&&n.units.some(i=>i.team===e.team&&i.hp>0&&i.kind!==e.kind&&gs[i.kind]&&(i.x-e.x)**2+(i.z-e.z)**2<=16)?"Combined arms":t==="vale"&&e.kind==="Ranger"&&Ls(n,e)?"Volley":Ud(n,e)?"Shield wall":""}function hf(n,e,t,i=Ls(n,t)){if(e.team==="neutral"&&Wt(e))return e.kind==="Tower"?2:4;const r=e.team==="blue"?n:n.ai,s=t.team==="blue"?n:n.ai,a=Ye[e.kind],o=Ye[t.kind];if(!a.damage)return 0;const l=e.trait??(a.speed?nc(n,e):""),u=(gs[e.kind]===t.kind?Ld[e.kind]+(l==="Combined arms"?10:0):0)+(o.speed&&l==="Fury"?20:0),d=t.kind==="Guard"&&t.mode==="hold"&&e.kind==="Knight",h=a.damage+Math.round(a.damage*u/100)+(a.speed?2*mt(r,"Drill"):5*(e.rank??0))+(o.speed&&!d?e.bonus??0:0);let p=o.armor+(o.speed?mt(s,"Armor"):0);return i&&(p+=uf),o.speed&&a.range>3&&(p+=2*mt(s,"Shield"),Ud(n,t)&&(p+=2)),Math.max(1,h-p)}function Ud(n,e){return e.kind==="Guard"&&Wi(Yt(n,e.team))&&n.units.some(t=>t.id!==e.id&&t.team===e.team&&t.kind==="Guard"&&t.hp>0&&(t.x-e.x)**2+(t.z-e.z)**2<=9)}const ic=n=>Ye.Cleric.heal+4*mt(n,"Drill");function Ar(n,e){const t=Ye[e];if(!t.speed)return t;const i=Wi(n)&&e==="Guard";return{...t,hp:t.hp+(i?20:0)+20*mt(n,"Helm"),seconds:t.seconds+(i?1:0),armor:t.armor+mt(n,"Armor"),damage:t.heal?0:t.damage+2*mt(n,"Drill"),heal:t.heal?ic(n):0,rangedBlock:mt(n,"Shield")*2}}const Ye={Guard:{hp:150,range:1.58,damage:15,speed:2.95,seconds:5,cooldown:1,armor:1},Ranger:{hp:85,range:7.2,damage:17,speed:2.9,seconds:6,cooldown:1.3,armor:0},Knight:{hp:235,range:1.82,damage:23,speed:4.5,seconds:9,cooldown:1.1,armor:4},Cleric:{hp:100,range:6,damage:0,speed:2.9,seconds:8,cooldown:1.3,armor:0,heal:20},Keep:{hp:4600,range:11,damage:24,speed:0,seconds:0,cooldown:1,armor:2},Bastion:{hp:880,range:10,damage:20,speed:0,seconds:12,cooldown:1,armor:2},Mill:{hp:560,range:0,damage:0,speed:0,seconds:15,armor:0},Barracks:{hp:750,range:0,damage:0,speed:0,seconds:14,armor:1},Plot:{hp:1,range:0,damage:0,speed:0,seconds:0,armor:0},Tower:{hp:1,range:0,damage:0,speed:0,seconds:0,armor:0},Fortress:{hp:1,range:9.5,damage:17,speed:0,seconds:0,cooldown:1.25,armor:0}},Xt=(n,e,t)=>Math.max(e,Math.min(t,n)),Xe=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),xs=(n,e)=>n.units.filter(t=>t.team===e),Jo=4;function wa(n,e){if(!Wt(e)||e.team==="neutral")return 0;let t=0;const i=wr(e)**2;for(const r of n.units)if(!(r.hp<=0||(r.x-e.x)**2+(r.z-e.z)**2>=i)){if(r.team!==e.team)return 0;t++}return Math.min(2,Math.floor(t/2))}function rc(n,e="blue"){let t=0;for(const i of n.sites)if(i.team===e&&Wt(i)&&(t+=wa(n,i),t>=Jo))return Jo;return t}const Nn=6,qi=3,Ki=(n=0)=>Nn+n*qi,Nd=(n,e)=>n.chapter===2&&e==="red";function ei(n,e="blue"){let t=rc(n,e),i=0;for(const r of n.sites)r.team!==e||r.left||((r.kind==="Keep"||r.kind==="Mill")&&(i+=Ki(r.rank)),Wt(r)&&(t+=r.kind==="Fortress"?4:2));return Nd(n,e)?i/6+t/2:i+t}const Fd={Keep:{cost:[190,330],hp:650,vale:["Crown Hall","High Castle"],rome:["Praetorium","Imperial Palace"],vikings:["Jarl Hall","King’s Hall"],japan:["Hill Castle","Great Tenshu"]},Mill:{cost:[140,240],hp:180,vale:["Gristmill","Royal Mill"],rome:["Horrea","Annona"],vikings:["Fishery","Trading Hall"],japan:["Rice Store","Rice Market"]},Barracks:{cost:[130,225],hp:240,vale:["Knight Hall","Royal Academy"],rome:["Legion Camp","Praetorian Camp"],vikings:["Muster Hall","Hird Hall"],japan:["Training Hall","Great Dojo"]},Bastion:{cost:[125,220],hp:300,vale:["Gatehouse","Star Bastion"],rome:["Castellum","Eagle Fort"],vikings:["Palisade","Sea Tower"],japan:["Gate Tower","Great Yagura"]}};function Qo(n,e){return Fd[e.kind]?.[ms(n.civ)][e.rank-1]??ze(n,e.kind)}function vs(n,e){const t=Fd[e?.kind],i=e?.rank??0;if(!t||e.left||!e.hp||i>=2)return null;const r={Keep:"+"+qi+" gold/s · +4 army · +5 attack",Mill:"+"+qi+" gold / s",Barracks:(i?"54%":"42%")+" less training time",Bastion:"+5 attack · +1 range"}[e.kind];return{name:t[ms(Yt(n,e.team).civ)][i],cost:t.cost[i],hp:t.hp,effect:r+" · +"+t.hp+" HP"}}function kd(n,e,t){const i=n.sites.find(a=>a.id===t);if(n.result||!["blue","red"].includes(e)||i?.team!==e)return"Choose your own building";const r=vs(n,i);if(!r)return i.left?"Finish construction first":"No further upgrades";const s=Yt(n,e);if(s.gold<r.cost)return"More gold needed";s.gold-=r.cost,i.rank=(i.rank??0)+1,i.hp+=r.hp,i.maxHp+=r.hp,At(n,"improve",i)}const sc=n=>Ye[n.kind].range+(n.kind==="Bastion"?n.rank??0:0);function Od(n,e="blue"){let t;for(const i of n.sites)i.team===e&&i.kind==="Barracks"&&!i.left&&(!t||(i.rank??0)>(t.rank??0))&&(t=i);return t}const Bd=n=>n?[.7,.58,.46][n.rank??0]:1;function At(n,e,t,i=t,r={}){n.events.push({type:e,team:t.team,x:t.x,z:t.z,tx:i.x,tz:i.z,id:t.id,targetId:i.id,kind:t.kind,...r})}function En(n,e,t,i,r){const{hp:s,speed:a}=Ar(Yt(n,e),t),o={id:n.next++,team:e,kind:t,x:i,z:r,hp:s,maxHp:s,moving:!1,angle:0,cooldown:0};return a?(Object.assign(o,{angle:e==="blue"?1.95:-1.2,mode:"advance",goal:null,focus:null,target:null,windup:null,path:null}),n.units.push(o)):(Object.assign(o,{capture:0,left:0,total:0,generation:0,rank:0}),n.sites.push(o)),o}function zd(n,e,t="blue",i=null){if(n.result||!Object.hasOwn(Ye,e)||!Ye[e].speed)return"Unavailable";const r=t==="blue"?n:n.ai,s=Od(n,t);if(!s&&(e==="Knight"||e==="Cleric"))return"Build a "+ze(r,"Barracks").toLowerCase()+" first";const a=i!=null?n.sites.find(c=>c.id===i):!n.chapter&&s?s:n.sites[t==="blue"?0:1];if(!fi(a)||a.team!==t)return"Choose a completed training building";if(xs(n,t).length+r.queue.length>=ps(n,t))return"Army at capacity";if(r.gold<Bt[e])return"More gold needed";const o=Ar(r,e).seconds*Bd(a.kind==="Barracks"?a:null)*(Nd(n,t)?1.5:1);r.gold-=Bt[e];const l={kind:e,left:o,total:o,sourceId:a.id,generation:a.generation};n.duel&&(l.ticket=++r.lastTicket),r.queue.push(l)}function ff(n,e,t="blue"){const i=Yt(n,t);if(n.result||!Number.isInteger(e)||!i.queue[e])return"No training at that position";const[r]=i.queue.splice(e,1);i.gold+=Bt[r.kind]}function ac(n,e,t,i="blue"){const r=n.sites.find(l=>l.id===e);if(n.result||!["Mill","Bastion","Barracks"].includes(t))return"Unavailable";if(!r||r.team!==i||r.kind!=="Plot")return"Choose an empty plot at home";const s=i==="blue"?n:n.ai;if(s.gold<Bt[t])return"More gold needed";s.gold-=Bt[t];const{seconds:a,hp:o}=Ye[t];Object.assign(r,{kind:t,hp:o,maxHp:o,left:a,total:a,rank:0,route:null}),r.generation++}function Hd(n,e,t,i){const r=Math.min(i,t.maxHp-t.hp);r<=0||(t.hp+=r,e.team==="blue"&&e.kind==="Cleric"&&(n.stats.healing=(n.stats.healing??0)+r),At(n,"heal",e,t,{amount:r}))}function Gd(n,e,t,i="blue"){const r=et[n.map];if(n.result||!Number.isFinite(e+t)||Math.abs(e)>(r.width??80)/2||Math.abs(t)>(r.depth??52)/2)return"Choose a point on the battlefield";const s=i==="blue"?n:n.ai;if(s.power>0)return"Healing is recharging";const a={x:e,z:t,team:i,id:0,kind:"Power"},o=n.units.filter(l=>l.team===i&&l.hp<l.maxHp&&Xe(l,a)<=fs);if(!o.length)return"Target wounded allies";s.power=nf,At(n,"cast",a);for(const l of o)Hd(n,a,l,Ea)}function ys(n,e){return e?.route??n.route??(n.rally?[n.rally]:[])}function pf(n,e,t,i=!1,r="blue"){const s=Yt(n,r),a=e==null?null:n.sites.find(u=>u.id===e);if(n.result||e!=null&&(!fi(a)||a.team!==r))return"Choose your keep or barracks";const o=a||s;if(!t){o.route=null,a||(s.rally=null);return}const l=i?[...ys(s,a)]:[];if(l.length>=9)return"Route full · Nine stops maximum";if(!Number.isFinite(t.x+t.z))return"Choose a destination";const c=n.sites.find(u=>Wt(u)&&Xe(u,t)<1.5);l.push(c?{x:c.x,z:c.z,captureId:c.id}:Vi(n,t.x,t.z)),o.route=l,a||(s.rally=l[0])}function mf(n,e,t,i,r=null,s="advance",a=!1,o="blue"){(s==="hold"||s==="stop")&&(t=i=0),!(n.result||!Number.isFinite(t+i))&&Or(n,n.units.filter(l=>l.team===o&&e.includes(l.id)),t,i,r,s,a)}function Or(n,e,t,i,r=null,s="advance",a=!1){if(!e.length)return;const o=s==="move"&&!a&&e.some(M=>M.target!=null||M.windup||M.focus!=null||M.holdOnArrival),l=e.length,c=Math.ceil(Math.sqrt(l*1.4)),u=Math.ceil(l/c),d=t-e.reduce((M,E)=>M+E.x,0)/l,h=i-e.reduce((M,E)=>M+E.z,0)/l,p=Math.hypot(d,h),_=p?d/p:1,x=p?h/p:0,m=M=>M.z*_-M.x*x,f=M=>Ye[M.kind].range>3?1:0,y=s==="advance"?n.sites.find(M=>Wt(M)&&Math.hypot(M.x-t,M.z-i)<1.5):null;e.sort((M,E)=>f(M)-f(E)||m(M)-m(E));const g=r&&n.units.find(M=>M.id===r&&M.team===e[0].team&&M.kind!=="Cleric"),v=e.filter(M=>M.kind!=="Cleric").map(M=>M.id);e.forEach((M,E)=>{const w=Math.floor(E/c),R=(E%c-(Math.min(c,l-w*c)-1)/2)*1.38,S=((u-1)/2-w)*1.48,b=s==="hold"||s==="stop",L=M.kind==="Cleric"&&s==="advance",F={goal:b?null:Vi(n,t+_*S-x*R,i+x*S+_*R),focus:b||s==="move"||L||g||y?null:r,escort:L&&g?g.id:null,company:L&&v.length?v:null,mode:s==="stop"?"advance":s,holdOnArrival:o,captureId:y?.id??null,waypoint:b?null:{x:t,z:i}};if(F.escort&&(F.goal=null),a&&!b&&(M.goal||M.focus||M.captureId||M.orders?.length)){M.orders??=[],M.orders.length<8&&M.orders.push(F);return}Object.assign(M,F),M.orders=[],M.path=null,M.target=null,M.moving=!1,(s!=="advance"||r&&M.windup?.id!==r)&&(M.windup=null)})}const Ga=[{at:8,line:["Guard","Ranger","Guard","Ranger"]},{at:31,line:["Knight","Guard","Guard","Ranger","Ranger","Cleric"]},{at:54,line:["Knight","Knight","Guard","Guard","Guard","Ranger","Ranger","Cleric"]}];function gf(n,e){if(e.tutorial){n.practice={tutorial:!0,civ:n.civ},n.units=n.units.filter(a=>a.team==="blue");const r=n.sites.find(a=>a.kind==="Fortress");Object.assign(r,{team:"red",capture:-1});for(const a of n.sites)a.fortId===r.id&&(a.team=r.team);const s=n.units[1];En(n,"blue","Cleric",s.x-4.5,s.z+3);return}n.practice={civ:n.civ,upgrades:{...e.upgrades}},n.upgrades={...e.upgrades},n.units=[];const t=n.sites.find(r=>r.kind==="Plot"&&r.team==="blue");ac(n,t.id,"Barracks"),t.left=t.total=0,n.gold=1800;const i=[["Guard",-18,4],["Guard",-18,6],["Guard",-18,8],["Ranger",-20,5],["Ranger",-20,7],["Knight",-19,1.8],["Knight",-19,10.2],["Cleric",-22,6]];for(const[r,s,a]of i){const o=En(n,"blue",r,s,a);o.angle=.65}n.units[1].hp-=55,n.nextRaid=Ga[0].at}function _f(n){if(n.practice.tutorial)return"Tutorial · No time limit · Your battle save is safe";const e=Ga[n.wave];return e?"Wave "+(n.wave+1)+" / 3 · Arrives in "+Math.ceil(e.at-n.time)+"s":"Final wave · Hold "+Math.ceil(90-n.time)+"s"}function xf(n){if(n.practice.tutorial)return;Math.abs(n.time-90)<1e-8&&(n.time=90);const e=Ga[n.wave];if(!e||n.time+1e-8<e.at)return;const t=e.line.map((i,r)=>{const s=Vi(n,-5+Math.floor(r/5)*1.6,2+r%5*1.72),a=En(n,"red",i,s.x,s.z);return At(n,"spawn",a),a});Or(n,t,n.sites[0].x,n.sites[0].z),n.wave++,At(n,"raid",t[0],n.sites[0],{count:t.length})}function vf(n){return n.practice.tutorial?!1:n.time>=90-1e-8||n.wave===Ga.length&&!n.units.some(e=>e.team==="red"&&Ye[e.kind].damage>0)}const X=n=>document.querySelector(n),Ft=n=>[...document.querySelectorAll(n)],Fi=n=>[Math.floor(n/60),Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":"),Tn=n=>n.units.filter(e=>e.team==="blue"),xr={blue:"#70caff",red:"#ff6d56",neutral:"#ffdda0"},on={get(n,e){try{return JSON.parse(localStorage.getItem("ironbound.3."+n))??e}catch{return e}},put(n,e){try{return localStorage.setItem("ironbound.3."+n,JSON.stringify(e)),!0}catch{return!1}},remove(n){try{localStorage.removeItem("ironbound.3."+n)}catch{}}},yf={Guard:"Protects marksmen and healers within 3 metres, reducing each hit by 3.",Ranger:"Every third shot at the same troop deals 7 extra damage. Keep behind protectors.",Knight:"After riding 4 metres, the next hit on a troop deals 12 extra damage. Charge fades when idle.",Cleric:"Heals wounded allies within 6 metres and never attacks. Select healers and right-click an ally to follow.",Mill:`Adds ${Nn} gold per second when complete and ${qi} more per upgrade.`,Barracks:"Unlocks knights and clerics. Its own queue takes 30% less time than the Keep.",Bastion:"Automatically attacks enemies within 10 metres.",Plot:"Build a mill, barracks or bastion here.",Fortress:"Capture for 4 gold per second and a defensive garrison.",Tower:"Stand within the circle to capture. Each tower adds 2 gold per second.",Keep:`Defends headquarters and produces ${Nn} gold per second plus ${qi} per upgrade.`},Mf={Guard:"Within 3 metres, protects marksmen and healers for 3 per hit. Paired legionaries block 2 extra ranged damage."};function ji(n,e){if(e==="Barracks")return`Unlocks ${ze(n,"Knight")} and ${ze(n,"Cleric")}. Its own queue takes 30% less time than headquarters.`;if(e==="Plot")return`Build a ${ze(n,"Mill")}, ${ze(n,"Barracks")} or ${ze(n,"Bastion")} here.`;const t=Wi(n)&&Mf[e]||yf[e];return $n.includes(e)&&e!=="Cleric"?of(e)+". "+t:t}const ga=["Mill","Barracks","Bastion"],$n=["Guard","Ranger","Knight","Cleric"],to=["easy","normal","hard"],Bs=n=>n[0].toUpperCase()+n.slice(1);function ht(n,e=!1,t=3400){const i=document.createElement("div"),r=X("#alerts");if(r.lastElementChild?.textContent!==n){for(e&&(i.className="warn"),i.textContent=n,r.append(i);r.childElementCount>3;)r.firstChild.remove();setTimeout(()=>i.remove(),t)}}const bf={Keep:16,Tower:14,Fortress:17,Bastion:13,Mill:7,Barracks:7,Plot:0,Guard:12,Ranger:14,Knight:16,Cleric:13};function oc(n){return n.hp>0&&!n.left?bf[n.kind]??0:0}function Vd(n,e,t,i){if(!n.fog)return!0;const r=s=>{if(s.team!==e)return!1;const a=oc(s);return a>0&&(t-s.x)**2+(i-s.z)**2<=a*a};return n.sites.some(r)||n.units.some(r)}function _n(n,e,t){return t.kind==="Plot"&&t.team==="neutral"?!1:!n.fog||t.team===e||t.kind==="Keep"||t.kind==="Tower"||t.kind==="Fortress"||Vd(n,e,t.x,t.z)}function Sf(n,e){const{game:t,view:i}=n,r=matchMedia("(pointer: coarse)").matches,s=r?"Tap":"Click",a=r?"Tap":"Right-click",o=C=>ze(t,C),l=t.units[1],c=t.units[4],u=t.units.find(C=>C.kind==="Cleric"),d=t.sites.find(C=>C.kind==="Tower"),h=t.sites.find(C=>C.kind==="Fortress"),p=t.sites.find(C=>C.fortId===h.id),_=t.sites.find(C=>C.team==="blue"&&C.kind==="Plot"&&C.x>l.x),x=t.sites[0],m=t.sites[1],[f,y]=t.sites.filter(C=>C.kind==="Plot"&&C.team==="blue"&&C!==_),g=C=>n.ids.includes(C.id),v=C=>n.ids.length===1&&g(C),M=()=>n.ids.length===t.units.length,E={x:l.x+5,z:l.z},w={x:l.x+8,z:l.z-3},R={x:d.x-4,z:d.z+7},S={x:_.x+5,z:_.z},b=C=>l.waypoint&&Xe(l.waypoint,C)<1.6,L=C=>X("#squad-panel").hidden?"#squads":C,F=C=>X("#squad-panel").hidden?"Tap Groups (three people).":C,U=C=>({title:"Select all",text:C,button:"#all",key:"KeyF",done:M}),V=(C,z)=>({title:"Upgrade "+z+" of 2",text:()=>{const N=vs(t,C);return`${s} Upgrade for ${N.name} · ${N.cost} gold. ${N.effect}.`},button:"#improve",done:()=>C.rank===z}),B=(C,z)=>({title:"Claim the "+o(C.kind),target:C,text:z,rate:3,done:()=>C.team==="blue"});let H,ee,Y=-1,te,ue=[];const ye=[{title:"Explore",target:l,text:(r?"Drag the field to pan.":"Pan with WASD or middle-drag.")+" Take your time. Practice keeps your save safe.",done:()=>Xe(i.cam,H)>.7},{title:"Zoom",text:r?"Pinch or tap + to zoom. Use − to see more terrain.":"Scroll the wheel over the field or press + or − to zoom.",button:r?"#closer":null,done:()=>Math.abs(i.cam.span-H.span)>.3},{title:"Your first gold",pick:f,text:`Protect your ${o("Keep")} and destroy the red headquarters. Start with 200 gold and +${Nn}/s. ${s} the marked plot to open Build.`,done:()=>n.plot===f.id},{title:"Build for income",button:"#Mill",text:`Choose ${o("Mill")} for ${Bt.Mill} gold. It earns +${Nn}/s. Each upgrade to it or your ${o("Keep")} adds +${qi}/s, up to +${Ki(2)}/s each.`,done:()=>f.kind==="Mill"},{title:"Watch your treasury",target:f,rate:3,text:()=>`${Math.floor(t.gold)} gold · +${ei(t)}/s. In ${Math.ceil(f.left)}s your income rises to +${Nn*2}/s. Save some for the Forge.`,done:()=>!f.left},{title:"Choose a producer",pick:x,text:()=>`Now earning +${ei(t)}/s. ${s} the ${o("Keep")} to open Recruit. It trains troops and fires at nearby enemies.`,done:()=>n.estate===x.id},{title:"Recruit",button:"#Guard",text:`Choose ${o("Guard")} for ${Bt.Guard} gold. Each recruit reserves one army slot. The card shows training time at this building.`,done:()=>t.queue.length},{title:"First reinforcement",target:x,rate:1.5,text:"Watch the countdown. Each building trains one troop at a time. In battle, select a queued portrait to cancel and refund it.",done:()=>t.stats.trained===1},{title:o("Guard"),enter:()=>{e.choose([]),X("#commands").classList.remove("expanded")},pick:l,text:`${s} the ${o("Guard")}. Infantry deals +40% to cavalry. Hold cancels the enemy’s charge bonus.`,done:()=>v(l)},{title:"Mixed selection",pick:c,box:!0,button:()=>r&&!n.intent?"#squad-edit":null,text:()=>r&&!n.intent?"Tap Squad. You can drag a box around troops, or tap to add and remove them, then tap Done.":(r?"Tap":"Drag a box around two troops or Shift-click")+" the "+o("Ranger")+". Archers deal +20% to infantry.",done:()=>n.ids.length>=2},{title:"Select by class",pick:l,byClass:!0,enter:()=>e.choose([]),text:`${r?"Double-tap":"Double-click"} the marked ${o("Guard")} to select every ${o("Guard")} on the map.`,done:()=>t.units.filter(C=>C.kind==="Guard").every(g)},{title:"Save a group",button:()=>L("#assign1"),key:"Digit1",ctrl:!0,text:()=>X("#squad-panel").hidden?r?"Tap Groups (three people) to save a selection.":"Click Groups or press Ctrl + 1 to save this squad. Numbers 1–5 each remember a selection.":"Choose 1 beside Save. Each number remembers a different squad.",done:()=>n.groups[1]?.length},U(`${s} the selection count${r?"":" or press F"} to select your entire army. Your group stays saved.`),{title:"Recall group 1",key:"Digit1",button:()=>r?L("#recall1"):"#groups button",text:()=>r?F("Tap 1 beside Recall. In battle, tap the saved number directly. Tap twice to center."):"Click group 1 or press 1 to recall it. Press twice to center the camera.",done:()=>n.ids.length===n.groups[1].length},{title:o("Cleric"),pick:u,text:`${s} the ${o("Cleric")}. This healer tends nearby allies within ${Ye.Cleric.range} metres and never attacks.`,done:()=>v(u)},{title:"Escort",order:l,text:`${a} the ${o("Guard")} to follow and heal that ally. A new order ends the escort.`,done:()=>u.escort===l.id},U(`${s} Select all. ${Ot[t.civ].specialty}`),{title:"Advance",order:E,text:`${a} the gold circle. Advancing troops engage enemies and uncover fog as they travel.`,done:()=>b(E)},{title:"Scout through fog",target:E,rate:2,text:"Fog of war starts on in new skirmishes. Scout to reveal enemies. Flags and headquarters stay visible.",done:()=>t.time-ee>1.4},{title:"Move",intent:"move",order:w,key:"KeyM",text:`${s} Move, then ${s.toLowerCase()} the circle. In combat, order empty ground to retreat and hold on arrival.`,done:()=>l.mode==="move"},{title:"Hold",target:l,button:"[data-action=hold]",key:"KeyH",text:`${s} Hold to stop and fight in place. Use Hold again to clear the stance.`,done:()=>l.mode==="hold"},{title:"Heal",order:l,intent:"heal",key:"KeyC",enter:()=>{l.hp-=Ea},text:`A practice wound! ${s} Heal, then the injured ${o("Guard")}. Restore up to ${Ea} HP within ${fs} metres.`,done:()=>t.power>0&&l.hp===l.maxHp},{title:"Plan a route",order:R,intent:"route",text:`${s} Route, then the circle for your first stop. ${r?"Tap more stops to extend it.":"Shift + right-click also adds stops."}`,done:()=>b(R)},{title:"Add a waypoint",order:d,intent:"route",text:`${s} the ${o("Tower")} to queue a capture after the first stop. Troops wait for the flag before moving on.`,done:()=>l.orders?.some(C=>C.captureId===d.id)},{title:"Finish the route",button:"#intent",text:`${s} Done to leave Route mode. You can queue eight extra waypoints.`,done:()=>!n.intent},B(d,"Neutral flags fire lightly at troops inside the ring. Send three to capture fastest. Each captured flag here pays +2 gold/s."),{title:"Recapture",order:h,text:`${a} the red ${o("Fortress")}. Its garrison fires until you turn the flag neutral. Stay to claim it.`,done:()=>l.captureId===h.id},B(h,ji(t,"Fortress")+" Either side can take it back by holding the ring."),{title:"Split your army",key:"Digit1",button:()=>r?L("#recall1"):"#groups button",text:()=>r&&X("#squad-panel").hidden?"Tap Groups. Leave some troops here to earn extra gold.":"Recall group 1. Each pair inside a friendly flag earns +1 gold/s, up to +2 per flag.",done:()=>n.ids.length===n.groups[1].length&&n.ids.every(C=>n.groups[1].includes(C))},{title:"Guard two flags",order:d,text:`${a} your blue ${o("Tower")}. Send just the infantry back. The others keep earning gold at the castle.`,done:()=>l.waypoint&&Xe(l.waypoint,d)<1.5},{title:"Garrison income",target:d,text:()=>`Flag bonus +${rc(t)}/4 gold/s. One enemy in a ring stops its bonus. Split forces are easier to overwhelm.`,rate:3,done:()=>wa(t,d)>0&&wa(t,h)>0},{title:"Castle plots",enter:()=>{t.gold+=2e3},pick:p,text:`Practice grant +2,000 gold. ${s} a marked castle plot. All four buildings are lost if the flag turns neutral.`,done:()=>n.plot===p.id},{title:"Defense or income",button:"#Bastion, #Mill",text:`Choose a ${o("Bastion")} to guard ${Ye.Bastion.range} metres or a ${o("Mill")} for ${Nn} gold/s. Save another plot for training.`,done:()=>p.kind!=="Plot"},{title:"Castle works",target:p,rate:3,text:()=>`Your ${o(p.kind)} takes ${Ye[p.kind].seconds} seconds to build. Both upgrades improve its ${p.kind==="Mill"?"income":"attack and range"} and health.`,done:()=>!p.left},{title:"Home plots",pick:_,text:()=>`Income is now ${ei(t)} gold/s. ${s} the marked plot. ${o("Mill")} adds gold. ${o("Bastion")} defends a road.`,done:()=>n.plot===_.id},{title:o("Barracks"),button:"#Barracks",text:`Choose ${o("Barracks")} for ${Bt.Barracks} gold. ${ji(t,"Barracks")}`,done:()=>_.kind==="Barracks"},{title:"Construction",target:_,rate:3,text:"Watch the scaffolding. A building must finish before you can use or upgrade it.",done:()=>!_.left},{title:"Inspect",pick:_,text:`${s} your new ${o("Barracks")}. Every home building has two upgrades, including your ${o("Keep")}.`,done:()=>n.estate===_.id},V(_,1),V(_,2),{title:"Reinforcements",order:S,intent:"dispatch",text:`${s} Set route, then the circle. Each training building can override the army’s Rally point.`,done:()=>_.route?.length},{title:"Rally at a flag",order:d,intent:"dispatch",text:`${s} your blue ${o("Tower")} to add it. New recruits copy this route when they depart.`,done:()=>_.route?.length===2},{title:"Save the route",button:"#plan-rally",text:`${s} Done on the building panel. Clear removes its route and restores the default.`,done:()=>!n.intent},{title:"Train cavalry",button:"#Knight",text:`Recruit a ${o("Knight")} for ${Bt.Knight} gold. Cavalry deals +30% to archers. Avoid braced infantry.`,done:()=>t.queue.length},{title:"Cavalry",target:S,rate:2,text:`Your ${o("Knight")} scouts ${oc({kind:"Knight",hp:1})} metres and charges for +${Dd} damage after riding ${Ha} metres.`,done:()=>t.stats.trained&&t.time-ee>5.5},{title:"Expand production",pick:y,text:`${s} this plot. A second ${o("Barracks")} adds a separate queue. Speed bonuses never stack.`,done:()=>n.plot===y.id},{title:"Second training site",button:"#Barracks",text:`Choose ${o("Barracks")}. The first building keeps both upgrades. This one starts at base speed.`,done:()=>y.kind==="Barracks"},{title:"Local upgrades",target:y,rate:3,text:"Training takes 30% less time here than at headquarters. Upgrade once for 42% less or twice for 54% less.",done:()=>!y.left},{title:"Select the new site",pick:y,text:`${s} your second ${o("Barracks")}. Its recruits will leave from here and follow its own route.`,done:()=>n.estate===y.id},{title:"Group production",button:"#batch",text:"Choose All ×2 to select both training buildings. Choose Single later to set individual routes or upgrades.",done:()=>n.batch},{title:"Order a pair",button:"#Ranger",text:`Choose ${o("Ranger")}. For ${2*Bt.Ranger} gold you get one at each building. They train at the same time.`,done:()=>t.queue.length===2},{title:"Army limit",pick:x,text:`${s} your ${o("Keep")}. Each upgrade adds four troop slots and strengthens its defenses.`,done:()=>n.estate===x.id},V(x,1),{title:"Three queues",button:"#Guard",text:`Recruit another ${o("Guard")} here. The ${o("Keep")} can train alongside both other buildings.`,done:()=>t.queue.length===3},{title:"Compare timers",target:x,rate:1,text:()=>`${t.queue.length} still training. Watch the three timers. The upgraded building finishes first. Headquarters uses full training time.`,done:()=>!t.queue.length},{title:"Field equipment",button:"#forge",key:"KeyG",enter:()=>{x.hp-=500},text:()=>`Your army can now reach ${ps(t)}. Open Forge for repairs and equipment that lasts this battle.`,done:()=>n.tab==="forge"},{title:"Repairs",button:"#Repair",text:`Practice damage to your ${o("Keep")}! Choose Repair for ${Xi(t,"Repair")} gold. ${ln.Repair.effect} at most.`,done:()=>x.hp===x.maxHp},{title:"Equip the army",button:"#Drill",text:`Buy ${ln.Drill.title} rank I for ${Xi(t,"Drill")} gold. ${ln.Drill.description}`,done:()=>mt(t,"Drill")===1},{title:"Armory",button:"#inspect",key:"KeyI",text:"Open Armory, buy Weapons II, then return to battle. Each slot has two ranks for current and future troops.",done:()=>mt(t,"Drill")===2},{...U(`Your gear applies to current and future troops. ${s} Select all to unite the garrison and your new recruits.`),enter:()=>{e.choose([]),X("#commands").classList.remove("expanded")}},{title:"Win the skirmish",order:m,enter:()=>{m.hp=500},text:`${a} the red headquarters to focus your attack. It starts damaged for practice. Destroy it to win.`,done:()=>t.units.some(C=>C.focus===m.id)},{title:"Final siege",target:m,rate:4,text:()=>`Enemy headquarters · ${Math.ceil(m.hp)} HP. Six maps grow from Small to Large. Hold castles in chapters 4–5 and take two to break the final ward in chapter 6.`,done:()=>t.result==="victory"}],Ae={rate:0,get target(){return te.pick||te.order||te.target},get box(){return te.box},get byClass(){return te.byClass},get pointOrder(){return!!te.order},pick(C,z){return!!C&&te.pick===C&&!!te.box==!!z},order(C,z,N,Q,oe){const _e=te.order;return!_e||Q||oe&&te.intent!=="route"||(te.intent??null)!==n.intent?!1:_e.kind?N===_e:!N&&Xe({x:C,z},_e)<1.6},key(C){return C.code==="Escape"?(C.preventDefault(),n.menu.pause(),!1):C.code===te.key&&!!te.ctrl===C.ctrlKey?!0:!C.ctrlKey&&/^(Key[WASDP]|Arrow\w+|Equal|Minus|Space)$/.test(C.code)},update(){if(te.done()){if(Y===ye.length-1)return n.menu.graduate();se()}he()},close(){ue.forEach(C=>C.classList.remove("lesson-target")),X("#lesson").hidden=!0,X("#hud").classList.remove("teaching"),X("#locate").onclick=null,n.lesson=null}};function k(){const C=Ae.target;if(!C)return;const z=innerWidth<innerHeight?22:16;Object.assign(i.cam,{x:C.x,z:C.z,span:te.rate?z*1.4:z}),i.adjust()}function se(){te=ye[++Y],Ae.rate=te.rate??0,ee=t.time,te.enter?.(),e.update(),k(),H={...i.cam},X("#lesson-name").textContent=Y+1+" · "+te.title,X("#progress").value=Y+1,X("#locate").hidden=!Ae.target}function he(){const C=typeof te.text=="function"?te.text():te.text;X("#instruction").textContent!==C&&(X("#instruction").textContent=C);let z=typeof te.button=="function"?te.button():te.button;te.intent&&!n.intent&&(z=te.intent==="dispatch"?"#plan-rally":"[data-action="+te.intent+"]");const N=z?Ft(z):[];(ue.length!==N.length||ue.some((Q,oe)=>Q!==N[oe]))&&(ue.forEach(Q=>Q.classList.remove("lesson-target")),ue=N,N.forEach(Q=>Q.classList.add("lesson-target")))}return X("#hud").classList.add("teaching"),X("#lesson").hidden=!1,X("#progress").max=ye.length,X("#locate").onclick=k,se(),he(),Ae}const el={easy:{first:100,interval:71,think:3,patrol:40,minRaid:5,builds:["Bastion","Mill","Barracks"]},normal:{first:78,interval:55,think:1.5,patrol:28,minRaid:6,builds:["Mill","Barracks","Bastion"]},hard:{first:62,interval:43,think:.8,patrol:19,minRaid:6,builds:["Mill","Barracks","Mill"]}};function Tf(n,e,t,i,r,s){const a=n.ai,o=n.sites.filter(f=>f.team==="red"&&["Plot","Barracks","Bastion","Mill"].includes(f.kind)),l=o.filter(f=>f.kind==="Plot").sort((f,y)=>f.x-y.x),c=e.builds.slice();if(!n.chapter&&o.length>3){n.difficulty==="hard"?c.push("Bastion","Bastion"):c.push("Mill","Bastion");const f=new Set(o.map(y=>y.fortId).filter(Boolean));for(let y=0;y<f.size;y++)c.push("Bastion","Mill");l.sort((y,g)=>Xe(y,n.sites[0])-Xe(g,n.sites[0]))}for(const f of o){const y=c.indexOf(f.kind);y>=0&&c.splice(y,1)}const u=o.some(f=>f.kind==="Barracks"&&!f.left),d=c[0],h=i.length>r.filter(f=>Xe(f,t)<15).length,p=!n.chapter&&r.filter(f=>f.kind!=="Cleric").length<3;if(d&&l.length&&!h&&!p&&(a.recruits>=2||l.length===o.length)&&(!i.length||d==="Bastion")){const f=d==="Bastion"?l[0]:l.at(-1);if(ac(n,f.id,d,"red"))return;a.recruits=0}if(n.difficulty!=="easy"&&n.time>80&&(t.hp<=t.maxHp-900&&a.gold>=180&&Zo(n,"Repair","red"),r.length>=10&&n.time>=(a.forgeAt??0))){const g=(s.filter(E=>E.kind==="Ranger").length>s.length*.4?["Shield","Drill","Helm","Armor"]:["Drill","Armor","Helm","Shield"]).sort((E,w)=>mt(a,E)-mt(a,w))[0],v=Xi(a,g),M=!n.chapter&&!i.length&&!d&&ei(n,"red")>=Nn+2;if(v&&M&&a.gold<v+45)return;v&&a.gold>=(M?v+45:Math.max(245,v+45))&&(Zo(n,g,"red"),n.chapter||(a.forgeAt=n.time+(n.difficulty==="hard"?29:42)))}if(!n.chapter&&!i.length&&!d&&Ef(n,t,r,o)||a.queue.length||n.difficulty==="easy"&&r.length>=15)return;const x=f=>r.filter(y=>y.kind===f).length;let m=x("Guard")+x("Knight")>x("Ranger")*1.65?"Ranger":"Guard";if(u&&!h&&!p&&(x("Cleric")<Math.floor((r.length+1)/6)?m="Cleric":x("Knight")<r.length*(s.filter(f=>f.kind==="Ranger").length>=4?.38:.23)&&(m="Knight")),p&&(m="Guard"),!p&&!n.chapter&&m!=="Cleric"&&s.length>=3){const f=y=>s.filter(g=>g.kind===y).length>s.length/2;f("Knight")&&x("Guard")<r.length*.6?m="Guard":f("Guard")&&x("Ranger")<r.length*.5?m="Ranger":u&&f("Ranger")&&x("Knight")<r.length*.45&&(m="Knight")}zd(n,m,"red")||a.recruits++}function Ef(n,e,t,i){const r=n.ai;if(t.length<8||n.time<(r.investAt??75))return!1;const s=t.length+r.queue.length>=ps(n,"red")-3,a=ei(n,"red")<Nn+Ki(1),o=s?["Keep","Barracks","Mill","Bastion"]:a?["Mill","Barracks","Bastion","Keep"]:["Barracks","Mill","Bastion","Keep"],l=[e,...i].filter(p=>vs(n,p)),c=p=>o.indexOf(p.kind)+(p.kind==="Keep"&&s?0:4*(p.rank??0)),u=l.sort((p,_)=>c(p)-c(_))[0];if(!u)return!1;const d=vs(n,u).cost,h=s?0:60;return r.gold<d+h?(s||t.length>=12)&&d+h-r.gold<=ei(n,"red")*14:(kd(n,"red",u.id)||(r.investAt=n.time+(n.difficulty==="hard"?29:45)),!1)}function gr(n,e,t,i){for(const r of e)r.role=i,r.objective=t.id;Or(n,e,t.x,t.z)}const Gc=n=>n.kind==="Guard"||n.kind==="Knight";function tl(n,e,t){const i=n.slice().sort((a,o)=>Xe(a,e)-Xe(o,e)),r=[];function s(a){const o=i.findIndex(a);o>=0&&r.length<t&&r.push(...i.splice(o,1))}s(Gc),s(a=>a.kind==="Ranger"),s(Gc),t>=4&&r.length&&s(a=>a.kind==="Cleric");for(const a of i)r.length<t&&a.kind!=="Cleric"&&r.push(a);return r}function wf(n,e,t,i){for(const r of e){if(r.role==="return"){(!r.goal||Xe(r,i)<8)&&(r.role=null);continue}if(!["scout","raid"].includes(r.role)||Xe(r,i)<15||r.kind!=="Cleric"&&r.hp>r.maxHp*.32&&(r.goal||r.target))continue;const s=e.filter(l=>l.kind!=="Cleric"&&Xe(l,r)<10).length,a=r.hp<r.maxHp*.32&&t.filter(l=>Xe(r,l)<9).length>s,o=r.role==="raid"&&!r.goal&&!r.target&&Xe(r,n.sites[0])>11;!a&&!o&&(r.kind!=="Cleric"||s)||(r.role="return",r.objective=i.id,Or(n,[r],i.x-5,i.z,null,"move"))}}function Af(n,e,t,i,r,s,a){const o=n.sites.filter(h=>h.kind==="Fortress");for(const h of o){if(h.team!=="red")continue;const p=i.filter(m=>Xe(m,h)<9);if(!p.length||t.length<5)continue;const _=e.filter(m=>m.role==="relief"&&m.objective===h.id),x=p.length+1-_.length;if(!(x<=0))return gr(n,tl(t,h,Math.min(x,t.length-2)),h,"relief"),!0}const l=n.ai;if(n.time<l.nextScout||t.length<5)return!1;const c=[];for(const h of r){if(e.some(y=>y.role==="scout"&&y.objective===h.id))continue;const p=h.kind==="Fortress",_=i.filter(y=>Xe(y,h)<9).length,x=p?h.team==="blue"?6:4:3,m=Math.max(x,_+2);if(m>t.length-1)continue;const f=Xe(s,h)+_*6-(p?33:0)-(h.team==="blue"?6:0);c.push({site:h,size:m,score:f})}const u=c.sort((h,p)=>h.score-p.score)[0];if(!u)return!1;const d=tl(t,u.site,u.size);return d.length<u.size?!1:(gr(n,d,u.site,"scout"),l.nextScout=n.time+a.patrol*.65,!0)}function Rf(n,e){if(n.difficulty==="easy"||n.ai.power>0)return;let t=n.difficulty==="hard"?88:155,i;for(const r of e){if(r.hp===r.maxHp)continue;let s=0;for(const a of e)Xe(r,a)<=fs&&(s+=Math.min(Ea,a.maxHp-a.hp));s>t&&(t=s,i=r)}i&&Gd(n,i.x,i.z,"red")}function Cf(n){const e=n.ai,t=el[n.difficulty];e.nextThink=n.time+t.think;const[i,r]=n.sites,s=xs(n,"red"),a=xs(n,"blue").filter(x=>_n(n,"red",x)),o=a.filter(x=>Xe(x,r)<15),l=n.sites.some(x=>x.kind==="Fortress"),c=l||!n.chapter&&n.difficulty==="hard",u=n.sites.filter(x=>Wt(x)&&x.team!=="red"&&_n(n,"red",x));Tf(n,t,r,o,s,a),Rf(n,s),c&&n.difficulty!=="easy"&&wf(n,s,a,r);for(const x of s)(x.role==="scout"&&!u.some(m=>m.id===x.objective)||x.role==="defend"&&!o.length||x.role==="relief"&&!n.sites.some(m=>m.id===x.objective&&m.team==="red"&&a.some(f=>Xe(f,m)<9)))&&(x.role=null);const d=s.filter(x=>!x.role);if(o.length){const x=s.filter(g=>g.role==="defend"),m=o.sort((g,v)=>Xe(g,r)-Xe(v,r))[0],f=Math.max(0,Math.ceil(o.length*1.3)+2-x.length),y=s.filter(g=>!g.role||g.role==="scout"||c&&g.role==="relief"||g.role==="raid"&&Xe(g,r)<19);y.sort((g,v)=>Xe(g,r)-Xe(v,r)),gr(n,y.slice(0,f),m,"defend"),gr(n,x.filter(g=>!g.goal&&!g.target),m,"defend");return}if(n.chapter!==2&&n.time>=n.nextRaid&&d.length>=t.minRaid){const x=Math.min(d.length-(n.difficulty==="hard"?1:2),t.minRaid+2*n.wave),m=c?tl(d,i,x):d.sort((f,y)=>f.x-y.x).slice(0,x);if(!m.length)return;gr(n,m,i,"raid"),n.wave++,n.nextRaid=n.time+t.interval,At(n,"raid",m[0],i,{count:m.length});return}if(l)return Af(n,s,d,a,u,r,t);if(n.time<e.nextScout||d.length<5||!u.length)return;const h=x=>Xe(r,x)+a.filter(m=>Xe(m,x)<7).length*4-(x.team==="blue"&&n.difficulty==="hard"?12:0),p=u.filter(x=>!s.some(m=>m.role==="scout"&&m.objective===x.id)).sort((x,m)=>h(x)-h(m))[0];if(!p)return;const _=d.sort((x,m)=>Xe(x,p)-Xe(m,p)).slice(0,n.difficulty==="hard"?4:3);gr(n,_,p,"scout"),e.nextScout=n.time+t.patrol}const Vt=[{id:1,map:"vale",difficulty:"easy",name:"The First Banner",brief:"Raise your banners over the vale. Split your company between two towers and send fresh troops to guard them.",objective:"Hold two towers together for 45 seconds or destroy the red keep.",bonus:"Win with no more than three troops lost."},{id:2,map:"ford",difficulty:"normal",name:"Stand at Ember Ford",brief:"Four waves cross the bridges. The first leaves at 0:45. Use the time to build a mill and train defenders near home.",objective:"Defend your keep for four minutes or destroy the red keep.",bonus:"Win with more than half your keep’s health."},{id:3,map:"frost",difficulty:"normal",name:"The Winter Crown",brief:"Spend spare gold at the Forge. Hold three towers at once to break the ward forever, then lead your army through the pass.",objective:"Break the ward and destroy the red keep.",bonus:"Win within six minutes."},{id:4,map:"orchard",difficulty:"normal",rival:"japan",name:"Sakura Watch",brief:"Japan guards the cherry groves of Crownwood Basin. Claim the castle and fortify its plots.",objective:"Hold the castle for 60 seconds or destroy the red keep.",bonus:"Win with at least one castle under your banner.",castles:1,duration:60},{id:5,map:"delta",difficulty:"hard",rival:"rome",name:"The Twin Standards",brief:"Rome holds the sunlit delta. Divide your forces between the two castles and guard the crossings.",objective:"Hold both castles for 45 seconds or destroy the red keep.",bonus:"Win with more than half your keep’s health.",castles:2,duration:45},{id:6,map:"highlands",difficulty:"hard",rival:"vikings",name:"Siege of Frostcrown",brief:"The Vikings guard three mountain castles. Capture any two together to break the final ward forever.",objective:"Control two castles at once, then destroy the red keep.",bonus:"Control all three castles when you win.",castles:2}],Aa=45,vr=240,Ms=[{time:45,z:0,kinds:["Guard","Guard","Ranger"]},{time:95,z:-12,kinds:["Guard","Ranger","Ranger","Knight"]},{time:145,z:12,kinds:["Guard","Guard","Ranger","Knight","Ranger","Cleric"]},{time:195,z:0,kinds:["Knight","Knight","Guard","Guard","Ranger","Ranger","Ranger","Cleric"]}];function Pf(n){n.mission={progress:0,wardBroken:!1},n.chapter===2&&(n.nextRaid=Ms[0].time),(n.chapter===3||n.chapter===6)&&(n.sites[1].warded=!0)}const Ra=n=>n.sites.filter(e=>e.kind==="Tower"&&e.team==="blue").length,bs=n=>n.sites.filter(e=>e.kind==="Fortress"&&e.team==="blue").length,zs=n=>({easy:"Easy",normal:"Medium",hard:"Hard"})[n.difficulty];function Ca(n){if(n.practice)return _f(n);if(n.chapter===1)return"Hold 2 towers · "+Math.min(2,Ra(n))+"/2 · "+Math.floor(n.mission.progress)+"/"+Aa+"s";if(n.chapter===2){const t=Math.max(0,Math.ceil(vr-n.time-1e-8));return"Defend · "+(Math.floor(t/60)+":"+String(t%60).padStart(2,"0"))+" left · Wave "+n.wave+"/"+Ms.length}if(n.chapter===3&&!n.mission.wardBroken)return"Break the ward · "+Ra(n)+"/3 towers";const e=Vt[n.chapter-1];if(e?.castles&&!n.mission.wardBroken){const t=bs(n)+"/"+e.castles;return e.duration?"Castles "+t+" · "+Math.floor(n.mission.progress)+"/"+e.duration+"s":"Break ward · "+t+" castles"}return"Destroy the red "+ze(n.ai,"Keep")}function Vc(n){return n.result!=="victory"?!1:n.chapter===1?n.stats.lost<=3:n.chapter===2||n.chapter===5?n.sites[0].hp>n.sites[0].maxHp/2:n.chapter===4?bs(n)>=1:n.chapter===6?bs(n)===3:n.chapter===3&&n.time<=360+1e-8}function If(n,e){const t=xs(n,"red"),i=Pd-t.length-n.ai.queue.length,r=t.filter(s=>s.role!=="reinforcement").slice(0,Math.max(0,e.kinds.length-i));for(let s=0;s<Math.min(i,e.kinds.length);s++){const a=Vi(n,14+Math.floor(s/4)*1.6,e.z+(s%4-1.5)*1.45),o=En(n,"red",e.kinds[s],a.x,a.z);At(n,"spawn",o),r.push(o)}for(const s of r)s.role="reinforcement";Or(n,r,-7,e.z),n.wave++,n.nextRaid=Ms[n.wave]?.time??vr,r.length&&At(n,"raid",r[0],n.sites[0],{count:r.length})}function Lf(n,e){const t=n.mission,i=Vt[n.chapter-1];if(i.duration){t.progress=bs(n)>=i.castles?t.progress+e:0,t.progress>=i.duration-1e-8&&(t.progress=i.duration);return}if(n.chapter===1)t.progress=Ra(n)>=2?t.progress+e:0,t.progress>=Aa-1e-8&&(t.progress=Aa);else if(n.chapter===2){Math.abs(n.time-vr)<1e-8&&(n.time=vr),t.progress=Math.min(vr,n.time),Ms[n.wave]&&n.time>=n.nextRaid-1e-8&&If(n,Ms[n.wave]);for(const r of n.units)r.role==="reinforcement"&&(!r.goal||r.x<-5)&&(r.role="raid",r.goal={x:n.sites[0].x,z:n.sites[0].z},r.path=null)}else if(!t.wardBroken&&(n.chapter===3?Ra(n)>=3:n.chapter===6&&bs(n)>=i.castles)){t.wardBroken=!0;const r=n.sites[1];r.warded=!1,At(n,"ward",r,r,{team:"blue"})}}function Df(n){const e=Vt[n.chapter-1]?.duration;return e?n.mission.progress>=e:n.chapter===1&&n.mission.progress>=Aa||n.chapter===2&&n.mission.progress>=vr}function Wd(n="vale",e="normal",t=null,i="vale",r="vale",s=Yo){const a=Vt.find(u=>u.id===t);a&&(n=a.map,e=a.difficulty,r=a.rival??r),Object.hasOwn(et,n)||(n="vale"),Object.hasOwn(el,e)||(e="normal");const o=et[n],l={map:n,civ:ms(i),difficulty:e,chapter:a?.id??null,fog:!a&&!!s,mission:null,time:0,next:1,gold:200,queue:[],power:0,rally:null,units:[],sites:[],result:null,events:[],shots:[],wave:0,nextRaid:el[e].first,stats:{kills:0,lost:0,earned:0,captures:0,trained:0},ai:{civ:ms(r),gold:200,queue:[],power:0,nextThink:1,nextScout:6,recruits:0}},c=["blue","red"];o.keeps.forEach(({x:u,z:d},h)=>En(l,c[h],"Keep",u,d));for(const{x:u,z:d}of o.towers)En(l,"neutral","Tower",u,d);for(const{x:u,z:d}of o.fortresses??[])En(l,"neutral","Fortress",u,d);return o.plots.forEach((u,d)=>u.forEach(({x:h,z:p})=>En(l,c[d],"Plot",h,p))),o.spawns.forEach(({x:u,z:d},h)=>{for(let p=0;p<6;p++){const _=En(l,c[h],p<3?"Guard":"Ranger",u+(p<3?2.5:.3)*(h?-1:1),d+(p%3-1)*1.7);Cd(l,_)}}),a&&Pf(l),Xd(l),l}function Xd(n){const e=n.sites.filter(t=>t.kind==="Fortress");et[n.map].estates.forEach((t,i)=>{const r=e[i];if(!n.sites.some(s=>s.fortId===r.id))for(const s of t)En(n,r.team,"Plot",s.x,s.z).fortId=r.id})}function Uf(n,e){for(const t of n.sites)t.left>0&&(t.left=Math.max(0,t.left-e))<=1e-9&&(t.left=t.total=0,At(n,"build",t));for(const t of["blue","red"]){const i=t==="blue",r=i?n:n.ai,s=e*ei(n,t);r.gold+=s,r.stats&&(r.stats.earned+=s),r.power=Math.max(0,r.power-e);const a=new Set;for(const o of[...r.queue]){const l=n.sites.find(_=>_.id===o.sourceId&&_.team===t&&fi(_)&&_.generation===o.generation)??n.sites[i?0:1];if(o.sourceId=l.id,o.generation=l.generation,a.has(l.id)||(a.add(l.id),(o.left-=e)>1e-9))continue;r.queue.splice(r.queue.indexOf(o),1);const c=i?1:-1,{x:u,z:d}=l.kind==="Keep"?et[n.map].spawns[i?0:1]:Vi(n,l.x+c*2.6,l.z),h=En(n,t,o.kind,u,d);r.stats&&r.stats.trained++;const p=i||n.duel?ys(r,l):[];p.length?p.forEach((_,x)=>Or(n,[h],_.x,_.z,null,"advance",x>0)):h.goal=Vi(n,u+2.1*c,d+(h.id%5-2)*1.2),At(n,"spawn",h)}}}function Nf(n,e,t){let i=0;for(const s of n.units)s.hp>0&&Xe(e,s)<wr(e)&&(i+=s.team==="blue"?1:-1);if(!i)return;e.capture=Xt(e.capture+Xt(i,-3,3)*t/(e.kind==="Fortress"?15:9),-1,1);let r=e.team;if(e.capture>=1-1e-9?(e.capture=1,r="blue"):e.capture<=-1+1e-9?(e.capture=-1,r="red"):(r==="blue"&&e.capture<=0||r==="red"&&e.capture>=0)&&(r="neutral"),e.team!==r){const s=e.team;if(e.team=r,e.kind==="Fortress")for(const a of n.sites)a.fortId===e.id&&(a.kind!=="Plot"&&qd(a),a.team=r);e.windup=e.target=null,e.cooldown=0,r!=="neutral"&&Yt(n,r).stats&&Yt(n,r).stats.captures++,At(n,"capture",e,e,{previous:s})}else if(r==="neutral"&&n.time>=(e.nextShot??0)){const s=n.units.find(o=>o.hp>0&&o.team===(i>0?"blue":"red")&&Xe(o,e)<wr(e)),a=.2;e.nextShot=n.time+2,n.shots.push({x:e.x,z:e.z,id:e.id,kind:e.kind,team:r,targetId:s.id,generation:0,left:a}),At(n,"shot",e,s,{duration:a,bonus:0})}}function yr(n,e,t,i){const r=tf(n,e,t),s=Xe(e,r);if(s<.3&&r.final||s<1e-7){t===e.goal&&r.final&&(e.goal=null,e.mode=e.holdOnArrival?"hold":"advance",e.holdOnArrival=!1);return}e.moving=!0,e.angle=Math.atan2(r.x-e.x,r.z-e.z);const a=Math.min(s,i*Ye[e.kind].speed);e.kind==="Knight"&&(e.ride=Math.min(Ha,(e.ride??0)+a),e.rideTime=n.time),e.x+=Math.sin(e.angle)*a,e.z+=Math.cos(e.angle)*a}const pi=n=>n&&n.hp>0&&!n.warded&&!Wt(n)&&n.kind!=="Plot",Pa=(n,e)=>sc(n)+(e.kind==="Keep"?2.8:Ye[e.kind].speed?0:1.48),nl=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z);function il(n,e,t){const i=Ls(n,e),r=Math.min(e.hp,hf(n,t,e,i));if(r){if(i&&(e.team==="blue"&&(n.stats.covered=(n.stats.covered??0)+1),At(n,"protect",i,e)),t.bonus&&t.team==="blue"&&Ye[e.kind].speed){const s=t.kind==="Knight"?"charges":"precision";n.stats[s]=(n.stats[s]??0)+1}t.bonus&&Ye[e.kind].speed&&At(n,t.kind==="Knight"?"charge":"precision",t,e,{bonus:t.bonus}),e.hp-=r,At(n,"hit",t,e,{damage:r}),!(e.hp>0)&&(At(n,"death",e),Ye[e.kind].speed?(e.team==="red"?n.stats.kills++:n.stats.lost++,n.duel&&n.ai.stats[e.team==="red"?"lost":"kills"]++):e.kind!=="Keep"&&qd(e))}}function qd(n){Object.assign(n,{kind:"Plot",rank:0,route:null,hp:1,maxHp:1,cooldown:0,windup:null,left:0,total:0,target:null}),n.generation++}function Ff(n,e,t){n.shots=n.shots.filter(i=>{if((i.left-=t)>1e-9)return!0;const r=e.get(i.targetId);return pi(r)&&(r.generation??0)===i.generation&&il(n,r,i),!1})}function kf(n,e,t){const{id:i,generation:r}=e.windup;e.windup=null;const s=t.get(i);if(!pi(s)||(s.generation??0)!==r||Xe(e,s)>Pa(e,s)+.55)return;const a=Ye[e.kind];if(a.heal){if(s.team!==e.team||s.hp>=s.maxHp||!Ye[s.kind].speed)return;e.cooldown=a.cooldown,Hd(n,e,s,ic(Yt(n,e.team)));return}if(s.team!==e.team)if(e.cooldown=a.cooldown,a.range>3){const o=nc(n,e);let l=0;e.kind==="Ranger"&&(e.aim=Ye[s.kind].speed?e.aimId===s.id?(e.aim??0)+1:1:0,e.aimId=s.id,e.aim===3&&(e.aim=0,l=df+(o==="Volley"?4:0)));const c=Math.max(.16,Xe(e,s)/20);n.shots.push({x:e.x,z:e.z,id:e.id,targetId:s.id,kind:e.kind,team:e.team,left:c,bonus:l,trait:o,rank:e.rank,generation:r}),At(n,"shot",e,s,{duration:c,bonus:l})}else if(e.kind==="Knight"){const l=!(s.kind==="Guard"&&s.mode==="hold")&&e.ride>=Ha&&n.time-e.rideTime<1.5?Dd:0;e.ride=0,il(n,s,l?{...e,bonus:l}:e)}else il(n,s,e)}function Of(n,e,t){const i=Ye[e.kind],r=i.speed>0&&e.mode!=="hold";if(e.focus){const c=t.get(e.focus);if(pi(c)&&e.team!==c.team&&_n(n,e.team,c))return c;e.focus=null}const s=t.get(e.target),a=r?8.25:sc(e);if(e.kind==="Ranger"&&(!pi(s)||e.aimId!==s.id||!e.aim)){let c,u=1/0;for(const d of n.units){if(d.team===e.team||d.hp<=0||!["Ranger","Cleric"].includes(d.kind))continue;const h=Xe(e,d);if(h>i.range)continue;const p=h+(Ls(n,d)?2:0)-(d.kind==="Cleric"?2:0);p<u&&(u=p,c=d)}if(c)return c}if(pi(s)&&s.team!==e.team&&Ye[s.kind].speed&&Xe(e,s)<=(r?a+1.8:a))return s;let o=null,l=a;for(const c of n.units){if(c.team===e.team||c.hp<=0)continue;const u=Xe(e,c);u<=l&&(o=c,l=u)}if(o||!i.speed)return o;if(pi(s)&&s.team!==e.team&&Xe(e,s)<=Pa(e,s)+(r?5:0))return s;l=1/0;for(const c of n.sites){if(!pi(c)||c.team===e.team)continue;const u=Xe(e,c);u<l&&u<=Pa(e,c)+(r?5:0)&&(o=c,l=u)}return o}function Bf(n,e,t,i){e.focus=null;const r=e.mode==="hold",s=Ye.Cleric.range,a=t.get(e.escort),o=ic(Yt(n,e.team));a?.hp||(e.escort=null);let l,c=1/0,u,d=1/0;for(const p of n.units){if(p.team!==e.team||p===e||p.hp<=0)continue;const _=Xe(e,p);if(p.kind!=="Cleric"&&p.target&&_<d&&(!e.company||e.company.includes(p.id))&&(u=p,d=_),p.hp>=p.maxHp||_>(r?s:9)||e.escort&&p!==a&&Xe(e,a)>s)continue;let x=p.hp;for(const f of n.units)f!==e&&f.hp>0&&f.kind==="Cleric"&&f.team===e.team&&f.windup?.id===p.id&&(x+=o);if(x>=p.maxHp)continue;const m=x/p.maxHp+(_>s?.3:0)-(p===a?.22:0);m<c&&(c=m,l=p)}if(e.target=l?.id??null,l){if(Xe(e,l)>s){r||yr(n,e,l,i);return}e.angle=nl(e,l),e.cooldown<=0&&(e.windup={id:l.id,generation:0,left:.23,duration:.23},At(n,"windup",e,l,{duration:.23}));return}if(r)return;const h=e.escort?a:u&&d<=10&&e.company?u:null;h?Xe(e,h)>(h.kind==="Guard"?2.7:3.8)?yr(n,e,h,i):e.angle=nl(e,h):e.goal&&yr(n,e,e.goal,i)}function zf(n,e,t,i){const r=Ye[e.kind];if(e.team==="neutral"||e.hp<=0||!r.damage&&!r.heal||e.left>0)return;if(e.kind==="Knight"&&e.ride&&n.time-e.rideTime>=1.5&&(e.ride=0),e.moving=!1,e.cooldown=Math.max(0,e.cooldown-i),e.windup){(e.windup.left-=i)<=1e-9&&kf(n,e,t);return}if(e.orders?.length){const o=t.get(e.captureId);(o?o.team===e.team:!e.goal||Xe(e,e.goal)<1.25)&&!pi(t.get(e.focus))&&(Object.assign(e,e.orders.shift()),e.path=null,e.target=null)}if(e.captureId){const o=t.get(e.captureId);!o||o.team===e.team?e.captureId=null:!e.goal&&Xe(e,o)>=wr(o)&&(e.goal=Vi(n,o.x,o.z))}if(e.mode==="move"&&e.goal)return yr(n,e,e.goal,i);if(r.heal)return Bf(n,e,t,i);const s=Of(n,e,t);if(e.target=s?.id??null,!s){e.goal&&yr(n,e,e.goal,i);return}if(Xe(e,s)>Pa(e,s)){r.speed&&e.mode!=="hold"&&yr(n,e,s,i);return}if(r.speed&&(e.angle=nl(e,s)),e.cooldown>0)return;const a=r.range>3?.23:.32;e.windup={id:s.id,generation:s.generation??0,left:a,duration:a},At(n,"windup",e,s,{duration:a})}function Hf(n){for(let e=0;e<n.units.length;e++){const t=n.units[e];for(let i=e+1;i<n.units.length;i++){const r=n.units[i];if(Math.abs(t.x-r.x)>1.25||Math.abs(t.z-r.z)>1.25)continue;const s=Xe(t,r),a=(t.kind==="Knight"||r.kind==="Knight"?1.22:1.04)-s;if(a<=0)continue;const o=(s?(t.x-r.x)/s:1)*a,l=(s?(t.z-r.z)/s:0)*a;let c=t.mode==="hold"?.08:r.mode==="hold"?.92:.5;if(et[n.map].bridges.length&&Math.min(Math.abs(t.x),Math.abs(r.x))<5.5&&t.team===r.team&&c===.5&&!t.target&&!r.target&&!t.windup&&!r.windup){if(t.moving!==r.moving)c=t.moving?.18:.82;else if(t.moving&&Math.cos(t.angle-r.angle)<-.65){const u=Math.min(.55,.06/a);t.x+=l*u,t.z-=o*u,r.x-=l*u,r.z+=o*u}}t.x+=o*c,t.z+=l*c,r.x-=o*(1-c),r.z-=l*(1-c)}Cd(n,t)}}function rl(n,e){if(n.result||!Number.isFinite(e)||e<=0)return;n.time+=e,Uf(n,e);for(const r of n.sites)Wt(r)&&Nf(n,r,e);n.chapter&&Lf(n,e),n.practice?xf(n):!n.duel&&n.time>=n.ai.nextThink&&Cf(n);const t=[...n.sites,...n.units],i=new Map(t.map(r=>[r.id,r]));Ff(n,i,e);for(const r of t)zf(n,r,i,e);n.units=n.units.filter(r=>r.hp>0),Hf(n),n.sites[0].hp?(!n.sites[1].hp||Df(n)||n.practice&&vf(n))&&(n.result="victory"):n.result="defeat"}function ns(n,e,t){const i="Invalid order";if(!Array.isArray(t)||t.length>7||n.result)return i;const[r,s,a,o,l,c,u]=t,d=Number.isSafeInteger,h=(p,_)=>Number.isFinite(p)&&Number.isFinite(_)&&Math.abs(p)<=et[n.map].width/2&&Math.abs(_)<=et[n.map].depth/2;switch(r){case"train":return typeof s!="string"||!(a==null||d(a))?i:zd(n,s,e,a);case"cancel":{const p=n.duel?Yt(n,e).queue.findIndex(_=>_.ticket===s):s;return ff(n,p,e)}case"build":return d(s)?ac(n,s,a,e):i;case"upgrade":return typeof s=="string"?Zo(n,s,e):i;case"improve":return d(s)?kd(n,e,s):i;case"heal":return h(s,a)?Gd(n,s,a,e):"Choose a point on the battlefield";case"rally":return!(s==null||d(s))||!(a==null||h(a.x,a.z))?i:pf(n,s,a&&{x:a.x,z:a.z},o===!0,e);case"order":{if(!Array.isArray(s)||s.length>32||!s.every(d)||!h(a,o)||!["hold","stop","advance","move"].includes(c))return i;if(l!=null&&n.duel){const p=[...n.units,...n.sites].find(_=>_.id===l);if(!p||!_n(n,e,p))return"Target out of sight"}return mf(n,s,a,o,l,c,u===!0,e)}default:return i}}const Wc=n=>n==="blue"?"red":n==="red"?"blue":n;function Xc(n){const e=structuredClone(n);for(const t of["civ","gold","queue","lastTicket","power","rally","route","upgrades","repairReady","stats"]){const i=e[t];e[t]=e.ai[t],e.ai[t]=i}[e.sites[0],e.sites[1]]=[e.sites[1],e.sites[0]];for(const t of[...e.units,...e.sites,...e.shots,...e.events])t.team=Wc(t.team),t.previous&&(t.previous=Wc(t.previous)),t.capture&&(t.capture*=-1);return n.result&&(e.result=n.result==="victory"?"defeat":"victory"),e}function Gf({map:n,host:e,guest:t,fog:i}){const r=Wd(n,"normal",null,e,t,i);return r.duel=!0,r.lastTicket=r.ai.lastTicket=0,r.ai.stats={...r.stats},r}function qc(n){let e=2166136261;const t=i=>{e=Math.imul(e^Math.round(i*100),16777619)};for(const i of[...n.units,...n.sites])t(i.id),t(i.hp),t(i.x),t(i.z),t(i.capture??0);for(const i of[n,n.ai])t(i.gold),t(i.power),t(i.queue.length);return e}function Vf(n,e,t,{end:i,waiting:r,warn:s}){const a=Gf(n),o=e?Xc(a):a;let l=0,c=!1,u=!1,d=!1,h=!1;const p=[];function _(){d||(d=!0,t.close())}function x(v){d||o.result||(_(),i(v))}function m(v,M){const E=ns(a,v,M);return E?v==="red"&&t.send(["rejected"]):t.send(["apply",v,M]),E}function f(){if(!h)return;const v=o.events;Object.assign(o,Xc(a)),o.events.unshift(...v),a.events.length=0;const M=o.events.length;for(const E of p)ns(o,"blue",E);o.events.length=M,h=!1}function y(v){if(d)return"Match ended";if(!e)return m("blue",v);if(f(),p.length>=64)return"Waiting for the host";const M=o.events.length,E=ns(o,"blue",v);if(o.events.length=M,E)return E;p.push(v),t.send(["input",v])}function g(v){if(d||a.result)return;const[M,E,w]=v;if(M==="leave")return x("won");if(M==="pause"&&typeof E=="boolean"){u=E,r(E);return}if(!e&&M==="input")return m("red",E);if(e&&M==="step"&&E===++l){if(rl(a,1/30),l%150===0&&w!==qc(a))return x("drift")}else if(e&&M==="apply"&&(E==="blue"||E==="red")){if(ns(a,E,w))return x("drift");E==="red"&&p.shift()}else if(e&&M==="rejected")p.shift(),s("Order expired · Try again");else return x("lost");h=!0}return t.listen(g,()=>{f(),x("lost")}),{game:o,guest:e,issue:y,sync:f,close:_,get running(){return!e&&!d&&!c&&!u},tick(){rl(a,1/30),l++,t.send(["step",l,l%150===0?qc(a):null])},pause(v){d||c===v||(c=v,t.send(["pause",v]))},resign(){t.send(["leave"]),x("resigned")}}}const lc="180",Wf=0,Kc=1,Xf=2,Kd=1,jd=2,Kn=3,ni=0,tn=1,Un=2,Mi=0,Mr=1,jc=2,$c=3,Yc=4,qf=5,Bi=100,Kf=101,jf=102,$f=103,Yf=104,Zf=200,Jf=201,Qf=202,ep=203,sl=204,al=205,tp=206,np=207,ip=208,rp=209,sp=210,ap=211,op=212,lp=213,cp=214,ol=0,ll=1,cl=2,Rr=3,ul=4,dl=5,hl=6,fl=7,Va=0,up=1,dp=2,bi=0,hp=1,fp=2,pp=3,mp=4,gp=5,_p=6,xp=7,Zc="attached",vp="detached",$d=300,Cr=301,Pr=302,pl=303,ml=304,Wa=306,Ir=1e3,_i=1001,Ia=1002,$t=1003,Yd=1004,is=1005,cn=1006,_a=1007,Zn=1008,On=1009,Zd=1010,Jd=1011,Ss=1012,cc=1013,$i=1014,Rn=1015,Ds=1016,uc=1017,dc=1018,Ts=1020,Qd=35902,eh=35899,th=1021,nh=1022,gn=1023,Es=1026,ws=1027,hc=1028,fc=1029,ih=1030,pc=1031,mc=1033,xa=33776,va=33777,ya=33778,Ma=33779,gl=35840,_l=35841,xl=35842,vl=35843,yl=36196,Ml=37492,bl=37496,Sl=37808,Tl=37809,El=37810,wl=37811,Al=37812,Rl=37813,Cl=37814,Pl=37815,Il=37816,Ll=37817,Dl=37818,Ul=37819,Nl=37820,Fl=37821,kl=36492,Ol=36494,Bl=36495,zl=36283,Hl=36284,Gl=36285,Vl=36286,As=2300,Rs=2301,no=2302,Jc=2400,Qc=2401,eu=2402,yp=2500,Mp=0,rh=1,Wl=2,bp=3200,Sp=3201,Xa=0,Tp=1,mi="",Ct="srgb",Zt="srgb-linear",La="linear",_t="srgb",Zi=7680,tu=519,Ep=512,wp=513,Ap=514,sh=515,Rp=516,Cp=517,Pp=518,Ip=519,Xl=35044,nu="300 es",Fn=2e3,Da=2001;class Br{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let iu=1234567;const as=Math.PI/180,Lr=180/Math.PI;function Cn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function gc(n,e){return(n%e+e)%e}function Lp(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Dp(n,e,t){return n!==e?(t-n)/(e-n):0}function os(n,e,t){return(1-t)*n+t*e}function Up(n,e,t,i){return os(n,e,1-Math.exp(-t*i))}function Np(n,e=1){return e-Math.abs(gc(n,e*2)-e)}function Fp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function kp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Op(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Bp(n,e){return n+Math.random()*(e-n)}function zp(n){return n*(.5-Math.random())}function Hp(n){n!==void 0&&(iu=n);let e=iu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gp(n){return n*as}function Vp(n){return n*Lr}function Wp(n){return(n&n-1)===0&&n!==0}function Xp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function qp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kp(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),h=a((e-i)/2),p=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ah={DEG2RAD:as,RAD2DEG:Lr,generateUUID:Cn,clamp:it,euclideanModulo:gc,mapLinear:Lp,inverseLerp:Dp,lerp:os,damp:Up,pingpong:Np,smoothstep:Fp,smootherstep:kp,randInt:Op,randFloat:Bp,randFloatSpread:zp,seededRandom:Hp,degToRad:Gp,radToDeg:Vp,isPowerOfTwo:Wp,ceilPowerOfTwo:Xp,floorPowerOfTwo:qp,setQuaternionFromProperEuler:Kp,normalize:ft,denormalize:wn};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ei{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const h=s[a+0],p=s[a+1],_=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(d!==x||l!==h||c!==p||u!==_){let m=1-o;const f=l*h+c*p+u*_+d*x,y=f>=0?1:-1,g=1-f*f;if(g>Number.EPSILON){const M=Math.sqrt(g),E=Math.atan2(M,f*y);m=Math.sin(m*E)/M,o=Math.sin(o*E)/M}const v=o*y;if(l=l*m+h*v,c=c*m+p*v,u=u*m+_*v,d=d*m+x*v,m===1-o){const M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],h=s[a+1],p=s[a+2],_=s[a+3];return e[t]=o*_+u*d+l*p-c*h,e[t+1]=l*_+u*h+c*d-o*p,e[t+2]=c*_+u*p+o*h-l*d,e[t+3]=u*_-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),h=l(i/2),p=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d-h*p*_;break;case"YXZ":this._x=h*u*d+c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d+h*p*_;break;case"ZXY":this._x=h*u*d-c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d-h*p*_;break;case"ZYX":this._x=h*u*d-c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d+h*p*_;break;case"YZX":this._x=h*u*d+c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d-h*p*_;break;case"XZY":this._x=h*u*d-c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d+h*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,i=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ru.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return io.copy(this).projectOnVector(e),this.sub(io)}reflect(e){return this.sub(io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new W,ru=new Ei;class Je{constructor(e,t,i,r,s,a,o,l,c){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],_=i[8],x=r[0],m=r[3],f=r[6],y=r[1],g=r[4],v=r[7],M=r[2],E=r[5],w=r[8];return s[0]=a*x+o*y+l*M,s[3]=a*m+o*g+l*E,s[6]=a*f+o*v+l*w,s[1]=c*x+u*y+d*M,s[4]=c*m+u*g+d*E,s[7]=c*f+u*v+d*w,s[2]=h*x+p*y+_*M,s[5]=h*m+p*g+_*E,s[8]=h*f+p*v+_*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,p=c*s-a*l,_=t*d+i*h+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ro.makeScale(e,t)),this}rotate(e){return this.premultiply(ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ro=new Je;function oh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Cs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jp(){const n=Cs("canvas");return n.style.display="block",n}const su={};function Ps(n){n in su||(su[n]=!0,console.warn(n))}function $p(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const au=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){const n={enabled:!0,workingColorSpace:Zt,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_t&&(r.r=ti(r.r),r.g=ti(r.g),r.b=ti(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mi?La:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zt]:{primaries:e,whitePoint:i,transfer:La,toXYZ:au,fromXYZ:ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:au,fromXYZ:ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),n}const ot=Yp();function ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ji;class Zp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ji===void 0&&(Ji=Cs("canvas")),Ji.width=e.width,Ji.height=e.height;const r=Ji.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ji}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Cs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ti(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ti(t[i]/255)*255):t[i]=ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jp=0;class _c{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(so(r[a].image)):s.push(so(r[a]))}else s=so(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function so(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qp=0;const ao=new W;class Pt extends Br{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,i=_i,r=_i,s=cn,a=Zn,o=gn,l=On,c=Pt.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Cn(),this.name="",this.source=new _c(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ir:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ir:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=$d;Pt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,r=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],_=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,v=(p+1)/2,M=(f+1)/2,E=(u+h)/4,w=(d+x)/4,R=(_+m)/4;return g>v&&g>M?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=E/i,s=w/i):v>M?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=E/r,s=R/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=R/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-_)*(m-_)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class em extends Br{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Pt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new _c(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Si extends em{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class lh extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tm extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ii{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(s,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hs.copy(i.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),Gs.subVectors(this.max,Xr),Qi.subVectors(e.a,Xr),er.subVectors(e.b,Xr),tr.subVectors(e.c,Xr),ri.subVectors(er,Qi),si.subVectors(tr,er),Ri.subVectors(Qi,tr);let t=[0,-ri.z,ri.y,0,-si.z,si.y,0,-Ri.z,Ri.y,ri.z,0,-ri.x,si.z,0,-si.x,Ri.z,0,-Ri.x,-ri.y,ri.x,0,-si.y,si.x,0,-Ri.y,Ri.x,0];return!oo(t,Qi,er,tr,Gs)||(t=[1,0,0,0,1,0,0,0,1],!oo(t,Qi,er,tr,Gs))?!1:(Vs.crossVectors(ri,si),t=[Vs.x,Vs.y,Vs.z],oo(t,Qi,er,tr,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hn=[new W,new W,new W,new W,new W,new W,new W,new W],Mn=new W,Hs=new ii,Qi=new W,er=new W,tr=new W,ri=new W,si=new W,Ri=new W,Xr=new W,Gs=new W,Vs=new W,Ci=new W;function oo(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ci.fromArray(n,s);const o=r.x*Math.abs(Ci.x)+r.y*Math.abs(Ci.y)+r.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),u=i.dot(Ci);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const nm=new ii,qr=new W,lo=new W;class Bn{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):nm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);const t=qr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(qr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(lo)),this.expandByPoint(qr.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Gn=new W,co=new W,Ws=new W,ai=new W,uo=new W,Xs=new W,ho=new W;class qa{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){co.copy(e).add(t).multiplyScalar(.5),Ws.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(co);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ws),o=ai.dot(this.direction),l=-ai.dot(Ws),c=ai.lengthSq(),u=Math.abs(1-a*a);let d,h,p,_;if(u>0)if(d=a*l-o,h=a*o-l,_=s*u,d>=0)if(h>=-_)if(h<=_){const x=1/u;d*=x,h*=x,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(co).addScaledVector(Ws,h),p}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);const i=Gn.dot(this.direction),r=Gn.dot(Gn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,i,r,s){uo.subVectors(t,e),Xs.subVectors(i,e),ho.crossVectors(uo,Xs);let a=this.direction.dot(ho),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,e);const l=o*this.direction.dot(Xs.crossVectors(ai,Xs));if(l<0)return null;const c=o*this.direction.dot(uo.cross(ai));if(c<0||l+c>a)return null;const u=-o*ai.dot(ho);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,i,r,s,a,o,l,c,u,d,h,p,_,x,m){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,d,h,p,_,x,m)}set(e,t,i,r,s,a,o,l,c,u,d,h,p,_,x,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=_,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),s=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,p=a*d,_=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,p=l*d,_=c*u,x=c*d;t[0]=h+x*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,p=l*d,_=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,p=a*d,_=o*u,x=o*d;t[0]=l*u,t[4]=_*c-p,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=_*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+_,t[10]=h-x*d}else if(e.order==="XZY"){const h=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=p*d-_,t[2]=_*d-p,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(im,e,rm)}lookAt(e,t,i){const r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),oi.crossVectors(i,sn),oi.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),oi.crossVectors(i,sn)),oi.normalize(),qs.crossVectors(sn,oi),r[0]=oi.x,r[4]=qs.x,r[8]=sn.x,r[1]=oi.y,r[5]=qs.y,r[9]=sn.y,r[2]=oi.z,r[6]=qs.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],_=i[2],x=i[6],m=i[10],f=i[14],y=i[3],g=i[7],v=i[11],M=i[15],E=r[0],w=r[4],R=r[8],S=r[12],b=r[1],L=r[5],F=r[9],U=r[13],V=r[2],B=r[6],H=r[10],ee=r[14],Y=r[3],te=r[7],ue=r[11],ye=r[15];return s[0]=a*E+o*b+l*V+c*Y,s[4]=a*w+o*L+l*B+c*te,s[8]=a*R+o*F+l*H+c*ue,s[12]=a*S+o*U+l*ee+c*ye,s[1]=u*E+d*b+h*V+p*Y,s[5]=u*w+d*L+h*B+p*te,s[9]=u*R+d*F+h*H+p*ue,s[13]=u*S+d*U+h*ee+p*ye,s[2]=_*E+x*b+m*V+f*Y,s[6]=_*w+x*L+m*B+f*te,s[10]=_*R+x*F+m*H+f*ue,s[14]=_*S+x*U+m*ee+f*ye,s[3]=y*E+g*b+v*V+M*Y,s[7]=y*w+g*L+v*B+M*te,s[11]=y*R+g*F+v*H+M*ue,s[15]=y*S+g*U+v*ee+M*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],_=e[3],x=e[7],m=e[11],f=e[15];return _*(+s*l*d-r*c*d-s*o*h+i*c*h+r*o*p-i*l*p)+x*(+t*l*p-t*c*h+s*a*h-r*a*p+r*c*u-s*l*u)+m*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*u-i*c*u)+f*(-r*o*u-t*l*d+t*o*h+r*a*d-i*a*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],_=e[12],x=e[13],m=e[14],f=e[15],y=d*m*c-x*h*c+x*l*p-o*m*p-d*l*f+o*h*f,g=_*h*c-u*m*c-_*l*p+a*m*p+u*l*f-a*h*f,v=u*x*c-_*d*c+_*o*p-a*x*p-u*o*f+a*d*f,M=_*d*l-u*x*l-_*o*h+a*x*h+u*o*m-a*d*m,E=t*y+i*g+r*v+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=y*w,e[1]=(x*h*s-d*m*s-x*r*p+i*m*p+d*r*f-i*h*f)*w,e[2]=(o*m*s-x*l*s+x*r*c-i*m*c-o*r*f+i*l*f)*w,e[3]=(d*l*s-o*h*s-d*r*c+i*h*c+o*r*p-i*l*p)*w,e[4]=g*w,e[5]=(u*m*s-_*h*s+_*r*p-t*m*p-u*r*f+t*h*f)*w,e[6]=(_*l*s-a*m*s-_*r*c+t*m*c+a*r*f-t*l*f)*w,e[7]=(a*h*s-u*l*s+u*r*c-t*h*c-a*r*p+t*l*p)*w,e[8]=v*w,e[9]=(_*d*s-u*x*s-_*i*p+t*x*p+u*i*f-t*d*f)*w,e[10]=(a*x*s-_*o*s+_*i*c-t*x*c-a*i*f+t*o*f)*w,e[11]=(u*o*s-a*d*s-u*i*c+t*d*c+a*i*p-t*o*p)*w,e[12]=M*w,e[13]=(u*x*r-_*d*r+_*i*h-t*x*h-u*i*m+t*d*m)*w,e[14]=(_*o*r-a*x*r-_*i*l+t*x*l+a*i*m-t*o*m)*w,e[15]=(a*d*r-u*o*r+u*i*l-t*d*l-a*i*h+t*o*h)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,p=s*u,_=s*d,x=a*u,m=a*d,f=o*d,y=l*c,g=l*u,v=l*d,M=i.x,E=i.y,w=i.z;return r[0]=(1-(x+f))*M,r[1]=(p+v)*M,r[2]=(_-g)*M,r[3]=0,r[4]=(p-v)*E,r[5]=(1-(h+f))*E,r[6]=(m+y)*E,r[7]=0,r[8]=(_+g)*w,r[9]=(m-y)*w,r[10]=(1-(h+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=nr.set(r[0],r[1],r[2]).length();const a=nr.set(r[4],r[5],r[6]).length(),o=nr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],bn.copy(this);const c=1/s,u=1/a,d=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,t.setFromRotationMatrix(bn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Fn,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let _,x;if(l)_=s/(a-s),x=a*s/(a-s);else if(o===Fn)_=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Da)_=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Fn,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let _,x;if(l)_=1/(a-s),x=a/(a-s);else if(o===Fn)_=-2/(a-s),x=-(a+s)/(a-s);else if(o===Da)_=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const nr=new W,bn=new tt,im=new W(0,0,0),rm=new W(1,1,1),oi=new W,qs=new W,sn=new W,lu=new tt,cu=new Ei;class vn{constructor(e=0,t=0,i=0,r=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cu.setFromEuler(this),this.setFromQuaternion(cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sm=0;const uu=new W,ir=new Ei,Vn=new tt,Ks=new W,Kr=new W,am=new W,om=new Ei,du=new W(1,0,0),hu=new W(0,1,0),fu=new W(0,0,1),pu={type:"added"},lm={type:"removed"},rr={type:"childadded",child:null},fo={type:"childremoved",child:null};class yt extends Br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new W,t=new vn,i=new Ei,r=new W(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tt},normalMatrix:{value:new Je}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(du,e)}rotateY(e){return this.rotateOnAxis(hu,e)}rotateZ(e){return this.rotateOnAxis(fu,e)}translateOnAxis(e,t){return uu.copy(e).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(du,e)}translateY(e){return this.translateOnAxis(hu,e)}translateZ(e){return this.translateOnAxis(fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ks.copy(e):Ks.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Kr,Ks,this.up):Vn.lookAt(Ks,Kr,this.up),this.quaternion.setFromRotationMatrix(Vn),r&&(Vn.extractRotation(r.matrixWorld),ir.setFromRotationMatrix(Vn),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pu),rr.child=e,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lm),fo.child=e,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pu),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}yt.DEFAULT_UP=new W(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new W,Wn=new W,po=new W,Xn=new W,sr=new W,ar=new W,mu=new W,mo=new W,go=new W,_o=new W,xo=new dt,vo=new dt,yo=new dt;class An{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Sn.subVectors(e,t),r.cross(Sn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Sn.subVectors(r,t),Wn.subVectors(i,t),po.subVectors(e,t);const a=Sn.dot(Sn),o=Sn.dot(Wn),l=Sn.dot(po),c=Wn.dot(Wn),u=Wn.dot(po),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(c*l-o*u)*h,_=(a*u-o*l)*h;return s.set(1-p-_,_,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return xo.setScalar(0),vo.setScalar(0),yo.setScalar(0),xo.fromBufferAttribute(e,t),vo.fromBufferAttribute(e,i),yo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xo,s.x),a.addScaledVector(vo,s.y),a.addScaledVector(yo,s.z),a}static isFrontFacing(e,t,i,r){return Sn.subVectors(i,t),Wn.subVectors(e,t),Sn.cross(Wn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Sn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return An.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return An.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return An.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return An.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return An.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;sr.subVectors(r,i),ar.subVectors(s,i),mo.subVectors(e,i);const l=sr.dot(mo),c=ar.dot(mo);if(l<=0&&c<=0)return t.copy(i);go.subVectors(e,r);const u=sr.dot(go),d=ar.dot(go);if(u>=0&&d<=u)return t.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(sr,a);_o.subVectors(e,s);const p=sr.dot(_o),_=ar.dot(_o);if(_>=0&&p<=_)return t.copy(s);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(ar,o);const m=u*_-p*d;if(m<=0&&d-u>=0&&p-_>=0)return mu.subVectors(s,r),o=(d-u)/(d-u+(p-_)),t.copy(r).addScaledVector(mu,o);const f=1/(m+x+h);return a=x*f,o=h*f,t.copy(i).addScaledVector(sr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},js={h:0,s:0,l:0};function Mo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=gc(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Mo(a,s,e+1/3),this.g=Mo(a,s,e),this.b=Mo(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const i=uh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ot.workingToColorSpace(Ht.copy(this),e),Math.round(it(Ht.r*255,0,255))*65536+Math.round(it(Ht.g*255,0,255))*256+Math.round(it(Ht.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Ht.copy(this),t);const i=Ht.r,r=Ht.g,s=Ht.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Ct){ot.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,r=Ht.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(js);const i=os(li.h,js.h,t),r=os(li.s,js.s,t),s=os(li.l,js.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Ge;Ge.NAMES=uh;let cm=0;class xn extends Br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=Mr,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=al,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(i.blending=this.blending),this.side!==ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sl&&(i.blendSrc=this.blendSrc),this.blendDst!==al&&(i.blendDst=this.blendDst),this.blendEquation!==Bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class kn extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new W,$s=new Ze;let um=0;class It{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xl,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xl&&(e.usage=this.usage),e}}class dm extends It{constructor(e,t,i){super(new Uint8Array(e),t,i)}}class dh extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class hh extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}}let hm=0;const hn=new tt,bo=new yt,or=new W,an=new ii,jr=new ii,Ut=new W;class Jt extends Br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(oh(e)?hh:dh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,i){return hn.makeTranslation(e,t,i),this.applyMatrix4(hn),this}scale(e,t,i){return hn.makeScale(e,t,i),this.applyMatrix4(hn),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(an.min,jr.min),an.expandByPoint(Ut),Ut.addVectors(an.max,jr.max),an.expandByPoint(Ut)):(an.expandByPoint(jr.min),an.expandByPoint(jr.max))}an.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ut));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ut.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(e,c),Ut.add(or)),r=Math.max(r,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new W,l[R]=new W;const c=new W,u=new W,d=new W,h=new Ze,p=new Ze,_=new Ze,x=new W,m=new W;function f(R,S,b){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,b),h.fromBufferAttribute(s,R),p.fromBufferAttribute(s,S),_.fromBufferAttribute(s,b),u.sub(c),d.sub(c),p.sub(h),_.sub(h);const L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(L),o[R].add(x),o[S].add(x),o[b].add(x),l[R].add(m),l[S].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,S=y.length;R<S;++R){const b=y[R],L=b.start,F=b.count;for(let U=L,V=L+F;U<V;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const g=new W,v=new W,M=new W,E=new W;function w(R){M.fromBufferAttribute(r,R),E.copy(M);const S=o[R];g.copy(S),g.sub(M.multiplyScalar(M.dot(S))).normalize(),v.crossVectors(E,S);const L=v.dot(l[R])<0?-1:1;a.setXYZW(R,g.x,g.y,g.z,L)}for(let R=0,S=y.length;R<S;++R){const b=y[R],L=b.start,F=b.count;for(let U=L,V=L+F;U<V;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new W,s=new W,a=new W,o=new W,l=new W,c=new W,u=new W,d=new W;if(e)for(let h=0,p=e.count;h<p;h+=3){const _=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let p=0,_=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let f=0;f<u;f++)h[_++]=c[p++]}return new It(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gu=new tt,Pi=new qa,Ys=new Bn,_u=new W,Zs=new W,Js=new W,Qs=new W,So=new W,ea=new W,xu=new W,ta=new W;class wt extends yt{constructor(e=new Jt,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ea.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(So.fromBufferAttribute(d,e),a?ea.addScaledVector(So,u):ea.addScaledVector(So.sub(t),u))}t.add(ea)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(s),Pi.copy(e.ray).recast(e.near),!(Ys.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Ys,_u)===null||Pi.origin.distanceToSquared(_u)>(e.far-e.near)**2))&&(gu.copy(s).invert(),Pi.copy(e.ray).applyMatrix4(gu),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const m=h[_],f=a[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,M=g;v<M;v+=3){const E=o.getX(v),w=o.getX(v+1),R=o.getX(v+2);r=na(this,f,e,i,c,u,d,E,w,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=_,f=x;m<f;m+=3){const y=o.getX(m),g=o.getX(m+1),v=o.getX(m+2);r=na(this,a,e,i,c,u,d,y,g,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const m=h[_],f=a[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,M=g;v<M;v+=3){const E=v,w=v+1,R=v+2;r=na(this,f,e,i,c,u,d,E,w,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=_,f=x;m<f;m+=3){const y=m,g=m+1,v=m+2;r=na(this,a,e,i,c,u,d,y,g,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function fm(n,e,t,i,r,s,a,o){let l;if(e.side===tn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ni,o),l===null)return null;ta.copy(o),ta.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ta);return c<t.near||c>t.far?null:{distance:c,point:ta.clone(),object:n}}function na(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Zs),n.getVertexPosition(l,Js),n.getVertexPosition(c,Qs);const u=fm(n,e,t,i,Zs,Js,Qs,xu);if(u){const d=new W;An.getBarycoord(xu,Zs,Js,Qs,d),r&&(u.uv=An.getInterpolatedAttribute(r,o,l,c,d,new Ze)),s&&(u.uv1=An.getInterpolatedAttribute(s,o,l,c,d,new Ze)),a&&(u.normal=An.getInterpolatedAttribute(a,o,l,c,d,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new W,materialIndex:0};An.getNormal(Zs,Js,Qs,h.normal),u.face=h,u.barycoord=d}return u}class Us extends Jt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,p=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(d,2));function _(x,m,f,y,g,v,M,E,w,R,S){const b=v/w,L=M/R,F=v/2,U=M/2,V=E/2,B=w+1,H=R+1;let ee=0,Y=0;const te=new W;for(let ue=0;ue<H;ue++){const ye=ue*L-U;for(let Ae=0;Ae<B;Ae++){const k=Ae*b-F;te[x]=k*y,te[m]=ye*g,te[f]=V,c.push(te.x,te.y,te.z),te[x]=0,te[m]=0,te[f]=E>0?1:-1,u.push(te.x,te.y,te.z),d.push(Ae/w),d.push(1-ue/R),ee+=1}}for(let ue=0;ue<R;ue++)for(let ye=0;ye<w;ye++){const Ae=h+ye+B*ue,k=h+ye+B*(ue+1),se=h+(ye+1)+B*(ue+1),he=h+(ye+1)+B*ue;l.push(Ae,k,he),l.push(k,se,he),Y+=6}o.addGroup(p,Y,S),p+=Y,h+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Us(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Dr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function jt(n){const e={};for(let t=0;t<n.length;t++){const i=Dr(n[t]);for(const r in i)e[r]=i[r]}return e}function pm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const mm={clone:Dr,merge:jt};var gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ph extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new W,vu=new Ze,yu=new Ze;class en extends ph{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(as*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(as*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,vu,yu),t.subVectors(yu,vu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(as*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const lr=-90,cr=1;class xm extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new en(lr,cr,e,t);r.layers=this.layers,this.add(r);const s=new en(lr,cr,e,t);s.layers=this.layers,this.add(s);const a=new en(lr,cr,e,t);a.layers=this.layers,this.add(a);const o=new en(lr,cr,e,t);o.layers=this.layers,this.add(o);const l=new en(lr,cr,e,t);l.layers=this.layers,this.add(l);const c=new en(lr,cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class mh extends Pt{constructor(e=[],t=Cr,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vm extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new mh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Us(5,5,5),s=new Ti({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Mi});s.uniforms.tEquirect.value=t;const a=new wt(r,s),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=cn),new xm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Jn extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ym={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class gh extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Mm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kt=new W;class xc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Mu=new W,bu=new dt,Su=new dt,bm=new W,Tu=new tt,ia=new W,Eo=new Bn,Eu=new tt,wo=new qa;class Sm extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zc,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ia),this.boundingBox.expandByPoint(ia)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ia),this.boundingSphere.expandByPoint(ia)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(r),e.ray.intersectsSphere(Eo)!==!1&&(Eu.copy(r).invert(),wo.copy(e.ray).applyMatrix4(Eu),!(this.boundingBox!==null&&wo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;bu.fromBufferAttribute(r.attributes.skinIndex,e),Su.fromBufferAttribute(r.attributes.skinWeight,e),Mu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=Su.getComponent(s);if(a!==0){const o=bu.getComponent(s);Tu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(bm.copy(Mu).applyMatrix4(Tu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class _h extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class xh extends Pt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=$t,u=$t,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wu=new tt,Tm=new tt;class vc{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new tt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:Tm;wu.multiplyMatrices(o,t[s]),wu.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new vc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new xh(t,e,e,gn,Rn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new _h),this.bones.push(a),this.boneInverses.push(new tt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const a=t[r];e.bones.push(a.uuid);const o=i[r];e.boneInverses.push(o.toArray())}return e}}class Ua extends It{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ur=new tt,Au=new tt,ra=[],Ru=new ii,Em=new tt,$r=new wt,Yr=new Bn;class vh extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Em)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),Ru.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Ru)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),Yr.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(i),e.ray.intersectsSphere(Yr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ur),Au.multiplyMatrices(i,ur),$r.matrixWorld=Au,$r.raycast(e,ra);for(let a=0,o=ra.length;a<o;a++){const l=ra[a];l.instanceId=s,l.object=this,t.push(l)}ra.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new xh(new Float32Array(r*this.count),r,this.count,hc,Rn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ao=new W,wm=new W,Am=new Je;class ki{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ao.subVectors(i,t).cross(wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ao),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Am.getNormalMatrix(e),r=this.coplanarPoint(Ao).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new Bn,Rm=new Ze(.5,.5),sa=new W;class yc{constructor(e=new ki,t=new ki,i=new ki,r=new ki,s=new ki,a=new ki){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],p=s[7],_=s[8],x=s[9],m=s[10],f=s[11],y=s[12],g=s[13],v=s[14],M=s[15];if(r[0].setComponents(c-a,p-u,f-_,M-y).normalize(),r[1].setComponents(c+a,p+u,f+_,M+y).normalize(),r[2].setComponents(c+o,p+d,f+x,M+g).normalize(),r[3].setComponents(c-o,p-d,f-x,M-g).normalize(),i)r[4].setComponents(l,h,m,v).normalize(),r[5].setComponents(c-l,p-h,f-m,M-v).normalize();else if(r[4].setComponents(c-l,p-h,f-m,M-v).normalize(),t===Fn)r[5].setComponents(c+l,p+h,f+m,M+v).normalize();else if(t===Da)r[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);const t=Rm.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(sa.x=r.normal.x>0?e.max.x:e.min.x,sa.y=r.normal.y>0?e.max.y:e.min.y,sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yh extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Na=new W,Fa=new W,Cu=new tt,Zr=new qa,aa=new Bn,Ro=new W,Pu=new W;class Mc extends yt{constructor(e=new Jt,t=new yh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Na.fromBufferAttribute(t,r-1),Fa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Na.distanceTo(Fa);e.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(r),aa.radius+=s,e.ray.intersectsSphere(aa)===!1)return;Cu.copy(r).invert(),Zr.copy(e.ray).applyMatrix4(Cu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let x=p,m=_-1;x<m;x+=c){const f=u.getX(x),y=u.getX(x+1),g=oa(this,e,Zr,l,f,y,x);g&&t.push(g)}if(this.isLineLoop){const x=u.getX(_-1),m=u.getX(p),f=oa(this,e,Zr,l,x,m,_-1);f&&t.push(f)}}else{const p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=p,m=_-1;x<m;x+=c){const f=oa(this,e,Zr,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){const x=oa(this,e,Zr,l,_-1,p,_-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function oa(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Na.fromBufferAttribute(o,r),Fa.fromBufferAttribute(o,s),t.distanceSqToSegment(Na,Fa,Ro,Pu)>i)return;Ro.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ro);if(!(c<e.near||c>e.far))return{distance:c,point:Pu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Iu=new W,Lu=new W;class Cm extends Mc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Iu.fromBufferAttribute(t,r),Lu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Iu.distanceTo(Lu);e.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Pm extends Mc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Mh extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Du=new tt,ql=new qa,la=new Bn,ca=new W;class Im extends yt{constructor(e=new Jt,t=new Mh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(r),la.radius+=s,e.ray.intersectsSphere(la)===!1)return;Du.copy(r).invert(),ql.copy(e.ray).applyMatrix4(Du);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=h,x=p;_<x;_++){const m=c.getX(_);ca.fromBufferAttribute(d,m),Uu(ca,m,l,r,e,t,this)}}else{const h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=h,x=p;_<x;_++)ca.fromBufferAttribute(d,_),Uu(ca,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Uu(n,e,t,i,r,s,a){const o=ql.distanceSqToPoint(n);if(o<t){const l=new W;ql.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Nu extends Pt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bh extends Pt{constructor(e,t,i=$i,r,s,a,o=$t,l=$t,c,u=Es,d=1){if(u!==Es&&u!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _c(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Sh extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bc extends Jt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],p=[];let _=0;const x=[],m=i/2;let f=0;y(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new kt(d,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(p,2));function y(){const v=new W,M=new W;let E=0;const w=(t-e)/i;for(let R=0;R<=s;R++){const S=[],b=R/s,L=b*(t-e)+e;for(let F=0;F<=r;F++){const U=F/r,V=U*l+o,B=Math.sin(V),H=Math.cos(V);M.x=L*B,M.y=-b*i+m,M.z=L*H,d.push(M.x,M.y,M.z),v.set(B,w,H).normalize(),h.push(v.x,v.y,v.z),p.push(U,1-b),S.push(_++)}x.push(S)}for(let R=0;R<r;R++)for(let S=0;S<s;S++){const b=x[S][R],L=x[S+1][R],F=x[S+1][R+1],U=x[S][R+1];(e>0||S!==0)&&(u.push(b,L,U),E+=3),(t>0||S!==s-1)&&(u.push(L,F,U),E+=3)}c.addGroup(f,E,0),f+=E}function g(v){const M=_,E=new Ze,w=new W;let R=0;const S=v===!0?e:t,b=v===!0?1:-1;for(let F=1;F<=r;F++)d.push(0,m*b,0),h.push(0,b,0),p.push(.5,.5),_++;const L=_;for(let F=0;F<=r;F++){const V=F/r*l+o,B=Math.cos(V),H=Math.sin(V);w.x=S*H,w.y=m*b,w.z=S*B,d.push(w.x,w.y,w.z),h.push(0,b,0),E.x=B*.5+.5,E.y=H*.5*b+.5,p.push(E.x,E.y),_++}for(let F=0;F<r;F++){const U=M+F,V=L+F;v===!0?u.push(V,V+1,U):u.push(V+1,V,U),R+=3}c.addGroup(f,R,v===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sc extends bc{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Sc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tc extends Jt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(s.slice(),3)),this.setAttribute("uv",new kt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const g=new W,v=new W,M=new W;for(let E=0;E<t.length;E+=3)p(t[E+0],g),p(t[E+1],v),p(t[E+2],M),l(g,v,M,y)}function l(y,g,v,M){const E=M+1,w=[];for(let R=0;R<=E;R++){w[R]=[];const S=y.clone().lerp(v,R/E),b=g.clone().lerp(v,R/E),L=E-R;for(let F=0;F<=L;F++)F===0&&R===E?w[R][F]=S:w[R][F]=S.clone().lerp(b,F/L)}for(let R=0;R<E;R++)for(let S=0;S<2*(E-R)-1;S++){const b=Math.floor(S/2);S%2===0?(h(w[R][b+1]),h(w[R+1][b]),h(w[R][b])):(h(w[R][b+1]),h(w[R+1][b+1]),h(w[R+1][b]))}}function c(y){const g=new W;for(let v=0;v<s.length;v+=3)g.x=s[v+0],g.y=s[v+1],g.z=s[v+2],g.normalize().multiplyScalar(y),s[v+0]=g.x,s[v+1]=g.y,s[v+2]=g.z}function u(){const y=new W;for(let g=0;g<s.length;g+=3){y.x=s[g+0],y.y=s[g+1],y.z=s[g+2];const v=m(y)/2/Math.PI+.5,M=f(y)/Math.PI+.5;a.push(v,1-M)}_(),d()}function d(){for(let y=0;y<a.length;y+=6){const g=a[y+0],v=a[y+2],M=a[y+4],E=Math.max(g,v,M),w=Math.min(g,v,M);E>.9&&w<.1&&(g<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),M<.2&&(a[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function p(y,g){const v=y*3;g.x=e[v+0],g.y=e[v+1],g.z=e[v+2]}function _(){const y=new W,g=new W,v=new W,M=new W,E=new Ze,w=new Ze,R=new Ze;for(let S=0,b=0;S<s.length;S+=9,b+=6){y.set(s[S+0],s[S+1],s[S+2]),g.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),E.set(a[b+0],a[b+1]),w.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),M.copy(y).add(g).add(v).divideScalar(3);const L=m(M);x(E,b+0,y,L),x(w,b+2,g,L),x(R,b+4,v,L)}}function x(y,g,v,M){M<0&&y.x===1&&(a[g]=y.x-1),v.x===0&&v.z===0&&(a[g]=M/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tc(e.vertices,e.indices,e.radius,e.details)}}class Ec extends Tc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ec(e.radius,e.detail)}}class xi extends Jt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=t/l,p=[],_=[],x=[],m=[];for(let f=0;f<u;f++){const y=f*h-a;for(let g=0;g<c;g++){const v=g*d-s;_.push(v,-y,0),x.push(0,0,1),m.push(g/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const g=y+c*f,v=y+c*(f+1),M=y+1+c*(f+1),E=y+1+c*f;p.push(g,v,E),p.push(v,M,E)}this.setIndex(p),this.setAttribute("position",new kt(_,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.width,e.height,e.widthSegments,e.heightSegments)}}class wc extends Jt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/r,p=new W,_=new Ze;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){const f=s+m/i*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,u.push(_.x,_.y)}d+=h}for(let x=0;x<r;x++){const m=x*(i+1);for(let f=0;f<i;f++){const y=f+m,g=y,v=y+i+1,M=y+i+2,E=y+1;o.push(g,v,E),o.push(v,M,E)}}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ac extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zn extends Ac{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lm extends xn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fu extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dm extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Um extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ua(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Nm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fm(n){function e(r,s){return n[r]-n[s]}const t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function ku(n,e,t){const i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){const o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=n[o+l]}return r}function Th(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}class Ns{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class km extends Ns{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(e,t,i){const r=this.parameterPositions;let s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:s=e,o=2*t-i;break;case eu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:a=e,l=2*i-t;break;case eu:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,_=(i-t)/(r-t),x=_*_,m=x*_,f=-h*m+2*h*x-h*_,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*_+1,g=(-1-p)*m+(1.5+p)*x+.5*_,v=p*m-p*x;for(let M=0;M!==o;++M)s[M]=f*a[u+M]+y*a[c+M]+g*a[l+M]+v*a[d+M];return s}}class Om extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}}class Bm extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Pn{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Om(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new km(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case Rs:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Rs;case this.InterpolantFactoryMethodSmooth:return no}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){const i=this.times,r=i.length;let s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Nm(r))for(let o=0,l=r.length;o!==l;++o){const c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===no,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{const d=o*i,h=d-i,p=d+i;for(let _=0;_!==i;++_){const x=t[d+_];if(x!==t[h+_]||x!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*i,h=a*i;for(let p=0;p!==i;++p)t[h+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Rs;class zr extends Pn{constructor(e,t,i){super(e,t,i)}}zr.prototype.ValueTypeName="bool";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=As;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;class Eh extends Pn{constructor(e,t,i,r){super(e,t,i,r)}}Eh.prototype.ValueTypeName="color";class Ur extends Pn{constructor(e,t,i,r){super(e,t,i,r)}}Ur.prototype.ValueTypeName="number";class zm extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Ei.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Nr extends Pn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new zm(this.times,this.values,this.getValueSize(),e)}}Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Hr extends Pn{constructor(e,t,i){super(e,t,i)}}Hr.prototype.ValueTypeName="string";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=As;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;class Fr extends Pn{constructor(e,t,i,r){super(e,t,i,r)}}Fr.prototype.ValueTypeName="vector";class Hm{constructor(e="",t=-1,i=[],r=yp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Vm(i[a]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(Pn.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const u=Fm(l);l=ku(l,1,u),c=ku(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Ur(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(s);if(u&&u.length>1){const d=u[1];let h=r[d];h||(r[d]=h=[]),h.push(c)}}const a=[];for(const o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(d,h,p,_,x){if(p.length!==0){const m=[],f=[];Th(p,m,f,_),m.length!==0&&x.push(new d(h,m,f))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const p={};let _;for(_=0;_<h.length;_++)if(h[_].morphTargets)for(let x=0;x<h[_].morphTargets.length;x++)p[h[_].morphTargets[x]]=-1;for(const x in p){const m=[],f=[];for(let y=0;y!==h[_].morphTargets.length;++y){const g=h[_];m.push(g.time),f.push(g.morphTarget===x?1:0)}r.push(new Ur(".morphTargetInfluence["+x+"]",m,f))}l=p.length*a}else{const p=".bones["+t[d].name+"]";i(Fr,p+".position",h,"pos",r),i(Nr,p+".quaternion",h,"rot",r),i(Fr,p+".scale",h,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,r=e.length;i!==r;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Gm(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ur;case"vector":case"vector2":case"vector3":case"vector4":return Fr;case"color":return Eh;case"quaternion":return Nr;case"bool":case"boolean":return zr;case"string":return Hr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Vm(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Gm(n.type);if(n.times===void 0){const t=[],i=[];Th(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const Qn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Wm{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Xm=new Wm;class Gr{constructor(e){this.manager=e!==void 0?e:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";const qn={};class qm extends Error{constructor(e,t){super(e),this.response=t}}class wh extends Gr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Qn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(qn[e]!==void 0){qn[e].push({onLoad:t,onProgress:i,onError:r});return}qn[e]=[],qn[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=qn[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,_=p!==0;let x=0;const m=new ReadableStream({start(f){y();function y(){d.read().then(({done:g,value:v})=>{if(g)f.close();else{x+=v.byteLength;const M=new ProgressEvent("progress",{lengthComputable:_,loaded:x,total:p});for(let E=0,w=u.length;E<w;E++){const R=u[E];R.onProgress&&R.onProgress(M)}f.enqueue(v),y()}},g=>{f.error(g)})}}});return new Response(m)}else throw new qm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(_=>p.decode(_))}}}).then(c=>{Qn.add(`file:${e}`,c);const u=qn[e];delete qn[e];for(let d=0,h=u.length;d<h;d++){const p=u[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=qn[e];if(u===void 0)throw this.manager.itemError(e),c;delete qn[e];for(let d=0,h=u.length;d<h;d++){const p=u[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const dr=new WeakMap;class Km extends Gr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Qn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=dr.get(a);d===void 0&&(d=[],dr.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=Cs("img");function l(){u(),t&&t(this);const d=dr.get(this)||[];for(let h=0;h<d.length;h++){const p=d[h];p.onLoad&&p.onLoad(this)}dr.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),Qn.remove(`image:${e}`);const h=dr.get(this)||[];for(let p=0;p<h.length;p++){const _=h[p];_.onError&&_.onError(d)}dr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qn.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class jm extends Gr{constructor(e){super(e)}load(e,t,i,r){const s=new Pt,a=new Km(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Ka extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ah extends Ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Co=new tt,Ou=new W,Bu=new W;class Rc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ou),Bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bu),t.updateMatrixWorld(),Co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Co,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Co)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class $m extends Rc{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Lr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ym extends Ka{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new $m}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const zu=new tt,Jr=new W,Po=new W;class Zm extends Rc{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Jr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Jr),Po.copy(i.position),Po.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Po),i.updateMatrixWorld(),r.makeTranslation(-Jr.x,-Jr.y,-Jr.z),zu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu,i.coordinateSystem,i.reversedDepth)}}class Jm extends Ka{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Zm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Fs extends ph{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Qm extends Rc{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ka extends Ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Qm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ls{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Io=new WeakMap;class eg extends Gr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Qn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(Io.has(a)===!0)r&&r(Io.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Io.set(l,c),Qn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Qn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class tg extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Cc="\\[\\]\\.:\\/",ng=new RegExp("["+Cc+"]","g"),Pc="[^"+Cc+"]",ig="[^"+Cc.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",Pc),sg=/(WCOD+)?/.source.replace("WCOD",ig),ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),lg=new RegExp("^"+rg+sg+ag+og+"$"),cg=["material","materials","bones","map"];class ug{constructor(e,t,i){const r=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class pt{constructor(e,t,i){this.path=t,this.parsedPath=i||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new pt.Composite(e,t,i):new pt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(e){const t=lg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);cg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[r];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=ug;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Hu(n,e,t,i){const r=dg(i);switch(t){case th:return n*e;case hc:return n*e/r.components*r.byteLength;case fc:return n*e/r.components*r.byteLength;case ih:return n*e*2/r.components*r.byteLength;case pc:return n*e*2/r.components*r.byteLength;case nh:return n*e*3/r.components*r.byteLength;case gn:return n*e*4/r.components*r.byteLength;case mc:return n*e*4/r.components*r.byteLength;case xa:case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ya:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:case vl:return Math.max(n,16)*Math.max(e,8)/4;case gl:case xl:return Math.max(n,8)*Math.max(e,8)/2;case yl:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kl:case Ol:case Bl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zl:case Hl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Gl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dg(n){switch(n){case On:case Zd:return{byteLength:1,components:1};case Ss:case Jd:case Ds:return{byteLength:2,components:1};case uc:case dc:return{byteLength:2,components:4};case $i:case cc:case Rn:return{byteLength:4,components:1};case Qd:case eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lc);function Rh(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function hg(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,_)=>p.start-_.start);let h=0;for(let p=1;p<d.length;p++){const _=d[h],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,_=d.length;p<_;p++){const x=d[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pg=`#ifdef USE_ALPHAHASH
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
#endif`,mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mg=`#ifdef USE_BATCHING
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
#endif`,bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ag=`#ifdef USE_BUMPMAP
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fg=`#define PI 3.141592653589793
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
} // validated`,kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,d0=`struct PhysicalMaterial {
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
}`,h0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,e_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,y_=`#define DISTANCE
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
}`,M_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`uniform float scale;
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
}`,E_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define MATCAP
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
}`,I_=`#define MATCAP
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
}`,L_=`#define NORMAL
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
}`,D_=`#define NORMAL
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
}`,U_=`#define PHONG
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
}`,N_=`#define PHONG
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
}`,F_=`#define STANDARD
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
}`,k_=`#define STANDARD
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
}`,O_=`#define TOON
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
}`,B_=`#define TOON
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
}`,z_=`uniform float size;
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,W_=`uniform float rotation;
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
}`,X_=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:fg,alphahash_pars_fragment:pg,alphamap_fragment:mg,alphamap_pars_fragment:gg,alphatest_fragment:_g,alphatest_pars_fragment:xg,aomap_fragment:vg,aomap_pars_fragment:yg,batching_pars_vertex:Mg,batching_vertex:bg,begin_vertex:Sg,beginnormal_vertex:Tg,bsdfs:Eg,iridescence_fragment:wg,bumpmap_pars_fragment:Ag,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Cg,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Ig,color_fragment:Lg,color_pars_fragment:Dg,color_pars_vertex:Ug,color_vertex:Ng,common:Fg,cube_uv_reflection_fragment:kg,defaultnormal_vertex:Og,displacementmap_pars_vertex:Bg,displacementmap_vertex:zg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Gg,colorspace_fragment:Vg,colorspace_pars_fragment:Wg,envmap_fragment:Xg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Kg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:s0,envmap_vertex:$g,fog_vertex:Yg,fog_pars_vertex:Zg,fog_fragment:Jg,fog_pars_fragment:Qg,gradientmap_pars_fragment:e0,lightmap_pars_fragment:t0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:r0,lights_toon_fragment:a0,lights_toon_pars_fragment:o0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:u0,lights_physical_pars_fragment:d0,lights_fragment_begin:h0,lights_fragment_maps:f0,lights_fragment_end:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:x0,map_fragment:v0,map_pars_fragment:y0,map_particle_fragment:M0,map_particle_pars_fragment:b0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:T0,morphinstance_vertex:E0,morphcolor_vertex:w0,morphnormal_vertex:A0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:P0,normal_fragment_maps:I0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:U0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:B0,opaque_fragment:z0,packing:H0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:$0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:Q0,skinning_vertex:e_,skinnormal_vertex:t_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:r_,tonemapping_pars_fragment:s_,transmission_fragment:a_,transmission_pars_fragment:o_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:u_,worldpos_vertex:d_,background_vert:h_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:__,depth_vert:x_,depth_frag:v_,distanceRGBA_vert:y_,distanceRGBA_frag:M_,equirect_vert:b_,equirect_frag:S_,linedashed_vert:T_,linedashed_frag:E_,meshbasic_vert:w_,meshbasic_frag:A_,meshlambert_vert:R_,meshlambert_frag:C_,meshmatcap_vert:P_,meshmatcap_frag:I_,meshnormal_vert:L_,meshnormal_frag:D_,meshphong_vert:U_,meshphong_frag:N_,meshphysical_vert:F_,meshphysical_frag:k_,meshtoon_vert:O_,meshtoon_frag:B_,points_vert:z_,points_frag:H_,shadow_vert:G_,shadow_frag:V_,sprite_vert:W_,sprite_frag:X_},we={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Dn={basic:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:jt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:jt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:jt([we.points,we.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:jt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:jt([we.common,we.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:jt([we.sprite,we.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:jt([we.common,we.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:jt([we.lights,we.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Dn.physical={uniforms:jt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const da={r:0,b:0,g:0},Li=new vn,q_=new tt;function K_(n,e,t,i,r,s,a){const o=new Ge(0);let l=s===!0?0:1,c,u,d=null,h=0,p=null;function _(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?t:e).get(v)),v}function x(g){let v=!1;const M=_(g);M===null?f(o,l):M&&M.isColor&&(f(M,1),v=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(g,v){const M=_(v);M&&(M.isCubeTexture||M.mapping===Wa)?(u===void 0&&(u=new wt(new Us(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:Dr(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Li.copy(v.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(q_.makeRotationFromEuler(Li)),u.material.toneMapped=ot.getTransfer(M.colorSpace)!==_t,(d!==M||h!==M.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=M,h=M.version,p=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new wt(new xi(2,2),new Ti({name:"BackgroundMaterial",uniforms:Dr(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ot.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,h=M.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function f(g,v){g.getRGB(da,fh(n)),i.buffers.color.setClear(da.r,da.g,da.b,v,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,v=1){o.set(g),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,f(o,l)},render:x,addToRenderList:m,dispose:y}}function j_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(b,L,F,U,V){let B=!1;const H=d(U,F,L);s!==H&&(s=H,c(s.object)),B=p(b,U,F,V),B&&_(b,U,F,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(b,L,F,U),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,L,F){const U=F.wireframe===!0;let V=i[b.id];V===void 0&&(V={},i[b.id]=V);let B=V[L.id];B===void 0&&(B={},V[L.id]=B);let H=B[U];return H===void 0&&(H=h(l()),B[U]=H),H}function h(b){const L=[],F=[],U=[];for(let V=0;V<t;V++)L[V]=0,F[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:U,object:b,attributes:{},index:null}}function p(b,L,F,U){const V=s.attributes,B=L.attributes;let H=0;const ee=F.getAttributes();for(const Y in ee)if(ee[Y].location>=0){const ue=V[Y];let ye=B[Y];if(ye===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),ue===void 0||ue.attribute!==ye||ye&&ue.data!==ye.data)return!0;H++}return s.attributesNum!==H||s.index!==U}function _(b,L,F,U){const V={},B=L.attributes;let H=0;const ee=F.getAttributes();for(const Y in ee)if(ee[Y].location>=0){let ue=B[Y];ue===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor));const ye={};ye.attribute=ue,ue&&ue.data&&(ye.data=ue.data),V[Y]=ye,H++}s.attributes=V,s.attributesNum=H,s.index=U}function x(){const b=s.newAttributes;for(let L=0,F=b.length;L<F;L++)b[L]=0}function m(b){f(b,0)}function f(b,L){const F=s.newAttributes,U=s.enabledAttributes,V=s.attributeDivisors;F[b]=1,U[b]===0&&(n.enableVertexAttribArray(b),U[b]=1),V[b]!==L&&(n.vertexAttribDivisor(b,L),V[b]=L)}function y(){const b=s.newAttributes,L=s.enabledAttributes;for(let F=0,U=L.length;F<U;F++)L[F]!==b[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function g(b,L,F,U,V,B,H){H===!0?n.vertexAttribIPointer(b,L,F,V,B):n.vertexAttribPointer(b,L,F,U,V,B)}function v(b,L,F,U){x();const V=U.attributes,B=F.getAttributes(),H=L.defaultAttributeValues;for(const ee in B){const Y=B[ee];if(Y.location>=0){let te=V[ee];if(te===void 0&&(ee==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),ee==="instanceColor"&&b.instanceColor&&(te=b.instanceColor)),te!==void 0){const ue=te.normalized,ye=te.itemSize,Ae=e.get(te);if(Ae===void 0)continue;const k=Ae.buffer,se=Ae.type,he=Ae.bytesPerElement,C=se===n.INT||se===n.UNSIGNED_INT||te.gpuType===cc;if(te.isInterleavedBufferAttribute){const z=te.data,N=z.stride,Q=te.offset;if(z.isInstancedInterleavedBuffer){for(let oe=0;oe<Y.locationSize;oe++)f(Y.location+oe,z.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let oe=0;oe<Y.locationSize;oe++)m(Y.location+oe);n.bindBuffer(n.ARRAY_BUFFER,k);for(let oe=0;oe<Y.locationSize;oe++)g(Y.location+oe,ye/Y.locationSize,se,ue,N*he,(Q+ye/Y.locationSize*oe)*he,C)}else{if(te.isInstancedBufferAttribute){for(let z=0;z<Y.locationSize;z++)f(Y.location+z,te.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let z=0;z<Y.locationSize;z++)m(Y.location+z);n.bindBuffer(n.ARRAY_BUFFER,k);for(let z=0;z<Y.locationSize;z++)g(Y.location+z,ye/Y.locationSize,se,ue,ye*he,ye/Y.locationSize*z*he,C)}}else if(H!==void 0){const ue=H[ee];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(Y.location,ue);break;case 3:n.vertexAttrib3fv(Y.location,ue);break;case 4:n.vertexAttrib4fv(Y.location,ue);break;default:n.vertexAttrib1fv(Y.location,ue)}}}}y()}function M(){R();for(const b in i){const L=i[b];for(const F in L){const U=L[F];for(const V in U)u(U[V].object),delete U[V];delete L[F]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;const L=i[b.id];for(const F in L){const U=L[F];for(const V in U)u(U[V].object),delete U[V];delete L[F]}delete i[b.id]}function w(b){for(const L in i){const F=i[L];if(F[b.id]===void 0)continue;const U=F[b.id];for(const V in U)u(U[V].object),delete U[V];delete F[b.id]}}function R(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function $_(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];t.update(p,i,1)}function l(c,u,d,h){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],u[_],h[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let _=0;for(let x=0;x<d;x++)_+=u[x]*h[x];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Y_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==gn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const R=w===Ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==On&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Rn&&!R)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=_>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:M,maxSamples:E}}function Z_(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ki,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const _=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{const y=s?0:i,g=y*4;let v=f.clippingState||null;l.value=v,v=u(_,h,g,p);for(let M=0;M!==g;++M)v[M]=t[M];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,_){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,_!==!0||m===null){const f=p+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let g=0,v=p;g!==x;++g,v+=4)a.copy(d[g]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function J_(n){let e=new WeakMap;function t(a,o){return o===pl?a.mapping=Cr:o===ml&&(a.mapping=Pr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===pl||o===ml)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new vm(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const _r=4,Gu=[.125,.215,.35,.446,.526,.582],zi=20,Lo=new Fs,Vu=new Ge;let Do=null,Uo=0,No=0,Fo=!1;const Oi=(1+Math.sqrt(5))/2,hr=1/Oi,Wu=[new W(-Oi,hr,0),new W(Oi,hr,0),new W(-hr,0,Oi),new W(hr,0,Oi),new W(0,Oi,-hr),new W(0,Oi,hr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Q_=new W;class Xu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Q_}=s;Do=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Do,Uo,No),this._renderer.xr.enabled=Fo,e.scissorTest=!1,ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cr||e.mapping===Pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Do=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Ds,format:gn,colorSpace:Zt,depthBuffer:!1},r=qu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ex(s)),this._blurMaterial=tx(s,e,t)}return r}_compileMaterial(e){const t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,Lo)}_sceneToCubeUV(e,t,i,r,s){const l=new en(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Vu),d.toneMapping=bi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const x=new kn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new wt(new Us,x);let f=!1;const y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,f=!0):(x.color.copy(Vu),f=!0);for(let g=0;g<6;g++){const v=g%3;v===0?(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[g],s.y,s.z)):v===1?(l.up.set(0,0,c[g]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[g],s.z)):(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[g]));const M=this._cubeSize;ha(r,v*M,g>2?M:0,M,M),d.setRenderTarget(r),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Cr||e.mapping===Pr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new wt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;ha(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Lo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wu[(r-s-1)%Wu.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new wt(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*zi-1),x=s/_,m=isFinite(s)?1+Math.floor(u*x):zi;m>zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zi}`);const f=[];let y=0;for(let w=0;w<zi;++w){const R=w/x,S=Math.exp(-R*R/2);f.push(S),w===0?y+=S:w<m&&(y+=2*S)}for(let w=0;w<f.length;w++)f[w]=f[w]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:g}=this;h.dTheta.value=_,h.mipInt.value=g-i;const v=this._sizeLods[r],M=3*v*(r>g-_r?r-g+_r:0),E=4*(this._cubeSize-v);ha(t,M,E,3*v,2*v),l.setRenderTarget(t),l.render(d,Lo)}}function ex(n){const e=[],t=[],i=[];let r=n;const s=n-_r+1+Gu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-_r?l=Gu[a-n+_r-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,x=3,m=2,f=1,y=new Float32Array(x*_*p),g=new Float32Array(m*_*p),v=new Float32Array(f*_*p);for(let E=0;E<p;E++){const w=E%3*2/3-1,R=E>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];y.set(S,x*_*E),g.set(h,m*_*E);const b=[E,E,E,E,E,E];v.set(b,f*_*E)}const M=new Jt;M.setAttribute("position",new It(y,x)),M.setAttribute("uv",new It(g,m)),M.setAttribute("faceIndex",new It(v,f)),e.push(M),r>_r&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function qu(n,e,t){const i=new Si(n,e,t);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ha(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function tx(n,e,t){const i=new Float32Array(zi),r=new W(0,1,0);return new Ti({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ku(){return new Ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function ju(){return new Ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ic(){return`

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
	`}function nx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===pl||l===ml,u=l===Cr||l===Pr;if(c||u){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Xu(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Xu(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function ix(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ps("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function rx(n,e,t,i){const r={},s=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(d){const h=[],p=d.index,_=d.attributes.position;let x=0;if(p!==null){const y=p.array;x=p.version;for(let g=0,v=y.length;g<v;g+=3){const M=y[g+0],E=y[g+1],w=y[g+2];h.push(M,E,E,w,w,M)}}else if(_!==void 0){const y=_.array;x=_.version;for(let g=0,v=y.length/3-1;g<v;g+=3){const M=g+0,E=g+1,w=g+2;h.push(M,E,E,w,w,M)}}else return;const m=new(oh(h)?hh:dh)(h,1);m.version=x;const f=s.get(d);f&&e.remove(f),s.set(d,m)}function u(d){const h=s.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function sx(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,p){n.drawElements(i,p,s,h*a),t.update(p,i,1)}function c(h,p,_){_!==0&&(n.drawElementsInstanced(i,p,s,h*a,_),t.update(p,i,_))}function u(h,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,_);let m=0;for(let f=0;f<_;f++)m+=p[f];t.update(m,i,1)}function d(h,p,_,x){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,x,0,_);let f=0;for(let y=0;y<_;y++)f+=p[y]*x[y];t.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ax(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ox(n,e,t){const i=new WeakMap,r=new dt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let b=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var p=b;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],g=o.morphAttributes.color||[];let v=0;_===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let M=o.attributes.position.count*v,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*E*4*d),R=new lh(w,M,E,d);R.type=Rn,R.needsUpdate=!0;const S=v*4;for(let L=0;L<d;L++){const F=f[L],U=y[L],V=g[L],B=M*E*4*L;for(let H=0;H<F.count;H++){const ee=H*S;_===!0&&(r.fromBufferAttribute(F,H),w[B+ee+0]=r.x,w[B+ee+1]=r.y,w[B+ee+2]=r.z,w[B+ee+3]=0),x===!0&&(r.fromBufferAttribute(U,H),w[B+ee+4]=r.x,w[B+ee+5]=r.y,w[B+ee+6]=r.z,w[B+ee+7]=0),m===!0&&(r.fromBufferAttribute(V,H),w[B+ee+8]=r.x,w[B+ee+9]=r.y,w[B+ee+10]=r.z,w[B+ee+11]=V.itemSize===4?r.w:1)}}h={count:d,texture:R,size:new Ze(M,E)},i.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function lx(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Ch=new Pt,$u=new bh(1,1),Ph=new lh,Ih=new tm,Lh=new mh,Yu=[],Zu=[],Ju=new Float32Array(16),Qu=new Float32Array(9),ed=new Float32Array(4);function Vr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Yu[r];if(s===void 0&&(s=new Float32Array(r),Yu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ja(n,e){let t=Zu[e];t===void 0&&(t=new Int32Array(e),Zu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ux(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function hx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function fx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;ed.set(i),n.uniformMatrix2fv(this.addr,!1,ed),Dt(t,i)}}function px(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;Qu.set(i),n.uniformMatrix3fv(this.addr,!1,Qu),Dt(t,i)}}function mx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;Ju.set(i),n.uniformMatrix4fv(this.addr,!1,Ju),Dt(t,i)}}function gx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function xx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function vx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function yx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Mx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function bx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function Sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function Tx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?($u.compareFunction=sh,s=$u):s=Ch,t.setTexture2D(e||s,r)}function Ex(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ih,r)}function wx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Lh,r)}function Ax(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ph,r)}function Rx(n){switch(n){case 5126:return cx;case 35664:return ux;case 35665:return dx;case 35666:return hx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return _x;case 35668:case 35672:return xx;case 35669:case 35673:return vx;case 5125:return yx;case 36294:return Mx;case 36295:return bx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ax}}function Cx(n,e){n.uniform1fv(this.addr,e)}function Px(n,e){const t=Vr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ix(n,e){const t=Vr(e,this.size,3);n.uniform3fv(this.addr,t)}function Lx(n,e){const t=Vr(e,this.size,4);n.uniform4fv(this.addr,t)}function Dx(n,e){const t=Vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ux(n,e){const t=Vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nx(n,e){const t=Vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fx(n,e){n.uniform1iv(this.addr,e)}function kx(n,e){n.uniform2iv(this.addr,e)}function Ox(n,e){n.uniform3iv(this.addr,e)}function Bx(n,e){n.uniform4iv(this.addr,e)}function zx(n,e){n.uniform1uiv(this.addr,e)}function Hx(n,e){n.uniform2uiv(this.addr,e)}function Gx(n,e){n.uniform3uiv(this.addr,e)}function Vx(n,e){n.uniform4uiv(this.addr,e)}function Wx(n,e,t){const i=this.cache,r=e.length,s=ja(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Ch,s[a])}function Xx(n,e,t){const i=this.cache,r=e.length,s=ja(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ih,s[a])}function qx(n,e,t){const i=this.cache,r=e.length,s=ja(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Lh,s[a])}function Kx(n,e,t){const i=this.cache,r=e.length,s=ja(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ph,s[a])}function jx(n){switch(n){case 5126:return Cx;case 35664:return Px;case 35665:return Ix;case 35666:return Lx;case 35674:return Dx;case 35675:return Ux;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return kx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return Hx;case 36295:return Gx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Kx}}class $x{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rx(t.type)}}class Yx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jx(t.type)}}class Zx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const ko=/(\w+)(\])?(\[|\.)?/g;function td(n,e){n.seq.push(e),n.map[e.id]=e}function Jx(n,e,t){const i=n.name,r=i.length;for(ko.lastIndex=0;;){const s=ko.exec(i),a=ko.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){td(t,c===void 0?new $x(o,n,e):new Yx(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Zx(o),td(t,d)),t=d}}}class ba{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Jx(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function nd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Qx=37297;let ev=0;function tv(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const id=new Je;function nv(n){ot._getMatrix(id,ot.workingColorSpace,n);const e=`mat3( ${id.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case La:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+tv(n.getShaderSource(e),o)}else return s}function iv(n,e){const t=nv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rv(n,e){let t;switch(e){case hp:t="Linear";break;case fp:t="Reinhard";break;case pp:t="Cineon";break;case mp:t="ACESFilmic";break;case _p:t="AgX";break;case xp:t="Neutral";break;case gp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fa=new W;function sv(){ot.getLuminanceCoefficients(fa);const n=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function ov(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function rs(n){return n!==""}function sd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ad(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(n){return n.replace(cv,dv)}const uv=new Map;function dv(n,e){let t=Qe[e];if(t===void 0){const i=uv.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Kl(t)}const hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(n){return n.replace(hv,fv)}function fv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ld(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function pv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Kd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===jd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function mv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Pr:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Pr&&(e="ENVMAP_MODE_REFRACTION"),e}function _v(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Va:e="ENVMAP_BLENDING_MULTIPLY";break;case up:e="ENVMAP_BLENDING_MIX";break;case dp:e="ENVMAP_BLENDING_ADD";break}return e}function xv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vv(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=pv(t),c=mv(t),u=gv(t),d=_v(t),h=xv(t),p=av(t),_=ov(s),x=r.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(rs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(rs).join(`
`),f.length>0&&(f+=`
`)):(m=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),f=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==bi?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,iv("linearToOutputTexel",t.outputColorSpace),sv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rs).join(`
`)),a=Kl(a),a=sd(a,t),a=ad(a,t),o=Kl(o),o=sd(o,t),o=ad(o,t),a=od(a),o=od(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const g=y+m+a,v=y+f+o,M=nd(r,r.VERTEX_SHADER,g),E=nd(r,r.FRAGMENT_SHADER,v);r.attachShader(x,M),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(L){if(n.debug.checkShaderErrors){const F=r.getProgramInfoLog(x)||"",U=r.getShaderInfoLog(M)||"",V=r.getShaderInfoLog(E)||"",B=F.trim(),H=U.trim(),ee=V.trim();let Y=!0,te=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,M,E);else{const ue=rd(r,M,"vertex"),ye=rd(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+ue+`
`+ye)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||ee==="")&&(te=!1);te&&(L.diagnostics={runnable:Y,programLog:B,vertexShader:{log:H,prefix:m},fragmentShader:{log:ee,prefix:f}})}r.deleteShader(M),r.deleteShader(E),R=new ba(r,x),S=lv(r,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,Qx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ev++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}let yv=0;class Mv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new bv(e),t.set(e,i)),i}}class bv{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}}function Sv(n,e,t,i,r,s,a){const o=new ch,l=new Mv,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,L,F,U){const V=F.fog,B=U.geometry,H=S.isMeshStandardMaterial?F.environment:null,ee=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),Y=ee&&ee.mapping===Wa?ee.image.height:null,te=_[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ue=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ye=ue!==void 0?ue.length:0;let Ae=0;B.morphAttributes.position!==void 0&&(Ae=1),B.morphAttributes.normal!==void 0&&(Ae=2),B.morphAttributes.color!==void 0&&(Ae=3);let k,se,he,C;if(te){const lt=Dn[te];k=lt.vertexShader,se=lt.fragmentShader}else k=S.vertexShader,se=S.fragmentShader,l.update(S),he=l.getVertexShaderID(S),C=l.getFragmentShaderID(S);const z=n.getRenderTarget(),N=n.state.buffers.depth.getReversed(),Q=U.isInstancedMesh===!0,oe=U.isBatchedMesh===!0,_e=!!S.map,de=!!S.matcap,D=!!ee,pe=!!S.aoMap,Ce=!!S.lightMap,De=!!S.bumpMap,ve=!!S.normalMap,Fe=!!S.displacementMap,I=!!S.emissiveMap,K=!!S.metalnessMap,re=!!S.roughnessMap,Te=S.anisotropy>0,A=S.clearcoat>0,T=S.dispersion>0,O=S.iridescence>0,Z=S.sheen>0,le=S.transmission>0,J=Te&&!!S.anisotropyMap,Pe=A&&!!S.clearcoatMap,fe=A&&!!S.clearcoatNormalMap,Ie=A&&!!S.clearcoatRoughnessMap,Le=O&&!!S.iridescenceMap,me=O&&!!S.iridescenceThicknessMap,xe=Z&&!!S.sheenColorMap,Be=Z&&!!S.sheenRoughnessMap,Oe=!!S.specularMap,Ee=!!S.specularColorMap,$e=!!S.specularIntensityMap,G=le&&!!S.transmissionMap,Me=le&&!!S.thicknessMap,q=!!S.gradientMap,ge=!!S.alphaMap,ae=S.alphaTest>0,ce=!!S.alphaHash,Se=!!S.extensions;let Ke=bi;S.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ke=n.toneMapping);const ct={shaderID:te,shaderType:S.type,shaderName:S.name,vertexShader:k,fragmentShader:se,defines:S.defines,customVertexShaderID:he,customFragmentShaderID:C,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:oe,batchingColor:oe&&U._colorsTexture!==null,instancing:Q,instancingColor:Q&&U.instanceColor!==null,instancingMorph:Q&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Zt,alphaToCoverage:!!S.alphaToCoverage,map:_e,matcap:de,envMap:D,envMapMode:D&&ee.mapping,envMapCubeUVHeight:Y,aoMap:pe,lightMap:Ce,bumpMap:De,normalMap:ve,displacementMap:h&&Fe,emissiveMap:I,normalMapObjectSpace:ve&&S.normalMapType===Tp,normalMapTangentSpace:ve&&S.normalMapType===Xa,metalnessMap:K,roughnessMap:re,anisotropy:Te,anisotropyMap:J,clearcoat:A,clearcoatMap:Pe,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ie,dispersion:T,iridescence:O,iridescenceMap:Le,iridescenceThicknessMap:me,sheen:Z,sheenColorMap:xe,sheenRoughnessMap:Be,specularMap:Oe,specularColorMap:Ee,specularIntensityMap:$e,transmission:le,transmissionMap:G,thicknessMap:Me,gradientMap:q,opaque:S.transparent===!1&&S.blending===Mr&&S.alphaToCoverage===!1,alphaMap:ge,alphaTest:ae,alphaHash:ce,combine:S.combine,mapUv:_e&&x(S.map.channel),aoMapUv:pe&&x(S.aoMap.channel),lightMapUv:Ce&&x(S.lightMap.channel),bumpMapUv:De&&x(S.bumpMap.channel),normalMapUv:ve&&x(S.normalMap.channel),displacementMapUv:Fe&&x(S.displacementMap.channel),emissiveMapUv:I&&x(S.emissiveMap.channel),metalnessMapUv:K&&x(S.metalnessMap.channel),roughnessMapUv:re&&x(S.roughnessMap.channel),anisotropyMapUv:J&&x(S.anisotropyMap.channel),clearcoatMapUv:Pe&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(S.sheenRoughnessMap.channel),specularMapUv:Oe&&x(S.specularMap.channel),specularColorMapUv:Ee&&x(S.specularColorMap.channel),specularIntensityMapUv:$e&&x(S.specularIntensityMap.channel),transmissionMapUv:G&&x(S.transmissionMap.channel),thicknessMapUv:Me&&x(S.thicknessMap.channel),alphaMapUv:ge&&x(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ve||Te),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(_e||ge),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ae,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ke,decodeVideoTexture:_e&&S.map.isVideoTexture===!0&&ot.getTransfer(S.map.colorSpace)===_t,decodeVideoTextureEmissive:I&&S.emissiveMap.isVideoTexture===!0&&ot.getTransfer(S.emissiveMap.colorSpace)===_t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Un,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Se&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&S.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function f(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(y(b,S),g(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function g(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const b=_[S.type];let L;if(b){const F=Dn[b];L=mm.clone(F.uniforms)}else L=S.uniforms;return L}function M(S,b){let L;for(let F=0,U=u.length;F<U;F++){const V=u[F];if(V.cacheKey===b){L=V,++L.usedTimes;break}}return L===void 0&&(L=new vv(n,b,S,s),u.push(L)),L}function E(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function w(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:M,releaseProgram:E,releaseShaderCache:w,programs:u,dispose:R}}function Tv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function cd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ud(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,h,p,_,x,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:_,renderOrder:d.renderOrder,z:x,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=_,f.renderOrder=d.renderOrder,f.z=x,f.group=m),e++,f}function o(d,h,p,_,x,m){const f=a(d,h,p,_,x,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(d,h,p,_,x,m){const f=a(d,h,p,_,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||Ev),i.length>1&&i.sort(h||cd),r.length>1&&r.sort(h||cd)}function u(){for(let d=e,h=n.length;d<h;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function wv(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new ud,n.set(i,[a])):r>=s.length?(a=new ud,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Av(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Ge};break;case"SpotLight":t={position:new W,direction:new W,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function Rv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Cv=0;function Pv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iv(n){const e=new Av,t=Rv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);const r=new W,s=new tt,a=new tt;function o(c){let u=0,d=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,_=0,x=0,m=0,f=0,y=0,g=0,v=0,M=0,E=0,w=0;c.sort(Pv);for(let S=0,b=c.length;S<b;S++){const L=c[S],F=L.color,U=L.intensity,V=L.distance,B=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*U,d+=F.g*U,h+=F.b*U;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],U);w++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ee=L.shadow,Y=t.get(L);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=L.shadow.matrix,y++}i.directional[p]=H,p++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(F).multiplyScalar(U),H.distance=V,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[x]=H;const ee=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,ee.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[x]=ee.matrix,L.castShadow){const Y=t.get(L);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=B,v++}x++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(F).multiplyScalar(U),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=H,m++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const ee=L.shadow,Y=t.get(L);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,Y.shadowCameraNear=ee.camera.near,Y.shadowCameraFar=ee.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=B,i.pointShadowMatrix[_]=L.shadow.matrix,g++}i.point[_]=H,_++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(U),H.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[f]=H,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const R=i.hash;(R.directionalLength!==p||R.pointLength!==_||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==y||R.numPointShadows!==g||R.numSpotShadows!==v||R.numSpotMaps!==M||R.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=v+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,R.directionalLength=p,R.pointLength=_,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=y,R.numPointShadows=g,R.numSpotShadows=v,R.numSpotMaps=M,R.numLightProbes=w,i.version=Cv++)}function l(c,u){let d=0,h=0,p=0,_=0,x=0;const m=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const g=c[f];if(g.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(g.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(g.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(g.width*.5,0,0),v.halfHeight.set(0,g.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(g.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function dd(n){const e=new Iv(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Lv(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new dd(n),e.set(r,[o])):s>=a.length?(o=new dd(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
}`;function Nv(n,e,t){let i=new yc;const r=new Ze,s=new Ze,a=new dt,o=new Dm({depthPacking:Sp}),l=new Um,c={},u=t.maxTextureSize,d={[ni]:tn,[tn]:ni,[Un]:Un},h=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Dv,fragmentShader:Uv}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new Jt;_.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new wt(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kd;let f=this.type;this.render=function(E,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Mi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=f!==Kn&&this.type===Kn,V=f===Kn&&this.type!==Kn;for(let B=0,H=E.length;B<H;B++){const ee=E[B],Y=ee.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const te=Y.getFrameExtents();if(r.multiply(te),s.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,Y.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,Y.mapSize.y=s.y)),Y.map===null||U===!0||V===!0){const ye=this.type!==Kn?{minFilter:$t,magFilter:$t}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Si(r.x,r.y,ye),Y.map.texture.name=ee.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const ue=Y.getViewportCount();for(let ye=0;ye<ue;ye++){const Ae=Y.getViewport(ye);a.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),F.viewport(a),Y.updateMatrices(ee,ye),i=Y.getFrustum(),v(w,R,Y.camera,ee,this.type)}Y.isPointLightShadow!==!0&&this.type===Kn&&y(Y,R),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,L)};function y(E,w){const R=e.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Si(r.x,r.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,R,h,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,R,p,x,null)}function g(E,w,R,S){let b=null;const L=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)b=L;else if(b=R.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const F=b.uuid,U=w.uuid;let V=c[F];V===void 0&&(V={},c[F]=V);let B=V[U];B===void 0&&(B=b.clone(),V[U]=B,w.addEventListener("dispose",M)),b=B}if(b.visible=w.visible,b.wireframe=w.wireframe,S===Kn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:d[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=n.properties.get(b);F.light=R}return b}function v(E,w,R,S,b){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Kn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const U=e.update(E),V=E.material;if(Array.isArray(V)){const B=U.groups;for(let H=0,ee=B.length;H<ee;H++){const Y=B[H],te=V[Y.materialIndex];if(te&&te.visible){const ue=g(E,te,S,b);E.onBeforeShadow(n,E,w,R,U,ue,Y),n.renderBufferDirect(R,null,U,ue,E,Y),E.onAfterShadow(n,E,w,R,U,ue,Y)}}}else if(V.visible){const B=g(E,V,S,b);E.onBeforeShadow(n,E,w,R,U,B,null),n.renderBufferDirect(R,null,U,B,E,null),E.onAfterShadow(n,E,w,R,U,B,null)}}const F=E.children;for(let U=0,V=F.length;U<V;U++)v(F[U],w,R,S,b)}function M(E){E.target.removeEventListener("dispose",M);for(const R in c){const S=c[R],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Fv={[ol]:ll,[cl]:hl,[ul]:fl,[Rr]:dl,[ll]:ol,[hl]:cl,[fl]:ul,[dl]:Rr};function kv(n,e){function t(){let G=!1;const Me=new dt;let q=null;const ge=new dt(0,0,0,0);return{setMask:function(ae){q!==ae&&!G&&(n.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){G=ae},setClear:function(ae,ce,Se,Ke,ct){ct===!0&&(ae*=Ke,ce*=Ke,Se*=Ke),Me.set(ae,ce,Se,Ke),ge.equals(Me)===!1&&(n.clearColor(ae,ce,Se,Ke),ge.copy(Me))},reset:function(){G=!1,q=null,ge.set(-1,0,0,0)}}}function i(){let G=!1,Me=!1,q=null,ge=null,ae=null;return{setReversed:function(ce){if(Me!==ce){const Se=e.get("EXT_clip_control");ce?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),Me=ce;const Ke=ae;ae=null,this.setClear(Ke)}},getReversed:function(){return Me},setTest:function(ce){ce?z(n.DEPTH_TEST):N(n.DEPTH_TEST)},setMask:function(ce){q!==ce&&!G&&(n.depthMask(ce),q=ce)},setFunc:function(ce){if(Me&&(ce=Fv[ce]),ge!==ce){switch(ce){case ol:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case ul:n.depthFunc(n.EQUAL);break;case dl:n.depthFunc(n.GEQUAL);break;case hl:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=ce}},setLocked:function(ce){G=ce},setClear:function(ce){ae!==ce&&(Me&&(ce=1-ce),n.clearDepth(ce),ae=ce)},reset:function(){G=!1,q=null,ge=null,ae=null,Me=!1}}}function r(){let G=!1,Me=null,q=null,ge=null,ae=null,ce=null,Se=null,Ke=null,ct=null;return{setTest:function(lt){G||(lt?z(n.STENCIL_TEST):N(n.STENCIL_TEST))},setMask:function(lt){Me!==lt&&!G&&(n.stencilMask(lt),Me=lt)},setFunc:function(lt,yn,In){(q!==lt||ge!==yn||ae!==In)&&(n.stencilFunc(lt,yn,In),q=lt,ge=yn,ae=In)},setOp:function(lt,yn,In){(ce!==lt||Se!==yn||Ke!==In)&&(n.stencilOp(lt,yn,In),ce=lt,Se=yn,Ke=In)},setLocked:function(lt){G=lt},setClear:function(lt){ct!==lt&&(n.clearStencil(lt),ct=lt)},reset:function(){G=!1,Me=null,q=null,ge=null,ae=null,ce=null,Se=null,Ke=null,ct=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,p=[],_=null,x=!1,m=null,f=null,y=null,g=null,v=null,M=null,E=null,w=new Ge(0,0,0),R=0,S=!1,b=null,L=null,F=null,U=null,V=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ee=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=ee>=1):Y.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=ee>=2);let te=null,ue={};const ye=n.getParameter(n.SCISSOR_BOX),Ae=n.getParameter(n.VIEWPORT),k=new dt().fromArray(ye),se=new dt().fromArray(Ae);function he(G,Me,q,ge){const ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(G,ce),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<q;Se++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(Me+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ce}const C={};C[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),C[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),C[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(n.DEPTH_TEST),a.setFunc(Rr),De(!1),ve(Kc),z(n.CULL_FACE),pe(Mi);function z(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function N(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function Q(G,Me){return d[G]!==Me?(n.bindFramebuffer(G,Me),d[G]=Me,G===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Me),G===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function oe(G,Me){let q=p,ge=!1;if(G){q=h.get(Me),q===void 0&&(q=[],h.set(Me,q));const ae=G.textures;if(q.length!==ae.length||q[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Se=ae.length;ce<Se;ce++)q[ce]=n.COLOR_ATTACHMENT0+ce;q.length=ae.length,ge=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,ge=!0);ge&&n.drawBuffers(q)}function _e(G){return _!==G?(n.useProgram(G),_=G,!0):!1}const de={[Bi]:n.FUNC_ADD,[Kf]:n.FUNC_SUBTRACT,[jf]:n.FUNC_REVERSE_SUBTRACT};de[$f]=n.MIN,de[Yf]=n.MAX;const D={[Zf]:n.ZERO,[Jf]:n.ONE,[Qf]:n.SRC_COLOR,[sl]:n.SRC_ALPHA,[sp]:n.SRC_ALPHA_SATURATE,[ip]:n.DST_COLOR,[tp]:n.DST_ALPHA,[ep]:n.ONE_MINUS_SRC_COLOR,[al]:n.ONE_MINUS_SRC_ALPHA,[rp]:n.ONE_MINUS_DST_COLOR,[np]:n.ONE_MINUS_DST_ALPHA,[ap]:n.CONSTANT_COLOR,[op]:n.ONE_MINUS_CONSTANT_COLOR,[lp]:n.CONSTANT_ALPHA,[cp]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(G,Me,q,ge,ae,ce,Se,Ke,ct,lt){if(G===Mi){x===!0&&(N(n.BLEND),x=!1);return}if(x===!1&&(z(n.BLEND),x=!0),G!==qf){if(G!==m||lt!==S){if((f!==Bi||v!==Bi)&&(n.blendEquation(n.FUNC_ADD),f=Bi,v=Bi),lt)switch(G){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFunc(n.ONE,n.ONE);break;case $c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $c:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,g=null,M=null,E=null,w.set(0,0,0),R=0,m=G,S=lt}return}ae=ae||Me,ce=ce||q,Se=Se||ge,(Me!==f||ae!==v)&&(n.blendEquationSeparate(de[Me],de[ae]),f=Me,v=ae),(q!==y||ge!==g||ce!==M||Se!==E)&&(n.blendFuncSeparate(D[q],D[ge],D[ce],D[Se]),y=q,g=ge,M=ce,E=Se),(Ke.equals(w)===!1||ct!==R)&&(n.blendColor(Ke.r,Ke.g,Ke.b,ct),w.copy(Ke),R=ct),m=G,S=!1}function Ce(G,Me){G.side===Un?N(n.CULL_FACE):z(n.CULL_FACE);let q=G.side===tn;Me&&(q=!q),De(q),G.blending===Mr&&G.transparent===!1?pe(Mi):pe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);const ge=G.stencilWrite;o.setTest(ge),ge&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),I(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):N(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(G){b!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),b=G)}function ve(G){G!==Wf?(z(n.CULL_FACE),G!==L&&(G===Kc?n.cullFace(n.BACK):G===Xf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):N(n.CULL_FACE),L=G}function Fe(G){G!==F&&(H&&n.lineWidth(G),F=G)}function I(G,Me,q){G?(z(n.POLYGON_OFFSET_FILL),(U!==Me||V!==q)&&(n.polygonOffset(Me,q),U=Me,V=q)):N(n.POLYGON_OFFSET_FILL)}function K(G){G?z(n.SCISSOR_TEST):N(n.SCISSOR_TEST)}function re(G){G===void 0&&(G=n.TEXTURE0+B-1),te!==G&&(n.activeTexture(G),te=G)}function Te(G,Me,q){q===void 0&&(te===null?q=n.TEXTURE0+B-1:q=te);let ge=ue[q];ge===void 0&&(ge={type:void 0,texture:void 0},ue[q]=ge),(ge.type!==G||ge.texture!==Me)&&(te!==q&&(n.activeTexture(q),te=q),n.bindTexture(G,Me||C[G]),ge.type=G,ge.texture=Me)}function A(){const G=ue[te];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(G){k.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),k.copy(G))}function Be(G){se.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),se.copy(G))}function Oe(G,Me){let q=c.get(Me);q===void 0&&(q=new WeakMap,c.set(Me,q));let ge=q.get(G);ge===void 0&&(ge=n.getUniformBlockIndex(Me,G.name),q.set(G,ge))}function Ee(G,Me){const ge=c.get(Me).get(G);l.get(Me)!==ge&&(n.uniformBlockBinding(Me,ge,G.__bindingPointIndex),l.set(Me,ge))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},te=null,ue={},d={},h=new WeakMap,p=[],_=null,x=!1,m=null,f=null,y=null,g=null,v=null,M=null,E=null,w=new Ge(0,0,0),R=0,S=!1,b=null,L=null,F=null,U=null,V=null,k.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:z,disable:N,bindFramebuffer:Q,drawBuffers:oe,useProgram:_e,setBlending:pe,setMaterial:Ce,setFlipSided:De,setCullFace:ve,setLineWidth:Fe,setPolygonOffset:I,setScissorTest:K,activeTexture:re,bindTexture:Te,unbindTexture:A,compressedTexImage2D:T,compressedTexImage3D:O,texImage2D:Le,texImage3D:me,updateUBOMapping:Oe,uniformBlockBinding:Ee,texStorage2D:fe,texStorage3D:Ie,texSubImage2D:Z,texSubImage3D:le,compressedTexSubImage2D:J,compressedTexSubImage3D:Pe,scissor:xe,viewport:Be,reset:$e}}function Ov(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,T){return p?new OffscreenCanvas(A,T):Cs("canvas")}function x(A,T,O){let Z=1;const le=Te(A);if((le.width>O||le.height>O)&&(Z=O/Math.max(le.width,le.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const J=Math.floor(Z*le.width),Pe=Math.floor(Z*le.height);d===void 0&&(d=_(J,Pe));const fe=T?_(J,Pe):d;return fe.width=J,fe.height=Pe,fe.getContext("2d").drawImage(A,0,0,J,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+J+"x"+Pe+")."),fe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(A,T,O,Z,le=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=T;if(T===n.RED&&(O===n.FLOAT&&(J=n.R32F),O===n.HALF_FLOAT&&(J=n.R16F),O===n.UNSIGNED_BYTE&&(J=n.R8)),T===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.R8UI),O===n.UNSIGNED_SHORT&&(J=n.R16UI),O===n.UNSIGNED_INT&&(J=n.R32UI),O===n.BYTE&&(J=n.R8I),O===n.SHORT&&(J=n.R16I),O===n.INT&&(J=n.R32I)),T===n.RG&&(O===n.FLOAT&&(J=n.RG32F),O===n.HALF_FLOAT&&(J=n.RG16F),O===n.UNSIGNED_BYTE&&(J=n.RG8)),T===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RG8UI),O===n.UNSIGNED_SHORT&&(J=n.RG16UI),O===n.UNSIGNED_INT&&(J=n.RG32UI),O===n.BYTE&&(J=n.RG8I),O===n.SHORT&&(J=n.RG16I),O===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGB8UI),O===n.UNSIGNED_SHORT&&(J=n.RGB16UI),O===n.UNSIGNED_INT&&(J=n.RGB32UI),O===n.BYTE&&(J=n.RGB8I),O===n.SHORT&&(J=n.RGB16I),O===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),O===n.UNSIGNED_INT&&(J=n.RGBA32UI),O===n.BYTE&&(J=n.RGBA8I),O===n.SHORT&&(J=n.RGBA16I),O===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){const Pe=le?La:ot.getTransfer(Z);O===n.FLOAT&&(J=n.RGBA32F),O===n.HALF_FLOAT&&(J=n.RGBA16F),O===n.UNSIGNED_BYTE&&(J=Pe===_t?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(A,T){let O;return A?T===null||T===$i||T===Ts?O=n.DEPTH24_STENCIL8:T===Rn?O=n.DEPTH32F_STENCIL8:T===Ss&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$i||T===Ts?O=n.DEPTH_COMPONENT24:T===Rn?O=n.DEPTH_COMPONENT32F:T===Ss&&(O=n.DEPTH_COMPONENT16),O}function M(A,T){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==$t&&A.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function E(A){const T=A.target;T.removeEventListener("dispose",E),R(T),T.isVideoTexture&&u.delete(T)}function w(A){const T=A.target;T.removeEventListener("dispose",w),b(T)}function R(A){const T=i.get(A);if(T.__webglInit===void 0)return;const O=A.source,Z=h.get(O);if(Z){const le=Z[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&S(A),Object.keys(Z).length===0&&h.delete(O)}i.remove(A)}function S(A){const T=i.get(A);n.deleteTexture(T.__webglTexture);const O=A.source,Z=h.get(O);delete Z[T.__cacheKey],a.memory.textures--}function b(A){const T=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let le=0;le<T.__webglFramebuffer[Z].length;le++)n.deleteFramebuffer(T.__webglFramebuffer[Z][le]);else n.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)n.deleteFramebuffer(T.__webglFramebuffer[Z]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const O=A.textures;for(let Z=0,le=O.length;Z<le;Z++){const J=i.get(O[Z]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(O[Z])}i.remove(A)}let L=0;function F(){L=0}function U(){const A=L;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),L+=1,A}function V(A){const T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function B(A,T){const O=i.get(A);if(A.isVideoTexture&&K(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(O,A,T);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+T)}function H(A,T){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){C(O,A,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+T)}function ee(A,T){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){C(O,A,T);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+T)}function Y(A,T){const O=i.get(A);if(A.version>0&&O.__version!==A.version){z(O,A,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+T)}const te={[Ir]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[Ia]:n.MIRRORED_REPEAT},ue={[$t]:n.NEAREST,[Yd]:n.NEAREST_MIPMAP_NEAREST,[is]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[_a]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},ye={[Ep]:n.NEVER,[Ip]:n.ALWAYS,[wp]:n.LESS,[sh]:n.LEQUAL,[Ap]:n.EQUAL,[Pp]:n.GEQUAL,[Rp]:n.GREATER,[Cp]:n.NOTEQUAL};function Ae(A,T){if(T.type===Rn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===cn||T.magFilter===_a||T.magFilter===is||T.magFilter===Zn||T.minFilter===cn||T.minFilter===_a||T.minFilter===is||T.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,te[T.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,te[T.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,te[T.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ue[T.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ue[T.minFilter]),T.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==is&&T.minFilter!==Zn||T.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function k(A,T){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",E));const Z=T.source;let le=h.get(Z);le===void 0&&(le={},h.set(Z,le));const J=V(T);if(J!==A.__cacheKey){le[J]===void 0&&(le[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),le[J].usedTimes++;const Pe=le[A.__cacheKey];Pe!==void 0&&(le[A.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(T)),A.__cacheKey=J,A.__webglTexture=le[J].texture}return O}function se(A,T,O){return Math.floor(Math.floor(A/O)/T)}function he(A,T,O,Z){const J=A.updateRanges;if(J.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,O,Z,T.data);else{J.sort((me,xe)=>me.start-xe.start);let Pe=0;for(let me=1;me<J.length;me++){const xe=J[Pe],Be=J[me],Oe=xe.start+xe.count,Ee=se(Be.start,T.width,4),$e=se(xe.start,T.width,4);Be.start<=Oe+1&&Ee===$e&&se(Be.start+Be.count-1,T.width,4)===Ee?xe.count=Math.max(xe.count,Be.start+Be.count-xe.start):(++Pe,J[Pe]=Be)}J.length=Pe+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let me=0,xe=J.length;me<xe;me++){const Be=J[me],Oe=Math.floor(Be.start/4),Ee=Math.ceil(Be.count/4),$e=Oe%T.width,G=Math.floor(Oe/T.width),Me=Ee,q=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,$e,G,Me,q,O,Z,T.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function C(A,T,O){let Z=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=n.TEXTURE_3D);const le=k(A,T),J=T.source;t.bindTexture(Z,A.__webglTexture,n.TEXTURE0+O);const Pe=i.get(J);if(J.version!==Pe.__version||le===!0){t.activeTexture(n.TEXTURE0+O);const fe=ot.getPrimaries(ot.workingColorSpace),Ie=T.colorSpace===mi?null:ot.getPrimaries(T.colorSpace),Le=T.colorSpace===mi||fe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let me=x(T.image,!1,r.maxTextureSize);me=re(T,me);const xe=s.convert(T.format,T.colorSpace),Be=s.convert(T.type);let Oe=g(T.internalFormat,xe,Be,T.colorSpace,T.isVideoTexture);Ae(Z,T);let Ee;const $e=T.mipmaps,G=T.isVideoTexture!==!0,Me=Pe.__version===void 0||le===!0,q=J.dataReady,ge=M(T,me);if(T.isDepthTexture)Oe=v(T.format===ws,T.type),Me&&(G?t.texStorage2D(n.TEXTURE_2D,1,Oe,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Oe,me.width,me.height,0,xe,Be,null));else if(T.isDataTexture)if($e.length>0){G&&Me&&t.texStorage2D(n.TEXTURE_2D,ge,Oe,$e[0].width,$e[0].height);for(let ae=0,ce=$e.length;ae<ce;ae++)Ee=$e[ae],G?q&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Ee.width,Ee.height,xe,Be,Ee.data):t.texImage2D(n.TEXTURE_2D,ae,Oe,Ee.width,Ee.height,0,xe,Be,Ee.data);T.generateMipmaps=!1}else G?(Me&&t.texStorage2D(n.TEXTURE_2D,ge,Oe,me.width,me.height),q&&he(T,me,xe,Be)):t.texImage2D(n.TEXTURE_2D,0,Oe,me.width,me.height,0,xe,Be,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Oe,$e[0].width,$e[0].height,me.depth);for(let ae=0,ce=$e.length;ae<ce;ae++)if(Ee=$e[ae],T.format!==gn)if(xe!==null)if(G){if(q)if(T.layerUpdates.size>0){const Se=Hu(Ee.width,Ee.height,T.format,T.type);for(const Ke of T.layerUpdates){const ct=Ee.data.subarray(Ke*Se/Ee.data.BYTES_PER_ELEMENT,(Ke+1)*Se/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Ke,Ee.width,Ee.height,1,xe,ct)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Ee.width,Ee.height,me.depth,xe,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Oe,Ee.width,Ee.height,me.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Ee.width,Ee.height,me.depth,xe,Be,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Oe,Ee.width,Ee.height,me.depth,0,xe,Be,Ee.data)}else{G&&Me&&t.texStorage2D(n.TEXTURE_2D,ge,Oe,$e[0].width,$e[0].height);for(let ae=0,ce=$e.length;ae<ce;ae++)Ee=$e[ae],T.format!==gn?xe!==null?G?q&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Ee.width,Ee.height,xe,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Oe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?q&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Ee.width,Ee.height,xe,Be,Ee.data):t.texImage2D(n.TEXTURE_2D,ae,Oe,Ee.width,Ee.height,0,xe,Be,Ee.data)}else if(T.isDataArrayTexture)if(G){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Oe,me.width,me.height,me.depth),q)if(T.layerUpdates.size>0){const ae=Hu(me.width,me.height,T.format,T.type);for(const ce of T.layerUpdates){const Se=me.data.subarray(ce*ae/me.data.BYTES_PER_ELEMENT,(ce+1)*ae/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,me.width,me.height,1,xe,Be,Se)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,xe,Be,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,me.width,me.height,me.depth,0,xe,Be,me.data);else if(T.isData3DTexture)G?(Me&&t.texStorage3D(n.TEXTURE_3D,ge,Oe,me.width,me.height,me.depth),q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,xe,Be,me.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,me.width,me.height,me.depth,0,xe,Be,me.data);else if(T.isFramebufferTexture){if(Me)if(G)t.texStorage2D(n.TEXTURE_2D,ge,Oe,me.width,me.height);else{let ae=me.width,ce=me.height;for(let Se=0;Se<ge;Se++)t.texImage2D(n.TEXTURE_2D,Se,Oe,ae,ce,0,xe,Be,null),ae>>=1,ce>>=1}}else if($e.length>0){if(G&&Me){const ae=Te($e[0]);t.texStorage2D(n.TEXTURE_2D,ge,Oe,ae.width,ae.height)}for(let ae=0,ce=$e.length;ae<ce;ae++)Ee=$e[ae],G?q&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,xe,Be,Ee):t.texImage2D(n.TEXTURE_2D,ae,Oe,xe,Be,Ee);T.generateMipmaps=!1}else if(G){if(Me){const ae=Te(me);t.texStorage2D(n.TEXTURE_2D,ge,Oe,ae.width,ae.height)}q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Be,me)}else t.texImage2D(n.TEXTURE_2D,0,Oe,xe,Be,me);m(T)&&f(Z),Pe.__version=J.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function z(A,T,O){if(T.image.length!==6)return;const Z=k(A,T),le=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);const J=i.get(le);if(le.version!==J.__version||Z===!0){t.activeTexture(n.TEXTURE0+O);const Pe=ot.getPrimaries(ot.workingColorSpace),fe=T.colorSpace===mi?null:ot.getPrimaries(T.colorSpace),Ie=T.colorSpace===mi||Pe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Le=T.isCompressedTexture||T.image[0].isCompressedTexture,me=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let ce=0;ce<6;ce++)!Le&&!me?xe[ce]=x(T.image[ce],!0,r.maxCubemapSize):xe[ce]=me?T.image[ce].image:T.image[ce],xe[ce]=re(T,xe[ce]);const Be=xe[0],Oe=s.convert(T.format,T.colorSpace),Ee=s.convert(T.type),$e=g(T.internalFormat,Oe,Ee,T.colorSpace),G=T.isVideoTexture!==!0,Me=J.__version===void 0||Z===!0,q=le.dataReady;let ge=M(T,Be);Ae(n.TEXTURE_CUBE_MAP,T);let ae;if(Le){G&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,$e,Be.width,Be.height);for(let ce=0;ce<6;ce++){ae=xe[ce].mipmaps;for(let Se=0;Se<ae.length;Se++){const Ke=ae[Se];T.format!==gn?Oe!==null?G?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,0,0,Ke.width,Ke.height,Oe,Ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,$e,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,0,0,Ke.width,Ke.height,Oe,Ee,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,$e,Ke.width,Ke.height,0,Oe,Ee,Ke.data)}}}else{if(ae=T.mipmaps,G&&Me){ae.length>0&&ge++;const ce=Te(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,$e,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(me){G?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,xe[ce].width,xe[ce].height,Oe,Ee,xe[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,$e,xe[ce].width,xe[ce].height,0,Oe,Ee,xe[ce].data);for(let Se=0;Se<ae.length;Se++){const ct=ae[Se].image[ce].image;G?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,0,0,ct.width,ct.height,Oe,Ee,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,$e,ct.width,ct.height,0,Oe,Ee,ct.data)}}else{G?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Oe,Ee,xe[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,$e,Oe,Ee,xe[ce]);for(let Se=0;Se<ae.length;Se++){const Ke=ae[Se];G?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,0,0,Oe,Ee,Ke.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,$e,Oe,Ee,Ke.image[ce])}}}m(T)&&f(n.TEXTURE_CUBE_MAP),J.__version=le.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function N(A,T,O,Z,le,J){const Pe=s.convert(O.format,O.colorSpace),fe=s.convert(O.type),Ie=g(O.internalFormat,Pe,fe,O.colorSpace),Le=i.get(T),me=i.get(O);if(me.__renderTarget=T,!Le.__hasExternalTextures){const xe=Math.max(1,T.width>>J),Be=Math.max(1,T.height>>J);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,J,Ie,xe,Be,T.depth,0,Pe,fe,null):t.texImage2D(le,J,Ie,xe,Be,0,Pe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),I(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,le,me.__webglTexture,0,Fe(T)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,le,me.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(A,T,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),T.depthBuffer){const Z=T.depthTexture,le=Z&&Z.isDepthTexture?Z.type:null,J=v(T.stencilBuffer,le),Pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Fe(T);I(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,J,T.width,T.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,A)}else{const Z=T.textures;for(let le=0;le<Z.length;le++){const J=Z[le],Pe=s.convert(J.format,J.colorSpace),fe=s.convert(J.type),Ie=g(J.internalFormat,Pe,fe,J.colorSpace),Le=Fe(T);O&&I(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Ie,T.width,T.height):I(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Ie,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(A,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const le=Z.__webglTexture,J=Fe(T);if(T.depthTexture.format===Es)I(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(T.depthTexture.format===ws)I(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function _e(A){const T=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){const Z=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){const le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",le)};Z.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=Z}if(A.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const Z=A.texture.mipmaps;Z&&Z.length>0?oe(T.__webglFramebuffer[0],A):oe(T.__webglFramebuffer,A)}else if(O){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=n.createRenderbuffer(),Q(T.__webglDepthbuffer[Z],A,!1);else{const le=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,J)}}else{const Z=A.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Q(T.__webglDepthbuffer,A,!1);else{const le=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,J)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(A,T,O){const Z=i.get(A);T!==void 0&&N(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&_e(A)}function D(A){const T=A.texture,O=i.get(A),Z=i.get(T);A.addEventListener("dispose",w);const le=A.textures,J=A.isWebGLCubeRenderTarget===!0,Pe=le.length>1;if(Pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=T.version,a.memory.textures++),J){O.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[fe]=[];for(let Ie=0;Ie<T.mipmaps.length;Ie++)O.__webglFramebuffer[fe][Ie]=n.createFramebuffer()}else O.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)O.__webglFramebuffer[fe]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let fe=0,Ie=le.length;fe<Ie;fe++){const Le=i.get(le[fe]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&I(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let fe=0;fe<le.length;fe++){const Ie=le[fe];O.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[fe]);const Le=s.convert(Ie.format,Ie.colorSpace),me=s.convert(Ie.type),xe=g(Ie.internalFormat,Le,me,Ie.colorSpace,A.isXRRenderTarget===!0),Be=Fe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,xe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,O.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)N(O.__webglFramebuffer[fe][Ie],A,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie);else N(O.__webglFramebuffer[fe],A,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(T)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let fe=0,Ie=le.length;fe<Ie;fe++){const Le=le[fe],me=i.get(Le);let xe=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,me.__webglTexture),Ae(xe,Le),N(O.__webglFramebuffer,A,Le,n.COLOR_ATTACHMENT0+fe,xe,0),m(Le)&&f(xe)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),Ae(fe,T),T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)N(O.__webglFramebuffer[Ie],A,T,n.COLOR_ATTACHMENT0,fe,Ie);else N(O.__webglFramebuffer,A,T,n.COLOR_ATTACHMENT0,fe,0);m(T)&&f(fe),t.unbindTexture()}A.depthBuffer&&_e(A)}function pe(A){const T=A.textures;for(let O=0,Z=T.length;O<Z;O++){const le=T[O];if(m(le)){const J=y(A),Pe=i.get(le).__webglTexture;t.bindTexture(J,Pe),f(J),t.unbindTexture()}}}const Ce=[],De=[];function ve(A){if(A.samples>0){if(I(A)===!1){const T=A.textures,O=A.width,Z=A.height;let le=n.COLOR_BUFFER_BIT;const J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(A),fe=T.length>1;if(fe)for(let Le=0;Le<T.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ie=A.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Le=0;Le<T.length;Le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Le]);const me=i.get(T[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,O,Z,0,0,O,Z,le,n.NEAREST),l===!0&&(Ce.length=0,De.length=0,Ce.push(n.COLOR_ATTACHMENT0+Le),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ce.push(J),De.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Le=0;Le<T.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Le]);const me=i.get(T[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const T=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Fe(A){return Math.min(r.maxSamples,A.samples)}function I(A){const T=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function K(A){const T=a.render.frame;u.get(A)!==T&&(u.set(A,T),A.update())}function re(A,T){const O=A.colorSpace,Z=A.format,le=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Zt&&O!==mi&&(ot.getTransfer(O)===_t?(Z!==gn||le!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}function Te(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=ee,this.setTextureCube=Y,this.rebindTextures=de,this.setupRenderTarget=D,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=N,this.useMultisampledRTT=I}function Bv(n,e){function t(i,r=mi){let s;const a=ot.getTransfer(r);if(i===On)return n.UNSIGNED_BYTE;if(i===uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zd)return n.BYTE;if(i===Jd)return n.SHORT;if(i===Ss)return n.UNSIGNED_SHORT;if(i===cc)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===Ds)return n.HALF_FLOAT;if(i===th)return n.ALPHA;if(i===nh)return n.RGB;if(i===gn)return n.RGBA;if(i===Es)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===hc)return n.RED;if(i===fc)return n.RED_INTEGER;if(i===ih)return n.RG;if(i===pc)return n.RG_INTEGER;if(i===mc)return n.RGBA_INTEGER;if(i===xa||i===va||i===ya||i===Ma)if(a===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gl||i===_l||i===xl||i===vl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_l)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===Ml||i===bl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yl||i===Ml)return a===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===bl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sl||i===Tl||i===El||i===wl||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Ul||i===Nl||i===Fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===El)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Al)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Il)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ll)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ul)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kl||i===Ol||i===Bl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===kl)return a===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ol)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zl||i===Hl||i===Gl||i===Vl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===zl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`;class Gv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Sh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ti({vertexShader:zv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vv extends Br{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,_=null;const x=typeof XRWebGLBinding<"u",m=new Gv,f={},y=t.getContextAttributes();let g=null,v=null;const M=[],E=[],w=new Ze;let R=null;const S=new en;S.viewport=new dt;const b=new en;b.viewport=new dt;const L=[S,b],F=new tg;let U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let z=M[C];return z===void 0&&(z=new To,M[C]=z),z.getTargetRaySpace()},this.getControllerGrip=function(C){let z=M[C];return z===void 0&&(z=new To,M[C]=z),z.getGripSpace()},this.getHand=function(C){let z=M[C];return z===void 0&&(z=new To,M[C]=z),z.getHandSpace()};function B(C){const z=E.indexOf(C.inputSource);if(z===-1)return;const N=M[z];N!==void 0&&(N.update(C.inputSource,C.frame,c||a),N.dispatchEvent({type:C.type,data:C.inputSource}))}function H(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",ee);for(let C=0;C<M.length;C++){const z=E[C];z!==null&&(E[C]=null,M[C].disconnect(z))}U=null,V=null,m.reset();for(const C in f)delete f[C];e.setRenderTarget(g),p=null,h=null,d=null,r=null,v=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){s=C,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){o=C,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(C){if(r=C,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",H),r.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let N=null,Q=null,oe=null;y.depth&&(oe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,N=y.stencil?ws:Es,Q=y.stencil?Ts:$i);const _e={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(_e),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new Si(h.textureWidth,h.textureHeight,{format:gn,type:On,depthTexture:new bh(h.textureWidth,h.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const N={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,N),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Si(p.framebufferWidth,p.framebufferHeight,{format:gn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(C){for(let z=0;z<C.removed.length;z++){const N=C.removed[z],Q=E.indexOf(N);Q>=0&&(E[Q]=null,M[Q].disconnect(N))}for(let z=0;z<C.added.length;z++){const N=C.added[z];let Q=E.indexOf(N);if(Q===-1){for(let _e=0;_e<M.length;_e++)if(_e>=E.length){E.push(N),Q=_e;break}else if(E[_e]===null){E[_e]=N,Q=_e;break}if(Q===-1)break}const oe=M[Q];oe&&oe.connect(N)}}const Y=new W,te=new W;function ue(C,z,N){Y.setFromMatrixPosition(z.matrixWorld),te.setFromMatrixPosition(N.matrixWorld);const Q=Y.distanceTo(te),oe=z.projectionMatrix.elements,_e=N.projectionMatrix.elements,de=oe[14]/(oe[10]-1),D=oe[14]/(oe[10]+1),pe=(oe[9]+1)/oe[5],Ce=(oe[9]-1)/oe[5],De=(oe[8]-1)/oe[0],ve=(_e[8]+1)/_e[0],Fe=de*De,I=de*ve,K=Q/(-De+ve),re=K*-De;if(z.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(re),C.translateZ(K),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),oe[10]===-1)C.projectionMatrix.copy(z.projectionMatrix),C.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const Te=de+K,A=D+K,T=Fe-re,O=I+(Q-re),Z=pe*D/A*Te,le=Ce*D/A*Te;C.projectionMatrix.makePerspective(T,O,Z,le,Te,A),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function ye(C,z){z===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(z.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(r===null)return;let z=C.near,N=C.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(N=m.depthFar)),F.near=b.near=S.near=z,F.far=b.far=S.far=N,(U!==F.near||V!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,V=F.far),F.layers.mask=C.layers.mask|6,S.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;const Q=C.parent,oe=F.cameras;ye(F,Q);for(let _e=0;_e<oe.length;_e++)ye(oe[_e],Q);oe.length===2?ue(F,S,b):F.projectionMatrix.copy(S.projectionMatrix),Ae(C,F,Q)};function Ae(C,z,N){N===null?C.matrix.copy(z.matrixWorld):(C.matrix.copy(N.matrixWorld),C.matrix.invert(),C.matrix.multiply(z.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(z.projectionMatrix),C.projectionMatrixInverse.copy(z.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Lr*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(C){l=C,h!==null&&(h.fixedFoveation=C),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=C)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(C){return f[C]};let k=null;function se(C,z){if(u=z.getViewerPose(c||a),_=z,u!==null){const N=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Q=!1;N.length!==F.cameras.length&&(F.cameras.length=0,Q=!0);for(let D=0;D<N.length;D++){const pe=N[D];let Ce=null;if(p!==null)Ce=p.getViewport(pe);else{const ve=d.getViewSubImage(h,pe);Ce=ve.viewport,D===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let De=L[D];De===void 0&&(De=new en,De.layers.enable(D),De.viewport=new dt,L[D]=De),De.matrix.fromArray(pe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(pe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),D===0&&(F.matrix.copy(De.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Q===!0&&F.cameras.push(De)}const oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const D=d.getDepthInformation(N[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let D=0;D<N.length;D++){const pe=N[D].camera;if(pe){let Ce=f[pe];Ce||(Ce=new Sh,f[pe]=Ce);const De=d.getCameraImage(pe);Ce.sourceTexture=De}}}}for(let N=0;N<M.length;N++){const Q=E[N],oe=M[N];Q!==null&&oe!==void 0&&oe.update(Q,z,c||a)}k&&k(C,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),_=null}const he=new Rh;he.setAnimationLoop(se),this.setAnimationLoop=function(C){k=C},this.dispose=function(){}}}const Di=new vn,Wv=new tt;function Xv(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,fh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,y,g,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(s(m,f),_(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,g):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===tn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===tn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),g=y.envMap,v=y.envMapRotation;g&&(m.envMap.value=g,Di.copy(v),Di.x*=-1,Di.y*=-1,Di.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(Di)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,g){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=g*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function qv(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,g){const v=g.program;i.uniformBlockBinding(y,v)}function c(y,g){let v=r[y.id];v===void 0&&(_(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",m));const M=g.program;i.updateUBOMapping(y,M);const E=e.render.frame;s[y.id]!==E&&(h(y),s[y.id]=E)}function u(y){const g=d();y.__bindingPointIndex=g;const v=n.createBuffer(),M=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,v),v}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const g=r[y.id],v=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let E=0,w=v.length;E<w;E++){const R=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,b=R.length;S<b;S++){const L=R[S];if(p(L,E,S,M)===!0){const F=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let B=0;B<U.length;B++){const H=U[B],ee=x(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,F+V,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,V),V+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,g,v,M){const E=y.value,w=g+"_"+v;if(M[w]===void 0)return typeof E=="number"||typeof E=="boolean"?M[w]=E:M[w]=E.clone(),!0;{const R=M[w];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return M[w]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function _(y){const g=y.uniforms;let v=0;const M=16;for(let w=0,R=g.length;w<R;w++){const S=Array.isArray(g[w])?g[w]:[g[w]];for(let b=0,L=S.length;b<L;b++){const F=S[b],U=Array.isArray(F.value)?F.value:[F.value];for(let V=0,B=U.length;V<B;V++){const H=U[V],ee=x(H),Y=v%M,te=Y%ee.boundary,ue=Y+te;v+=te,ue!==0&&M-ue<ee.storage&&(v+=M-ue),F.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=ee.storage}}}const E=v%M;return E>0&&(v+=M-E),y.__size=v,y.__cache={},this}function x(y){const g={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function m(y){const g=y.target;g.removeEventListener("dispose",m);const v=a.indexOf(g.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function f(){for(const y in r)n.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class Kv{constructor(e={}){const{canvas:t=jp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const y=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=Ct;let E=0,w=0,R=null,S=-1,b=null;const L=new dt,F=new dt;let U=null;const V=new Ge(0);let B=0,H=t.width,ee=t.height,Y=1,te=null,ue=null;const ye=new dt(0,0,H,ee),Ae=new dt(0,0,H,ee);let k=!1;const se=new yc;let he=!1,C=!1;const z=new tt,N=new W,Q=new dt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function de(){return R===null?Y:1}let D=i;function pe(P,j){return t.getContext(P,j)}try{const P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lc}`),t.addEventListener("webglcontextlost",q,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ae,!1),D===null){const j="webgl2";if(D=pe(j,P),D===null)throw pe(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ce,De,ve,Fe,I,K,re,Te,A,T,O,Z,le,J,Pe,fe,Ie,Le,me,xe,Be,Oe,Ee,$e;function G(){Ce=new ix(D),Ce.init(),Oe=new Bv(D,Ce),De=new Y_(D,Ce,e,Oe),ve=new kv(D,Ce),De.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),Fe=new ax(D),I=new Tv,K=new Ov(D,Ce,ve,I,De,Oe,Fe),re=new J_(v),Te=new nx(v),A=new hg(D),Ee=new j_(D,A),T=new rx(D,A,Fe,Ee),O=new lx(D,T,A,Fe),me=new ox(D,De,K),fe=new Z_(I),Z=new Sv(v,re,Te,Ce,De,Ee,fe),le=new Xv(v,I),J=new wv,Pe=new Lv(Ce),Le=new K_(v,re,Te,ve,O,p,l),Ie=new Nv(v,O,De),$e=new qv(D,Fe,De,ve),xe=new $_(D,Ce,Fe),Be=new sx(D,Ce,Fe),Fe.programs=Z.programs,v.capabilities=De,v.extensions=Ce,v.properties=I,v.renderLists=J,v.shadowMap=Ie,v.state=ve,v.info=Fe}G();const Me=new Vv(v,D);this.xr=Me,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const P=Ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(P){P!==void 0&&(Y=P,this.setSize(H,ee,!1))},this.getSize=function(P){return P.set(H,ee)},this.setSize=function(P,j,ne=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=P,ee=j,t.width=Math.floor(P*Y),t.height=Math.floor(j*Y),ne===!0&&(t.style.width=P+"px",t.style.height=j+"px"),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(H*Y,ee*Y).floor()},this.setDrawingBufferSize=function(P,j,ne){H=P,ee=j,Y=ne,t.width=Math.floor(P*ne),t.height=Math.floor(j*ne),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(ye)},this.setViewport=function(P,j,ne,ie){P.isVector4?ye.set(P.x,P.y,P.z,P.w):ye.set(P,j,ne,ie),ve.viewport(L.copy(ye).multiplyScalar(Y).round())},this.getScissor=function(P){return P.copy(Ae)},this.setScissor=function(P,j,ne,ie){P.isVector4?Ae.set(P.x,P.y,P.z,P.w):Ae.set(P,j,ne,ie),ve.scissor(F.copy(Ae).multiplyScalar(Y).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(P){ve.setScissorTest(k=P)},this.setOpaqueSort=function(P){te=P},this.setTransparentSort=function(P){ue=P},this.getClearColor=function(P){return P.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,ne=!0){let ie=0;if(P){let $=!1;if(R!==null){const be=R.texture.format;$=be===mc||be===pc||be===fc}if($){const be=R.texture.type,Re=be===On||be===$i||be===Ss||be===Ts||be===uc||be===dc,ke=Le.getClearColor(),Ne=Le.getClearAlpha(),We=ke.r,je=ke.g,He=ke.b;Re?(_[0]=We,_[1]=je,_[2]=He,_[3]=Ne,D.clearBufferuiv(D.COLOR,0,_)):(x[0]=We,x[1]=je,x[2]=He,x[3]=Ne,D.clearBufferiv(D.COLOR,0,x))}else ie|=D.COLOR_BUFFER_BIT}j&&(ie|=D.DEPTH_BUFFER_BIT),ne&&(ie|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Le.dispose(),J.dispose(),Pe.dispose(),I.dispose(),re.dispose(),Te.dispose(),O.dispose(),Ee.dispose(),$e.dispose(),Z.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",In),Me.removeEventListener("sessionend",Uc),wi.stop()};function q(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const P=Fe.autoReset,j=Ie.enabled,ne=Ie.autoUpdate,ie=Ie.needsUpdate,$=Ie.type;G(),Fe.autoReset=P,Ie.enabled=j,Ie.autoUpdate=ne,Ie.needsUpdate=ie,Ie.type=$}function ae(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ce(P){const j=P.target;j.removeEventListener("dispose",ce),Se(j)}function Se(P){Ke(P),I.remove(P)}function Ke(P){const j=I.get(P).programs;j!==void 0&&(j.forEach(function(ne){Z.releaseProgram(ne)}),P.isShaderMaterial&&Z.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,ne,ie,$,be){j===null&&(j=oe);const Re=$.isMesh&&$.matrixWorld.determinant()<0,ke=Vh(P,j,ne,ie,$);ve.setMaterial(ie,Re);let Ne=ne.index,We=1;if(ie.wireframe===!0){if(Ne=T.getWireframeAttribute(ne),Ne===void 0)return;We=2}const je=ne.drawRange,He=ne.attributes.position;let st=je.start*We,gt=(je.start+je.count)*We;be!==null&&(st=Math.max(st,be.start*We),gt=Math.min(gt,(be.start+be.count)*We)),Ne!==null?(st=Math.max(st,0),gt=Math.min(gt,Ne.count)):He!=null&&(st=Math.max(st,0),gt=Math.min(gt,He.count));const Tt=gt-st;if(Tt<0||Tt===1/0)return;Ee.setup($,ie,ke,ne,Ne);let vt,xt=xe;if(Ne!==null&&(vt=A.get(Ne),xt=Be,xt.setIndex(vt)),$.isMesh)ie.wireframe===!0?(ve.setLineWidth(ie.wireframeLinewidth*de()),xt.setMode(D.LINES)):xt.setMode(D.TRIANGLES);else if($.isLine){let Ve=ie.linewidth;Ve===void 0&&(Ve=1),ve.setLineWidth(Ve*de()),$.isLineSegments?xt.setMode(D.LINES):$.isLineLoop?xt.setMode(D.LINE_LOOP):xt.setMode(D.LINE_STRIP)}else $.isPoints?xt.setMode(D.POINTS):$.isSprite&&xt.setMode(D.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))xt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ve=$._multiDrawStarts,bt=$._multiDrawCounts,ut=$._multiDrawCount,nn=Ne?A.get(Ne).bytesPerElement:1,Yi=I.get(ie).currentProgram.getUniforms();for(let rn=0;rn<ut;rn++)Yi.setValue(D,"_gl_DrawID",rn),xt.render(Ve[rn]/nn,bt[rn])}else if($.isInstancedMesh)xt.renderInstances(st,Tt,$.count);else if(ne.isInstancedBufferGeometry){const Ve=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,bt=Math.min(ne.instanceCount,Ve);xt.renderInstances(st,Tt,bt)}else xt.render(st,Tt)};function ct(P,j,ne){P.transparent===!0&&P.side===Un&&P.forceSinglePass===!1?(P.side=tn,P.needsUpdate=!0,Os(P,j,ne),P.side=ni,P.needsUpdate=!0,Os(P,j,ne),P.side=Un):Os(P,j,ne)}this.compile=function(P,j,ne=null){ne===null&&(ne=P),f=Pe.get(ne),f.init(j),g.push(f),ne.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(f.pushLight($),$.castShadow&&f.pushShadow($))}),P!==ne&&P.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(f.pushLight($),$.castShadow&&f.pushShadow($))}),f.setupLights();const ie=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const be=$.material;if(be)if(Array.isArray(be))for(let Re=0;Re<be.length;Re++){const ke=be[Re];ct(ke,ne,$),ie.add(ke)}else ct(be,ne,$),ie.add(be)}),f=g.pop(),ie},this.compileAsync=function(P,j,ne=null){const ie=this.compile(P,j,ne);return new Promise($=>{function be(){if(ie.forEach(function(Re){I.get(Re).currentProgram.isReady()&&ie.delete(Re)}),ie.size===0){$(P);return}setTimeout(be,10)}Ce.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let lt=null;function yn(P){lt&&lt(P)}function In(){wi.stop()}function Uc(){wi.start()}const wi=new Rh;wi.setAnimationLoop(yn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(P){lt=P,Me.setAnimationLoop(P),P===null?wi.stop():wi.start()},Me.addEventListener("sessionstart",In),Me.addEventListener("sessionend",Uc),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(j),j=Me.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,j,R),f=Pe.get(P,g.length),f.init(j),g.push(f),z.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),se.setFromProjectionMatrix(z,Fn,j.reversedDepth),C=this.localClippingEnabled,he=fe.init(this.clippingPlanes,C),m=J.get(P,y.length),m.init(),y.push(m),Me.enabled===!0&&Me.isPresenting===!0){const be=v.xr.getDepthSensingMesh();be!==null&&Ya(be,j,-1/0,v.sortObjects)}Ya(P,j,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(te,ue),_e=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,_e&&Le.addToRenderList(m,P),this.info.render.frame++,he===!0&&fe.beginShadows();const ne=f.state.shadowsArray;Ie.render(ne,P,j),he===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=m.opaque,$=m.transmissive;if(f.setupLights(),j.isArrayCamera){const be=j.cameras;if($.length>0)for(let Re=0,ke=be.length;Re<ke;Re++){const Ne=be[Re];Fc(ie,$,P,Ne)}_e&&Le.render(P);for(let Re=0,ke=be.length;Re<ke;Re++){const Ne=be[Re];Nc(m,P,Ne,Ne.viewport)}}else $.length>0&&Fc(ie,$,P,j),_e&&Le.render(P),Nc(m,P,j);R!==null&&w===0&&(K.updateMultisampleRenderTarget(R),K.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(v,P,j),Ee.resetDefaultState(),S=-1,b=null,g.pop(),g.length>0?(f=g[g.length-1],he===!0&&fe.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ya(P,j,ne,ie){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||se.intersectsSprite(P)){ie&&Q.setFromMatrixPosition(P.matrixWorld).applyMatrix4(z);const Re=O.update(P),ke=P.material;ke.visible&&m.push(P,Re,ke,ne,Q.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||se.intersectsObject(P))){const Re=O.update(P),ke=P.material;if(ie&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Q.copy(P.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Q.copy(Re.boundingSphere.center)),Q.applyMatrix4(P.matrixWorld).applyMatrix4(z)),Array.isArray(ke)){const Ne=Re.groups;for(let We=0,je=Ne.length;We<je;We++){const He=Ne[We],st=ke[He.materialIndex];st&&st.visible&&m.push(P,Re,st,ne,Q.z,He)}}else ke.visible&&m.push(P,Re,ke,ne,Q.z,null)}}const be=P.children;for(let Re=0,ke=be.length;Re<ke;Re++)Ya(be[Re],j,ne,ie)}function Nc(P,j,ne,ie){const $=P.opaque,be=P.transmissive,Re=P.transparent;f.setupLightsView(ne),he===!0&&fe.setGlobalState(v.clippingPlanes,ne),ie&&ve.viewport(L.copy(ie)),$.length>0&&ks($,j,ne),be.length>0&&ks(be,j,ne),Re.length>0&&ks(Re,j,ne),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Fc(P,j,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ie.id]===void 0&&(f.state.transmissionRenderTarget[ie.id]=new Si(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?Ds:On,minFilter:Zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const be=f.state.transmissionRenderTarget[ie.id],Re=ie.viewport||L;be.setSize(Re.z*v.transmissionResolutionScale,Re.w*v.transmissionResolutionScale);const ke=v.getRenderTarget(),Ne=v.getActiveCubeFace(),We=v.getActiveMipmapLevel();v.setRenderTarget(be),v.getClearColor(V),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),_e&&Le.render(ne);const je=v.toneMapping;v.toneMapping=bi;const He=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),f.setupLightsView(ie),he===!0&&fe.setGlobalState(v.clippingPlanes,ie),ks(P,ne,ie),K.updateMultisampleRenderTarget(be),K.updateRenderTargetMipmap(be),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let gt=0,Tt=j.length;gt<Tt;gt++){const vt=j[gt],xt=vt.object,Ve=vt.geometry,bt=vt.material,ut=vt.group;if(bt.side===Un&&xt.layers.test(ie.layers)){const nn=bt.side;bt.side=tn,bt.needsUpdate=!0,kc(xt,ne,ie,Ve,bt,ut),bt.side=nn,bt.needsUpdate=!0,st=!0}}st===!0&&(K.updateMultisampleRenderTarget(be),K.updateRenderTargetMipmap(be))}v.setRenderTarget(ke,Ne,We),v.setClearColor(V,B),He!==void 0&&(ie.viewport=He),v.toneMapping=je}function ks(P,j,ne){const ie=j.isScene===!0?j.overrideMaterial:null;for(let $=0,be=P.length;$<be;$++){const Re=P[$],ke=Re.object,Ne=Re.geometry,We=Re.group;let je=Re.material;je.allowOverride===!0&&ie!==null&&(je=ie),ke.layers.test(ne.layers)&&kc(ke,j,ne,Ne,je,We)}}function kc(P,j,ne,ie,$,be){P.onBeforeRender(v,j,ne,ie,$,be),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(v,j,ne,ie,P,be),$.transparent===!0&&$.side===Un&&$.forceSinglePass===!1?($.side=tn,$.needsUpdate=!0,v.renderBufferDirect(ne,j,ie,$,P,be),$.side=ni,$.needsUpdate=!0,v.renderBufferDirect(ne,j,ie,$,P,be),$.side=Un):v.renderBufferDirect(ne,j,ie,$,P,be),P.onAfterRender(v,j,ne,ie,$,be)}function Os(P,j,ne){j.isScene!==!0&&(j=oe);const ie=I.get(P),$=f.state.lights,be=f.state.shadowsArray,Re=$.state.version,ke=Z.getParameters(P,$.state,be,j,ne),Ne=Z.getProgramCacheKey(ke);let We=ie.programs;ie.environment=P.isMeshStandardMaterial?j.environment:null,ie.fog=j.fog,ie.envMap=(P.isMeshStandardMaterial?Te:re).get(P.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,We===void 0&&(P.addEventListener("dispose",ce),We=new Map,ie.programs=We);let je=We.get(Ne);if(je!==void 0){if(ie.currentProgram===je&&ie.lightsStateVersion===Re)return Bc(P,ke),je}else ke.uniforms=Z.getUniforms(P),P.onBeforeCompile(ke,v),je=Z.acquireProgram(ke,Ne),We.set(Ne,je),ie.uniforms=ke.uniforms;const He=ie.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(He.clippingPlanes=fe.uniform),Bc(P,ke),ie.needsLights=Xh(P),ie.lightsStateVersion=Re,ie.needsLights&&(He.ambientLightColor.value=$.state.ambient,He.lightProbe.value=$.state.probe,He.directionalLights.value=$.state.directional,He.directionalLightShadows.value=$.state.directionalShadow,He.spotLights.value=$.state.spot,He.spotLightShadows.value=$.state.spotShadow,He.rectAreaLights.value=$.state.rectArea,He.ltc_1.value=$.state.rectAreaLTC1,He.ltc_2.value=$.state.rectAreaLTC2,He.pointLights.value=$.state.point,He.pointLightShadows.value=$.state.pointShadow,He.hemisphereLights.value=$.state.hemi,He.directionalShadowMap.value=$.state.directionalShadowMap,He.directionalShadowMatrix.value=$.state.directionalShadowMatrix,He.spotShadowMap.value=$.state.spotShadowMap,He.spotLightMatrix.value=$.state.spotLightMatrix,He.spotLightMap.value=$.state.spotLightMap,He.pointShadowMap.value=$.state.pointShadowMap,He.pointShadowMatrix.value=$.state.pointShadowMatrix),ie.currentProgram=je,ie.uniformsList=null,je}function Oc(P){if(P.uniformsList===null){const j=P.currentProgram.getUniforms();P.uniformsList=ba.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Bc(P,j){const ne=I.get(P);ne.outputColorSpace=j.outputColorSpace,ne.batching=j.batching,ne.batchingColor=j.batchingColor,ne.instancing=j.instancing,ne.instancingColor=j.instancingColor,ne.instancingMorph=j.instancingMorph,ne.skinning=j.skinning,ne.morphTargets=j.morphTargets,ne.morphNormals=j.morphNormals,ne.morphColors=j.morphColors,ne.morphTargetsCount=j.morphTargetsCount,ne.numClippingPlanes=j.numClippingPlanes,ne.numIntersection=j.numClipIntersection,ne.vertexAlphas=j.vertexAlphas,ne.vertexTangents=j.vertexTangents,ne.toneMapping=j.toneMapping}function Vh(P,j,ne,ie,$){j.isScene!==!0&&(j=oe),K.resetTextureUnits();const be=j.fog,Re=ie.isMeshStandardMaterial?j.environment:null,ke=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Zt,Ne=(ie.isMeshStandardMaterial?Te:re).get(ie.envMap||Re),We=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,je=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),He=!!ne.morphAttributes.position,st=!!ne.morphAttributes.normal,gt=!!ne.morphAttributes.color;let Tt=bi;ie.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Tt=v.toneMapping);const vt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,xt=vt!==void 0?vt.length:0,Ve=I.get(ie),bt=f.state.lights;if(he===!0&&(C===!0||P!==b)){const qt=P===b&&ie.id===S;fe.setState(ie,P,qt)}let ut=!1;ie.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==bt.state.version||Ve.outputColorSpace!==ke||$.isBatchedMesh&&Ve.batching===!1||!$.isBatchedMesh&&Ve.batching===!0||$.isBatchedMesh&&Ve.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ve.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ve.instancing===!1||!$.isInstancedMesh&&Ve.instancing===!0||$.isSkinnedMesh&&Ve.skinning===!1||!$.isSkinnedMesh&&Ve.skinning===!0||$.isInstancedMesh&&Ve.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ve.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ve.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ve.instancingMorph===!1&&$.morphTexture!==null||Ve.envMap!==Ne||ie.fog===!0&&Ve.fog!==be||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==fe.numPlanes||Ve.numIntersection!==fe.numIntersection)||Ve.vertexAlphas!==We||Ve.vertexTangents!==je||Ve.morphTargets!==He||Ve.morphNormals!==st||Ve.morphColors!==gt||Ve.toneMapping!==Tt||Ve.morphTargetsCount!==xt)&&(ut=!0):(ut=!0,Ve.__version=ie.version);let nn=Ve.currentProgram;ut===!0&&(nn=Os(ie,j,$));let Yi=!1,rn=!1,Wr=!1;const St=nn.getUniforms(),un=Ve.uniforms;if(ve.useProgram(nn.program)&&(Yi=!0,rn=!0,Wr=!0),ie.id!==S&&(S=ie.id,rn=!0),Yi||b!==P){ve.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),St.setValue(D,"projectionMatrix",P.projectionMatrix),St.setValue(D,"viewMatrix",P.matrixWorldInverse);const Qt=St.map.cameraPosition;Qt!==void 0&&Qt.setValue(D,N.setFromMatrixPosition(P.matrixWorld)),De.logarithmicDepthBuffer&&St.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&St.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,rn=!0,Wr=!0)}if($.isSkinnedMesh){St.setOptional(D,$,"bindMatrix"),St.setOptional(D,$,"bindMatrixInverse");const qt=$.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),St.setValue(D,"boneTexture",qt.boneTexture,K))}$.isBatchedMesh&&(St.setOptional(D,$,"batchingTexture"),St.setValue(D,"batchingTexture",$._matricesTexture,K),St.setOptional(D,$,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",$._indirectTexture,K),St.setOptional(D,$,"batchingColorTexture"),$._colorsTexture!==null&&St.setValue(D,"batchingColorTexture",$._colorsTexture,K));const dn=ne.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&me.update($,ne,nn),(rn||Ve.receiveShadow!==$.receiveShadow)&&(Ve.receiveShadow=$.receiveShadow,St.setValue(D,"receiveShadow",$.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(un.envMap.value=Ne,un.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&j.environment!==null&&(un.envMapIntensity.value=j.environmentIntensity),rn&&(St.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&Wh(un,Wr),be&&ie.fog===!0&&le.refreshFogUniforms(un,be),le.refreshMaterialUniforms(un,ie,Y,ee,f.state.transmissionRenderTarget[P.id]),ba.upload(D,Oc(Ve),un,K)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ba.upload(D,Oc(Ve),un,K),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&St.setValue(D,"center",$.center),St.setValue(D,"modelViewMatrix",$.modelViewMatrix),St.setValue(D,"normalMatrix",$.normalMatrix),St.setValue(D,"modelMatrix",$.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const qt=ie.uniformsGroups;for(let Qt=0,Za=qt.length;Qt<Za;Qt++){const Ai=qt[Qt];$e.update(Ai,nn),$e.bind(Ai,nn)}}return nn}function Wh(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function Xh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,j,ne){const ie=I.get(P);ie.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),I.get(P.texture).__webglTexture=j,I.get(P.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){const ne=I.get(P);ne.__webglFramebuffer=j,ne.__useDefaultFramebuffer=j===void 0};const qh=D.createFramebuffer();this.setRenderTarget=function(P,j=0,ne=0){R=P,E=j,w=ne;let ie=!0,$=null,be=!1,Re=!1;if(P){const Ne=I.get(P);if(Ne.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(D.FRAMEBUFFER,null),ie=!1;else if(Ne.__webglFramebuffer===void 0)K.setupRenderTarget(P);else if(Ne.__hasExternalTextures)K.rebindTextures(P,I.get(P.texture).__webglTexture,I.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const He=P.depthTexture;if(Ne.__boundDepthTexture!==He){if(He!==null&&I.has(He)&&(P.width!==He.image.width||P.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(P)}}const We=P.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Re=!0);const je=I.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(je[j])?$=je[j][ne]:$=je[j],be=!0):P.samples>0&&K.useMultisampledRTT(P)===!1?$=I.get(P).__webglMultisampledFramebuffer:Array.isArray(je)?$=je[ne]:$=je,L.copy(P.viewport),F.copy(P.scissor),U=P.scissorTest}else L.copy(ye).multiplyScalar(Y).floor(),F.copy(Ae).multiplyScalar(Y).floor(),U=k;if(ne!==0&&($=qh),ve.bindFramebuffer(D.FRAMEBUFFER,$)&&ie&&ve.drawBuffers(P,$),ve.viewport(L),ve.scissor(F),ve.setScissorTest(U),be){const Ne=I.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ne.__webglTexture,ne)}else if(Re){const Ne=j;for(let We=0;We<P.textures.length;We++){const je=I.get(P.textures[We]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+We,je.__webglTexture,ne,Ne)}}else if(P!==null&&ne!==0){const Ne=I.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ne.__webglTexture,ne)}S=-1},this.readRenderTargetPixels=function(P,j,ne,ie,$,be,Re,ke=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=I.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne){ve.bindFramebuffer(D.FRAMEBUFFER,Ne);try{const We=P.textures[ke],je=We.format,He=We.type;if(!De.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-ie&&ne>=0&&ne<=P.height-$&&(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ke),D.readPixels(j,ne,ie,$,Oe.convert(je),Oe.convert(He),be))}finally{const We=R!==null?I.get(R).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(P,j,ne,ie,$,be,Re,ke=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=I.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne)if(j>=0&&j<=P.width-ie&&ne>=0&&ne<=P.height-$){ve.bindFramebuffer(D.FRAMEBUFFER,Ne);const We=P.textures[ke],je=We.format,He=We.type;if(!De.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,st),D.bufferData(D.PIXEL_PACK_BUFFER,be.byteLength,D.STREAM_READ),P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ke),D.readPixels(j,ne,ie,$,Oe.convert(je),Oe.convert(He),0);const gt=R!==null?I.get(R).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,gt);const Tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await $p(D,Tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,st),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,be),D.deleteBuffer(st),D.deleteSync(Tt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,ne=0){const ie=Math.pow(2,-ne),$=Math.floor(P.image.width*ie),be=Math.floor(P.image.height*ie),Re=j!==null?j.x:0,ke=j!==null?j.y:0;K.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,ne,0,0,Re,ke,$,be),ve.unbindTexture()};const Kh=D.createFramebuffer(),jh=D.createFramebuffer();this.copyTextureToTexture=function(P,j,ne=null,ie=null,$=0,be=null){be===null&&($!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=$,$=0):be=0);let Re,ke,Ne,We,je,He,st,gt,Tt;const vt=P.isCompressedTexture?P.mipmaps[be]:P.image;if(ne!==null)Re=ne.max.x-ne.min.x,ke=ne.max.y-ne.min.y,Ne=ne.isBox3?ne.max.z-ne.min.z:1,We=ne.min.x,je=ne.min.y,He=ne.isBox3?ne.min.z:0;else{const dn=Math.pow(2,-$);Re=Math.floor(vt.width*dn),ke=Math.floor(vt.height*dn),P.isDataArrayTexture?Ne=vt.depth:P.isData3DTexture?Ne=Math.floor(vt.depth*dn):Ne=1,We=0,je=0,He=0}ie!==null?(st=ie.x,gt=ie.y,Tt=ie.z):(st=0,gt=0,Tt=0);const xt=Oe.convert(j.format),Ve=Oe.convert(j.type);let bt;j.isData3DTexture?(K.setTexture3D(j,0),bt=D.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(K.setTexture2DArray(j,0),bt=D.TEXTURE_2D_ARRAY):(K.setTexture2D(j,0),bt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,j.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,j.unpackAlignment);const ut=D.getParameter(D.UNPACK_ROW_LENGTH),nn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Yi=D.getParameter(D.UNPACK_SKIP_PIXELS),rn=D.getParameter(D.UNPACK_SKIP_ROWS),Wr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,vt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,We),D.pixelStorei(D.UNPACK_SKIP_ROWS,je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,He);const St=P.isDataArrayTexture||P.isData3DTexture,un=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){const dn=I.get(P),qt=I.get(j),Qt=I.get(dn.__renderTarget),Za=I.get(qt.__renderTarget);ve.bindFramebuffer(D.READ_FRAMEBUFFER,Qt.__webglFramebuffer),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,Za.__webglFramebuffer);for(let Ai=0;Ai<Ne;Ai++)St&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,I.get(P).__webglTexture,$,He+Ai),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,I.get(j).__webglTexture,be,Tt+Ai)),D.blitFramebuffer(We,je,Re,ke,st,gt,Re,ke,D.DEPTH_BUFFER_BIT,D.NEAREST);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if($!==0||P.isRenderTargetTexture||I.has(P)){const dn=I.get(P),qt=I.get(j);ve.bindFramebuffer(D.READ_FRAMEBUFFER,Kh),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,jh);for(let Qt=0;Qt<Ne;Qt++)St?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,$,He+Qt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,$),un?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qt.__webglTexture,be,Tt+Qt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qt.__webglTexture,be),$!==0?D.blitFramebuffer(We,je,Re,ke,st,gt,Re,ke,D.COLOR_BUFFER_BIT,D.NEAREST):un?D.copyTexSubImage3D(bt,be,st,gt,Tt+Qt,We,je,Re,ke):D.copyTexSubImage2D(bt,be,st,gt,We,je,Re,ke);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else un?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(bt,be,st,gt,Tt,Re,ke,Ne,xt,Ve,vt.data):j.isCompressedArrayTexture?D.compressedTexSubImage3D(bt,be,st,gt,Tt,Re,ke,Ne,xt,vt.data):D.texSubImage3D(bt,be,st,gt,Tt,Re,ke,Ne,xt,Ve,vt):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,be,st,gt,Re,ke,xt,Ve,vt.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,be,st,gt,vt.width,vt.height,xt,vt.data):D.texSubImage2D(D.TEXTURE_2D,be,st,gt,Re,ke,xt,Ve,vt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ut),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yi),D.pixelStorei(D.UNPACK_SKIP_ROWS,rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wr),be===0&&j.generateMipmaps&&D.generateMipmap(bt),ve.unbindTexture()},this.initRenderTarget=function(P){I.get(P).__webglFramebuffer===void 0&&K.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?K.setTextureCube(P,0):P.isData3DTexture?K.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?K.setTexture2DArray(P,0):K.setTexture2D(P,0),ve.unbindTexture()},this.resetState=function(){E=0,w=0,R=null,ve.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}function jv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Jt;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const d=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let _=0;_<p.count;++_)d.push(p.getX(_)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(const u in s){const d=hd(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][h]);const _=hd(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function hd(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new It(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,p=u.count;h<p;h++)for(let _=0;_<t;_++){const x=u.getComponent(h,_);o.setComponent(h+d,_,x)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function $v(n){const e=n.data.array.constructor,t=n.count,i=n.itemSize,r=n.normalized,s=new e(t*i);let a;n.isInstancedInterleavedBufferAttribute?a=new Ua(s,i,r,n.meshPerAttribute):a=new It(s,i,r);for(let o=0;o<t;o++)a.setX(o,n.getX(o)),i>=2&&a.setY(o,n.getY(o)),i>=3&&a.setZ(o,n.getZ(o)),i>=4&&a.setW(o,n.getW(o));return a}function fd(n,e){if(e===Mp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Wl||e===rh){let t=n.getIndex();if(t===null){const a=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,r=[];if(e===Wl)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class Yv extends Gr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ty(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new dy(t)}),this.register(function(t){return new hy(t)}),this.register(function(t){return new fy(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new ly(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new uy(t)}),this.register(function(t){return new cy(t)}),this.register(function(t){return new Jv(t)}),this.register(function(t){return new py(t)}),this.register(function(t){return new my(t)})}load(e,t,i,r){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ls.extractUrlBase(e);a=ls.resolveURL(c,this.path)}else a=ls.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new wh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Dh){try{a[rt.KHR_BINARY_GLTF]=new gy(e)}catch(d){r&&r(d);return}s=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Cy(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const d=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(d){case rt.KHR_MATERIALS_UNLIT:a[d]=new Qv;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[d]=new _y(s,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[d]=new xy;break;case rt.KHR_MESH_QUANTIZATION:a[d]=new vy;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){const i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}}function Zv(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Jv{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let r=t.cache.get(i);if(r)return r;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new Ge(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Zt);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ka(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Jm(u),c.distance=d;break;case"spot":c=new Ym(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ln(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class Qv{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return kn}extendParams(e,t,i){const r=[];e.color=new Ge(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Zt),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Ct))}return Promise.all(r)}}class ey{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class ty{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ze(o,o)}return Promise.all(s)}}class ny{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class iy{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class ry{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Zt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ct)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class sy{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class ay{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(o[0],o[1],o[2],Zt),Promise.all(s)}}class oy{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class ly{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(o[0],o[1],o[2],Zt),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Ct)),Promise.all(s)}}class cy{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class uy{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class dy{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class hy{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class fy{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class py{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=r.byteOffset||0,c=r.byteLength||0,u=r.count,d=r.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(p),u,d,h,r.mode,r.filter),p})})}else return null}}class my{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const c of r.primitives)if(c.mode!==fn.TRIANGLES&&c.mode!==fn.TRIANGLE_STRIP&&c.mode!==fn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,p=[];for(const _ of d){const x=new tt,m=new W,f=new Ei,y=new W(1,1,1),g=new vh(_.geometry,_.material,h);for(let v=0;v<h;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),g.setMatrixAt(v,x.compose(m,f,y));for(const v in l)if(v==="_COLOR_0"){const M=l[v];g.instanceColor=new Ua(M.array,M.itemSize,M.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&_.geometry.setAttribute(v,l[v]);yt.prototype.copy.call(g,_),this.parser.assignFinalMaterial(g),p.push(g)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Dh="glTF",Qr=12,pd={JSON:1313821514,BIN:5130562};class gy{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Qr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Qr,s=new DataView(e,Qr);let a=0;for(;a<r;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===pd.JSON){const c=new Uint8Array(e,Qr+a,o);this.content=i.decode(c)}else if(l===pd.BIN){const c=Qr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class _y{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const d=jl[u]||u.toLowerCase();o[d]=a[u]}for(const u in e.attributes){const d=jl[u]||u.toLowerCase();if(a[u]!==void 0){const h=i.accessors[e.attributes[u]],p=Sr[h.componentType];c[d]=p.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,h){r.decodeDracoFile(u,function(p){for(const _ in p.attributes){const x=p.attributes[_],m=l[_];m!==void 0&&(x.normalized=m)}d(p)},o,c,Zt,h)})})}}class xy{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class vy{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class Uh extends Ns{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,d=(i-t)/u,h=d*d,p=h*d,_=e*c,x=_-c,m=-2*p+3*h,f=p-h,y=1-m,g=f-h+d;for(let v=0;v!==o;v++){const M=a[x+v+o],E=a[x+v+l]*u,w=a[_+v+o],R=a[_+v]*u;s[v]=y*M+g*E+m*w+f*R}return s}}const yy=new Ei;class My extends Uh{interpolate_(e,t,i,r){const s=super.interpolate_(e,t,i,r);return yy.fromArray(s).normalize().toArray(s),s}}const fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Sr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},md={9728:$t,9729:cn,9984:Yd,9985:_a,9986:is,9987:Zn},gd={33071:_i,33648:Ia,10497:Ir},Oo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},by={CUBICSPLINE:void 0,LINEAR:Rs,STEP:As},Bo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Sy(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ac({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),n.DefaultMaterial}function Ui(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ln(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ty(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const d=e[c];if(i){const h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;a.push(h)}if(r){const h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;o.push(h)}if(s){const h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],d=c[1],h=c[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=d),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function Ey(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wy(n){let e;const t=n.extensions&&n.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zo(t.attributes):e=n.indices+":"+zo(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+zo(n.targets[i]);return e}function zo(n){let e="";const t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function $l(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ay(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ry=new tt;class Cy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Zv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&a<98?this.textureLoader=new jm(this.options.manager):this.textureLoader=new eg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return Ui(s,o,r),Ln(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const r=i.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())s(u,o.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=e(t[i]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,a){i.load(ls.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){const t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const a=Oo[r.type],o=Sr[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new It(c,a,l))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Oo[r.type],c=Sr[r.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,_=r.normalized===!0;let x,m;if(p&&p!==d){const f=Math.floor(h/p),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count;let g=t.cache.get(y);g||(x=new c(o,f*p,r.count*p/u),g=new Mm(x,p/u),t.cache.add(y,g)),m=new xc(g,l,h%p/u,_)}else o===null?x=new c(r.count*l):x=new c(o,h,r.count*l),m=new It(x,l,_);if(r.sparse!==void 0){const f=Oo.SCALAR,y=Sr[r.sparse.indices.componentType],g=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,M=new y(a[1],g,r.sparse.count*f),E=new c(a[2],v,r.sparse.count*l);o!==null&&(m=new It(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,R=M.length;w<R;w++){const S=M[w];if(m.setX(S,E[w*l]),l>=2&&m.setY(S,E[w*l+1]),l>=3&&m.setZ(S,E[w*l+2]),l>=4&&m.setW(S,E[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const h=(s.samplers||{})[a.sampler]||{};return u.magFilter=md[h.magFilter]||cn,u.minFilter=md[h.minFilter]||Zn,u.wrapS=gd[h.wrapS]||Ir,u.wrapT=gd[h.wrapT]||Ir,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==$t&&u.minFilter!==cn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=r.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const h=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(d){return new Promise(function(h,p){let _=h;t.isImageBitmapLoader===!0&&(_=function(x){const m=new Pt(x);m.needsUpdate=!0,h(m)}),t.load(ls.resolveURL(d,s.path),_,void 0,p)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),Ln(d,a),d.userData.mimeType=a.mimeType||Ay(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){const s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[rt.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Mh,xn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new yh,xn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||s||a){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ac}loadMaterial(e){const t=this,i=this.json,r=this.extensions,s=i.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){const d=r[rt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,s,t))}else{const d=s.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Zt),o.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Ct)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Un);const u=s.alphaMode||Bo.OPAQUE;if(u===Bo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Bo.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==kn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ze(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==kn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==kn){const d=s.emissiveFactor;o.emissive=new Ge().setRGB(d[0],d[1],d[2],Zt)}return s.emissiveTexture!==void 0&&a!==kn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ct)),Promise.all(c).then(function(){const d=new a(o);return s.name&&(d.name=s.name),Ln(d,s),t.associations.set(d,{materials:e}),s.extensions&&Ui(r,d,s),d})}createUniqueName(e){const t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,r=this.primitiveCache;function s(o){return i[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return _d(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=wy(c),d=r[u];if(d)a.push(d.promise);else{let h;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=_d(new Jt,c,t),r[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,r=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?Sy(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let p=0,_=u.length;p<_;p++){const x=u[p],m=a[p];let f;const y=c[p];if(m.mode===fn.TRIANGLES||m.mode===fn.TRIANGLE_STRIP||m.mode===fn.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new Sm(x,y):new wt(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===fn.TRIANGLE_STRIP?f.geometry=fd(f.geometry,rh):m.mode===fn.TRIANGLE_FAN&&(f.geometry=fd(f.geometry,Wl));else if(m.mode===fn.LINES)f=new Cm(x,y);else if(m.mode===fn.LINE_STRIP)f=new Mc(x,y);else if(m.mode===fn.LINE_LOOP)f=new Pm(x,y);else if(m.mode===fn.POINTS)f=new Im(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Ey(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),Ln(f,s),m.extensions&&Ui(r,f,m),t.assignFinalMaterial(f),d.push(f)}for(let p=0,_=d.length;p<_;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&Ui(r,d[0],s),d[0];const h=new Jn;s.extensions&&Ui(r,h,s),t.associations.set(h,{meshes:e});for(let p=0,_=d.length;p<_;p++)h.add(d[p]);return h})}loadCamera(e){let t;const i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new en(ah.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Fs(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ln(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const d=a[c];if(d){o.push(d);const h=new tt;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new vc(o,l)})}loadAnimation(e){const t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let d=0,h=r.channels.length;d<h;d++){const p=r.channels[d],_=r.samplers[p.sampler],x=p.target,m=x.node,f=r.parameters!==void 0?r.parameters[_.input]:_.input,y=r.parameters!==void 0?r.parameters[_.output]:_.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(_),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){const h=d[0],p=d[1],_=d[2],x=d[3],m=d[4],f=[];for(let g=0,v=h.length;g<v;g++){const M=h[g],E=p[g],w=_[g],R=x[g],S=m[g];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const b=i._createAnimationTracks(M,E,w,R,S);if(b)for(let L=0;L<b.length;L++)f.push(b[L])}const y=new Hm(s,void 0,f);return Ln(y,r),y})}createNodeMesh(e){const t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){const a=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){const t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,Ry)});for(let p=0,_=d.length;p<_;p++)u.add(d[p]);return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new _h:c.length>1?u=new Jn:c.length===1?u=c[0]:u=new yt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(s.name&&(u.userData.name=s.name,u.name=a),Ln(u,s),s.extensions&&Ui(i,u,s),s.matrix!==void 0){const d=new tt;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],r=this,s=new Jn;i.name&&(s.name=r.createUniqueName(i.name)),Ln(s,i),i.extensions&&Ui(t,s,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,d=l.length;u<d;u++)s.add(l[u]);const c=u=>{const d=new Map;for(const[h,p]of r.associations)(h instanceof xn||h instanceof Pt)&&d.set(h,p);return u.traverse(h=>{const p=r.associations.get(h);p!=null&&d.set(h,p)}),d};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){const a=[],o=e.name?e.name:e.uuid,l=[];ui[s.path]===ui.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(o);let c;switch(ui[s.path]){case ui.weights:c=Ur;break;case ui.rotation:c=Nr;break;case ui.translation:case ui.scale:c=Fr;break;default:i.itemSize===1?c=Ur:c=Fr;break}const u=r.interpolation!==void 0?by[r.interpolation]:Rs,d=this._getArrayFromAccessor(i);for(let h=0,p=l.length;h<p;h++){const _=new c(l[h]+"."+ui[s.path],t.array,d,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=$l(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const r=this instanceof Nr?My:Uh;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Py(n,e,t){const i=e.attributes,r=new ii;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new W(l[0],l[1],l[2]),new W(c[0],c[1],c[2])),o.normalized){const u=$l(Sr[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new W,l=new W;for(let c=0,u=s.length;c<u;c++){const d=s[c];if(d.POSITION!==void 0){const h=t.json.accessors[d.POSITION],p=h.min,_=h.max;if(p!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),h.normalized){const x=$l(Sr[h.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;const a=new Bn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=a}function _d(n,e,t){const i=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(const a in i){const o=jl[a]||a.toLowerCase();o in n.attributes||r.push(s(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(a)}return ot.workingColorSpace!==Zt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Ln(n,e),Py(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Ty(n,e.targets,t):n})}const Lc={blossom:{grass:"#77aa68",light:"#b0d67e",shade:"#45856a",path:"#e4bb84",water:"#2a8799",pine:"#174f40",wood:"#c56081",bank:"#f2ce94",flowers:[16748725,16774615,13215727]},savanna:{grass:"#cfa862",light:"#f7ce80",shade:"#a4734a",path:"#e7c593",water:"#137d95",pine:"#565837",wood:"#894821",bank:"#ffe1a0",flowers:[16738860,16767826,16775615]},summer:{grass:"#91b756",light:"#c5cd69",shade:"#57934e",path:"#d2a56b",water:"#318d9a",pine:"#064f41",wood:"#44732c",bank:"#ebcc94",flowers:[16765513,16768693,10848970]},autumn:{grass:"#c39e4c",light:"#debe61",shade:"#748345",path:"#edc789",water:"#378490",pine:"#494829",wood:"#b24916",bank:"#f3ce93",flowers:[15106340,16772010,10883876]},winter:{grass:"#cee2e8",light:"#f9f4e9",shade:"#89aeca",path:"#a7b4b6",water:"#568ea7",pine:"#2c4f65",wood:"#7293a9",bank:"#ebefef",flowers:[15990015,8165822,8950488]}};function $a(n){return()=>(n=n*16807%2147483647)/2147483647}const Iy=(n,e,t)=>Math.max(e,Math.min(t,n));function Nh(n){const e=[...n.roads];for(const[i,r]of n.plots.entries()){const s=n.keeps[i];for(const a of r)e.push([[a.x,a.z],[s.x,s.z]])}const t=[];for(const i of e)for(let r=1;r<i.length;r++){const[s,a]=i[r-1],o=i[r][0]-s,l=i[r][1]-a;t.push({x:s,z:a,dx:o,dz:l,den:1/(o*o+l*l)})}return(i,r)=>{let s=100;for(const a of t){const o=i-a.x,l=r-a.z,c=Iy((o*a.dx+l*a.dz)*a.den,0,1),u=(o-c*a.dx)**2+(l-c*a.dz)**2;u<s&&(s=u)}return Math.sqrt(s)}}function mr(n,e,t){const i=Math.min(n.width/2-Math.abs(e),n.depth/2-Math.abs(t));if(!n.bridges.length)return i;const r=Math.abs(e-(hs(n,t,3.2)?0:za(t)))-3.1;return Math.min(i,r)}function Fh(n,e=12){const{width:t,depth:i}=n,r=t/2,s=i/2,a=t*i/4160,o=Lc[n.theme],l=$a(n.seed),c=document.createElement("canvas"),u=c.width=t*e,d=c.height=i*e,h=c.getContext("2d");h.translate(u/2,d/2),h.scale(e,e),h.fillStyle=o.grass,h.fillRect(-r,-s,t,i);function p(m,f,y,g,v){const M=h.createRadialGradient(m,f,0,m,f,y);M.addColorStop(0,g),M.addColorStop(1,g+"00"),h.globalAlpha=v,h.fillStyle=M,h.fillRect(m-y,f-y,y*2,y*2)}for(let m=0;m<450*a;m++)p(l()*t-r,l()*i-s,.5+l()*6,l()<.45?o.shade:o.light,.28+l()*.45);for(const m of n.obstacles)p(m.x,m.z,m.r*1.75,o.pine,.76);const _=Nh(n);function x(m,f){h.lineJoin=h.lineCap="round",h.beginPath();for(let y=0;y<m.length;y++){const[g,v]=m[y];if(!y)h.moveTo(g,v);else{const[M,E]=m[y-1],w=g-M,R=v-E;h.bezierCurveTo(M+w*.35+.26,E+R*.35-.25,g-w*.35-.26,v-R*.35+.25,g,v)}}for(const[y,g]of[[1.75,.12],[1.44,.18],[1.21,.24],[1,.52],[.83,.36]])h.lineWidth=y*f,h.globalAlpha=g,h.strokeStyle=o.path,h.stroke()}n.roads.forEach(m=>x(m,2.15)),n.plots.forEach((m,f)=>{const y=n.keeps[f];for(const g of m)x([[g.x,g.z],[y.x,y.z]],1.24)});for(const m of[...n.keeps,...n.towers,...n.plots.flat(),...n.fortresses,...n.estates.flat()]){const f=n.keeps.includes(m)||n.fortresses.includes(m)?4.3:2.7;p(m.x,m.z,f*1.35,o.path,.97),p(m.x,m.z,f,"#765233",.6)}for(let m=0;m<19e3*Math.sqrt(a);m++){const f=l()*t-r,y=l()*i-s,g=_(f,y);h.fillStyle=g<1.4?l()<.5?"#fff0cd":"#844d32":l()<.5?o.light:o.shade,h.globalAlpha=.08+l()*.18,h.beginPath(),h.ellipse(f,y,.05+l()*.23,.04+l()*.08,l()*2,0,6.29),h.fill()}h.globalAlpha=1;for(let m=0;m<d;m++){const f=m/e-s;for(let y=0;y<u;y++){const g=y/e-r,v=mr(n,g,f)+Math.sin(g*3+f*2)*.05+l()*.05;v<.28&&(h.fillStyle=v<-.46?o.water:v<-.25?"#77bbc1":o.bank,h.fillRect(g,f,1.2/e,1.2/e))}}return c}function Ly(n,e,t){const{width:i,depth:r}=e,s=i/2,a=r/2,o=i*r/4160,l=$a(e.seed+179),c={},u=Lc[e.theme],d=e.theme==="winter",h=e.theme==="autumn",p=e.theme==="blossom",_=e.theme==="savanna",x=Fh(e,Math.min(20,Math.floor(2048/i))),m=new Nu(x);m.colorSpace=Ct,m.anisotropy=4;const f=[-s,-s+.52],y=[-a,-a+.52];if(e.bridges.length){for(let N=-21;N<=21;N++)f.push(N*.22);for(let N=-3*a+2;N<=3*a-2;N++)y.push(N/3)}f.push(s-.52,s),y.push(a-.52,a);const g=new xi(i,r,f.length-1,y.length-1).rotateX(-Math.PI/2),v=g.attributes.position,M=g.attributes.uv;for(let N=0;N<v.count;N++){const Q=f[N%f.length],oe=y[Math.floor(N/f.length)],_e=mr(e,Q,oe),de=Math.min(0,_e-.18)*.8;v.setXYZ(N,Q,Math.max(-.9,de)-.03,oe),M.setXY(N,Q/i+.5,.5-oe/r)}g.computeVertexNormals();const E=new wt(g,new Fu({map:m}));E.receiveShadow=!0,n.add(E);const w={value:0},R=new Lm({color:u.water,shininess:10,specular:3361369});R.onBeforeCompile=N=>{N.uniforms.seconds=w,N.uniforms.ford={value:e.bridges.length?1:0},N.uniforms.shore={value:new Ze(s,a)},N.vertexShader=`varying vec2 groundCoord;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundCoord=position.xz;`),N.fragmentShader=`varying vec2 groundCoord; uniform float seconds,ford; uniform vec2 shore;
`+N.fragmentShader.replace("#include <color_fragment>",`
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
  `)};const S=new wt(new xi(480,260).rotateX(-Math.PI/2),R);S.position.y=-.31,S.receiveShadow=!0,n.add(S);const b=Nh(e),L=[],F=[],U=[],V=[],B=[];function H(N,Q,oe,_e,de=l()*6.28,D=0,pe=16777215,Ce=_e){(c[N]??=[]).push([Q,D,oe,_e,Ce,_e,de,pe]),["pine","oak","rock","cottage","ruin"].includes(N)&&(L.push({key:N,x:Q,z:oe,size:_e}),B.push([Q,.003,oe,_e*1.45,1,_e*1.45,de,16777215]))}for(const N of e.obstacles){const Q=N.family==="trees",oe=Math.round(N.r*N.r*(Q?1.07:.94)),_e=Q&&Math.abs(N.x)>s*.65&&N.z>a*.5&&N.x<0&&N.z<a-3&&N.x>-s+3;if(_e){H("cottage",N.x,N.z,1.2,.45),H("cart",N.x+2,N.z+.5,1,-.8);for(let de=-1;de<=1;de++)H("fence",N.x+de*1.7,N.z-2.2,.8,0)}for(let de=0;de<oe;de++){const D=de*2.399,pe=Math.sqrt(de/oe)*N.r*.94,Ce=N.x+Math.cos(D)*pe,De=N.z+Math.sin(D)*pe;if(mr(e,Ce,De)<.45||_e&&pe<3.2)continue;let ve="rock",Fe=.75+l()*.76;if(Q){const K=l();ve=K<.09?"stump":K<.2?"shrub":K<(d?.94:h||p||_?.4:.66)?"pine":"oak",Fe*=.62+.37*(1-pe/N.r)+l()*.25}else de===0?ve=d?"crystal":"ruin":Fe*=.63;const I=ve==="oak"&&p?[16750552,16763102,16773855][de%3]:ve==="oak"&&_?[16759400,16552523,16766570][de%3]:ve==="oak"&&h?[16738097,16749358,16760650][de%3]:ve==="pine"&&d?12050167:16777215;H(ve,Ce,De,Fe,void 0,0,I)}for(let de=0;de<N.r*2;de++){const D=l()*6.28,pe=N.r*(.8+l()*.26),Ce=N.x+pe*Math.cos(D),De=N.z+pe*Math.sin(D);mr(e,Ce,De)>.25&&H(l()<.5?"rock":"shrub",Ce,De,.24+l()*.52)}}for(const N of e.bridges)H("bridge",0,N,1,0);for(let N=0;N<580*Math.sqrt(o);N++){const Q=l()<.5?-1:1;let oe=Q*(s-.5+l()*.95),_e=l()*r-a;if(N%2&&(oe=l()*i-s,_e=Q*(a-.45+l()*.84)),e.bridges.length&&N%3===0){if(hs(e,_e,3.5))continue;oe=za(_e)+Q*(2.95+l()*.68)}const de=.19+l()*.53;H(N%4===0?"reeds":"rock",oe,_e,de,void 0,-.29,16777215,de*.82)}for(let N=0;N<4500*o;N++){const Q=l()*i-s,oe=l()*r-a;if(mr(e,Q,oe)<.4)continue;if(b(Q,oe)<1.4){l()<.14&&H("rock",Q,oe,.055+l()*.14,void 0,-.035,16772297,.07);continue}const _e=l()<.106,de=u.flowers[N%3];for(let D=0;D<4;D++){const pe=Q+l()*.5,Ce=oe+l()*.5,De=.08+l()*.17;F.push([pe,.016,Ce,De,De*1.35,De,l()*6.28,d?9482171:h||_?10055725:N%2?6522932:8758840]),_e&&V.push([pe,De*.59,Ce,.082,.07,.082,l()*4,de])}}for(let N=0;N<2400;N++){const Q=(l()-.5)*(i+40),oe=(l()-.5)*(r+26);mr(e,Q,oe)>-.48||U.push([Q,-.295,oe,.14+l()*1.2,1,.024+l()*.04,0,13303039])}const ee=new yt,Y=new Ge;function te(N,Q,oe=!0){const _e=new vh(N.geometry,N.material,Q.length);return Q.forEach(([de,D,pe,Ce,De,ve,Fe,I],K)=>{ee.position.set(de,D,pe),ee.rotation.y=Fe,ee.scale.set(Ce,De,ve),ee.updateMatrix(),_e.setMatrixAt(K,ee.matrix),_e.setColorAt(K,Y.set(I))}),_e.castShadow=oe,_e.receiveShadow=oe,n.add(_e),_e}function ue(N,Q,oe=!0){if((N.geometry.index?.count??N.geometry.attributes.position.count)/3*Q.length<11e3)return te(N,Q,oe);const de=new Map;for(const D of Q){const pe=Math.floor((D[0]+s)/20)+16*Math.floor((D[2]+a)/17.34);de.has(pe)||de.set(pe,[]),de.get(pe).push(D)}for(const D of de.values())te(N,D,oe)}for(const[N,Q]of Object.entries(c)){let oe=t.getObjectByName(N);if((N==="pine"||N==="oak")&&(d||h||p&&N==="oak"||_)){const _e=oe.geometry.clone(),de=_e.getAttribute("color");for(let D=0;D<de.count;D++){const pe=de.getX(D),Ce=de.getZ(D),De=de.getY(D);if(De<pe*.88)continue;const ve=.55+De*.75;p?de.setXYZ(D,ve,ve*.86,ve*.95):d?de.setXYZ(D,ve*.65,ve*.85,ve):N==="oak"?de.setXYZ(D,ve,.58*ve,.22*ve):de.setXYZ(D,pe*1.8,De*.87,Ce*.52)}oe=new wt(_e,oe.material)}ue(oe,Q)}const ye=new Fu;ue(new wt(new Sc(.36,1.35,3),ye),F,!1),ue(new wt(new Ec(1,0),ye),V,!1);const Ae=te(new wt(new xi(1,1).rotateX(-Math.PI/2),new kn({transparent:!0,opacity:.46,depthWrite:!1})),U,!1),k=document.createElement("canvas");k.width=k.height=64;const se=k.getContext("2d"),he=se.createRadialGradient(32,32,0,32,32,32);he.addColorStop(0,"#15211dc4"),he.addColorStop(1,"#15211d00"),se.fillStyle=he,se.fillRect(0,0,64,64);const C=new kn({map:new Nu(k),transparent:!0,depthWrite:!1}),z=new xi(2,2).rotateX(-Math.PI/2);return te(new wt(z,C),B,!1),{atlas:x,scenery:L,shadowMat:C,plane:z,animate(N){w.value=N,Ae.position.x=.13*Math.sin(N*1.7),Ae.material.opacity=.37+Math.sin(N*1.9)*.1}}}const Tr={vale:"",rome:"Roman",vikings:"Norse",japan:"Japan"};function Dy(n,e,t,i){const r=new Map(n.children.map(R=>[R.name,R])),s=new Map;for(const R of r.values()){const S=R.geometry.attributes._slot;S&&(s.set(R.geometry,Uint8Array.from({length:S.count},(L,F)=>S.getX(F))),R.geometry.deleteAttribute("_slot"));const b=R.geometry.attributes._motion;b?.isInterleavedBufferAttribute&&R.geometry.setAttribute("_motion",$v(b))}const a=new Map,o=new Map,l=(R,S,b)=>S+(S==="neutral"?"":Tr[R.civ]??"")+b,c=(R,S,b,L)=>"Kit"+(Tr[R.civ]||"Vale")+S+b+L;function u(R,S,b){return l(R,S,b)+(Ye[b].speed?_s(R):"")}for(const R of Object.keys(Ot)){for(const S of["blue","red"])for(const b of[...t.troops,...t.structures]){const L=l({civ:R},S,b);if(!r.get(L)?.geometry.attributes.color)throw Error("Missing faction asset "+L)}for(const S of t.troops)for(const b of yi)for(const L of[1,2]){const F=c({civ:R},S,b,L),U=r.get(F)?.geometry;if(!U)throw Error("Missing equipment "+F);U.attributes._motion||U.setAttribute("_motion",new dm(new Uint8Array(U.attributes.position.count),1))}}function d(R,S){const b=s.get(R);if(!b)return R;const L=[0,...yi.map(V=>mt(S,V))],F=R.index.array.filter(V=>!L[b[V]]),U=new Jt;for(const[V,B]of Object.entries(R.attributes))U.setAttribute(V,B);return U.setIndex(new It(F,1)),U}function h(R,S,b){const L=u(R,S,b),F=r.get(l(R,S,b)).clone();if(!Ye[b].speed||_s(R)==="0000")return F;if(!a.has(L)){const U=[d(F.geometry,R)];for(const te of yi){const ue=mt(R,te);ue&&U.push(r.get(c(R,b,te,ue)).geometry)}const V=jv(U);if(!V)throw Error("Incompatible equipment on "+L);let B=0;const H=new Ge(S==="red"?14756403:1599195),ee=new Ge(S==="red"?7543090:1257843),Y=V.attributes.color;for(const te of U){const ue=s.get(te);if(ue){for(let ye=0;ye<ue.length;ye++)if(ue[ye]>=5){const Ae=ue[ye]===5?H:ee;Y.setXYZ(B+ye,Ae.r,Ae.g,Ae.b)}}B+=te.attributes.position.count}V.computeBoundingSphere(),a.set(L,V)}return F.geometry=a.get(L),F}function p(){for(const R of a.values())R.dispose();a.clear(),o.clear()}const _=new gh,x=new Fs(-1,1,1,-1,.1,65),m=new ka(16770501,2.24),f=new ka(12970751,1.8);m.position.set(-4,7,5),f.position.set(2,4,-4),_.add(m,f,new Ah(15660543,15652526,1.75));const y=new Map;function g(R,S,b,L=0,F=!1){const U=R.width;if(!y.has(U)){const se=new Si(U,U,{colorSpace:Ct,samples:4});y.set(U,{buffer:se,bytes:new Uint8Array(U*U*4)})}const{buffer:V,bytes:B}=y.get(U),H=h(S,"blue",b);if(b==="Mill"&&!Tr[S.civ]){const se=r.get("rotor").clone();se.position.set(0,2.13,1.16),se.rotation.z=.45,H.add(se)}const ee=Ye[b].speed>0,Y=b==="Knight";let te=b==="Plot"?.22:i[b]*.42,ue=b==="Plot"?2.5:i[b]*.56;if(ee){const se=mt(S,"Helm")||mt(S,"Drill");te=F?Y?1.58:1.14:Y?1.41:1.04,ue=F?(Y?1.16:.93)+(se?.19:0):Y?1.75:1.4}H.rotation.y=L,_.add(H),x.position.set(0,te+(ee?2.35:5.5),10),x.lookAt(0,te,0),Object.assign(x,{left:-ue,right:ue,top:ue,bottom:-ue}),x.updateProjectionMatrix();const ye=e.getRenderTarget();e.setRenderTarget(V),e.render(_,x),e.readRenderTargetPixels(V,0,0,U,U,B),e.setRenderTarget(ye),_.remove(H);const Ae=R.getContext("2d"),k=Ae.createImageData(U,U);for(let se=0;se<U;se++)k.data.set(B.subarray(se*U*4,(se+1)*U*4),(U-1-se)*U*4);Ae.putImageData(k,0,0)}function v(R,S){const b=u(R,"blue",S);if(!o.has(b)){const L=document.createElement("canvas");L.width=L.height=128,g(L,R,S,.32,!0),o.set(b,L.toDataURL("image/png"))}return o.get(b)}let M="",E={};function w(R){const S=u(R,"blue","Guard");return S!==M&&(E=Object.fromEntries([...t.troops,...t.structures].map(b=>[b,v(R,b)])),M=S),E}return{key:u,piece:h,clear:p,paint:g,portrait:v,portraits:w}}const di={library:"./models.glb",troops:["Guard","Ranger","Knight","Cleric"],structures:["Keep","Tower","Fortress","Plot","Barracks","Mill","Bastion"],upgradable:["Keep","Mill","Barracks","Bastion"],scenery:["pine","oak","rock","rotor","cottage","cart","fence","ruin","crystal","shrub","stump","reeds","bridge"]},kh={Keep:7.35,Tower:5.15,Fortress:6.7,Plot:.6,Barracks:3.85,Mill:3.85,Bastion:4.85,Guard:1.9,Ranger:1.9,Knight:2.56,Cleric:2.1};function Oh(n){return n.kind==="Barracks"&&n.rank?4.15:n.kind==="Bastion"&&n.rank===2?5.5:n.kind==="Mill"&&n.rank===2?4.15:kh[n.kind]}const Hi=.762,Yl=Math.sqrt(1-Hi*Hi),Uy=Yl,Ny=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n));function xd(n,e){const t=n.material=n.material.clone(),i={walk:{value:0},strike:{value:0},wind:{value:0},hip:{value:e==="Knight"?.75:.4}};n.geometry.attributes._motion&&(t.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=`attribute float _motion; uniform float walk, strike, wind, hip;
`+r.vertexShader.replace("#include <begin_vertex>",`
    vec3 transformed=position;
    if(_motion>3.5){
      transformed.z+=.102*sin(wind*3.8+position.x*3.2)*clamp(position.x,0.,1.);
    }else if(_motion>.5){
      float theta=_motion<2.5?(_motion<1.5?walk:-walk):strike;
      vec2 pivot=_motion<2.5?vec2(hip,0.):vec2(.92,.02);
      float c=cos(theta),s=sin(theta);
      transformed.yz=mat2(c,s,-s,c)*(transformed.yz-pivot)+pivot;
    }`)},t.customProgramCacheKey=()=>"ironbound-rig-v1"),n.userData.pose=i}async function Fy(n){const e=new Kv({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=jd;const t=new Yv,i=document.getElementById("model-library"),s=(i?await t.parseAsync(Uint8Array.from(atob(i.textContent),C=>C.charCodeAt(0)).buffer,""):await t.loadAsync(di.library)).scene,a=["neutralTower","neutralFortress",...["neutral","blue","red"].map(C=>C+"Beacon"),...["blue","red"].flatMap(C=>Object.values(Tr).map(z=>C+z)).flatMap(C=>di.upgradable.flatMap(z=>[1,2].map(N=>C+z+"Rank"+N))),...di.scenery,...["blue","red"].flatMap(C=>[...di.troops,...di.structures].map(z=>C+z))];for(const C of a)if(!s.getObjectByName(C)?.geometry.attributes.color)throw Error("Missing asset "+C);const o=Dy(s,e,di,kh);e.setClearColor(0,0);const l=new gh,c=new Fs(-1,1,1,-1,.1,215),u=new ka(16772295,2.05),d=new Ah(15332351,12827297,1.63);u.position.set(-39,60,21),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-49,right:49,top:50,bottom:-50,near:.1,far:160}),u.shadow.mapSize.set(2048,2048),u.shadow.normalBias=.028,u.shadow.bias=-14e-5,u.shadow.radius=2,l.add(u,d);const h={x:-21,z:3,span:26},p=new Map,_=[];let x,m,f,y="high",g=0;const v=()=>Math.min(58,Math.max(innerHeight<=550?24:26.5,36*innerHeight/innerWidth)),M=()=>et[f]??et.vale;let E=innerWidth/innerHeight,w=!1;function R(){const C=innerWidth/innerHeight,z=M(),N=z.keeps[w?1:0],Q=z.width>80;Object.assign(h,{x:N.x+(w?-1:1)*(Q?2.6:C<.85?5.5:5.9),z:N.z+(w?1:-1)*(Q?1.65:C<.85?4:3.35),span:v()+(Q?3:0)}),b()}function S(){const C=innerWidth/innerHeight,z=C<1!=E<1,N=M().keeps[w?1:0],Q=Math.abs(h.x-N.x)<13&&Math.abs(h.z-N.z+(w?-3.35:3.35))<6;z&&Q?R():z&&(h.span=Xt(h.span*E/C,21,v())),E=C,e.setPixelRatio(Math.min(devicePixelRatio,y==="high"?1.65:1)),e.setSize(innerWidth,innerHeight,!1),b()}function b(){const C=h.span/2,z=C*innerWidth/innerHeight,N=M(),Q=Math.max(0,N.width/2+3-z),oe=Math.max(0,N.depth/2+5-C/Hi);h.x=Xt(h.x,-Q,Q),h.z=Xt(h.z,-oe,oe),Object.assign(c,{left:-z,right:z,top:C,bottom:-C}),c.position.set(h.x,100*Hi,h.z+100*Yl),c.lookAt(h.x,0,h.z),c.updateProjectionMatrix()}function L(C){y=C,e.shadowMap.enabled=C!=="low",S()}window.addEventListener("resize",S),S();function F(C,z,N=0){const Q=innerHeight/h.span;return[innerWidth/2+(C-h.x)*Q,innerHeight/2+((z-h.z)*Hi-N*Yl)*Q]}function U(C,z){const N=innerHeight/h.span;return[h.x+(C-innerWidth/2)/N,h.z+(z-innerHeight/2)/N/Hi]}function V(C,z=innerWidth/2,N=innerHeight/2){const[Q,oe]=U(z,N);h.span=Xt(h.span*C,12,Math.max(45,M().depth*.86,Math.min(85,innerHeight/innerWidth*42)));const[_e,de]=U(z,N);h.x+=Q-_e,h.z+=oe-de,b()}const B=new Set(s.children.map(C=>C.geometry)),H=new Set(s.children.map(C=>C.material));function ee(C){const z=p.get(C);z&&(l.remove(z),z.children[0].material.dispose(),z.userData.wing?.material.dispose(),z.userData.beacon?.material.dispose(),p.delete(C))}function Y(C,z){if(!Ye[C.kind].speed)return;const N=p.get(C.id);if(!N)return;p.delete(C.id);const[Q,,oe]=N.children;oe.visible=!1,Q.userData.pose.walk.value=0,Q.userData.pose.strike.value=0,_.push({root:N,start:z,side:C.id%2?1:-1,y:N.position.y})}function te(C){for(let z=_.length-1;z>=0;z--){const{root:N,start:Q,side:oe,y:_e}=_[z],de=Math.min(1,(C-Q)/.88),[D,pe]=N.children;if(de>=1){l.remove(N),D.material.dispose(),_.splice(z,1);continue}const Ce=Math.min(1,de*2.05);D.rotation.z=oe*Ce*Ce*1.47,D.position.y=.28*Ce-Math.max(0,de-.54)*2,D.position.z=-.28*Ce,D.material.emissive.setRGB(.22*(1-Ce),.075*(1-Ce),0),pe.scale.setScalar(.85*(1-de)),N.position.y=_e}}function ue(C,z=!1){w=z,te(1/0);for(const oe of p.keys())ee(oe);if(o.clear(),g=0,f===C)return;if(m){const oe=new Set,_e=new Set;m.traverse(de=>{de.geometry&&!B.has(de.geometry)&&oe.add(de.geometry),de.material&&!H.has(de.material)&&_e.add(de.material),de.isInstancedMesh&&de.dispose()});for(const de of oe)de.dispose();for(const de of _e)de.map?.dispose(),de.dispose();l.remove(m)}f=C;const N=et[C],Q=N.width/80;u.position.set(-39,60,21).multiplyScalar(Q),Object.assign(u.shadow.camera,{left:-49*Q,right:49*Q,top:50*Q,bottom:-50*Q,far:160*Q}),u.shadow.camera.updateProjectionMatrix(),u.color.set(C==="frost"?16774109:C==="ford"?16768690:16772548),d.color.set(C==="frost"?14937087:15136255),d.intensity=C==="frost"?1.45:1.62,l.background=new Ge(4556947),m=new Jn,l.add(m),x=Ly(m,N,s)}const ye=new wc(.91,1,56).rotateX(-Math.PI/2),Ae=new kn({color:9892863,transparent:!0,opacity:.94,depthWrite:!1});function k(C,z,N){const Q=new Jn,oe=o.piece(N,C.team,C.kind);if(oe.castShadow=oe.receiveShadow=!0,xd(oe,C.kind),C.kind==="Mill"&&!Tr[N.civ]){const de=s.getObjectByName("rotor").clone();de.position.set(0,2.13,1.16),de.castShadow=de.receiveShadow=!0,oe.add(de)}if(C.rank&&di.upgradable.includes(C.kind)){const de=s.getObjectByName(z).clone();de.castShadow=de.receiveShadow=!0,xd(de,C.kind),Q.userData.wing=de,oe.add(de)}if(C.kind==="Fortress"){const de=s.getObjectByName(C.team+"Beacon").clone();de.material=de.material.clone(),de.material.emissive.set(C.team==="blue"?2403583:C.team==="red"?16734513:6668230),de.position.set(0,4.42,-.163),Q.userData.beacon=de,oe.add(de)}const _e=new wt(x.plane,x.shadowMat);if(_e.scale.setScalar(C.kind==="Keep"||C.kind==="Fortress"?4.6:Ye[C.kind].speed?C.kind==="Knight"?1.19:.85:2.25),Q.add(oe,_e),Ye[C.kind].speed){const de=new wt(ye,Ae);de.scale.setScalar(C.kind==="Knight"?.86:.68),de.position.y=.024,Q.add(de)}return Q.name=z,Q.userData.yaw=C.angle||0,p.set(C.id,Q),l.add(Q),Q}function se(C,z,N=!1,Q=[],oe=0){b();const _e=C.time+oe,de=Xt(_e-g,0,.09);g=_e,te(_e);const D=new Set;for(const pe of[...C.sites,...C.units]){if(!oe&&!_n(C,"blue",pe))continue;const Ce=Yt(C,pe.team),De=o.key(Ce,pe.team,pe.kind)+(pe.rank&&di.upgradable.includes(pe.kind)?"Rank"+pe.rank:"");D.add(pe.id);let ve=p.get(pe.id);if(ve?.name!==De){const O=ve?.userData;ee(pe.id),ve=k(pe,De,Ce),O&&Ye[pe.kind].speed&&Object.assign(ve.userData,O)}const[Fe,I]=ve.children,K=Fe.userData.pose,re=!!Ye[pe.kind].speed,Te=Math.abs(pe.x)<4.05&&et[f].bridges.some(O=>Math.abs(O-pe.z)<2.82);ve.position.set(pe.x,Te?.061:0,pe.z),I.position.y=.01;const A=ve.userData;if(K.wind.value=N?0:_e+pe.id,re){ve.children[2].visible=Q.includes(pe.id);const O=pe.kind==="Knight",Z=O?14:11,le=N?Number(pe.moving):ah.damp(A.stride??0,Number(pe.moving),16,de);A.stride=le;const J=le*Math.sin(_e*Z+pe.id*1.43),Pe=!N&&!pe.target&&!pe.windup?(1-le)*Math.sin(_e*1.78+pe.id*2.73):0,fe=pe.windup?1-pe.windup.left/pe.windup.duration:0,Ie=Xt(1-(Ye[pe.kind].cooldown-pe.cooldown)*5,0,1),Le=fe?Math.sin(fe*Math.PI*.93):0;A.yaw+=Ny(A.yaw,pe.angle)*Math.min(1,de*18),ve.rotation.y=A.yaw+Pe*.046,K.walk.value=J*.54,K.strike.value=(Le*-.68+Ie*1.14)*(pe.kind==="Guard"?1:.36)+Pe*.056,Fe.rotation.x=J*.039-Le*.13+Ie*.21,Fe.rotation.z=J*.046+Pe*.012,Fe.position.y=Math.abs(J)*.066+(N?0:.012*Math.sin(_e*2.7+pe.id)),Fe.position.z=Ie*.22-Le*.08}else if(ve.rotation.y=(pe.team==="red"?-1:1)*(pe.kind==="Keep"?.43:pe.kind==="Plot"?0:.21),Fe.scale.y=pe.left?.12+.88*(1-pe.left/pe.total):1,pe.kind==="Mill"&&!Tr[Ce.civ]&&(Fe.children[0].rotation.z=N?.25:_e*.73),A.beacon){const O=N?0:Math.sin(_e*2.21+pe.id);A.beacon.position.y=4.42+.093*O,A.beacon.rotation.y=N?.43:.71*_e,A.beacon.material.emissiveIntensity=.67+O*.19}const T=Math.max(0,1-(_e-(A.hitAt??-1))/.18);if(Fe.material.emissive.setRGB(.88*T,.22*T,.1*T),z===pe.id&&Fe.material.emissive.addScalar(.075),A.wing&&(A.wing.userData.pose.wind.value=K.wind.value,A.wing.material.emissive.copy(Fe.material.emissive)),pe.kind==="Keep"&&!pe.hp){const O=N?1:Math.min(1,oe/1.1);Fe.position.y=-4.5*O*O,Fe.rotation.z=.19*O,Fe.rotation.x=.08*O,Fe.position.x=Math.sin(oe*43)*.05}}for(const pe of p.keys())D.has(pe)||ee(pe);N||x.animate(_e),e.render(l,c)}function he(C,z){const N=p.get(C);N&&(N.userData.hitAt=z)}return{cam:h,screen:F,ground:U,home:R,zoom:V,setup:ue,render:se,adjust:b,hit:he,fall:Y,setQuality:L,wardrobe:o,renderer:e,get terrain(){return x},get tilt(){return Hi}}}const Yn=4,cs=Math.max(...Object.values(et).map(n=>n.width))+40,us=Math.max(...Object.values(et).map(n=>n.depth))+44,Bh="rgba(5,16,36,.63)";let Ni,Ho,vd,Go=-1;function yd(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function ky(n){if(!Ni){Ni=yd(cs*Yn,us*Yn),Ho=yd(160,160);const t=Ho.getContext("2d"),i=t.createRadialGradient(80,80,0,80,80,80);i.addColorStop(0,"#000"),i.addColorStop(.83,"#000"),i.addColorStop(1,"#0000"),t.fillStyle=i,t.fillRect(0,0,160,160)}if(vd===n&&n.time>=Go&&n.time-Go<.05)return Ni;const e=Ni.getContext("2d");e.globalCompositeOperation="copy",e.fillStyle=Bh,e.fillRect(0,0,Ni.width,Ni.height),e.globalCompositeOperation="destination-out";for(const t of[...n.sites,...n.units]){if(t.team!=="blue")continue;const i=oc(t)*Yn*1.08;i&&e.drawImage(Ho,(t.x+cs/2)*Yn-i,(t.z+us/2)*Yn-i,2*i,2*i)}return vd=n,Go=n.time,Ni}function zh(n,e,t){const i=ky(e);if(!t){const l=et[e.map];n.drawImage(i,(cs-l.width)/2*Yn,(us-l.depth)/2*Yn,l.width*Yn,l.depth*Yn,0,0,n.canvas.width,n.canvas.height);return}const[r,s]=t(-cs/2,-us/2),[a,o]=t(cs/2,us/2);n.drawImage(i,r,s,a-r,o-s),n.fillStyle=Bh,r>0&&n.fillRect(0,0,r,innerHeight),a<innerWidth&&n.fillRect(a,0,innerWidth-a,innerHeight),s>0&&n.fillRect(r,0,a-r,s),o<innerHeight&&n.fillRect(r,o,a-r,innerHeight-o)}const Vo=new Map;function Oy(n){if(Vo.has(n))return Vo.get(n);const e=Fh(n,6),t=e.getContext("2d"),i=$a(n.seed);t.setTransform(6,0,0,6,e.width/2,e.height/2);for(const r of n.obstacles){t.fillStyle=Lc[n.theme].pine+"ad";for(let s=0;s<r.r*r.r*3;s++){const a=i()*6.28,o=Math.sqrt(i())*r.r;t.beginPath(),t.arc(r.x+o*Math.cos(a),r.z+o*Math.sin(a),.36+i()*.63,0,6.29),t.fill()}}for(const r of n.bridges)t.fillStyle="#965f36",t.fillRect(-4,r-2.5,8,5),t.fillStyle="#d6a967",t.fillRect(-4,r-2.15,8,4.3);return t.fillStyle="#17202d40",t.fillRect(-n.width/2,-n.depth/2,n.width,n.depth),Vo.set(n,e),e}function Zl(n,e,t,i,r,s=null){const a=n.getContext("2d"),o=n.width/e.width,l=n.height/e.depth,c=f=>n.width/2+f*o,u=f=>n.height/2+f*l;a.drawImage(Oy(e),0,0,n.width,n.height),t?.fog&&zh(a,t);const d=t?t.sites:[...e.keeps.map((f,y)=>({...f,kind:"Keep",team:y?"red":"blue"})),...e.towers.map(f=>({...f,kind:"Tower",team:"neutral"})),...e.fortresses.map(f=>({...f,kind:"Fortress",team:"neutral"}))];for(const f of d){if(f.kind==="Plot"||t&&!_n(t,"blue",f))continue;const y=f.kind==="Keep",g=f.kind==="Tower",v=f.kind==="Fortress",M=y||v?15:g?11:7;if(a.save(),a.translate(c(f.x),u(f.z)),g&&a.rotate(Math.PI/4),a.fillStyle=xr[f.team],a.strokeStyle="#141c2a",a.lineWidth=3,a.fillRect(-M,-M,2*M,2*M),a.strokeRect(-M,-M,2*M,2*M),v){a.fillStyle="#182538",a.fillRect(-10,-9,20,6),a.fillRect(-8,-4,16,13);for(const E of[-6,2])a.fillRect(E,-9,4,3);a.fillStyle=xr[f.team],a.fillRect(-3,3,6,8);for(const E of[-6,2])a.fillRect(E,-9,4,3)}y&&(a.fillStyle="#172c40",a.beginPath(),a.moveTo(-10,-7),a.lineTo(-5,-2),a.lineTo(0,-9),a.lineTo(5,-2),a.lineTo(10,-7),a.lineTo(7,7),a.lineTo(-7,7),a.fill()),a.restore()}if(!t)return;const h=t.units.find(f=>r.includes(f.id)&&(f.orders?.length||f.captureId)),p=s?s.route??t.route:h?[h,...h.orders??[]]:t.route;if(p?.length){const f=s||h||t.sites[0];a.save(),a.lineWidth=4,a.strokeStyle=a.fillStyle=h?"#ffeba9":"#98f0ff",a.shadowColor="#081221",a.shadowBlur=4;let y=f;for(const g of p){const v=g.waypoint||g.goal||g;Number.isFinite(v.x+v.z)&&(a.beginPath(),a.moveTo(c(y.x),u(y.z)),a.lineTo(c(v.x),u(v.z)),a.stroke(),a.beginPath(),a.arc(c(v.x),u(v.z),6,0,Math.PI*2),a.fill(),y=v)}a.restore()}if(t.rally&&!s?.route){const f=c(t.rally.x),y=u(t.rally.z);a.fillStyle="#baf4ff",a.strokeStyle="#16365c",a.lineWidth=2,a.beginPath(),a.moveTo(f,y),a.lineTo(f,y-26),a.lineTo(f+19,y-19),a.lineTo(f,y-10),a.closePath(),a.fill(),a.stroke()}const _=t.sites[0];_.hp<_.maxHp&&t.units.some(f=>f.team==="red"&&Math.hypot(f.x-_.x,f.z-_.z)<11)&&(a.strokeStyle="#ffe3a0",a.lineWidth=4,a.beginPath(),a.arc(c(_.x),u(_.z),27+5*Math.sin(t.time*5),0,2*Math.PI),a.stroke());for(const f of t.units){if(!_n(t,"blue",f))continue;const y=c(f.x),g=u(f.z);a.fillStyle=xr[f.team],a.lineWidth=1.8,a.strokeStyle=r.includes(f.id)?"#fffed9":"#10243b",a.beginPath(),a.arc(y,g,5,0,Math.PI*2),a.fill(),a.stroke()}const[x,m]=i.ground(0,0);a.lineWidth=3,a.strokeStyle="#fff8d9",a.strokeRect(c(x),u(m),(i.cam.x-x)*2*o,(i.cam.z-m)*2*l)}const Hh={Drill:"blade",Shield:"hold",Armor:"armor",Helm:"helm",Repair:"home"},By={atlas:"M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17",expand:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",route:"M7 19H17a4 4 0 0 0 0-8H8a3 3 0 0 1 0-6H19m-4-3 4 3-4 3M7 19a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0",staff:"M12 2a5 5 0 1 0 .01 10A5 5 0 0 0 12 2M12 5v4M10 7h4M12 12v10M9 15h6",blade:"M7 14 17 4l5-2-2 5-10 10M4 12l8 8M3 21l5-5M2 19l3 3M13 11l5-5",armor:"M3 5l5-3q1 6 8 0l5 3q-4 4-1 8l-2 8-6-2-6 2-2-8Q7 9 3 5ZM5 11l7 3 7-3M12 14v5",helm:"M4 13v-2a8 8 0 0 1 16 0v2l-3 8-3-2v-5l4-2M4 13l3 8 3-2v-5l-4-2M3 11h18M12 3v13",army:"M12 3a3 3 0 1 0 .01 6A3 3 0 0 0 12 3M5 21v-4a7 6 0 0 1 14 0v4ZM4 7a2 2 0 1 0 .01 4A2 2 0 0 0 4 7M5 14q-4 0-4 5h4M20 7a2 2 0 1 0 .01 4A2 2 0 0 0 20 7M19 14q4 0 4 5h-4",tower:"M5 3v5l2 3-1 9H4v2h16v-2h-2l-1-9 2-3V3h-3v3h-3V3h-2v3H8V3ZM12 14v3M7 10h10",move:"M3 12h17m-6-6 6 6-6 6M4 5l5 7-5 7",hold:"M12 2Q9 5 3 5v7q0 6 9 10 9-4 9-10V5q-6 0-9-3ZM12 6v12",heal:"M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z",flag:"M5 22V3c6-4 8 5 15 1v10c-6 4-9-5-15-1",pause:"M7 5h2v14H7ZM15 5h2v14h-2Z",home:"M2 11 12 3l10 8-3-1v11h-5v-7h-4v7H5V10Z",book:"M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15M5 9l4 1M15 10l4-1M5 13l4 1M15 14l4-1",cog:"M10 2h4l1 3 2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-4 2-2v-2L2 9l2-4 3 1 2-1ZM12 8a4 4 0 1 0 .01 8A4 4 0 0 0 12 8",close:"M5 5 19 19M19 5 5 19",lock:"M5 10h14v11H5ZM8 10V6a4 4 0 1 1 8 0v4M12 14v3",play:"M6 3 21 12 6 21Z",back:"M21 12H3L11 4M3 12l8 8",check:"M3 12l6 6L21 5"},Is=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+By[n]+'"/></svg>';function zy(){document.querySelectorAll("[data-icon]").forEach(n=>n.innerHTML=Is(n.dataset.icon))}let at,kr,Gi,Jl,Wo=0,Sa=0,Er;const ds={};function Dc(n){Er=n,at&&(kr.gain.setTargetAtTime(Er.effects/100,at.currentTime,.04),Gi.gain.setTargetAtTime(Er.music/100,at.currentTime,.15))}function Ql(){const n=window.AudioContext||window.webkitAudioContext;if(n){if(!at||at.state==="closed"){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}at=new n,Sa=0;for(const i of Object.keys(ds))delete ds[i];kr=at.createGain(),Gi=at.createGain();const e=at.createDynamicsCompressor();e.connect(at.destination),kr.connect(e),Gi.connect(e),Dc(Er),Jl=at.createBuffer(1,Math.round(at.sampleRate*.5),at.sampleRate);const t=Jl.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}if(at.state!=="running"){at.resume().catch(()=>{});const e=at.createBufferSource();e.buffer=at.createBuffer(1,1,at.sampleRate),e.connect(at.destination),e.start()}}}function Hy(){for(const e of["pointerdown","pointerup","touchend","click","keydown"])window.addEventListener(e,Ql,{capture:!0,passive:!0});const n=()=>{at&&!document.hidden&&at.state!=="running"&&Ql()};document.addEventListener("visibilitychange",n),window.addEventListener("pageshow",n),window.addEventListener("focus",n)}function Mt(n,e,t,i="triangle",r=0,s=0,a=kr,o=.009){const l=at.currentTime+r,c=at.createOscillator(),u=at.createGain();c.type=i,c.frequency.setValueAtTime(n,l),s&&c.frequency.exponentialRampToValueAtTime(s,l+t),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(e,l+o),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(u).connect(a),c.start(l),c.stop(l+t+.01)}function fr(n,e,t){const i=at.currentTime,r=at.createBufferSource(),s=at.createBiquadFilter(),a=at.createGain();r.buffer=Jl,s.type="bandpass",s.frequency.value=n,s.Q.value=1.25,a.gain.setValueAtTime(t,i),a.gain.exponentialRampToValueAtTime(.001,i+e),r.connect(s).connect(a).connect(kr),r.start(),r.stop(i+e)}function Et(n){if(!at||!Er.effects||at.state!=="running")return;const e=at.currentTime;if(!(ds[n]!=null&&e-ds[n]<(n==="hit"?.075:.095)))switch(ds[n]=e,n){case"select":Mt(350,.055,.09),Mt(525,.035,.11,"sine",.045);break;case"order":fr(840,.13,.16),Mt(190,.14,.16,"triangle",0,105);break;case"error":Mt(164,.1,.28,"triangle",0,92);break;case"forge":fr(2480,.12,.14),Mt(214,.12,.13,"sine",0,89);for(const t of[659,1330,1977])Mt(t,.052,.43,"sine");Mt(988,.063,.52,"sine",.095);break;case"blessing":Mt(622,.052,.32,"sine"),Mt(932,.032,.36,"sine",.055);break;case"impact":fr(810,.2,.25),Mt(134,.15,.17,"sine",0,46);break;case"buy":Mt(784,.075,.23),Mt(1175,.07,.3,"sine",.07);break;case"spawn":case"build":Mt(293,.11,.42),Mt(440,.12,.52,"triangle",.13);break;case"hit":fr(1750,.16,.25),Mt(124,.14,.11,"sine",0,50),Mt(1730,.024,.22,"sine");break;case"death":fr(330,.32,.32),Mt(108,.17,.34,"triangle",0,39);break;case"shot":fr(3100,.21,.12),Mt(758,.023,.21,"sine",0,302);break;case"raid":for(const t of[110,165,220])Mt(t,.063,1.9,"triangle",0,t*.94,kr,.09);break;case"cast":case"capture":case"victory":case"defeat":{({victory:[293,440,587,740,880,1175],defeat:[293,277,220,164,147],capture:[392,494,587],cast:[659,784,988,1175]})[n].forEach((i,r)=>Mt(i,.095,1.4,"triangle",r*.143));break}}}function Gy(n){if(!at||at.state!=="running"||!Er.music||document.hidden||Sa>at.currentTime+.06)return;const e=Wo%8,t=Math.floor(Wo/8)%8,i=[146.83,130.81,98,110,146.83,174.61,130.81,110][t],r=[0,3,4,7].includes(t),s=r?1.1892:1.2599,a=[1,1.498,2,s*2,1.498,2,2.996,2];if(!e)for(const o of[.5,1,1.498,s])Mt(i*o,.073,5.9,"sine",0,0,Gi,.82);(e%2===0||n)&&Mt(i*a[e],.085,1.85,"triangle",0,0,Gi,.026),[0,3,6].includes(e)&&t%2&&Mt(i*[2.996,2*s,2][e/3],.069,2.3,"sine",0,0,Gi,.21),n&&e%4===0&&Mt(97,.093,.5,"sine",0,46,Gi),Sa=Math.max(at.currentTime,Sa)+(n?.42:.55),Wo++}const Xo=["Base","I","II"];function Vy(n,e,t,i,r,s,a){const o=r?n.game:null,l=n.view.wardrobe,c={civ:o?.civ??s?.civ??i,upgrades:{...o?.upgrades??s?.upgrades}};let u=o?.units.find(y=>y.team==="blue"&&n.ids.includes(y.id))?.kind??"Guard",d=.38;const h=(y,g)=>'<button data-nation="'+y+'">'+g+"</button>";e("armory",`
    <div class="armoryHead"><h2 id="heading">Armory</h2>
    ${o?'<div class="purse">'+Ot[o.civ].name+' · <i class="coin"></i><span id="purse"></span></div>':'<div class="options">'+Object.entries(Ot).map(([y,g])=>h(y,g.short)).join("")+"</div>"}</div>
    <div class="unitTabs">${$n.map(y=>'<button data-role="'+y+'"></button>').join("")}</div>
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
        <div class="outfitTitle"><h3 id="gearStatus"></h3><button id="baseSet">${o?"Show owned":"Reset"}</button><button id="maxSet">${o?"Preview II":"Max all"}</button></div>
        ${yi.map(y=>`<div class="item" id="item${y}">
          ${Is(Hh[y])}
          <div><strong>${ln[y].title}</strong> <em></em><small></small></div>
          <div class="rankChoice">${Xo.map((g,v)=>'<button aria-label="'+ln[y].title+" "+g+'" data-piece="'+y+'" data-rank="'+v+'">'+g+"</button>").join("")}</div>
          ${o?'<button class="purchase" data-buy="'+y+'"></button>':""}
        </div>`).join("")}
      </div>
    </div>
    <div class="armoryNote"><span id="armoryHelp"></span>
    <div class="armoryActions">
    ${o?"":'<button id="trySquad" class="primary">Try squad</button>'}
    <button id="leaveArmory" class="${o?"primary":"action"}">${o?"Return to battle":"Done"}</button></div></div>`);const p=X("#mannequin"),_=()=>l.paint(p,c,u,d),x=(y,g)=>{y.classList.toggle("active",g),y.setAttribute("aria-pressed",String(g))};function m(){_();const y=o&&_s(o)!==_s(c);if(X("#gearStatus").textContent=!o||y?"Preview":"Equipped",X("#armoryHelp").textContent=o?y?"Preview only. Buy the next rank to equip it on all troops this battle.":"Battle paused. Purchases equip your whole army. "+ji(c,u):ji(c,u),o&&(X("#purse").textContent=Math.floor(o.gold)+" gold"),n.lesson){const M=mt(o,"Drill")===2;X("#armoryHelp").textContent=M?"Rank II equipped. Return to battle to finish the tutorial.":"Preview the ranks, then buy Weapons II for your army.",X("#leaveArmory").classList.toggle("lesson-target",M),X('[data-buy="Drill"]').classList.toggle("lesson-target",!M)}p.setAttribute("aria-label",ze(c,u)+" equipment preview");for(const M of Ft("[data-nation]"))x(M,M.dataset.nation===c.civ);for(const M of Ft("[data-role]")){const E=M.dataset.role;x(M,E===u),M.dataset.civ!==c.civ&&(M.dataset.civ=c.civ,M.innerHTML='<img alt="" src="'+l.portrait({civ:c.civ},E)+'"><span>'+ze(c,E)+"<small>"+gi[E]+"</small></span>")}for(const M of Ft("[data-piece]")){const E=M.dataset.piece,w=Number(M.dataset.rank);x(M,w===mt(c,E)),M.classList.toggle("owned",!!o&&w===mt(o,E))}const g=Ar(c,u),v=Ar(o??{civ:c.civ},u);X(".attributes").innerHTML=[["hp","Health"],g.heal?["heal","Healing"]:["damage","Attack"],["armor","Armor"],["rangedBlock","Ranged block"]].map(([M,E])=>"<div>"+E+'<b class="'+(g[M]===v[M]?"":g[M]>v[M]?"gain":"loss")+'">'+g[M]+"</b></div>").join("");for(const M of yi){const E=X("#item"+M),w=ln[M],R=mt(c,M),S=cf(c,u,M);E.querySelector("em").textContent=S[R-1]??"Standard";const b=u==="Cleric"&&M==="Drill";if(M==="Drill"){E.querySelector("svg").outerHTML=Is(b?"staff":"blade");for(const L of E.querySelectorAll("[data-rank]"))L.setAttribute("aria-label",(b?"Staves":w.title)+" "+Xo[L.dataset.rank])}if(E.querySelector("strong").textContent=b?"Staves":w.title,E.querySelector("small").textContent=(b?"+4 healing":w.effect)+" per rank",o){const L=E.querySelector(".purchase"),F=Xi(o,M);L.disabled=!F||o.gold<F||!!n.lesson&&M!=="Drill",L.title=F?S[mt(o,M)]+" · "+w.description:"Fully upgraded",L.innerHTML=F?"<span>Buy "+Xo[mt(o,M)+1]+'</span><span><i class="coin"></i>'+F+"</span>":"Max"}}}for(const y of Ft("[data-nation]"))y.onclick=()=>{c.civ=y.dataset.nation,m()};for(const y of Ft("[data-role]"))y.onclick=()=>{u=y.dataset.role,m()};for(const y of Ft("[data-piece]"))y.onclick=()=>{c.upgrades[y.dataset.piece]=Number(y.dataset.rank),Et("select"),m()};for(const y of Ft("[data-buy]"))y.onclick=()=>{const g=y.dataset.buy;n.lesson&&g!=="Drill"||n.issue("upgrade",g)||(c.upgrades={...o.upgrades},Et("forge"),n.redraw(),n.save(),m())};X("#baseSet").onclick=()=>{c.upgrades={...o?.upgrades},m()},X("#maxSet").onclick=()=>{c.upgrades=Object.fromEntries(yi.map(y=>[y,2])),m()},o||(X("#trySquad").onclick=()=>a(c)),X("#leaveArmory").onclick=t,X("#turnLeft").onclick=()=>{d-=Math.PI/4,_()},X("#turnRight").onclick=()=>{d+=Math.PI/4,_()};let f;p.onpointerdown=y=>{p.setPointerCapture(y.pointerId),f=y.clientX},p.onpointermove=y=>{p.hasPointerCapture(y.pointerId)&&(d+=(y.clientX-f)*.018,f=y.clientX,_())},m()}const Oa="0.7.0",Gh=[`v=0\r
o=- `,` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
a=group:BUNDLE 0\r
`,`a=msid-semantic: WMS\r
`,"m=application ",` UDP/DTLS/SCTP webrtc-datachannel\r
c=IN IP4 `,"a=candidate:"," 1 udp "," typ host generation 0 network-cost "," typ srflx raddr "," rport "," generation 0 network-id "," network-cost ","a=ice-ufrag:","a=ice-pwd:",`a=ice-options:trickle\r
`,"a=fingerprint:sha-256 ",`a=setup:actpass\r
`,`a=setup:active\r
`,`a=mid:0\r
a=sctp-port:5000\r
a=max-message-size:262144\r
`,`a=end-of-candidates\r
`,".local ",`\r
`],Md=n=>btoa(n).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,""),bd=n=>atob(n.replaceAll("-","+").replaceAll("_","/"));function Wy({version:n,type:e,id:t,map:i,fog:r,host:s,guest:a,sdp:o}){if(/[^\x09\x0a\x0d\x20-\x7e]/.test(o))throw Error("Unsupported connection details");const l=[n,e,t,i,Number(r),s,a||""].join("|"),c=o.replace(/a=fingerprint:sha-256 ((?:[A-F0-9]{2}:){31}[A-F0-9]{2})/g,(d,h)=>"a=fingerprint:sha-256 "+Md(h.split(":").map(p=>String.fromCharCode(parseInt(p,16))).join(""))),u=Gh.reduce((d,h,p)=>d.replaceAll(h,String.fromCharCode(128+p)),c);return"IB2-"+Md(l+`
`+u)}function Xy(n){const e=n.trim().split("#join=").at(-1).replace(/\s/g,"");if(e.startsWith("IB1-"))return JSON.parse(atob(e.slice(4)));if(!/^IB2-[A-Za-z0-9_-]+$/.test(e))throw Error();const t=bd(e.slice(4)),i=t.indexOf(`
`);if(i<0||i>200)throw Error();const[r,s,a,o,l,c,u]=t.slice(0,i).split("|");if(l!=="0"&&l!=="1")throw Error();const d=t.slice(i+1).replace(/[\x80-\xff]/g,h=>{const p=Gh[h.charCodeAt(0)-128];if(!p)throw Error();return p}).replace(/\x01([\w-]{43})/g,(h,p)=>Array.from(bd(p),_=>_.charCodeAt(0).toString(16).padStart(2,"0").toUpperCase()).join(":"));if(d.length>24e3||d.includes(""))throw Error();return{version:r,type:s,id:a,map:o,fog:l==="1",host:c,guest:u||void 0,sdp:d}}function qy(n){const e=location.protocol==="file:"?new URL("https://bossownes.github.io/ironbound/"):new URL(location.pathname,location.origin);return e.hash="join="+n,e.href}function pa(n,e){let t;try{if(n.length>24e3||(t=Xy(n),!t||t.type!==e||typeof t.sdp!="string"||t.sdp.length>24e3||!/^m=application /m.test(t.sdp)||/^m=(?!application )/m.test(t.sdp)||typeof t.id!="string"||!/^[a-f0-9]{24}$/.test(t.id)||!ss.includes(t.map)||typeof t.fog!="boolean"||!["host",...e==="answer"?["guest"]:[]].every(c=>typeof t[c]=="string"&&Object.hasOwn(Ot,t[c]))))throw Error()}catch{throw Error(e==="offer"?"Paste a complete invitation from the host.":"Paste the complete reply from your guest.")}if(t.version!==Oa)throw Error("Different game version. Both players need v"+Oa+".");const{id:i,map:r,fog:s,host:a,guest:o,sdp:l}=t;return{id:i,map:r,fog:s,host:a,guest:o,sdp:l,type:e}}function Ky(n,e,t){const i=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]});let r,s=!1,a,o,l=t,c,u=Date.now(),d=0;function h(){s||(s=!0,clearTimeout(a),clearInterval(c),r?.close(),i.close())}function p(){s||(h(),l())}function _(f){if(!s){if(r?.readyState!=="open"||r.bufferedAmount>65536)return p();try{r.send(JSON.stringify(f))}catch{p()}}}function x(f){if(r||f.label!=="ironbound"||!f.ordered)return p();r=f,f.onclose=f.onerror=p,f.onmessage=({data:y})=>{if(s)return;if(typeof y!="string"||y.length>2048||++d>240)return p();let g;try{g=JSON.parse(y)}catch{return p()}if(!Array.isArray(g))return p();u=Date.now(),g[0]!=="ping"&&o?.(g)},f.onopen=()=>{s||(clearTimeout(a),u=Date.now(),c=setInterval(()=>{if(d=0,Date.now()-u>3e4)return p();_(["ping"])},2e3),e())}}n?i.ondatachannel=f=>x(f.channel):x(i.createDataChannel("ironbound")),i.onconnectionstatechange=()=>{i.connectionState==="failed"&&p()};async function m(f){if(await i.setLocalDescription(n?await i.createAnswer():await i.createOffer()),i.iceGatheringState!=="complete"&&await new Promise(y=>{const g=setTimeout(v,4500);function v(){clearTimeout(g),i.onicegatheringstatechange=null,y()}i.onicegatheringstatechange=()=>{i.iceGatheringState==="complete"&&v()}}),!s)return Wy({...f,version:Oa,type:i.localDescription.type,sdp:i.localDescription.sdp})}return{close:h,send:_,describe:m,listen(f,y){o=f,l=y},async accept({type:f,sdp:y}){await i.setRemoteDescription({type:f,sdp:y}),!n&&r?.readyState!=="open"&&(a=setTimeout(p,25e3))}}}function jy({show:n,headline:e,button:t,group:i},r,s,a,o){let l,c,u;const d=(M,E)=>n("lobby",e("Multiplayer · Private 1v1",M)+E);function h(){l?.close(),l=null}function p(M){h(),d("Connection ended",'<p role="alert"></p>'+i(t("retry-link","Try again",!0),t("leave-link","Main menu"))),X("#content p").textContent=M,X("#retry-link").onclick=_,X("#leave-link").onclick=a}function _(){d("Challenge a friend","<p>Defend your headquarters and destroy theirs. Each player sees their own army in blue. Solo saves and medals stay untouched.</p>"+i(t("host","Host match",!0),t("join","Join match"))+'<p class="link-note">Share codes privately with someone you trust. A direct WebRTC connection can reveal your IP address to the other player. Google STUN helps find a route. Some networks block direct play.</p>'),X("#host").onclick=()=>f(!1),X("#join").onclick=()=>f(!0)}const x=(M,E,w=!1)=>`<label class="link-field">${E}<textarea id="${M}" spellcheck="false" autocomplete="off" autocapitalize="off" maxlength="24000" ${w?"readonly":""}></textarea></label>`,m=M=>et[M.map].name+(M.fog?" · Fog on":" · Fog off")+" · Host plays "+Ot[M.host].short;function f(M,E=""){c=M,d(M?"Join match":"Host match",'<div class="link-options"><label>Your army<select id="duel-civ">'+Id()+"</select></label>"+(M?"":'<label>Battlefield<select id="duel-map">'+ss.map(w=>`<option value="${w}">${et[w].name}</option>`).join("")+'</select></label><label class="link-fog"><input type="checkbox" checked id="duel-fog"> Fog of war</label>')+"</div>"+(M?E?"<p>Choose an army and send your reply to the host. Join only someone you trust. Direct play can reveal your IP address and uses Google STUN.</p>":x("incoming","Paste the host’s link or invitation code"):"<p>Share a private link with a friend. Keep this window open for their reply.</p>")+'<p id="link-status" role="status"></p>'+i(t("make-code",M?"Create reply":"Create invite link",!0),t("link-back","Back"))),X("#duel-civ").value=r,X("#link-back").onclick=_,E?X("#link-status").textContent=m(pa(E,"offer")):M&&(X("#incoming").oninput=()=>{try{X("#link-status").textContent=m(pa(X("#incoming").value,"offer"))}catch{X("#link-status").textContent=""}}),X("#make-code").onclick=()=>v(E)}function y(){const M=[u.id,u.map,u.fog,u.host,u.guest].join("/");function E(){const w=l;l=null,s(u,c,w)}l.listen(([w,R])=>{if(R!==M||w!==(c?"start":"ready"))return p("The match settings changed. Exchange fresh codes.");if(c)return E();d("Both armies ready","<p>"+m(u)+" · Guest plays "+Ot[u.guest].short+"</p><p>Opening Pause or Armory pauses both armies. The match runs at 1×.</p>"+i(t("start-duel","Start match",!0))),X("#start-duel").onclick=()=>{l.send(["start",M]),l&&E()}},g),c&&(d("Connected","<p>"+m(u)+'</p><p role="status">Waiting for the host to start. Keep this window open.</p>'),l.send(["ready",M]))}function g(){p("Could not reach the other player. Check both windows are open and try fresh codes or the same Wi-Fi network.")}async function v(M){const E=X("#duel-civ").value;let w;if(c){try{w=pa(M||X("#incoming").value,"offer")}catch(S){X("#link-status").textContent=S.message;return}u={id:w.id,map:w.map,fog:w.fog,host:w.host,guest:E}}else u={id:Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,"0")).join(""),map:X("#duel-map").value,fog:X("#duel-fog").checked,host:E};if(!window.RTCPeerConnection)return p("This browser does not support WebRTC. Try a current browser with direct connections enabled.");d("Preparing match",'<p role="status">Gathering connection details…</p>');let R;try{if(R=l=Ky(c,y,g),c&&await R.accept(w),l!==R)return;const S=await R.describe(u);if(l!==R)return;const b=c?S:qy(S),L=c?{text:b}:{title:"Join my Ironbound match",url:b},F=!!navigator.share&&(!navigator.canShare||navigator.canShare(L));d(c?"Send your reply":"Invite a friend","<p>"+m(u)+"</p>"+(c?"":"<p>Your friend opens the link, chooses an army and sends you one reply.</p>")+i(F?t("share-code",c?"Share reply":"Share invite link",!0):"",t("copy-code",c?"Copy reply":"Copy invite link",!F))+'<details class="invite-detail"><summary>'+(c?"Show reply":"Show invite link")+"</summary>"+x("outgoing",c?"Reply code":"Private link",!0)+"</details>"+(c?"<p>Keep this window open. The host enters your reply and starts the match.</p>":x("incoming","Paste your friend’s reply")+i(t("connect","Connect",!0)))+'<p id="link-status" role="status"></p>');const U=X("#outgoing"),V=X("#link-status");U.value=b,U.onclick=()=>U.select(),F&&(X("#share-code").onclick=async()=>{try{await navigator.share(L)}catch(B){B.name!=="AbortError"&&(V.textContent="Sharing unavailable · Use Copy instead")}}),X("#copy-code").onclick=async()=>{try{await navigator.clipboard.writeText(b),V.textContent="Copied · Share privately"}catch{U.closest("details").open=!0,U.focus(),U.select(),V.textContent="Code selected · Use Copy on your device"}},c||(X("#connect").onclick=async()=>{let B;try{B=pa(X("#incoming").value,"answer")}catch(H){V.textContent=H.message;return}if(["id","map","host","fog"].some(H=>B[H]!==u[H])){V.textContent="This reply belongs to another invitation.";return}u.guest=B.guest,X("#connect").disabled=!0,V.textContent="Connecting…";try{await R.accept(B)}catch{l===R&&g()}})}catch{(l===R||!R)&&p("Could not prepare a direct connection. Check the invitation and browser settings.")}}if(o)try{f(!0,o)}catch(M){p(M.message)}else _();return h}const $y={easy:"The opponent attacks less often, fields fewer troops and skips mass healing.",normal:"Balanced raids and scouting. Both commanders play by the same economy.",hard:"Earlier assaults and faster reactions. Expect aggressive tower contests."},hi=X("#dialog"),Sd=X("#content"),Nt=(n,e)=>'<div class="eyebrow">'+n+'</div><h2 id="heading">'+e+"</h2>",nt=(n,e,t=!1)=>'<button id="'+n+'" class="'+(t?"primary":"action")+'">'+e+"</button>",Gt=(...n)=>'<div class="actions">'+n.join("")+"</div>",Td=(n,e)=>'<div class="options">'+e.map(([t,i])=>"<button data-"+n+'="'+t+'">'+i+"</button>").join("")+"</div>";function es(n,e){Ft("[data-"+n+"]").forEach(t=>{const i=t.dataset[n]===e;t.classList.toggle("active",i),t.setAttribute("aria-pressed",i)})}function qe(n,e){X("#"+n).onclick=e}function Yy(n){let e,t="",i="",r="vale",s=ms(on.get("civilization","vale")),a="vale",o=Yo,l="normal",c="basics",u=null;const d=()=>{const k=on.get("battle",null);return k?.game?.units&&Object.hasOwn(et,k.game.map)&&to.includes(k.game.difficulty)&&!k.game.result?k:null};function h(){const k=d();X("#continue").hidden=!k,X("#campaign").classList.toggle("primary",!k),k&&(X("#continue small").textContent=(k.game.chapter?"Chapter "+k.game.chapter:et[k.game.map].name)+"  ·  "+Ot[k.game.civ??"vale"].short+" · "+(k.game.chapter?zs(k.game):Bs(k.game.difficulty))+"  ·  "+Fi(k.game.time))}function p(){e?.(),e=null,hi.open&&hi.close(),t=""}function _(){p(),n.duel?.close(),n.duel=null,n.lesson?.close(),n.phase="title",n.resetInput(),h(),X("#title").hidden=!1,X("#hud").hidden=!0,X("#fx").hidden=!0}function x(){p(),n.duel?.pause(!1),n.phase="playing",n.resetInput(),n.resetClock()}function m(){if(!(t==="result"||t==="lost")){if(t==="lesson-duel")return E();if(t==="pause"||t==="armory"&&i==="battle")return x();if(t==="replace")return u?V(u):B();if(t==="again"||i==="pause"&&t!=="setup")return te();p()}}function f(k,se,he=!1){t=k,hi.dataset.page=k,Sd.innerHTML=se,X("#back").hidden=he,X("#tip").hidden=!0,hi.open||hi.showModal(),hi.scrollTop=0,Sd.querySelector(".primary")?.focus({preventScroll:!0})}function y(k){p(),k&&(s=k.game.civ??"vale",a=k.game.ai.civ??"vale",o=!!k.game.fog),on.put("civilization",s),n.start(r,l,k,u,s,u?"vale":a,o)}function g(){if(!d())return y();f("replace",Nt("New battle","Replace saved battle?")+"<p>You have a battle in progress. Starting a new one replaces that save. Completed chapters and medals are kept.</p>"+Gt(nt("replace","Start new battle",!0),nt("cancel","Go back"))),qe("replace",()=>y()),qe("cancel",m)}function v(k){p(),n.start("vale","normal",null,null,k.civ,k.civ==="rome"?"vale":"rome",!1,k)}function M(){p(),n.lesson?.close(),n.start("orchard","normal",null,null,s,s==="rome"?"vale":"rome",!0,{tutorial:!0})}function E(){_(),i="title",f("graduation",Nt(Ot[s].name,"Tutorial complete")+"<p>Your saved battle and medals are unchanged.</p>"+ee({civ:s})+Gt(nt("finish-lesson","Return to title",!0),nt("repeat-lesson","Replay tutorial"),nt("learn-duel","Learn private 1v1"))),qe("finish-lesson",_),qe("repeat-lesson",M),qe("learn-duel",()=>{f("lesson-duel",Nt("Private 1v1 · Practice","You have an invitation")+"<p>Your friend sent you an invitation. Choose the next step. This exercise stays offline.</p>"+Gt(nt("lesson-host","Host a match"),nt("lesson-join","Join the match"))+'<p id="lesson-feedback" role="status"></p>'),qe("lesson-host",()=>{X("#lesson-feedback").textContent="Your friend is already hosting. Choose Join to use their invitation."}),qe("lesson-join",()=>{f("lesson-duel",Nt("Private 1v1 · Practice","Send a reply")+"<p>Open the private invite link to go straight to the lobby. Choose an army and create a reply. Share or copy it for the host and keep the game open. The host pastes it, connects and starts.</p><p>You are always blue. Destroy the red headquarters. Games run at 1× and Pause or Armory pauses both armies. Your solo save stays safe.</p>"+Gt(nt("lesson-ready","Finish practice",!0),nt("lesson-play","Open multiplayer"))),qe("lesson-ready",E),qe("lesson-play",w)})})}function w(k){i="title",e=jy({show:f,headline:Nt,button:nt,group:Gt},s,(se,he,C)=>{p(),n.duel=Vf(se,he,C,{end:R,waiting:z=>{X("#peerPaused").hidden=!z},warn:z=>ht(z,!0)}),n.start()},_,typeof k=="string"?k:"")}function R(k){n.duel.close(),n.phase="finished",n.resetInput(),X("#peerPaused").hidden=!0;const[se,he]={victory:["Victory","You destroyed the enemy headquarters."],defeat:["Defeat","Your headquarters fell."],won:["Victory","Your opponent surrendered."],resigned:["Defeat","You surrendered."],lost:["Connection lost","The other player disconnected. This match has ended."],drift:["Match interrupted","The two battles went out of sync. Start a new match with fresh codes."]}[k];f("result",Nt("Private 1v1 · "+Fi(n.game.time),se)+"<p>"+he+" Your solo save and medals are unchanged.</p>"+Gt(nt("exit","Main menu",!0),nt("new-duel","New private match")),!0),qe("exit",_),qe("new-duel",()=>{_(),w()})}function S(k){_(),b({civ:k.civ,upgrades:k.upgrades})}function b(k=null){const se=n.phase==="playing";i=se?"battle":"title",se&&(n.duel?.pause(!0),n.phase="paused",n.resetInput(),n.save()),Vy(n,f,m,s,se,k,v)}function L(){return'<div class="allegiance"><h3>Your army</h3>'+Object.entries(Ot).map(([k,se])=>'<button data-civ="'+k+'"><img alt="" src="'+n.view.wardrobe.portrait({civ:k},"Guard")+'"><span>'+se.name+"</span></button>").join("")+'<span id="specialty"></span></div>'}function F(k){const se=()=>{es("civ",s),X("#specialty").textContent=Ot[s].specialty,k?.()};for(const he of Ft("[data-civ]"))he.onclick=()=>{s=he.dataset.civ,se(),Et("select")};se()}function U(k,se){return'<div class="maps regions">'+["Small","Medium","Large"].map(he=>"<section><h3>"+he+"</h3>"+se.filter((C,z)=>Zh(k[z])===he).join("")+"</section>").join("")+"</div>"}function V(k){i="title";const se=on.get("campaign",{}),he=Vt.find(N=>!se[N.id])?.id??Vt.length;u=k??he;const C=Vt.map(N=>{const Q=se[N.id],oe=Q?.bonus?"★  Medal earned":Q?"✓  Completed":N.id>he?"Locked":"Available";return'<button data-chapter="'+N.id+'" '+(N.id>he?"disabled":"")+'><canvas width="480" height="312"></canvas><b>'+N.id+" · "+N.name+"</b><small>"+oe+"</small></button>"});f("campaign",Nt("Campaign","War for the Vale")+U(Vt.map(N=>N.map),C)+'<div id="brief"></div>'+L()+nt("begin","Begin chapter",!0));function z(N){u=N;const Q=Vt[N-1];es("chapter",String(N)),X("#brief").innerHTML="<h3>"+N+" · "+Q.name+" · "+zs(Q)+"</h3><p>"+Q.brief+"</p><strong>"+Q.objective.replace("your keep","your "+ze({civ:s},"Keep"))+'</strong><p class="bonus">★ &nbsp; '+Q.bonus.replace("keep",ze({civ:s},"Keep"))+"</p>"}Ft("[data-chapter]").forEach(N=>{const Q=Number(N.dataset.chapter);Zl(N.querySelector("canvas"),et[Vt[Q-1].map]),N.onclick=()=>{z(Q),Et("select")}}),F(()=>z(u)),qe("begin",g)}function B(){t!=="replace"&&(o=Yo),i="title",u=null;const k=on.get("victories",{}),se=ss.map(C=>{const z=et[C],N=to.filter(Q=>k[C+"-"+Q]).at(-1);return'<button data-map="'+C+'"><canvas width="480" height="312"></canvas><b>'+z.name+"</b><small>"+(N?"Won on "+Bs(N):z.fortresses.length?z.width+" × "+z.depth+" · "+z.fortresses.length+" fort"+(z.fortresses.length>1?"s":""):z.towers.length+" towers")+"</small></button>"});f("setup",Nt("New skirmish","Choose a battlefield")+U(ss,se)+'<p class="map-desc"></p>'+L()+'<div class="rival"><h3>Opponent</h3><select id="rival" aria-label="Opponent civilization">'+Id()+"</select>"+Td("difficulty",to.map(C=>[C,Bs(C)]))+'</div><p id="difficultyText"></p><div class="deploy"><label for="fog"><input type="checkbox" id="fog">Fog of war</label>'+nt("begin","Start battle",!0)+"</div>");const he=()=>{es("map",r),es("difficulty",l),X(".map-desc").textContent=et[r].width+" × "+et[r].depth+" · "+et[r].description,X("#difficultyText").textContent=$y[l]+(o?" Both sides must scout.":" Both sides see the whole map.")};Ft("[data-map]").forEach(C=>{Zl(C.querySelector("canvas"),et[C.dataset.map]),C.onclick=()=>{r=C.dataset.map,he(),Et("select")}}),Ft("[data-difficulty]").forEach(C=>C.onclick=()=>{l=C.dataset.difficulty,he(),Et("select")}),F(),X("#fog").checked=o,X("#fog").onchange=C=>{o=C.target.checked,he()},X("#rival").value=a,X("#rival").onchange=C=>{a=C.target.value},he(),qe("begin",g)}function H(){const k=n.prefs;f("settings",Nt("Ironbound · "+X("#version").textContent,"Settings")+'<hr><div class="settings">'+[["music","Music"],["effects","Sound effects"]].map(([se,he])=>"<label>"+he+'<input data-pref="'+se+'" type="range" min="0" max="100" value="'+k[se]+'"></label>').join("")+'<label>Graphics<select data-pref="quality"><option value="high">High</option><option value="standard">Standard</option><option value="low">Low · no shadows</option></select></label>'+[["hints","Battlefield tips"],["health","Always show health bars"],["reduce","Reduce motion"],["edges","Pan at screen edges"]].map(([se,he])=>"<label>"+he+'<input data-pref="'+se+'" type="checkbox" '+(k[se]?"checked":"")+"></label>").join("")+"</div>"+Gt(nt("done","Done",!0))),X("[data-pref=quality]").value=k.quality,Ft("[data-pref]").forEach(se=>se.oninput=()=>{k[se.dataset.pref]=se.type==="checkbox"?se.checked:se.type==="range"?Number(se.value):se.value,on.put("preferences",k),Dc(k),document.body.classList.toggle("reduce",k.reduce),se.dataset.pref==="quality"&&(n.view?.setQuality(k.quality),n.redraw()),se.dataset.pref==="effects"&&Et("select")}),qe("done",m)}function ee(k){const se=ze(k,"Keep");return`<p><b>Skirmish</b> · Defend your ${se} and destroy the enemy headquarters. Choose a map, opponent and difficulty. Fog of war starts on.</p>
      <p><b>Multiplayer</b> · In a private 1v1 you are always blue. Destroy the red headquarters. Matches run at 1×. Pause and Armory pause both players. Surrender ends the match. Your solo save stays safe.</p>
      <p><b>Campaign</b> · Six battlefields grow from Small to Large. Face Japan in the sakura groves, Rome in the delta and the Vikings at Frostcrown. Losing a required castle resets the timer. A broken ward stays down. At Ember Ford the enemy trains more slowly and earns less gold. Four waves of 3, 4, 6 and 8 troops leave at 0:45, 1:35, 2:25 and 3:15.</p>
      ${Vt.map(he=>`<p><b>${he.id} · ${he.name} · ${zs(he)}</b> · ${he.objective.replace("your keep","your "+se)}</p>`).join("")}
      <p><b>Armory</b> · Try squad tests equipment against three waves without replacing a save.</p>`}function Y(){const k=i==="pause"?n.game:{civ:s},se=ze(k,"Keep");f("guide",Nt("Field guide","Command "+Ot[k.civ??"vale"].name)+Td("part",[["basics","First steps"],["roster","Army & buildings"],["controls","Controls"]])+'<div class="guide"></div>'+Gt(nt("done","Back")));function he(){es("part",c),X(".guide").scrollTop=0,X(".guide").innerHTML=c==="basics"?`
    <p><b>Tutorial</b> · Choose Tutorial on the title screen for guided practice with your blue army. Focus finds the target. Restart or Skip anytime. Practice awards no medals and keeps your saved battle.</p>
    <p><b>Phone squads.</b> Turn your phone sideways. Tap Squad and drag a box to select troops. To adjust a selection, tap Squad, tap troops to add or remove them, then tap Done. Open Groups (three people) and save to 1–5. Tap a saved number to recall it or double-tap to center.</p>
    <p><b>Garrison income.</b> Leave two living troops inside a friendly tower or castle ring for +1 gold/s, or four for +2. Spread troops across flags for up to +4 gold/s per army. A single enemy inside the ring suspends its bonus. The flag still pays base income until neutralized.</p>
    <p><b>Counter their army.</b> Infantry deals +40% against cavalry. Hold cancels the charge bonus. Cavalry deals +30% against archers. Archers deal +20% against infantry. Bonuses use base attack before armor. Support troops heal and do not attack.</p>
    ${Object.entries(Ot).map(([C,z])=>`<p><b>${z.name}</b> · ${z.specialty} ${$n.map(N=>ze({civ:C},N)).join(" · ")}</p>`).join("")}
    <p><b>Play a friend.</b> Choose Multiplayer → Host match. Pick the map, fog and army, then create and share a private invite link. Your friend opens it, picks an army and shares a reply. Paste their reply, connect and start. You can also paste a link under Join match. Keep both windows open and use the same version. If direct play fails, try a new link on the same Wi-Fi. Disconnected games cannot resume.</p>
    ${ee(k)}
    <p><b>1 &nbsp; Take a tower.</b> Your six starting troops are selected. Right-click a neutral tower, or tap it on a touchscreen. Stand nearby until the flag turns blue. Three soldiers capture as fast as a full army.</p>
    <p><b>2 &nbsp; Fund the army.</b> Your ${se} earns ${Nn} gold per second. Each completed ${ze(k,"Mill")} earns the same. Upgrade either building for ${qi} more gold per second per rank. Each building earns ${Ki(1)} at rank II and ${Ki(2)} at rank III. A ${ze(k,"Barracks")} unlocks advanced troops. A ${ze(k,"Bastion")} guards a route.</p>
    <p><b>3 &nbsp; Reinforce.</b> Recruit and set a rally point for new arrivals. Use Heal on a wounded group. Screen archers with infantry, then press F to regroup and attack the red headquarters.</p>
    <p><b>4 &nbsp; Upgrade.</b> The Forge improves every current and future troop for this battle. Weapons add attack or improve healing staves, shields block ranged hits, armor reduces all hits and helmets add health. Press I to inspect both ranks and buy equipment while paused.</p>
    <p><b>${ze(k,"Fortress")} territory.</b> ${ss.filter(C=>et[C].fortresses.length).map(C=>et[C].name).join(", ")} each have five home plots. Three uncontested troops claim a neutral castle in five seconds. Its garrison defends the ring and earns four gold per second.</p>
    <p><b>Castle plots.</b> Each castle unlocks four nearby plots. Build a ${ze(k,"Bastion")} for defense, a ${ze(k,"Mill")} for income or a ${ze(k,"Barracks")} to train reinforcements. Both upgrade ranks work here. If the flag turns neutral these buildings are lost. The next owner gets empty plots.</p>
    <p><b>Recruit.</b> Select a ${ze(k,"Keep")} or finished ${ze(k,"Barracks")}, then choose a troop card. Each building runs its own queue and deploys troops at its own door. Queue portraits show seconds left. Select one to cancel and refund it.</p>
    <p><b>Parallel training.</b> Select a ${ze(k,"Barracks")} and choose All ×N to order one troop from each completed training building of that type. Single returns to local upgrades and routes. Headquarters can recruit alongside them. Without a selection, skirmishes favor your highest ranked training building.</p>
    <p><b>Building upgrades.</b> Each ${ze(k,"Barracks")} takes 30%, 42% or 54% less time than headquarters for new orders depending on its rank. Bonuses never stack. Upgrade headquarters to raise the army limit to 32. Mills earn more and bastions guard a wider area.</p>
    <p><b>Neutral guards.</b> Towers and castles fire light shots at the side gaining ground inside the capture ring. Bring three troops to claim a point quickly.</p>
    <p><b>Plan a march.</b> Select troops, then use Route to add ground stops or flags. Tap Done to finish. A capture order waits for ownership before the next stop. Hold clears orders.</p>
    <p><b>Retreat.</b> Right-click or tap empty ground while fighting. The squad disengages, then holds the destination without chasing. Give a new order to advance again. Move ignores combat and healing along the way. Route keeps engaging.</p>
    <p><b>Recruit routes.</b> Select a keep or barracks, choose Set route, place stops, then Done. Recruit while it is selected to send troops from that building. Right-click replaces its route. Shift + right-click adds stops. Rally sets the default for buildings with no route.</p>
    <p><b>Repairs</b> · Forge restores up to 900 health to your ${ze(k,"Keep")} every 45 seconds.</p>
    <p><b>Healers never attack.</b> Select a ${ze(k,"Cleric")}, then right-click an ally to follow them. On touch, tap that ally. Hold keeps a healer in place. Move overrides healing.</p>
    <p><b>Fog of war</b> starts on in new skirmishes. Uncheck it before starting to reveal the map to both armies. With fog on, troops, completed buildings and captured flags reveal nearby ground. Cavalry sees the farthest. Headquarters and flag ownership stay visible.</p>
    <p>One battle saves automatically in this browser. Pause to save and leave.</p>`:c==="roster"?[...$n,...ga].map(C=>'<div class="row"><img alt="" src="'+n.view.wardrobe.portrait(k,C)+'"><div><b>'+ze(k,C)+(gi[C]?" · "+gi[C]:"")+" · "+Bt[C]+" gold · "+Ar(k,C).seconds+"s</b>"+ji(k,C)+"</div></div>").join(""):[["Select / add","Click or drag / Shift"],["Select same type","Double-click a unit"],["Select army / home","F / Space"],["Advance or focus","Right-click"],["Healer follow","Right-click or tap an ally"],["Queue up to eight waypoints","Shift + right-click"],["Force move / hold / stop","M / H / X"],["Set rally / heal area","V / C"],["Assign / select group","Ctrl + 1–5 / 1–5"],["Recruit in card order","Q / E / R / T"],["Build / Forge / Armory","B / G / I"],["Forge purchases in order","Q / E / R / T / Y"],["Pan / zoom","WASD, middle drag / wheel"],["Cancel / pause","Esc"],["Touch orders","Tap unit, then target"],["Touch camera","Drag to pan · Pinch or use + / −"],["Tactical map","Tap the map icon, then a destination"],["Hide or restore panels","Tap the four corners icon"],["Select same type on touch","Double-tap a unit"],["Select an area","Squad → drag a box around troops"],["Add or remove troops","Squad → tap troops → Done"],["Groups (three people)","Save or Recall → 1–5"]].map(([C,z])=>"<label>"+C+"<b>"+z+"</b></label>").join("")}Ft("[data-part]").forEach(C=>C.onclick=()=>{c=C.dataset.part,he()}),he(),qe("done",m)}function te(){if(!n.game||n.game.result||n.phase==="title")return;n.phase==="playing"&&n.save(),n.duel?.pause(!0),n.phase="paused",i="pause",n.resetInput();const k=n.game;if(k.duel){f("pause",Nt("Private 1v1 · "+Fi(k.time)+" · "+X("#version").textContent,"Battle paused")+"<p>"+et[k.map].name+" · "+Ca(k)+"</p><p>Both armies are paused. Both players must resume to continue.</p>"+Gt(nt("resume","Resume",!0),nt("fieldguide","Field guide"),nt("options","Settings"),nt("exit","Surrender"))),qe("resume",x),qe("fieldguide",Y),qe("options",H),qe("exit",()=>{f("again",Nt("Private 1v1","Surrender?")+"<p>Your opponent wins and this match ends.</p>"+Gt(nt("surrender","Surrender"),nt("cancel","Go back",!0))),qe("surrender",()=>n.duel.resign()),qe("cancel",te)});return}f("pause",Nt((n.lesson?"Tutorial":k.practice?"Training grounds":et[k.map].name)+" · "+Fi(k.time)+" · "+X("#version").textContent,"Battle paused")+"<p>"+Ot[k.civ].name+" vs "+Ot[k.ai.civ].name+" · "+(k.chapter?zs(k):Bs(k.difficulty))+(k.fog?" · Fog of war":"")+" · "+k.stats.kills+' enemies defeated</p><p class="notice">'+Ca(k)+"</p>"+(k.chapter?"<p>"+Vt[k.chapter-1].objective+"<br>★ "+Vt[k.chapter-1].bonus+"</p>":"")+Gt(nt("resume","Resume",!0),nt("fieldguide","Field guide"),nt("options","Settings"),nt("restart",n.lesson?"Restart tutorial":"Restart battle"),nt("exit",n.lesson?"Skip tutorial":k.practice?"End practice & return to Armory":"Save & return to title"))),qe("resume",x),qe("fieldguide",Y),qe("options",H),qe("restart",()=>{if(n.lesson)return M();if(k.practice)return v(k.practice);f("again",Nt("Restart battle","Start over?")+"<p>This will replace your current progress on "+et[k.map].name+".</p>"+Gt(nt("again","Restart",!0),nt("cancel","Go back"))),qe("again",()=>{r=k.map,l=k.difficulty,u=k.chapter,y()}),qe("cancel",te)}),qe("exit",()=>{if(n.lesson)return _();if(k.practice)return S(k);n.save()?_():(f("again",Nt("Storage unavailable","Leave without saving?")+"<p>This browser could not save the battle.</p>"+Gt(nt("leave","Leave battle"),nt("cancel","Go back",!0))),qe("leave",_),qe("cancel",te))})}function ue(){if(n.game.duel)return R(n.game.result);if(n.lesson)return n.game.result==="victory"?E():_();n.phase="finished",n.resetInput();const k=n.game,se=k.result==="victory";if(k.practice){const N=[["Troops lost",k.stats.lost],["Hits covered",k.stats.covered],["Precision shots",k.stats.precision],["Charges",k.stats.charges],["HP healed",k.stats.healing]];f("result",Nt("Training grounds · "+Fi(k.time),se?"Practice complete":"Practice ended")+"<p>"+(se?"Your squad held the field.":"Your base fell. Keep your healers near the fighting line.")+' Your saved battle is unchanged.</p><hr><div class="results">'+N.map(([Q,oe])=>"<span><strong>"+(oe??0)+"</strong>"+Q+"</span>").join("")+"</div>"+Gt(nt("review","Back to Armory",!0),nt("rematch","Repeat practice"),nt("exit","Main menu")),!0),qe("review",()=>S(k)),qe("rematch",()=>v(k.practice)),qe("exit",_);return}if(on.remove("battle"),se&&k.chapter){const N=on.get("campaign",{}),Q=N[k.chapter];N[k.chapter]={time:Math.min(Q?.time??1/0,k.time),bonus:Vc(k)||Q?.bonus||!1},on.put("campaign",N)}else if(se){const N=k.map+"-"+k.difficulty,Q=on.get("victories",{});Q[N]=Math.min(Q[N]||1/0,k.time),on.put("victories",Q)}const he=[["Defeated",k.stats.kills],["Lost",k.stats.lost],["Trained",k.stats.trained],["HP healed",k.stats.healing??0],["Captures",k.stats.captures],["Gold",Math.floor(k.stats.earned)]],C=se&&k.chapter&&k.chapter<Vt.length,z=["","Your banners fly over the Vale. The crossing lies ahead.","You held the ford. The road to Frostfall is open.","The pass is open. The cherry groves of Crownwood lie ahead.","Crownwood is secure. March on the Roman delta.","The delta is yours. Only Frostcrown remains.","Frostcrown has fallen. All six chapters are complete."];f("result",Nt(et[k.map].name+" · "+Fi(k.time),se?"Victory":"Defeat")+"<p>"+(se?z[k.chapter]||"The red "+ze(k.ai,"Keep")+" has fallen. The Vale is yours.":"The blue "+ze(k,"Keep")+" has fallen. Try holding a tower and setting a rally point near home.")+"</p>"+(se&&k.chapter?'<p class="bonus">'+(Vc(k)?"★ Medal earned":"☆ Medal challenge")+" · "+Vt[k.chapter-1].bonus+"</p>":"")+'<hr><div class="results">'+he.map(([N,Q])=>"<span><strong>"+Q+"</strong>"+N+"</span>").join("")+"</div>"+Gt(C?nt("next","Next chapter",!0):"",nt("rematch","Play again",!C),nt("exit","Main menu")),!0),C&&qe("next",()=>{_(),V(k.chapter+1)}),qe("rematch",()=>{r=k.map,l=k.difficulty,u=k.chapter,y()}),qe("exit",_)}function ye(){n.phase==="playing"&&n.save(),n.phase="lost",n.resetInput(),f("lost",Nt("Display interrupted","Restoring graphics")+"<p>WebGL was interrupted. The battle is suspended.</p>"+Gt(nt("reload","Reload game")),!0),qe("reload",()=>location.reload())}hi.oncancel=k=>{k.preventDefault(),m()},qe("back",m),qe("campaign",()=>V()),qe("skirmish",B),qe("multiplayer",w),qe("tutorial",M),qe("retry",M),qe("skip",_),qe("continue",()=>{const k=d();k?y(k):h()}),qe("pause",te),qe("armory",()=>b()),qe("inspect",()=>b()),Ft("[data-open]").forEach(k=>k.onclick=()=>{i="title",k.dataset.open==="guide"?Y():H()}),X("#skirmish").disabled=!1,X("#multiplayer").disabled=!1,X("#tutorial").disabled=!1,X("#campaign").disabled=!1,X("#campaign").textContent="Campaign",h();function Ae(){if(!location.hash.startsWith("#join=")||n.phase!=="title"||hi.open)return;const k=location.hash.slice(6);history.replaceState(null,"",location.href.split("#")[0]),w(k)}return window.addEventListener("hashchange",Ae),Ae(),{pause:te,resume:x,finish:ue,title:_,lost:ye,close:p,setup:B,armory:b,graduate:E}}const Ed={move:"Choose a destination",heal:"Choose wounded allies",rally:"Choose a rally point",route:"Add waypoints",dispatch:"Route for new troops",build:"Choose a blue building plot"},ts=["KeyQ","KeyE","KeyR","KeyT","KeyY"],Zy={Fortress:3.1,Keep:2.9,Plot:1.95,Mill:1.8,Barracks:1.8,Bastion:1.5,Tower:1.4,Knight:.89},qo=[.5,1,1.5,2];function Jy(n){const{view:e}=n,{cam:t,ground:i,screen:r}=e,s=X("#field"),a=X("#mini"),o=X("#tip"),l=new Set,c=new Map;let u=null,d=null,h="",p="",_="",x=0,m,f,y="",g=null;const v=()=>n.phase==="playing",M=()=>Tn(n.game).filter(I=>n.ids.includes(I.id)),E=()=>n.game.sites.find(I=>I.id===n.estate&&I.team==="blue"&&I.kind!=="Plot"),w=()=>fi(E())?E():null,R=()=>n.game.sites.filter(I=>I.team==="blue"&&I.kind==="Barracks"&&fi(I)),S=()=>n.batch&&w()?.kind==="Barracks"?R():[],b=()=>n.game.sites.filter(I=>I.team==="blue"&&I.kind==="Plot"),L=()=>n.tab==="build"?ga:n.tab==="forge"?Object.keys(ln):$n,F=()=>n.tab==="build";function U(I="recruit",K=null){n.batch=!1,I!=="recruit"&&(n.estate=null),X("#commands").classList.add("expanded"),n.tab=I,n.plot=K?.id??null,B(),F()&&!K&&(b().length?V():ht("All plots are in use")),Fe()}function V(){const I=b();if(I.some(K=>!K.fortId))e.home();else if(I.length){const K=n.game.sites.find(re=>re.id===I[0].fortId);Object.assign(t,{x:K.x,z:K.z}),e.adjust()}}function B(I=null){n.intent=I;const K=X("#intent"),re=I==="add";if(X("#squad-edit").setAttribute("aria-pressed",String(re)),X("#squad-edit").textContent=re?"Done ✓":"Squad",K.classList.toggle("squad-editor",re),K.hidden=!I,K.classList.toggle("route-editor",I==="dispatch"||I==="route"),re||I==="route"||I==="dispatch"){K.textContent=re?"Tap to toggle · Drag a box · Done ✓":Ed[I]+" · Ground or flags · Done ✓",s.style.cursor="crosshair";return}I&&(K.textContent=(Ed[I]||"Choose a plot for the "+ze(n.game,I).toLowerCase())+"  ·  Cancel ×"),s.style.cursor=I?"crosshair":"default"}function H(I){Et("error"),ht(I,!0,2200)}function ee(I,K=!1){n.batch=!1,n.estate=null,n.ids=I,n.plot=null,B(K?"add":null),I.length?Et("select"):F()&&!K&&U(),Fe()}function Y(){ee(Tn(n.game).map(I=>I.id)),n.ids.length||ht("Recruit troops at your "+ze(n.game,"Keep"))}function te(I){if(I==="route"&&!n.ids.length)return H("Select troops first");if(I==="hold"&&n.ids.length&&M().every(K=>K.mode==="hold")&&(I="stop"),I==="hold"||I==="stop"){if(!n.ids.length)return H("Select troops first");n.issue("order",n.ids,0,0,null,I),Et("order"),B(),ht(I==="hold"?"Holding position":"Orders cleared",!1,1600)}else I==="move"&&!n.ids.length?H("Select troops first"):I==="heal"&&n.game.power>0?H("Healing ready in "+Math.ceil(n.game.power)+"s"):B(n.intent===I?null:I);Fe()}function ue(I,K){const re=n.issue("build",K,I);if(re)return H(re);Et("buy"),ht("Building "+ze(n.game,I)+" · "+Ye[I].seconds+"s"),U(),X("#commands").classList.remove("expanded"),Fe()}function ye(I){if(Object.hasOwn(ln,I)){const K=n.issue("upgrade",I);if(K)return H(K);Et(I==="Repair"?"build":"forge"),n.save(),Fe();return}if($n.includes(I)){const K=S();if(K.length&&n.game.gold<Bt[I]*K.length)return H("More gold needed for all buildings");if(K.length&&Tn(n.game).length+n.game.queue.length+K.length>ps(n.game))return H("Not enough free army slots");const re=K.length?K.map(Te=>n.issue("train",I,Te.id)).find(Boolean):n.issue("train",I,w()?.id);if(re)return H(re);Et("buy"),Fe()}else{if(Bt[I]>n.game.gold)return H("More gold needed");const K=b();if(!K.length)return H("All building plots are occupied");if(n.plot)return ue(I,n.plot);if(K.length===1)return ue(I,K[0].id);V(),B(n.intent===I?null:I),Fe()}}function Ae(I,K,re,Te=!1,A=!1){const T=n.game,O=n.intent;if(O==="add"){if(re?.team!=="blue"||!Ye[re.kind].speed)return H("Choose a friendly troop");if(n.lesson&&!n.lesson.pick(re,!0))return;const xe=n.ids.includes(re.id)?n.ids.filter(Be=>Be!==re.id):[...n.ids,re.id];ee(xe,!0);return}if(n.lesson&&!n.lesson.order(I,K,re,Te,A))return;if(O==="heal"){const xe=n.issue("heal",I,K);if(xe)return H(xe);B();return}if(O==="rally"||O==="dispatch"||!O&&w()){const xe=w();if(O==="dispatch"&&!xe)return B();const Be=n.issue("rally",xe?.id,Wt(re)?{x:re.x,z:re.z}:{x:I,z:K},A||O==="dispatch");if(Be)return H(Be);O!=="dispatch"&&B(),Fe(),Et("order"),O!=="dispatch"&&ht("Recruit route · "+ys(T,xe).length+" stops · Shift + right-click to add"),n.save();return}if(ga.includes(O))return re?.kind!=="Plot"||re.team!=="blue"?H("Choose a blue building plot"):ue(O,re.id);if(!n.ids.length)return H("Select troops first · Use Select all");A||=O==="route";const Z=!O&&!re&&!A&&!n.lesson&&M().some(xe=>xe.target!=null||xe.windup||xe.focus!=null||xe.mode==="move"),le=Te||O==="move"||Z;re&&!le&&(I=re.x,K=re.z);const{width:J,depth:Pe}=et[T.map];I=Xt(I,1-J/2,J/2-1),K=Xt(K,1-Pe/2,Pe/2-1);const fe=!le&&re?.team==="red"&&!Wt(re)&&re.kind!=="Plot",Ie=!le&&M().every(xe=>xe.kind==="Cleric"),Le=Ie&&re?.team==="blue"&&re.kind!=="Cleric"&&!!Ye[re.kind].speed;if(fe&&Ie)return H("Healers cannot attack · Choose an ally to follow");if(A&&M().some(xe=>xe.orders?.length>=8))return H("Eight waypoints already queued");if(re?.warded&&!le)return H(Ca(T));const me=n.issue("order",n.ids,I,K,fe||Le?re.id:null,le?"move":"advance",A);if(me)return H(me);Le?ht("Healers following "+ze(T,re.kind)+" · New orders end follow",!1,2200):A&&O!=="route"&&ht("Waypoint added · Shift + right-click to extend",!1,1450),n.effects.push({type:"go",x:I,z:K,t:T.time,attack:fe}),O!=="route"&&B(),Et("order")}function k(I,K){const re=innerHeight/t.span,Te=n.markers?.find(Z=>Math.abs(Z.x-I)<=Z.width/2&&Math.abs(Z.y-K)<13),A=n.intent==="add";if(Te&&!A)return Te.site;let T=1/0,O=null;for(const Z of A?Tn(n.game):[...n.game.units,...n.game.sites]){if(!_n(n.game,"blue",Z))continue;const le=Oh(Z),J=(Zy[Z.kind]||.6)*re,[Pe,fe]=r(Z.x,Z.z),Ie=fe-le*Uy*re,Le=K-Xt(K,Ie+re*.17,fe),me=Math.hypot((Pe-I)/Math.max(J,12),Le/Math.max(11,J*.76));if(Z.kind==="Plot"&&Z.team==="blue"&&Math.hypot(Pe-I,fe-K)<17)return Z;me<=1&&me<T&&(O=Z,T=me)}return O}function se(I,K,re,Te){const A=k(I,K);if(n.intent)return Ae(...i(I,K),A,!1,Te);if(n.lesson&&!n.lesson.pick(A,Te)){re&&n.lesson.pointOrder&&Ae(...i(I,K),A);return}if(re&&A?.team==="blue"&&!Ye[A.kind].speed&&!Wt(A)&&oe(!1),A?.team==="blue"&&A.kind==="Plot"){U("build",A),ht("Choose a building for this plot",!1,2300);return}if(A&&A.team==="blue"&&Ye[A.kind].speed){if(re&&A.kind!=="Cleric"&&n.ids.length&&M().every(T=>T.kind==="Cleric"&&T.escort!==A.id))return Ae(A.x,A.z,A);if(re&&g?.id===A.id&&performance.now()-g.at<450){g=null,ee(Tn(n.game).filter(T=>T.kind===A.kind).map(T=>T.id)),ht(ze(n.game,A.kind)+" group selected",!1,1250);return}g=re?{id:A.id,at:performance.now()}:null,ee(Te?n.ids.includes(A.id)?n.ids.filter(T=>T!==A.id):[...n.ids,A.id]:[A.id]);return}if(A&&A.team==="blue"&&(A.kind==="Keep"||ga.includes(A.kind))){n.estate=A.id,n.ids=[],U(),fi(A)&&ht(re?"Recruit here · Tap Set route to direct troops":"Recruit here · Right-click for rally · Shift to add stops",!1,2e3);return}if(re&&w())return Ae(...i(I,K),A);if(re||A){if(n.ids.length)return Ae(...i(I,K),A,!1,Te);if(A)return ht(ji(Yt(n.game,A.team),A.kind))}ee([])}function he({x:I,y:K,a:re,b:Te}){return Tn(n.game).filter(A=>{const[T,O]=r(A.x,A.z,.85);return(I-T)*(re-T)<=0&&(K-O)*(Te-O)<=0})}function C(I){if(c.delete(I.pointerId),u){if(n.drag=null,c.size===1){const[[le,{x:J,y:Pe}]]=c;n.drag={x:J,y:Pe,a:J,b:Pe,cx:t.x,cz:t.z,pan:!0,touch:!0,pid:le,afterPinch:!0}}c.size<2&&(u=null);return}if(!v()||!n.drag||n.drag.pid!==I.pointerId)return;const{x:K,y:re,a:Te,b:A,pan:T,touch:O,afterPinch:Z}=n.drag;if(n.drag=null,Math.hypot(Te-K,A-re)<6)I.button===0&&!Z&&se(Te,A,O,I.shiftKey);else if(!T&&(!n.lesson||n.lesson.box)){const le=he({x:K,y:re,a:Te,b:A});if(O&&!le.length)return;(!n.lesson||le.length+Number(I.shiftKey)>=2)&&ee([...new Set([...I.shiftKey?n.ids:[],...le.map(J=>J.id)])])}}s.oncontextmenu=a.oncontextmenu=I=>I.preventDefault(),s.onpointerdown=I=>{if(!v())return;const{clientX:K,clientY:re}=I,Te=I.pointerType==="touch";if(I.button===2)return!n.lesson&&n.intent&&!["route","dispatch","rally"].includes(n.intent)?B():Ae(...i(K,re),k(K,re),I.altKey,I.shiftKey);if(s.setPointerCapture(I.pointerId),c.set(I.pointerId,{x:K,y:re}),c.size===2){const[A,T]=[...c.values()];u={d:Math.hypot(A.x-T.x,A.y-T.y)||1,x:(A.x+T.x)/2,y:(A.y+T.y)/2},n.drag=null;return}n.drag={x:K,y:re,a:K,b:re,cx:t.x,cz:t.z,pan:I.button===1||Te&&n.intent!=="add",touch:Te,pid:I.pointerId}},s.onpointermove=I=>{if(!v())return;const K=I.clientX,re=I.clientY;if(d={x:K,y:re,touch:I.pointerType==="touch"},c.has(I.pointerId)&&c.set(I.pointerId,{x:K,y:re}),u&&c.size===2){const[A,T]=[...c.values()],O=Math.max(1,Math.hypot(A.x-T.x,A.y-T.y)),Z=(A.x+T.x)/2,le=(A.y+T.y)/2;e.zoom(u.d/O,u.x,u.y),t.x+=(u.x-Z)*t.span/innerHeight,t.z+=(u.y-le)*t.span/innerHeight/e.tilt,e.adjust(),u={d:O,x:Z,y:le};return}const Te=n.drag;Te&&(Te.a=K,Te.b=re,Te.touch&&!Te.pan&&(Te.count=he(Te).length),Te.pan&&(t.x=Te.cx+(Te.x-K)*t.span/innerHeight,t.z=Te.cz+(Te.y-re)*t.span/innerHeight/e.tilt))},s.onpointerleave=()=>d=null,s.onpointercancel=()=>{n.drag=null,c.clear(),u=null},s.onpointerup=C,s.ondblclick=I=>{if(!v()||n.intent||I.pointerType==="touch"||n.lesson&&!n.lesson.byClass)return;const K=k(I.clientX,I.clientY);K?.team==="blue"&&Ye[K.kind].speed&&(!n.lesson||n.lesson.pick(K))&&ee(Tn(n.game).filter(re=>re.kind===K.kind).map(re=>re.id))},s.onwheel=I=>{v()&&(I.preventDefault(),e.zoom(Math.exp(I.deltaY*.001),I.clientX,I.clientY))};const z=X("#hud");z.addEventListener("click",I=>{n.lesson&&!I.target.closest("#lesson, .lesson-target, #pause, #closer, #farther, #home")&&I.stopPropagation()},!0);function N(I){X("#squad-panel").hidden=!I,X("#squads").setAttribute("aria-expanded",String(I))}X("#squads").onclick=()=>N(X("#squad-panel").hidden),X("#squad-edit").onclick=X("#add-unit").onclick=()=>{if(N(!1),n.intent==="add")return B();g=null,(n.estate||F())&&U(),n.estate=null,X("#commands").classList.remove("expanded"),oe(!1),B("add"),Fe()};for(let I=1;I<=5;I++)for(const K of["assign","recall"]){const re=document.createElement("button");re.textContent=I,re.id=K+I,re.onclick=()=>{N(!1),K==="assign"?D(String(I)):pe(String(I))},X("#"+K).append(re)}const Q=I=>z.classList.toggle("atlas-open",I),oe=I=>{z.classList.toggle("clear-view",I),X("#clearView").setAttribute("aria-pressed",String(I)),X("#clearView").setAttribute("aria-label",I?"Restore command panels":"Hide command panels")};X("#atlas").onclick=()=>{X("#closeAtlas").textContent=n.intent?"Place orders · Done ✓":"Tap to jump · Close ×",Q(!0)},X("#closeAtlas").onclick=()=>Q(!1),X("#closer").onclick=()=>e.zoom(.78),X("#farther").onclick=()=>e.zoom(1/.78),X("#clearView").onclick=()=>{N(!1),oe(!z.classList.contains("clear-view"))};function _e(I){if(!v())return;const K=a.getBoundingClientRect(),re=et[n.game.map],Te=((I.clientX-K.left)/K.width-.5)*re.width,A=((I.clientY-K.top)/K.height-.5)*re.depth;if(I.button===2||n.intent&&I.type==="pointerdown"){const T=n.game.sites.find(O=>_n(n.game,"blue",O)&&Math.hypot(O.x-Te,O.z-A)<(Wt(O)?Math.max(2.6,re.width*5/K.width):2.6));Ae(Te,A,T,I.altKey,I.shiftKey)}else Object.assign(t,{x:Te,z:A});e.adjust()}a.onpointerdown=I=>{a.setPointerCapture(I.pointerId),_e(I)},a.onpointermove=I=>{I.buttons===1&&!n.intent&&_e(I)},a.onpointerup=()=>{n.intent||Q(!1)},X("#all").onclick=Y,X("#batch").onclick=()=>{n.batch=!n.batch,B(),Fe()},X("#estate-close").onclick=()=>ee([]),X("#improve").onclick=()=>{const I=E();if(!I)return;const K=n.issue("improve",I.id);if(K)return H(K);ht(Qo(n.game,I)+" · Upgrade complete"),Et("forge"),n.save(),Fe()},X("#plan-rally").onclick=()=>te("dispatch"),X("#clear-rally").onclick=()=>{const I=w();I&&(!I.route&&n.game.rally?n.issue("rally",null,null):n.issue("rally",I.id,null),B(),n.save(),Fe())},X("#home").onclick=e.home,X("#keepAlert").onclick=e.home;for(const[I,K]of[["recruit","recruit"],["construct","build"],["forge","forge"]])X("#"+I).onclick=()=>{const re=X("#commands");matchMedia("(pointer:coarse), (max-width:680px)").matches&&n.tab===K&&re.classList.contains("expanded")?(re.classList.remove("expanded"),B(),n.plot=null):U(K)};X("#intent").onclick=()=>B(),X("#speed").onclick=()=>{n.speed=qo[(qo.indexOf(n.speed)+1)%qo.length],Fe()},Ft("[data-action]").forEach(I=>I.onclick=()=>te(I.dataset.action));const de={KeyF:Y,Space:e.home,KeyB:()=>U(F()?"recruit":"build"),KeyX:()=>te("stop"),KeyI:()=>n.menu.armory(),KeyG:()=>U(n.tab==="forge"?"recruit":"forge"),KeyM:()=>te("move"),KeyH:()=>te("hold"),KeyV:()=>te("rally"),KeyC:()=>te("heal"),Escape:()=>z.classList.contains("atlas-open")?Q(!1):z.classList.contains("clear-view")?oe(!1):n.intent?B():n.estate?ee([]):n.menu.pause(),KeyP:()=>n.menu.pause(),Equal:()=>e.zoom(.82),Minus:()=>e.zoom(1.2)};function D(I){N(!1),n.intent==="add"&&B(),n.groups[I]=[...n.ids],ht("Group "+I+" · "+n.ids.length+" assigned",!1,1500),Fe()}function pe(I){N(!1);const K=Tn(n.game).filter(re=>n.groups[I]?.includes(re.id)).map(re=>re.id);if(!K.length)return ht("Select troops and press Ctrl + "+I+" to assign");if(ee(K),m===I&&performance.now()-x<400){const re=M();t.x=re.reduce((Te,A)=>Te+A.x,0)/re.length,t.z=re.reduce((Te,A)=>Te+A.z,0)/re.length}m=I,x=performance.now()}window.addEventListener("keydown",I=>{if(!v()||I.metaKey||I.altKey)return;const K=I.code;if(!(n.lesson&&!n.lesson.key(I))){if(/^Digit[1-5]$/.test(K)){const re=K.at(-1);if(I.preventDefault(),I.repeat)return;I.ctrlKey?D(re):pe(re);return}if(!I.ctrlKey&&((de[K]||K.startsWith("Arrow")||ts.includes(K))&&I.preventDefault(),l.add(K),!I.repeat))if(Ql(),ts.includes(K)){const re=L()[ts.indexOf(K)];re&&ye(re)}else de[K]?.()}}),window.addEventListener("keyup",I=>l.delete(I.code));function Ce(){N(!1),Q(!1),oe(!1),l.clear(),n.drag=null,u=null,c.clear(),d=null,n.pointer=null,n.hover=null,o.hidden=!0,f=null,g=null,B()}window.addEventListener("blur",Ce);function De(I){const K=(A,T)=>Number(l.has(A)||l.has(T));let re=K("KeyD","ArrowRight")-K("KeyA","ArrowLeft"),Te=K("KeyS","ArrowDown")-K("KeyW","ArrowUp");n.prefs.edges&&d&&!d.touch&&!n.drag&&(d.x<9&&re--,d.x>innerWidth-9&&re++,d.y<9&&Te--,d.y>innerHeight-9&&Te++),t.x+=I*t.span*re*.89,t.z+=I*t.span*Te*.89,e.adjust(),n.pointer=d,n.hover=d&&!d.touch&&!n.drag?k(d.x,d.y):null,s.style.cursor=n.intent?"crosshair":n.hover?"pointer":n.drag?.pan?"grabbing":"default"}function ve(I){if(I.pointerType==="touch")return;const K=I.target.closest("[data-tip]");if(K===f)return;if(f=K,!K||!v()){o.hidden=!0;return}o.textContent=K.dataset.tip,o.hidden=!1;const re=K.getBoundingClientRect();o.style.left=Xt(re.x+re.width/2-o.offsetWidth/2,10,innerWidth-o.offsetWidth-10)+"px",o.style.top=(re.top<innerHeight*.5?re.bottom+15:re.top-o.offsetHeight-15)+"px"}document.addEventListener("pointerover",ve);function Fe(){const I=n.game,K=Tn(I),re=e.wardrobe.portraits(I),Te=I.civ+_s(I),A=K.filter(q=>n.ids.includes(q.id));n.plot&&!b().some(q=>q.id===n.plot)&&(n.plot=null),n.ids=A.map(q=>q.id);const T=Od(I),O=!!T,Z=(q,ge)=>{const ae=X(q);ae.textContent!==String(ge)&&(ae.textContent=ge)};Z("#gold",Math.floor(I.gold)),Z("#rate","+"+ei(I)+"/s");const le=rc(I);X("#rate").classList.toggle("garrison",le>0),X(".economy span").dataset.tip=`Income +${ei(I)}/s · Flag guards +${le}/${Jo} per second · Station 2 or 4 troops in an uncontested ring`,Z("#pop",K.length+"/"+ps(I));const J=E();n.estate&&!J&&(n.estate=null,B()),X("#estate").hidden=!J;const fe=S().length,Ie=w()??(I.chapter?null:T),Le=Bd(Ie?.kind==="Barracks"?Ie:null);if(J){const q=vs(I,J);Z("#estate-name",Qo(I,J)+" · "+["I","II","III"][J.rank??0]),Z("#estate-hp",Math.ceil(J.hp)+" / "+J.maxHp),X("#batch").hidden=J.kind!=="Barracks"||R().length<2,Z("#batch",fe?"Single":"All ×"+R().length),X("#plan-rally").hidden=X("#clear-rally").hidden=!!fe,X("#improve").hidden=!!fe,fe&&Z("#estate-name",fe+" × "+ze(I,"Barracks")+" · Recruit one each"),Z("#improve b",q?"Upgrade · "+q.name:J.left?"Building · "+Math.ceil(J.left)+"s":"Maximum rank"),Z("#improve small",q?.effect??(J.left?"Available when built":J.kind==="Mill"?"+"+Ki(J.rank)+" gold / s":J.kind==="Barracks"?"54% less training time":J.kind==="Keep"?"+"+Ki(J.rank)+" gold/s · 32 troops · 34 attack":"30 attack · 12 range")),Z("#improve em",q?q.cost+" g":""),X("#improve").disabled=!q,X("#improve").classList.toggle("poor",q?.cost>I.gold),X("#dispatch").hidden=!fi(J);const ge=ys(I,J).length;Z("#plan-rally span",n.intent==="dispatch"?"Done · "+ge:ge?"Extend route · "+ge:"Set route"),Z("#clear-rally",!J.route&&I.rally?"Clear default":"Clear"),X("#clear-rally").disabled=!ge}Z("#level",I.practice?"Training grounds":I.chapter?Vt[I.chapter-1].name:et[I.map].name),Z("#goal",Ca(I));const me=I.sites[0];X("#keepAlert").hidden=me.hp>=me.maxHp,Z("#keepAlert span",ze(I,"Keep")+" · "+Math.ceil(100*me.hp/me.maxHp)+"%"),Z("#towers",I.sites.filter(q=>Wt(q)&&q.team==="blue").length+"/"+I.sites.filter(Wt).length),Z("time",Fi(I.time)),Z("#pace",n.speed+"×"),Z("#count",n.ids.length?n.ids.length+" selected":"Select all"),Z("#openplots",b().length),X("#recruit").classList.toggle("active",n.tab==="recruit"),X("#forge").classList.toggle("active",n.tab==="forge"),X("#construct").classList.toggle("active",F());const xe=$n.map(q=>A.filter(ge=>ge.kind===q).length),Be=Object.keys(n.groups).map(q=>[q,K.filter(ge=>n.groups[q].includes(ge.id))]).filter(([,q])=>q.length),Oe=Te+Be.map(([q,ge])=>q+"-"+ge.length+"-"+ge[0].kind).join();if(y!==Oe){y=Oe,X("#groups").replaceChildren();for(let q=1;q<=5;q++)X("#recall"+q).disabled=!Be.some(([ge])=>ge===String(q));for(const[q,ge]of Be){const ae=document.createElement("button");ae.innerHTML="<b>"+q+'</b><img src="'+re[ge[0].kind]+'" alt="">'+ge.length,ae.dataset.tip="Group "+q+" · Press twice to center",ae.setAttribute("aria-label","Recall group "+q+", "+ge.length+" troops"),ae.dataset.group=q,ae.onclick=()=>pe(q),X("#groups").append(ae)}}for(const q of X("#groups").children){const ge=n.groups[q.dataset.group];q.classList.toggle("active",n.ids.length>0&&n.ids.every(ae=>ge.includes(ae))&&K.every(ae=>!ge.includes(ae.id)||n.ids.includes(ae.id)))}Te+xe.join()!==h&&(h=Te+xe.join(),X("#all").setAttribute("aria-label","Select all troops, "+n.ids.length+" selected"),X("#squad").replaceChildren(),xe.forEach((q,ge)=>{if(!q)return;const ae=$n[ge],ce=document.createElement("button");ce.innerHTML='<img alt="" src="'+re[ae]+'">'+q,ce.dataset.tip=ze(I,ae)+" · Select this troop type",ce.onclick=()=>ee(M().filter(Se=>Se.kind===ae).map(Se=>Se.id)),X("#squad").append(ce)}));const Ee=n.tab==="forge"&&A.length>0&&A.every(q=>q.kind==="Cleric"),$e=[n.tab,Le,fe,O,Te,Ee].join();X("#inspect").hidden=n.tab!=="forge",_!==$e&&(_=$e,X("#cards").replaceChildren(),o.hidden=!0,f=null,L().forEach((q,ge)=>{const ae=document.createElement("button"),ce=!O&&["Cleric","Knight"].includes(q);if(ae.id=q,n.tab==="forge"){const Ke=Ee&&q==="Drill",ct=ln[q],lt=Xi(I,q);ae.className="tech",ae.dataset.tip=(q==="Repair"?ct.description.replace("keep",ze(I,"Keep")):ct.description)+(q==="Repair"?"":`
`+(ct.ranks[mt(I,q)]??"Fully upgraded")+" · Rank "+mt(I,q)+" of 2 · Lasts for this battle."),ae.innerHTML=Is(Ke?"staff":Hh[q])+(q==="Repair"?"":'<div class="pips" aria-label="Rank '+mt(I,q)+' of 2">'+[1,2].map(yn=>'<i class="'+(yn<=mt(I,q)?"full":"")+'"></i>').join("")+"</div>")+"<span>"+(Ke?"Staves":ct.title)+"</span><em>"+(Ke?"+4 healing":ct.effect)+"</em><small>"+(lt?'<i class="coin"></i>'+lt:"Max rank")+"</small><kbd>"+ts[ge].at(-1)+"</kbd>",ae.onclick=()=>ye(q),X("#cards").append(ae);return}const Se=Ar(I,q);ae.dataset.tip=ze(I,q)+(gi[q]?" · "+gi[q]:"")+" · "+Bt[q]+" gold · "+(Se.seconds*(F()?1:Le)).toFixed(1).replace(".0","")+`s
`+ji(I,q)+($n.includes(q)?`
`+Se.hp+" HP · "+(Se.heal?Se.heal+" healing":Se.damage+" attack")+" · "+Se.armor+" armor":"")+(ce?`
Requires a `+ze(I,"Barracks").toLowerCase()+".":""),ce&&(ae.className="locked"),ae.innerHTML='<img alt="" src="'+re[q]+'">'+(ce?Is("lock"):"")+"<span>"+ze(I,q)+"</span>"+(gi[q]?'<em class="job">'+{Guard:"vs Cavalry",Ranger:"vs Infantry",Knight:"vs Archers",Cleric:"Healer"}[q]+"</em>":"")+'<small><i class="coin"></i>'+Bt[q]*(fe||1)+(gi[q]?" · "+(fe?"×"+fe:Number((Se.seconds*Le).toFixed(1))+"s"):"")+"</small><kbd>"+ts[ge].at(-1)+"</kbd>",ae.onclick=()=>ye(q),X("#cards").append(ae)}));for(const q of X("#cards").children)q.classList.toggle("poor",(n.tab==="forge"?Xi(I,q.id):Bt[q.id])>I.gold),q.classList.toggle("active",n.intent===q.id),q.id==="Repair"&&Z("#Repair em",I.repairReady>I.time?"Ready in "+Math.ceil(I.repairReady-I.time)+"s":ln.Repair.effect);const G=Te+I.queue.map(q=>q.kind+q.sourceId+"/"+(q.ticket??"")).join();G!==p&&(p=G,X("#queue").replaceChildren(),I.queue.forEach((q,ge)=>{const ae=document.createElement("button"),ce=I.sites.find(Se=>Se.id===q.sourceId&&Se.generation===q.generation&&fi(Se))??I.sites[0];ae.dataset.tip=ze(I,ce.kind)+" · Cancel "+ze(I,q.kind)+" · Refund "+Bt[q.kind]+" gold",ae.setAttribute("aria-label",ae.dataset.tip),ae.innerHTML='<img alt="" src="'+re[q.kind]+'"><span></span><b></b>',ae.onclick=()=>{n.issue("cancel",q.ticket??ge),Et("buy"),o.hidden=!0,Fe()},X("#queue").append(ae)})),I.queue.forEach((q,ge)=>{const ae=I.queue.findIndex(Se=>Se.sourceId===q.sourceId)===ge,ce=X("#queue").children[ge];ce.querySelector("span").textContent=ae?Math.ceil(q.left)+"s":"…",ce.querySelector("b").style.width=(ae?100*(1-q.left/q.total):0)+"%"});const Me=X("[data-action=heal]");Z("[data-action=heal] span",I.power?Math.ceil(I.power)+"s":"Heal"),Me.classList.toggle("cooling",I.power>0),Ft("[data-action]").forEach(q=>q.classList.toggle("active",q.dataset.action===n.intent||q.dataset.action==="hold"&&!!n.ids.length&&A.every(ge=>ge.mode==="hold"))),Zl(a,et[I.map],I,e,n.ids,w())}return{update:Fe,reset:Ce,move:De,choose:ee,pick:k,changeTab:U,setIntent:B}}const pr={blue:"#b2eeff",red:"#ff8771",neutral:"#ffe09b"},Qy={Fortress:3.3,Keep:3.35,Tower:1.75,Plot:1.92,Barracks:2,Mill:1.68,Bastion:1.62,Knight:.83},eM=(n,e)=>[Math.round(n),Math.round(e)],ma=$a(4327),wd=Array.from({length:180},()=>[ma(),ma(),ma(),ma()]);function tM(n){const{view:e}=n,{screen:t,ground:i,tilt:r}=e,s=X("#fx"),a=s.getContext("2d");let o,l=0,c=-20;function u(){l=Math.min(window.devicePixelRatio,n.prefs.quality==="high"?2:1),s.width=Math.round(innerWidth*l),s.height=Math.round(innerHeight*l),a.setTransform(l,0,0,l,0,0)}window.addEventListener("resize",u);function d(g,v,M,E,w=2,R="",S=1){const[b,L]=t(g,v);a.beginPath(),a.ellipse(b,L,M*o,M*r*o,0,-Math.PI*.5,Math.PI*(2*S-.5)),R&&(a.fillStyle=R,a.fill()),a.lineWidth=w,a.strokeStyle=E,a.stroke()}function h(g,v,M,E,w,R){a.beginPath(),a.moveTo(g,v),a.lineTo(M,E),a.strokeStyle=w,a.lineWidth=R,a.stroke()}function p(g,v,M,E="#fff2d2",w=15,R=null){a.font="600 "+w+'px "Barlow Condensed", sans-serif',a.textAlign="center",a.textBaseline="middle";const S=Math.ceil(a.measureText(M).width)+15;R&&n.markers.push({x:g,y:v,width:S,site:R}),a.fillStyle="#0c1827e0",a.fillRect(g-S/2,v-w*.72,S,w*1.44),a.fillStyle=E,a.fillText(M,g,v+.5)}function _(g){const{x:v,z:M,team:E,kind:w}=g,R=Yt(n.game,E),S=E==="neutral"?w:Qo(R,g),b=Ye[w].speed>0,L=w==="Keep",F=Wt(g),U=w==="Plot",V=n.hover?.id===g.id,B=n.plot===g.id||n.estate===g.id,[H,ee]=t(v,M);if(H<-110||H>innerWidth+110||ee<-40||ee>innerHeight+240)return;const Y=xr[E],te=Qy[w]||.63;if(b&&!n.ids.includes(g.id)&&(a.beginPath(),a.ellipse(H,ee,te*o,te*o*r,0,.19*Math.PI,.81*Math.PI),a.strokeStyle="#111d2ca6",a.lineWidth=3.4,a.stroke(),a.strokeStyle=Y,a.lineWidth=1.9,a.stroke()),b&&V){const se={Cleric:Ye.Cleric.range,Guard:3,Ranger:Ye.Ranger.range}[w];if(se){const he=w==="Cleric"?"#8dffb5":pr[E];a.setLineDash([4,6]),d(v,M,se,he+"be",1.5,he+"12"),a.setLineDash([])}if(w==="Guard")for(const he of n.game.units)he.team===E&&["Ranger","Cleric"].includes(he.kind)&&(he.x-v)**2+(he.z-M)**2<=9&&_n(n.game,"blue",he)&&d(he.x,he.z,.72,"#ffe5a1",2)}if(b&&E==="blue"&&(V||n.ids.includes(g.id))&&o>=15){if(w==="Knight"&&g.ride>=Ha){const se=Math.sin(g.angle),he=Math.cos(g.angle);for(const C of[-.32,.32])h(...t(v+he*C,M-se*C,.2),...t(v+he*C-se*1.5,M-se*C-he*1.5,.2),"#ffdf82ce",2.4)}if(w==="Ranger"&&g.aim===2&&g.target===g.aimId&&d(v,M,.7,"#ffdf82",2.1),w==="Cleric"&&g.escort){const se=n.game.units.find(he=>he.id===g.escort);se&&(a.setLineDash([4,5]),h(H,ee,...t(se.x,se.z),"#95ffdcb0",1.8),a.setLineDash([]))}}if(g.warded){const se=n.prefs.reduce?0:Math.sin(n.game.time*2);d(v,M,3.7+.15*se,"#d2baff",2.2,"#836bf82a"),d(v,M,4.1-.15*se,"#bcf1ffac",1.35)}if(L&&g.hp<g.maxHp*.55&&!n.prefs.reduce){for(let se=0;se<8;se++){const he=(n.game.time*.42+se/8)%1,[C,z]=t(v+Math.sin(se*17)+he*1.4,M+.72,3+he*5);a.globalAlpha=.58*(1-he),a.fillStyle=he<.29?"#ffb02f":"#333343",a.beginPath(),a.arc(C,z,o*(.15+he*.55),0,Math.PI*2),a.fill()}a.globalAlpha=1}if((F&&(V||Math.abs(g.capture)>0&&Math.abs(g.capture)<1)||(V||B)&&(w==="Bastion"||L))&&(a.setLineDash([6,5]),d(v,M,F?wr(g):sc(g),Y+"ca",1.5,Y+"14"),a.setLineDash([])),(V&&!b||B)&&(d(v,M,te,"#0a273991",3.6),d(v,M,te,B?"#fff1a5":pr[E],V||B?2.6:1.7)),U){if(E==="blue"){const se=B?16:n.tab==="build"?14:11;n.tab==="build"&&!B&&d(v,M,te,"#fbe1a2",2,"#ffd87426"),a.fillStyle=B?"#f4c36f":"#133657",a.lineWidth=1.6,a.strokeStyle="#f5d288",a.beginPath(),a.arc(H,ee,se,0,6.29),a.fill(),a.stroke(),h(H-5,ee,H+5,ee,B?"#172d3c":"#fff0c5",2.2),h(H,ee-5,H,ee+5,B?"#172d3c":"#fff0c5",2.2),(V||B)&&p(H,ee+29,B?"Building plot":"Build here")}return}let[ue,ye]=eM(...t(v,M,Oh(g)+.35));if(!b&&ye<(innerHeight<560?79:106)&&ee>35&&(ye=Math.round(ee+te*r*o+29)),!b&&(H<0||H>innerWidth||ee<0))return;b||(ue=Xt(ue,52,innerWidth-52));const Ae=g.hp<g.maxHp,k=(se,he,C,z=4)=>{a.fillStyle="#0a1421ee",a.fillRect(ue-C/2-1.5,ye-1.5,C+3,z+3),a.fillStyle=he,a.fillRect(ue-C/2,ye,Math.max(0,C*se),z)};if(F){const se=Math.abs(g.capture),he=se>0&&se<.9999;he&&k(se,g.capture>0?xr.blue:xr.red,48);const C=w==="Fortress",z=E==="blue"?wa(n.game,g):0,N="+"+(C?4:2)+(z?" +"+z:"")+" / s",Q=he?Math.round(se*100)+"%":V||C?(E==="neutral"?"◆  ":E==="red"?"Red ":"")+S+" · "+N:E==="neutral"?"◆  Capture":E==="blue"?N:"Red "+S.toLowerCase();p(ue,ye-13,Q,pr[E],14,g)}else if(g.left)k(1-g.left/g.total,"#f8c56a",61,5),p(ue,ye-15,S+" · "+Math.ceil(g.left)+"s",pr[E],14,g);else if((!b||n.prefs.health||Ae||V)&&k(g.hp/g.maxHp,Y,L?79:b?Xt(o*.85,14,35):51,L?5:b?3:4),L&&(o>18||Ae||g.warded)||V){const se=g.warded?"Ward active":V?S+(b?" · "+(nc(n.game,g)||(Ls(n.game,g)?"Protected":g.escort?"Following":gi[w]))+"  ":"  ")+Math.ceil(g.hp)+" / "+g.maxHp:E==="blue"?"Blue "+(Wi(R)?S:S.toLowerCase()):"Red "+(Wi(R)?S:S.toLowerCase());p(ue,ye-15,se,g.warded?"#e7cbff":pr[E],15,b?null:g)}}function x(g,v,M){const E=Xt((v-g.t)/g.life,0,1);if(a.globalAlpha=Math.min(1,(1-E)*2),g.type==="go"){const w=g.attack?"#ff7f68":"#feee95";d(g.x,g.z,.35+1.1*(1-E),w,2.7),d(g.x,g.z,.19,w,1.7,w+"7e")}else if(g.type==="shot"){const w=M.get(g.targetId),R=U=>{const V=g.kind==="Keep"||g.kind==="Fortress"?4.6:g.kind==="Bastion"?3.2:1.16,B=w?.kind==="Keep"?2.6:1;return t(g.x+((w?.x??g.tx)-g.x)*U,g.z+((w?.z??g.tz)-g.z)*U,V+(B-V)*U+5.5*U*(1-U))},[S,b]=R(E),[L,F]=R(Math.max(0,E-.2));h(L,F,S,b,"#24150d",3.2),h(L,F,S,b,g.bonus?"#ffe879":pr[g.team],g.bonus?3.5:1.7),a.fillStyle="#fff0b3",a.beginPath(),a.arc(S,b,g.bonus?4:2.4,0,6.29),a.fill()}else if(g.type==="protect"){const[w,R]=t(g.tx,g.tz,1.42);E<.52&&h(...t(g.x,g.z,1.1),w,R,"#ffe499bd",2),a.beginPath(),a.moveTo(w-6,R-5),a.lineTo(w,R-8),a.lineTo(w+6,R-5),a.quadraticCurveTo(w+6,R+3,w,R+7),a.quadraticCurveTo(w-6,R+3,w-6,R-5),a.fillStyle="#214b76",a.fill(),a.strokeStyle="#ffe195",a.lineWidth=1.7,a.stroke()}else if(g.type==="charge"||g.type==="precision"){const[w,R]=t(g.tx,g.tz,1.85+E*1.05);d(g.tx,g.tz,.4+E*1.2,"#ffdb78",2.6),a.textAlign="center",a.font='600 15px "Barlow Condensed"';const S=(g.type==="charge"?"Charge +":"Precision +")+g.bonus;a.strokeStyle="#152233",a.lineWidth=3,a.strokeText(S,w,R),a.fillStyle="#ffebac",a.fillText(S,w,R)}else if(g.type==="equip")d(g.x,g.z,.45+.72*E,"#ffdb83",2);else if(g.type==="cast")d(g.x,g.z,fs*(.87+E*.13),"#76ffc0",3,"#56edb03a");else if(g.type==="heal"){const[w,R]=t(g.tx,g.tz,1.5+1.3*E);g.kind==="Cleric"&&(!n.prefs.reduce&&E<.63&&(h(...t(g.x,g.z,1.8),...t(g.tx,g.tz,1.1),"#63ffae80",4),h(...t(g.x,g.z,1.8),...t(g.tx,g.tz,1.1),"#d2ffce",1.5)),a.textAlign="left",a.font='600 15px "Barlow Condensed"',a.lineWidth=3,a.strokeStyle="#14283b",a.fillStyle="#abffc6",a.strokeText(Math.ceil(g.amount),w+8,R+4),a.fillText(Math.ceil(g.amount),w+8,R+4)),h(w-5,R,w+5,R,"#aaffba",3),h(w,R-5,w,R+5,"#aaffba",3)}else if(g.type==="spawn"||g.type==="build"||g.type==="capture")d(g.x,g.z,.7+2.7*E,"#ffe4a9",2);else{const w=g.type==="death",[R,S]=t(w?g.x:g.tx,w?g.z:g.tz,.9),b=o*(w?1.04:.54);for(let L=0;L<(w?12:6);L++){const F=L*2.399+g.t*3,U=Math.cos(F)*b,V=Math.sin(F)*b,B=w?E*E*o*.4:0;h(R+U*E,S+V*E+B,R+U*(E+.28),S+V*(E+.28)+B,w?"#ffc178":"#ffe5a1",w?4:2)}}a.globalAlpha=1}function m(g){if(n.prefs.reduce||n.prefs.quality==="low"||g.map==="vale")return;const v=g.map==="frost",M=v?150:21;for(let E=0;E<M;E++){const[w,R,S,b]=wd[E],L=g.time*(1+b),F=(w*innerWidth+Math.sin(L*.84+E)*13+L*9)%innerWidth,U=(R*innerHeight+L*18)%innerHeight;a.fillStyle=v?"#ffffffa1":"#ffc355b9",a.beginPath(),a.ellipse(F,U,(v?1.4:3)*(1+S),1+S,L,0,6.3),a.fill()}}function f(g=0){l!==Math.min(window.devicePixelRatio,n.prefs.quality==="high"?2:1)&&u(),a.clearRect(0,0,innerWidth,innerHeight);const v=n.game;n.markers=[],o=innerHeight/e.cam.span,v.fog&&!g&&zh(a,v,t);const M=[...v.sites,...v.units].filter(U=>_n(v,"blue",U)),E=new Map(M.map(U=>[U.id,U])),w=v.units.filter(U=>n.ids.includes(U.id)&&U.goal),R=E.get(n.estate),S=ys(v,R),b=v.units.find(U=>n.ids.includes(U.id)&&(U.orders?.length||U.captureId)),L=(U,V,B)=>{let H=U;for(const[ee,Y]of V.entries()){const te=E.get(Y.captureId)||Y.waypoint||Y.goal||Y;if(!Number.isFinite(te.x+te.z))continue;const[ue,ye]=t(te.x,te.z);a.setLineDash([7,5]),h(...t(H.x,H.z),ue,ye,B,1.9),a.setLineDash([]);const Ae=te.kind?wr(te)*o*r:0;a.beginPath(),a.arc(ue,ye+Ae,10,0,Math.PI*2),a.fillStyle="#0d2035",a.fill(),a.strokeStyle=B,a.stroke(),a.fillStyle=B,a.font='600 14px "Barlow Condensed"',a.textAlign="center",a.textBaseline="middle",a.fillText(ee+1,ue,ye+Ae+.5),H=te}};if(b&&L(b,[b,...b.orders||[]],"#ffe6a1"),(R&&["Keep","Barracks"].includes(R.kind)||n.intent==="rally"||n.intent==="dispatch")&&L(R||v.sites[0],S,"#9ce6ff"),w.length&&!n.prefs.reduce){a.setLineDash([4,7]);for(const U of w.slice(0,6)){if(U.target||U.focus)continue;const V=U.path?.[0]||U.goal;h(...t(U.x,U.z),...t(V.x,V.z),"#f9ffec74",1)}a.setLineDash([])}if(v.rally&&!R){const[U,V]=t(v.rally.x,v.rally.z);d(v.rally.x,v.rally.z,.6,"#b1e5ff",1.5),h(U,V,U,V-26,"#343746",3),a.fillStyle="#55c9ff",a.beginPath(),a.moveTo(U,V-26),a.lineTo(U+17,V-20),a.lineTo(U,V-15),a.fill()}if(!g)for(const U of M)_(U);if(n.effects=n.effects.filter(U=>(U.life||(U.life=U.duration||{go:.72,cast:1,heal:.55,hit:.23,death:.45}[U.type]||.54),v.time+g-U.t>=U.life?!1:(x(U,v.time+g,E),!0))),g){const U=v.sites.slice(0,2).find(B=>B.hp===0),V=U?[U]:v.sites.filter(B=>B.kind==="Tower"&&B.team==="blue");for(const B of V)if(U){for(let H=0;H<52;H++){const[ee,Y,te]=wd[H],ue=Xt((g-.2*Y)/1.45,0,1),ye=B.x+(ee-.5)*ue*10,Ae=B.z+(Y-.5)*ue*7,[k,se]=t(ye,Ae,(1-ue)*2+ue*(1-ue)*te*10);a.globalAlpha=(1-ue)*.86,a.fillStyle=H%4===0?"#ffbc4f":H%3===0?"#5a4540":"#b09776",a.beginPath(),a.arc(k,se,o*(.08+ue*te*.59),0,Math.PI*2),a.fill()}a.globalAlpha=1}else d(B.x,B.z,2+g*2,"#ffe789",2.8,"#ffea9924")}if(n.intent==="heal"&&n.pointer){const{x:U,y:V}=n.pointer;d(...i(U,V),fs,"#8dffd4",2,"#63e6aa44")}m(v);const F=n.lesson?.target;if(F){const[U,V]=t(F.x,F.z,F.kind?.65:0),B=Math.max(19,Math.min(50,o*(Ye[F.kind]?.speed?.82:1.55)));a.save(),a.translate(U,V),a.beginPath(),a.arc(0,0,B,0,Math.PI*2),a.moveTo(-10,-B-15),a.lineTo(0,-B-6),a.lineTo(10,-B-15);for(const[H,ee]of[["#261805",6],["#ffe78d",3]])a.strokeStyle=H,a.lineWidth=ee,a.stroke();a.restore()}if(n.drag&&!n.drag.pan){const{x:U,y:V,a:B,b:H}=n.drag;if(a.fillStyle="#86eaff33",a.strokeStyle="#cbf8ff",a.lineWidth=1,a.fillRect(U,V,B-U,H-V),a.strokeRect(U,V,B-U,H-V),n.drag.count!=null){const ee=Math.max(44,Math.min(innerWidth-44,(U+B)/2)),Y=Math.max(16,Math.min(V,H)-17);a.save(),a.fillStyle="#0a1b2df2",a.fillRect(ee-42,Y-12,84,24),a.fillStyle="#ffdf9d",a.textAlign="center",a.textBaseline="middle",a.font='600 15px "Barlow Condensed", sans-serif',a.fillText(n.drag.count+" selected",ee,Y),a.restore()}}}function y(g){const v=n.game,M=g.team==="blue";if(g.type==="windup"||v.fog&&!M&&g.type!=="capture"&&(g.type==="raid"||!Vd(v,"blue",g.x,g.z))||["protect","charge","precision"].includes(g.type)&&n.prefs.reduce)return;if(g.type==="upgrade"){if(!n.prefs.reduce&&g.improvement!=="Repair")for(const S of v.units)S.team===g.team&&_n(v,"blue",S)&&n.effects.push({type:"equip",x:S.x,z:S.z,t:v.time,life:.56});M&&ht(g.improvement==="Repair"?ze(v,"Keep")+" repaired":(g.improvement==="Drill"?"Weapons and staves":ln[g.improvement].title)+" upgraded · All troops equipped");return}const[E,w]=t(g.x,g.z),R=E>-30&&E<innerWidth+30&&w>-30&&w<innerHeight+70;if(g.type==="hit"&&(e.hit(g.targetId,v.time),g.targetId===v.sites[0].id&&(v.time<c||v.time-c>12)&&(c=v.time,ht("Your "+ze(v,"Keep")+" is under attack! · Return home",!0),Et("raid"))),g.type==="death"&&!n.prefs.reduce&&e.fall(g,v.time),g.type==="raid"&&ht("Red army advancing · "+g.count+" troops",!0),g.type==="ward"){ht("Ward broken · Destroy the red keep",!1,5500),Et("capture");return}if(g.type==="capture"&&g.team==="neutral"&&g.previous==="blue"&&g.kind==="Fortress"&&ht(ze(v,g.kind)+" lost · Castle plots cleared",!0),g.type==="capture"&&g.team!=="neutral"&&ht(M?ze(v,g.kind)+" secured · "+(g.kind==="Fortress"?"+4 gold / s · Garrison and 4 plots":"+2 gold / s"):"Red has captured a "+ze(v.ai,g.kind).toLowerCase(),!M),g.type==="improve"){!n.prefs.reduce&&R&&n.effects.push({...g,type:"build",t:v.time});return}g.type==="build"&&M&&ht(ze(v,g.kind)+" complete"+(g.kind==="Barracks"?" · "+ze(v,"Knight")+" and "+ze(v,"Cleric")+" unlocked":"")),g.type==="spawn"&&M&&n.prefs.hints&&!v.rally&&!v.sites.some(S=>S.route?.length)&&v.stats.trained===1&&ht("Reinforcement ready · Use Rally to direct recruits"),(R||g.type==="raid"||g.type==="capture"||M&&["build","spawn","cast"].includes(g.type))&&Et(g.type==="heal"?"blessing":g.type==="hit"&&(g.kind==="Knight"||g.kind==="Bastion"||g.kind==="Keep")?"impact":g.type),g.type!=="raid"&&(R||g.type==="shot"||g.type==="heal")&&n.effects.push({...g,t:v.time})}return{draw:f,event:y}}X("#version").textContent="v"+Oa;const Ad=matchMedia("(pointer:coarse), (max-width:680px)"),jn={effects:53,music:25,hints:!0,quality:"high",health:!1,edges:!1,reduce:matchMedia("(prefers-reduced-motion:reduce)").matches,...on.get("preferences",{})};document.body.classList.toggle("reduce",jn.reduce);zy();for(let n=0;n<38;n++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*96+"%;top:"+Math.random()*110+"%;animation-delay:-"+Math.random()*9+"s",X("#motes").append(e)}Dc(jn);Hy();let Ue;async function nM(){const n=X("#field"),e=await Fy(n);e.setQuality(jn.quality);let t=0,i=0,r=0,s=0,a=null;const o=()=>{t=performance.now(),i=0,r=0};Ue={view:e,prefs:jn,phase:"title",game:null,resetClock:o,start:h,save:d,redraw:u},Ue.issue=(...x)=>Ue.duel?Ue.duel.issue(x):ns(Ue.game,"blue",x);const l=Jy(Ue),c=tM(Ue);Ue.resetInput=l.reset,Ue.menu=Yy(Ue);function u(){!Ue.game||Ue.phase==="title"||Ue.phase==="lost"||(e.render(Ue.game,Ue.hover?.id,jn.reduce,Ue.ids),c.draw(),l.update())}function d(){return!Ue.game||Ue.game.result?!1:(s=Ue.game.time,Ue.game.practice||Ue.game.duel?!0:on.put("battle",{game:Ue.game,cam:e.cam,ids:Ue.ids,groups:Ue.groups,speed:Ue.speed}))}function h(x,m,f,y,g,v,M,E){const w=Ue.duel?.game??f?.game??Wd(x,m,y,g,v,M);if(f&&Xd(w),E&&gf(w,E),w.civ??="vale",w.ai.civ??="vale",X(".objective").classList.toggle("roman",Wi(w)),Ue.resetInput(),X("#commands").classList.remove("expanded"),Object.assign(Ue,{game:w,phase:"playing",ids:E?.tutorial?[]:f?.ids??Tn(w).map(R=>R.id),tab:"recruit",plot:null,estate:null,batch:!1,groups:f?.groups??{},speed:f?.speed??1,effects:[]}),X("#speed").disabled=!!w.duel,X("#speed").dataset.tip=w.duel?"Private match · Fixed speed":"Change battle speed",X("#peerPaused").hidden=!0,e.setup(w.map,Ue.duel?.guest),f?Object.assign(e.cam,f.cam):(e.home(),Ad.matches?e.zoom(innerWidth>innerHeight?1.46:1.24):E&&innerWidth>innerHeight&&Object.assign(e.cam,{span:22,x:-17.2,z:4.6})),X("#title").hidden=!0,X("#hud").inert=!1,X("#hud").classList.remove("fading"),X("#hud").hidden=X("#fx").hidden=!1,X("#alerts").replaceChildren(),E?.tutorial)Ue.lesson=Sf(Ue,l);else if(w.duel)ht("Private 1v1 · You are blue · Destroy the red headquarters",!1,6e3);else if(f)ht("Battle resumed · "+Math.floor(w.gold)+" gold");else if(Ad.matches&&jn.hints)ht("Drag to pan · Pinch to zoom · Squad to select",!1,5e3);else if(w.practice)ht("Hold for 90s or clear all three waves · Practice won’t replace your save",!1,5800);else if(jn.hints){const R=matchMedia("(pointer:coarse)").matches,S=w.chapter===2?`Build a ${ze(w,"Bastion")} on the eastern plot to defend your ${ze(w,"Keep")}`:w.chapter===1?R?"Double-tap an infantry unit, then tap a flag. Send archers to the next.":"Double-click an infantry unit, then right-click a flag. Send archers to the next.":R?"Tap a tower to capture it with your army":"Right-click a tower to capture it with your troops";ht(S,!1,6400)}u(),o(),Et("capture"),d()||ht("Browser storage unavailable · This battle will not save",!0)}function p(x){const m=Ue.game;for(Ue.duel?.sync(),Ue.duel&&!Ue.duel.running?i=0:i+=x*(Ue.lesson?.rate??Ue.speed);i>=1/30&&!m.result;)Ue.duel?Ue.duel.tick():rl(m,1/30),i-=1/30;for(const f of m.events)c.event(f);if(m.events.length=0,m.result)if(Et(m.result),jn.reduce)u(),Ue.menu.finish();else{Ue.phase="ending",Ue.resetInput();const f=m.sites.slice(0,2).find(g=>g.hp===0),y=m.sites.find(g=>g.team==="blue"&&g.kind==="Tower");a={elapsed:0,initial:{...e.cam},target:f??(m.practice?Tn(m)[0]:m.chapter===1?y:null)??m.sites[0]},X("#hud").inert=!0,X("#hud").classList.add("fading")}else m.time-s>8&&d()}function _(x){const m=Math.max(0,Math.min(.2,(x-t)/1e3));if(t=x,Gy(Ue.phase==="playing"),Ue.phase==="playing"&&(l.move(m),Ue.lesson?.update(),Ue.phase==="playing"&&p(m),Ue.phase==="playing"&&(x>=r&&(l.update(),r=x+100),e.render(Ue.game,Ue.hover?.id,jn.reduce,Ue.ids),c.draw())),Ue.phase==="ending"){const{target:f,initial:y}=a;a.elapsed+=m;const g=1-(1-Math.min(1,a.elapsed/.76))**3;e.cam.x=y.x+(f.x-y.x)*g,e.cam.z=y.z+(f.z-1.9-y.z)*g,e.cam.span=y.span+(16-y.span)*g,e.render(Ue.game,null,!1,[],a.elapsed),c.draw(a.elapsed),a.elapsed>=1.65&&(Ue.menu.finish(),a=null)}requestAnimationFrame(_)}document.addEventListener("visibilitychange",()=>{document.hidden&&Ue.phase==="playing"&&Ue.menu.pause(),document.hidden&&Ue.phase==="ending"&&Ue.menu.finish()}),window.addEventListener("pagehide",()=>{Ue.duel&&Ue.duel.close(),Ue.phase==="playing"&&d()}),window.addEventListener("resize",()=>{!Ue.game||Ue.phase==="title"||u()}),n.addEventListener("webglcontextlost",x=>{x.preventDefault(),Ue.menu.lost()}),n.addEventListener("webglcontextrestored",()=>{Ue.game&&!Ue.game.result?(Ue.menu.pause(),u()):Ue.menu.title()}),requestAnimationFrame(_)}nM().catch(n=>{console.error(n),X("#campaign").textContent="Retry loading",X("#campaign").disabled=!1,X("#campaign").onclick=()=>location.reload(),X("#loaderror").textContent="The battlefield could not load. Check that hardware acceleration and WebGL 2 are enabled, then retry."});
