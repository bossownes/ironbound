(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const fn=n=>n.map(([e,t])=>({x:e,z:t})),Da=n=>n.map(([e,t,...i])=>[-e||0,-t||0,...i]),pn=n=>[...n,...Da(n)],Vh={width:80,depth:52,fortresses:[],estates:[],keeps:fn([[-26,6],[26,-6]]),spawns:fn([[-21,6],[21,-6]]),plots:[fn([[-31,-1],[-23,-2],[-16,10]]),fn([[31,1],[23,2],[16,-10]])]},Wh=pn([[-38,16,5],[-32,21,5.5],[-23,23,4.5],[-6,24,3.5],[-38,-6,3.7],[-37,-21,7],[-27,-19,4]]);function qa(n,e,t,i,r,s,a,o,l){const c=[];for(const[u,d]of Object.entries({trees:[...Wh,...pn(s)],rocks:pn(a)}))for(const[h,p,_]of d)c.push({family:u,x:h,z:p,r:_});return{...Vh,name:n,theme:e,seed:t,description:i,towers:fn(r),obstacles:c,bridges:o,roads:l}}function Ka({name:n,theme:e,seed:t,description:i,width:r,depth:s,keep:a,towers:o,fortresses:l,estates:c,woods:u,rocks:d,roads:h,bridges:p=[]}){const[_,x]=a,m=[[-7,-5],[1,-8],[10,-6],[-6,6],[9,6]].map(([f,y])=>[_+f,x+y]);return{name:n,theme:e,seed:t,description:i,width:r,depth:s,keeps:fn(pn([a])),spawns:fn(pn([[_+5,x]])),plots:[fn(m),fn(Da(m))],towers:fn(pn(o)),fortresses:fn(l),estates:c.map(fn),obstacles:[...pn(u).map(([f,y,g])=>({x:f,z:y,r:g,family:"trees"})),...pn(d).map(([f,y,g])=>({x:f,z:y,r:g,family:"rocks"}))],roads:[...Ho(h),...c.flatMap((f,y)=>f.map(g=>[l[y],g])),...p.map(f=>[[-7,f],[7,f]])],bridges:p}}const at={vale:qa("The King’s Vale","summer",163,"Open fields and three towers. A good place to learn command.",[[-11,-6],[0,9],[11,5]],[[-17,-14,3.8],[-8,17,3.1],[4,20,2.3]],[[-5,1,1.65],[-28,13,1.9]],[],[[[-28,7],[-21,6],[-13,4],[-3,5],[4,6],[11,5],[17,0],[25,-6]],[[-21,6],[-15,-1],[-11,-6],[-4,-6],[6,-4],[16,-4],[26,-6]],[[-12,4],[-10,-3]],[[-5,5],[0,9],[7,6]]]),ford:qa("Ember Crossing","autumn",2701,"Three bridges divide the valley. Hold the crossings to control the river.",[[-9,-11],[8,-3],[-8,4],[9,12]],[[-17,-7,3.9],[-13,16,4.1],[-6,-20,3.2]],[[-8,-4,1.8],[-21,14,2.1]],[-12,0,12],[...[-12,0,12].map(n=>[[-7,n],[7,n]]),...Ho([[[-26,6],[-17,4],[-10,2],[-6,0]],[[-17,4],[-11,10],[-6,12]],[[-22,6],[-21,-9],[-13,-13],[-6,-12]],[[-7,-12],[-11,-7],[-11,0]]])]),frost:qa("Frostfall Pass","winter",872,"A narrow pass and five towers reward flanking moves and split armies.",[[-16,-5],[0,-16],[0,0],[0,16],[16,5]],[[-5,-8,4.7],[-14,18,3.5],[-21,-12,3.4],[-9,-21,3.2]],[[-11,10,2.6],[-1,-7,2.75],[-9,-1,1.75]],[],Ho([[[-26,6],[-18,5],[-10,3],[0,0]],[[-18,5],[-16,-5],[-13,-13],[0,-16]],[[-20,6],[-18,13],[-8,16],[0,16]]])),orchard:Ka({name:"Crownwood Basin",theme:"blossom",seed:6875,width:136,depth:90,description:"Orchards shelter the flanks. Seize the fortress where the four valley roads meet.",keep:[-44,7],towers:[[-28,-9],[-14,17]],fortresses:[[0,0]],estates:[pn([[-9,1],[-3,-8]])],woods:[[-65,-12,5.1],[-55,-38,6.8],[-23,42,5.1],[-58,20,6.4],[-54,30,5.9],[-46,34,4.5],[-31,36,5.6],[-13,35,3.6],[-59,-6,5.2],[-54,-24,6.9],[-48,-30,5.8],[-34,-35,5.4],[-18,-36,4.8],[-4,-34,4.3],[-39,-16,4.8],[-30,-24,5.8],[-30,22,4.6],[-21,25,3.7],[-14,-9,4.4],[-7,10,2.8]],rocks:[[-44,21,2.6],[-26,8,2.3],[-6,-19,3.4],[-18,-23,2.4],[-21,2,1.8]],roads:[[[-44,7],[-37,7],[-30,4],[-23,-2],[-14,-1],[-7,1],[0,0]],[[-30,4],[-28,-9],[-22,-14],[-13,-18],[-9,-25],[2,-26],[14,-17]],[[-37,7],[-31,13],[-21,16],[-14,17],[-5,18],[5,13],[16,11],[28,9]],[[-28,-9],[-23,-2]],[[-14,17],[-15,8],[-8,3],[0,0]]]}),delta:Ka({name:"Sunfire Delta",theme:"savanna",seed:2579,width:160,depth:104,description:"Two fortresses overlook four bridges. Outflank the garrisons along the coast.",keep:[-55,8],towers:[[-36,-11],[-24,22],[-9,-31]],fortresses:pn([[-12,11]]),estates:Nc([[-21,9],[-20,16],[-14,18],[-7,6]]),bridges:[-30,-12,12,30],woods:[[-77,35,5],[-75,-7,6],[-53,-50,5.2],[-70,1,5.9],[-68,23,5.3],[-64,35,7.5],[-55,43,6],[-37,42,5.4],[-23,43,5],[-10,42,4.7],[-68,-19,6],[-64,-35,7.6],[-56,-42,4.4],[-45,-40,5.8],[-29,-44,6],[-14,-42,4.3],[-47,-13,4.2],[-39,-29,6.2],[-54,25,4.2],[-32,15,4.6],[-25,-7,4.9],[-18,2,3.8],[-10,1,3.7],[-13,-21,3.6],[-10,22,3.2]],rocks:[[-28,-31,3.2],[-38,27,3.7],[-21,-18,2.3],[-49,34,3.1],[-24,34,2.7],[-52,-24,3.2]],roads:[[[-55,8],[-48,8],[-37,5],[-30,3],[-23,10],[-13,11],[-7,12]],[[-37,5],[-36,-11],[-31,-16],[-25,-14],[-17,-12],[-7,-12]],[[-31,-16],[-27,-23],[-19,-28],[-9,-31],[-7,-30]],[[-48,8],[-41,15],[-36,22],[-24,22],[-16,27],[-7,30]],[[-24,22],[-23,10]],[[-17,-12],[-14,-3],[-14,6],[-12,11]]]}),highlands:Ka({name:"Frostcrown Heights",theme:"winter",seed:9817,width:168,depth:110,description:"Three castles command the snowy passes. Build on the flanks or contest the central ridge.",keep:[-64,9],towers:[[-47,-7],[-33,27],[-9,-35]],fortresses:[[0,0],...pn([[-27,-21]])],estates:[pn([[-9,0],[0,-9]]),...Nc([[-36,-21],[-27,-30],[-18,-21],[-27,-12]])],woods:[[-82,15,7],[-73,34,7],[-61,46,8],[-38,51,6],[-12,50,9],[-79,-10,7],[-73,-32,9],[-61,-48,8],[-42,-46,7],[-22,-49,6],[-54,-22,7],[-46,30,5],[-33,10,5],[-16,18,5],[-5,30,4],[-12,-8,3.6],[-39,-33,4]],rocks:[[-63,26,4],[-48,2,2.5],[-39,-13,3],[-23,2,4],[-17,36,3],[-6,-19,3.5]],roads:[[[-64,9],[-49,10],[-40,2],[-31,-4],[-19,-4],[-12,2],[0,0]],[[-64,9],[-56,-5],[-47,-7],[-43,-20],[-27,-21]],[[-47,-7],[-35,-7],[-30,-15],[-27,-21]],[[-27,-21],[-21,-29],[-9,-35],[4,-38],[18,-32],[33,-27]],[[-27,-21],[-14,-16],[-5,-9],[0,0]],[[-49,10],[-43,19],[-33,27],[-24,21],[-19,9],[-12,2]]]})};function Nc(n){return[n,Da(n)]}function Ho(n){return[...n,...n.map(Da)]}const xa=Object.keys(at);function Ua(n){return .82*Math.sin(n*Math.PI/12)}const ls=(n,e,t=2.18)=>n.bridges.some(i=>Math.abs(e-i)<=t);function Xh(n){const e=n.obstacles.map(t=>({...t,r:t.r+.38}));for(const[t,i]of[[n.keeps,3.5],[n.fortresses,3.5],[n.towers,1.92],[n.plots.flat(),2.12],[n.estates.flat(),2.12]])for(const r of t)e.push({...r,r:i});return e}const Go=(n,e,t)=>Math.min(t,Math.max(e,n)),Vo=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),ja=new Map;function qh(n){const e=at[n],t=Xh(e),i=e.width-1,r=e.width/2-1,s=e.depth/2-1,a=Array.from({length:i*(e.depth-1)},(l,c)=>({x:c%i-r,z:Math.floor(c/i)-s,i:c,neighbors:[]})),o={disks:t,level:e,nodes:a,width:i,maxX:r,maxZ:s};for(const l of a)l.free=xi(o,l,l,.09);for(const l of a)if(l.free)for(const c of[-i-1,-i,-i+1,-1,1,i-1,i,i+1]){const u=a[l.i+c];u?.free&&Math.abs(l.x-u.x)<=1&&xi(o,l,u,.045)&&l.neighbors.push(u.i)}return o}function Yl(n){return ja.has(n.map)||ja.set(n.map,qh(n.map)),ja.get(n.map)}function Sd(n,e,t,i=0){if(!n.bridges.length)return!1;const r=ls(n,t,3.2)?0:Ua(t);return Math.abs(e-r)<3.54+i&&!ls(n,t,2.18-i)}function xi(n,e,t,i=0){const r=t.x-e.x,s=t.z-e.z,a=r*r+s*s;for(const o of n.disks){const l=o.r+i;if(Math.abs(o.x-e.x)>Math.abs(r)+l||Math.abs(o.z-e.z)>Math.abs(s)+l)continue;const c=a?Go(((o.x-e.x)*r+(o.z-e.z)*s)/a,0,1):0;if((e.x+c*r-o.x)**2+(e.z+c*s-o.z)**2<l*l-1e-5)return!1}if(n.level.bridges.length){const o=Math.max(1,Math.ceil(Math.sqrt(a)*3));for(let l=0;l<=o;l++)if(Sd(n.level,e.x+r*l/o,e.z+s*l/o,i))return!1}return!0}function $l(n,e,t){const{level:i,maxX:r,maxZ:s}=n;for(let a=0;a<5;a++){let o=!1;if(e.x=Go(e.x,-r,r),e.z=Go(e.z,-s,s),Sd(i,e.x,e.z,t)){const l=i.bridges.find(c=>Math.abs(c-e.z)<2.8);if(l!==void 0&&Math.abs(e.x)<3.3)e.z=l+Math.sign(e.z-l)*(2.16-t);else{const c=ls(i,e.z,3.2)?0:Ua(e.z);e.x=c+(e.x>=c?1:-1)*(3.55+t)}o=!0}for(const l of n.disks){const c=e.x-l.x,u=e.z-l.z,d=l.r+t;if(c*c+u*u>=d*d-1e-6)continue;const h=Math.sqrt(c*c+u*u);e.x=l.x+(h?c/h:1)*d,e.z=l.z+(h?u/h:0)*d,o=!0}if(!o)return e}if(!xi(n,e,e,0)||Math.abs(e.x)>r||Math.abs(e.z)>s){const a=va(n,e,!1);e.x=a.x,e.z=a.z}return e}function Td(n,e){$l(Yl(n),e,0)}function Gi(n,e,t){return $l(Yl(n),{x:e,z:t},.12)}function va(n,e,t=!0){let i=1/0,r;const{width:s,maxX:a,maxZ:o}=n,l=Math.round(e.x),c=Math.round(e.z);for(let u=1;u<=9&&!r;u+=2)for(let d=Math.max(-o,c-u);d<=Math.min(o,c+u);d++)for(let h=Math.max(-a,l-u);h<=Math.min(a,l+u);h++){const p=n.nodes[(d+o)*s+h+a],_=(e.x-h)**2+(e.z-d)**2;p.free&&_<i&&(!t||xi(n,e,p))&&(i=_,r=p)}return r||(t?va(n,e,!1):n.nodes.find(u=>u.free))}function Kh(n,e,t){const i=va(n,e),r=va(n,t),s=new Float32Array(n.nodes.length).fill(1/0),a=new Int16Array(s.length).fill(-1),o=[i],l=new Float32Array(s.length);for(s[i.i]=0;o.length;){let h=0;for(let _=1;_<o.length;_++)l[o[_].i]<l[o[h].i]&&(h=_);const p=o[h];if(o[h]=o[o.length-1],o.pop(),p===r)break;for(const _ of p.neighbors){const x=n.nodes[_],m=s[p.i]+(x.x===p.x||x.z===p.z?1:Math.SQRT2);m+1e-4>=s[_]||(Number.isFinite(s[_])||o.push(x),s[_]=m,a[_]=p.i,l[_]=m+Vo(x,r))}}const c=[t];for(let h=r.i;h!==-1;h=a[h]){const{x:p,z:_}=n.nodes[h];c.push({x:p,z:_})}const u=[];let d=e;for(;c.length;){let h=0;for(;h<c.length-1&&!xi(n,d,c[h]);)h++;d=c[h],u.push(d),c.length=h}return u}function jh(n,e,t){const i=Yl(n);let r=t.x,s=t.z;if(t.kind&&["Keep","Tower","Fortress","Bastion","Mill","Barracks","Plot"].includes(t.kind)){const l=Vo(t,e)||1;r+=(e.x-r)/l*.25,s+=(e.z-s)/l*.25}const a=$l(i,{x:r,z:s,final:!0},.095);if(xi(i,e,a))return e.path=null,a;let o=e.path;for((!o?.length||Vo(o.at(-1),a)>1.8||!xi(i,e,o[0]))&&(o=e.path=Kh(i,e,a));o.length>1&&xi(i,e,o[1]);)o.shift();return o[0]||a}const Bt={Guard:45,Ranger:60,Knight:95,Cleric:80,Mill:130,Bastion:115,Barracks:120},Ed=24,Wo=!0,Yh=42,cs=6,ya=65,$h=4.6,Vt=n=>n?.kind==="Tower"||n?.kind==="Fortress",Sr=n=>n.kind==="Fortress"?5.8:$h,hi=n=>n&&!n.left&&(n.kind==="Keep"||n.kind==="Barracks"),us=(n,e="blue")=>Ed+4*(n.sites[e==="blue"?0:1].rank??0),Ot={vale:{name:"The Vale",short:"Vale",specialty:"Volley · Rangers within 3 m of a Guard gain +4 damage on every third shot at the same troop."},rome:{name:"Rome",short:"Rome",specialty:"Centurion wall · Legionaries within 3 m of each other block 2 ranged damage. +20 health, 6s training."},vikings:{name:"Vikings",short:"Vikings",specialty:"Fury · Huskarls and Raiders at half health or less deal 20% extra base damage to troops."},japan:{name:"Japan",short:"Japan",specialty:"Combined arms · A different combat class within 4 m increases class bonuses by 10 percentage points."}},Zh={Guard:"Legionary",Ranger:"Archer",Knight:"Equite",Cleric:"Augur",Keep:"Forum",Mill:"Granary",Barracks:"Castrum",Bastion:"Fort",Tower:"Outpost",Fortress:"Citadel",Plot:"Plot"},Yt=(n,e)=>e==="red"?n.ai:n,Vi=n=>n?.civ==="rome",Jh={rome:Zh,vikings:{Guard:"Huskarl",Ranger:"Hunter",Knight:"Raider",Cleric:"Seer",Keep:"Longhall",Mill:"Smokehouse",Barracks:"War Hall",Bastion:"Watchpost",Tower:"Beacon",Fortress:"Ringfort"},japan:{Guard:"Nobushi",Ranger:"Yumi Archer",Knight:"Samurai",Cleric:"Sōhei",Keep:"Tenshu",Mill:"Rice Mill",Barracks:"Dojo",Bastion:"Yagura",Tower:"Lookout",Fortress:"Shiro"}},ds=n=>typeof n=="string"&&Object.hasOwn(Ot,n)?n:"vale",Be=(n,e)=>Jh[n?.civ]?.[e]??e,wd=()=>Object.entries(Ot).map(([n,e])=>`<option value="${n}">${e.name}</option>`).join(""),Fc={Guard:"Infantry",Ranger:"Archers",Knight:"Cavalry",Cleric:"Support"},hs={Guard:"Knight",Knight:"Ranger",Ranger:"Guard"},Ad={Guard:40,Knight:30,Ranger:20},Qh=n=>hs[n]?`${Fc[n]} · +${Ad[n]}% vs ${Fc[hs[n]].toLowerCase()}`:"Support · Heals allies",vi=["Drill","Shield","Armor","Helm"],fs=n=>vi.map(e=>mt(n,e)).join(""),on={Drill:{title:"Weapons",ranks:["Tempered","Masterwork"],cost:[170,290],effect:"+2 attack",description:"Fighters gain 2 attack per rank. Healers restore 4 more health per cast."},Shield:{title:"Shields",ranks:["Bound","Heraldic"],cost:[105,185],effect:"−2 ranged",description:"Reduces damage from ranged troops, keeps and defensive towers by 2 per rank."},Armor:{title:"Armor",ranks:["Reinforced","Veteran"],cost:[160,265],effect:"+1 armor",description:"All current and future troops take 1 less damage per hit per rank."},Helm:{title:"Helmets",ranks:["Crested","Ceremonial"],cost:[120,210],effect:"+20 health",description:"Adds 20 current and maximum health per rank to every troop, including new recruits."},Repair:{title:"Repair",cost:[120],effect:"+900 HP",description:"Restore up to 900 health to your keep. Available every 45 seconds."}},ef={rome:{Guard:[["Veteran","Centurion"],["Legion","Aquila"],["Iron bands","Lion mantle"],["Scarlet crest","Centurion crista"]],Ranger:[["Horn bow","Painted horn"],["Auxiliary","Laurel"],["Leather","Scale mantle"],["Plumed cap","Laurel helm"]],Knight:[["Vexillum","Eagle standard"],["Sunburst","Eagle rider"],["Horse armor","Parade tack"],["Red plume","Ivory bands"]],Cleric:[["Olive staff","Sun wheel"],["Sun disc","Solar seal"],["Purple stole","Temple robes"],["Olive wreath","Sacred veil"]]},vale:{Guard:[["Forged","Frost rune"],["Kite","Winged star"],["Iron plates","Frostguard"],["Visored","Ice wings"]],Ranger:[["Yew bow","Briar bow"],["Woodland","Oak leaf"],["Forester","Leaf mantle"],["Huntsman","Forest hood"]],Knight:[["Pennant","Star banner"],["Knight","Star crest"],["Barding","Royal barding"],["High plume","Winged helm"]],Cleric:[["Crystal staff","Moon staff"],["Star ward","Moon ward"],["Blue stole","Moon robes"],["Ivory mitre","Starlit halo"]]}},tf=(n,e,t)=>{const i=n.civ==="vikings"?["Fjord","Raven"]:n.civ==="japan"?["Pine","Crane"]:null;if(i){const r={Drill:e==="Cleric"?"staff":e==="Ranger"?"bow":"blade",Shield:"guard",Armor:"mail",Helm:"crest"}[t];return i.map(s=>s+" "+r)}return ef[Vi(n)?"rome":"vale"][e][vi.indexOf(t)]};function mt(n,e){return n?.upgrades?.[e]??0}function Wi(n,e){return on[e].cost[mt(n,e)]}function Xo(n,e,t="blue"){if(n.result||!Object.hasOwn(on,e))return"Unavailable";const i=t==="blue"?n:n.ai,r=n.sites[t==="blue"?0:1],s=Wi(i,e);if(s===void 0)return"Already at maximum rank";if(e==="Repair"){if(r.hp>=r.maxHp)return"Your "+Be(i,"Keep")+" is at full health";if(i.repairReady>n.time)return"Repairs available in "+Math.ceil(i.repairReady-n.time)+"s"}if(i.gold<s)return"More gold needed";if(i.gold-=s,e==="Repair")r.hp=Math.min(r.maxHp,r.hp+900),i.repairReady=n.time+45;else if(i.upgrades??={},i.upgrades[e]=mt(i,e)+1,e==="Helm")for(const a of ps(n,t))a.maxHp+=20,a.hp+=20;At(n,"upgrade",r,r,{improvement:e})}const mi={Guard:"Protector",Ranger:"Marksman",Knight:"Cavalry",Cleric:"Healer"},nf=3,Na=4,Rd=12,rf=7;function As(n,e){if(!(e.kind!=="Ranger"&&e.kind!=="Cleric"))return n.units.find(t=>t.team===e.team&&t.kind==="Guard"&&t.hp>0&&(t.x-e.x)**2+(t.z-e.z)**2<=9)}function Zl(n,e){const t=Yt(n,e.team).civ;return t==="vikings"&&["Guard","Knight"].includes(e.kind)&&e.hp*2<=e.maxHp?"Fury":t==="japan"&&hs[e.kind]&&n.units.some(i=>i.team===e.team&&i.hp>0&&i.kind!==e.kind&&hs[i.kind]&&(i.x-e.x)**2+(i.z-e.z)**2<=16)?"Combined arms":t==="vale"&&e.kind==="Ranger"&&As(n,e)?"Volley":Cd(n,e)?"Shield wall":""}function sf(n,e,t,i=As(n,t)){if(e.team==="neutral"&&Vt(e))return e.kind==="Tower"?2:4;const r=e.team==="blue"?n:n.ai,s=t.team==="blue"?n:n.ai,a=$e[e.kind],o=$e[t.kind];if(!a.damage)return 0;const l=e.trait??(a.speed?Zl(n,e):""),u=(hs[e.kind]===t.kind?Ad[e.kind]+(l==="Combined arms"?10:0):0)+(o.speed&&l==="Fury"?20:0),d=t.kind==="Guard"&&t.mode==="hold"&&e.kind==="Knight",h=a.damage+Math.round(a.damage*u/100)+(a.speed?2*mt(r,"Drill"):5*(e.rank??0))+(o.speed&&!d?e.bonus??0:0);let p=o.armor+(o.speed?mt(s,"Armor"):0);return i&&(p+=nf),o.speed&&a.range>3&&(p+=2*mt(s,"Shield"),Cd(n,t)&&(p+=2)),Math.max(1,h-p)}function Cd(n,e){return e.kind==="Guard"&&Vi(Yt(n,e.team))&&n.units.some(t=>t.id!==e.id&&t.team===e.team&&t.kind==="Guard"&&t.hp>0&&(t.x-e.x)**2+(t.z-e.z)**2<=9)}const Jl=n=>$e.Cleric.heal+4*mt(n,"Drill");function Tr(n,e){const t=$e[e];if(!t.speed)return t;const i=Vi(n)&&e==="Guard";return{...t,hp:t.hp+(i?20:0)+20*mt(n,"Helm"),seconds:t.seconds+(i?1:0),armor:t.armor+mt(n,"Armor"),damage:t.heal?0:t.damage+2*mt(n,"Drill"),heal:t.heal?Jl(n):0,rangedBlock:mt(n,"Shield")*2}}const $e={Guard:{hp:150,range:1.58,damage:15,speed:2.95,seconds:5,cooldown:1,armor:1},Ranger:{hp:85,range:7.2,damage:17,speed:2.9,seconds:6,cooldown:1.3,armor:0},Knight:{hp:235,range:1.82,damage:23,speed:4.5,seconds:9,cooldown:1.1,armor:4},Cleric:{hp:100,range:6,damage:0,speed:2.9,seconds:8,cooldown:1.3,armor:0,heal:20},Keep:{hp:4600,range:11,damage:24,speed:0,seconds:0,cooldown:1,armor:2},Bastion:{hp:880,range:10,damage:20,speed:0,seconds:12,cooldown:1,armor:2},Mill:{hp:560,range:0,damage:0,speed:0,seconds:15,armor:0},Barracks:{hp:750,range:0,damage:0,speed:0,seconds:14,armor:1},Plot:{hp:1,range:0,damage:0,speed:0,seconds:0,armor:0},Tower:{hp:1,range:0,damage:0,speed:0,seconds:0,armor:0},Fortress:{hp:1,range:9.5,damage:17,speed:0,seconds:0,cooldown:1.25,armor:0}},Wt=(n,e,t)=>Math.max(e,Math.min(t,n)),qe=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),ps=(n,e)=>n.units.filter(t=>t.team===e),qo=4;function Ma(n,e){if(!Vt(e)||e.team==="neutral")return 0;let t=0;const i=Sr(e)**2;for(const r of n.units)if(!(r.hp<=0||(r.x-e.x)**2+(r.z-e.z)**2>=i)){if(r.team!==e.team)return 0;t++}return Math.min(2,Math.floor(t/2))}function Ql(n,e="blue"){let t=0;for(const i of n.sites)if(i.team===e&&Vt(i)&&(t+=Ma(n,i),t>=qo))return qo;return t}function Qn(n,e="blue"){let t=2+Ql(n,e);for(const i of n.sites)i.team!==e||i.left||(i.kind==="Mill"&&(t+=2+(i.rank??0)),Vt(i)&&(t+=i.kind==="Fortress"?4:2));return t}const Pd={Keep:{cost:[190,330],hp:650,vale:["Crown Hall","High Castle"],rome:["Praetorium","Imperial Palace"],vikings:["Jarl Hall","King’s Hall"],japan:["Hill Castle","Great Tenshu"]},Mill:{cost:[140,240],hp:180,vale:["Gristmill","Royal Mill"],rome:["Horrea","Annona"],vikings:["Fishery","Trading Hall"],japan:["Rice Store","Rice Market"]},Barracks:{cost:[130,225],hp:240,vale:["Knight Hall","Royal Academy"],rome:["Legion Camp","Praetorian Camp"],vikings:["Muster Hall","Hird Hall"],japan:["Training Hall","Great Dojo"]},Bastion:{cost:[125,220],hp:300,vale:["Gatehouse","Star Bastion"],rome:["Castellum","Eagle Fort"],vikings:["Palisade","Sea Tower"],japan:["Gate Tower","Great Yagura"]}};function Ko(n,e){return Pd[e.kind]?.[ds(n.civ)][e.rank-1]??Be(n,e.kind)}function ms(n,e){const t=Pd[e?.kind],i=e?.rank??0;if(!t||e.left||!e.hp||i>=2)return null;const r={Keep:"+4 army · +5 attack",Mill:"+1 gold / s",Barracks:(i?"54%":"42%")+" less training time",Bastion:"+5 attack · +1 range"}[e.kind];return{name:t[ds(Yt(n,e.team).civ)][i],cost:t.cost[i],hp:t.hp,effect:r+" · +"+t.hp+" HP"}}function Id(n,e,t){const i=n.sites.find(a=>a.id===t);if(n.result||!["blue","red"].includes(e)||i?.team!==e)return"Choose your own building";const r=ms(n,i);if(!r)return i.left?"Finish construction first":"No further upgrades";const s=Yt(n,e);if(s.gold<r.cost)return"More gold needed";s.gold-=r.cost,i.rank=(i.rank??0)+1,i.hp+=r.hp,i.maxHp+=r.hp,At(n,"improve",i)}const ec=n=>$e[n.kind].range+(n.kind==="Bastion"?n.rank??0:0);function Ld(n,e="blue"){let t;for(const i of n.sites)i.team===e&&i.kind==="Barracks"&&!i.left&&(!t||(i.rank??0)>(t.rank??0))&&(t=i);return t}const Dd=n=>n?[.7,.58,.46][n.rank??0]:1;function At(n,e,t,i=t,r={}){n.events.push({type:e,team:t.team,x:t.x,z:t.z,tx:i.x,tz:i.z,id:t.id,targetId:i.id,kind:t.kind,...r})}function bn(n,e,t,i,r){const{hp:s,speed:a}=Tr(Yt(n,e),t),o={id:n.next++,team:e,kind:t,x:i,z:r,hp:s,maxHp:s,moving:!1,angle:0,cooldown:0};return a?(Object.assign(o,{angle:e==="blue"?1.95:-1.2,mode:"advance",goal:null,focus:null,target:null,windup:null,path:null}),n.units.push(o)):(Object.assign(o,{capture:0,left:0,total:0,generation:0,rank:0}),n.sites.push(o)),o}function Ud(n,e,t="blue",i=null){if(n.result||!Object.hasOwn($e,e)||!$e[e].speed)return"Unavailable";const r=t==="blue"?n:n.ai,s=Ld(n,t);if(!s&&(e==="Knight"||e==="Cleric"))return"Build a "+Be(r,"Barracks").toLowerCase()+" first";const a=i!=null?n.sites.find(c=>c.id===i):!n.chapter&&s?s:n.sites[t==="blue"?0:1];if(!hi(a)||a.team!==t)return"Choose a completed training building";if(ps(n,t).length+r.queue.length>=us(n,t))return"Army at capacity";if(r.gold<Bt[e])return"More gold needed";const o=Tr(r,e).seconds*Dd(a.kind==="Barracks"?a:null);r.gold-=Bt[e];const l={kind:e,left:o,total:o,sourceId:a.id,generation:a.generation};n.duel&&(l.ticket=++r.lastTicket),r.queue.push(l)}function af(n,e,t="blue"){const i=Yt(n,t);if(n.result||!Number.isInteger(e)||!i.queue[e])return"No training at that position";const[r]=i.queue.splice(e,1);i.gold+=Bt[r.kind]}function tc(n,e,t,i="blue"){const r=n.sites.find(l=>l.id===e);if(n.result||!["Mill","Bastion","Barracks"].includes(t))return"Unavailable";if(!r||r.team!==i||r.kind!=="Plot")return"Choose an empty plot at home";const s=i==="blue"?n:n.ai;if(s.gold<Bt[t])return"More gold needed";s.gold-=Bt[t];const{seconds:a,hp:o}=$e[t];Object.assign(r,{kind:t,hp:o,maxHp:o,left:a,total:a,rank:0,route:null}),r.generation++}function Nd(n,e,t,i){const r=Math.min(i,t.maxHp-t.hp);r<=0||(t.hp+=r,e.team==="blue"&&e.kind==="Cleric"&&(n.stats.healing=(n.stats.healing??0)+r),At(n,"heal",e,t,{amount:r}))}function Fd(n,e,t,i="blue"){const r=at[n.map];if(n.result||!Number.isFinite(e+t)||Math.abs(e)>(r.width??80)/2||Math.abs(t)>(r.depth??52)/2)return"Choose a point on the battlefield";const s=i==="blue"?n:n.ai;if(s.power>0)return"Healing is recharging";const a={x:e,z:t,team:i,id:0,kind:"Power"},o=n.units.filter(l=>l.team===i&&l.hp<l.maxHp&&qe(l,a)<=cs);if(!o.length)return"Target wounded allies";s.power=Yh,At(n,"cast",a);for(const l of o)Nd(n,a,l,ya)}function gs(n,e){return e?.route??n.route??(n.rally?[n.rally]:[])}function of(n,e,t,i=!1,r="blue"){const s=Yt(n,r),a=e==null?null:n.sites.find(u=>u.id===e);if(n.result||e!=null&&(!hi(a)||a.team!==r))return"Choose your keep or barracks";const o=a||s;if(!t){o.route=null,a||(s.rally=null);return}const l=i?[...gs(s,a)]:[];if(l.length>=9)return"Route full · Nine stops maximum";if(!Number.isFinite(t.x+t.z))return"Choose a destination";const c=n.sites.find(u=>Vt(u)&&qe(u,t)<1.5);l.push(c?{x:c.x,z:c.z,captureId:c.id}:Gi(n,t.x,t.z)),o.route=l,a||(s.rally=l[0])}function lf(n,e,t,i,r=null,s="advance",a=!1,o="blue"){(s==="hold"||s==="stop")&&(t=i=0),!(n.result||!Number.isFinite(t+i))&&Nr(n,n.units.filter(l=>l.team===o&&e.includes(l.id)),t,i,r,s,a)}function Nr(n,e,t,i,r=null,s="advance",a=!1){if(!e.length)return;const o=s==="move"&&!a&&e.some(M=>M.target!=null||M.windup||M.focus!=null||M.holdOnArrival),l=e.length,c=Math.ceil(Math.sqrt(l*1.4)),u=Math.ceil(l/c),d=t-e.reduce((M,E)=>M+E.x,0)/l,h=i-e.reduce((M,E)=>M+E.z,0)/l,p=Math.hypot(d,h),_=p?d/p:1,x=p?h/p:0,m=M=>M.z*_-M.x*x,f=M=>$e[M.kind].range>3?1:0,y=s==="advance"?n.sites.find(M=>Vt(M)&&Math.hypot(M.x-t,M.z-i)<1.5):null;e.sort((M,E)=>f(M)-f(E)||m(M)-m(E));const g=r&&n.units.find(M=>M.id===r&&M.team===e[0].team&&M.kind!=="Cleric"),v=e.filter(M=>M.kind!=="Cleric").map(M=>M.id);e.forEach((M,E)=>{const w=Math.floor(E/c),A=(E%c-(Math.min(c,l-w*c)-1)/2)*1.38,S=((u-1)/2-w)*1.48,b=s==="hold"||s==="stop",L=M.kind==="Cleric"&&s==="advance",k={goal:b?null:Gi(n,t+_*S-x*A,i+x*S+_*A),focus:b||s==="move"||L||g||y?null:r,escort:L&&g?g.id:null,company:L&&v.length?v:null,mode:s==="stop"?"advance":s,holdOnArrival:o,captureId:y?.id??null,waypoint:b?null:{x:t,z:i}};if(k.escort&&(k.goal=null),a&&!b&&(M.goal||M.focus||M.captureId||M.orders?.length)){M.orders??=[],M.orders.length<8&&M.orders.push(k);return}Object.assign(M,k),M.orders=[],M.path=null,M.target=null,M.moving=!1,(s!=="advance"||r&&M.windup?.id!==r)&&(M.windup=null)})}const Fa=[{at:8,line:["Guard","Ranger","Guard","Ranger"]},{at:31,line:["Knight","Guard","Guard","Ranger","Ranger","Cleric"]},{at:54,line:["Knight","Knight","Guard","Guard","Guard","Ranger","Ranger","Cleric"]}];function cf(n,e){if(e.tutorial){n.practice={tutorial:!0,civ:n.civ},n.units=n.units.filter(a=>a.team==="blue");const r=n.sites.find(a=>a.kind==="Fortress");Object.assign(r,{team:"red",capture:-1});for(const a of n.sites)a.fortId===r.id&&(a.team=r.team);const s=n.units[1];bn(n,"blue","Cleric",s.x-4.5,s.z+3);return}n.practice={civ:n.civ,upgrades:{...e.upgrades}},n.upgrades={...e.upgrades},n.units=[];const t=n.sites.find(r=>r.kind==="Plot"&&r.team==="blue");tc(n,t.id,"Barracks"),t.left=t.total=0,n.gold=1800;const i=[["Guard",-18,4],["Guard",-18,6],["Guard",-18,8],["Ranger",-20,5],["Ranger",-20,7],["Knight",-19,1.8],["Knight",-19,10.2],["Cleric",-22,6]];for(const[r,s,a]of i){const o=bn(n,"blue",r,s,a);o.angle=.65}n.units[1].hp-=55,n.nextRaid=Fa[0].at}function uf(n){if(n.practice.tutorial)return"Tutorial · No time limit · Your battle save is safe";const e=Fa[n.wave];return e?"Wave "+(n.wave+1)+" / 3 · Arrives in "+Math.ceil(e.at-n.time)+"s":"Final wave · Hold "+Math.ceil(90-n.time)+"s"}function df(n){if(n.practice.tutorial)return;Math.abs(n.time-90)<1e-8&&(n.time=90);const e=Fa[n.wave];if(!e||n.time+1e-8<e.at)return;const t=e.line.map((i,r)=>{const s=Gi(n,-5+Math.floor(r/5)*1.6,2+r%5*1.72),a=bn(n,"red",i,s.x,s.z);return At(n,"spawn",a),a});Nr(n,t,n.sites[0].x,n.sites[0].z),n.wave++,At(n,"raid",t[0],n.sites[0],{count:t.length})}function hf(n){return n.practice.tutorial?!1:n.time>=90-1e-8||n.wave===Fa.length&&!n.units.some(e=>e.team==="red"&&$e[e.kind].damage>0)}const K=n=>document.querySelector(n),Ft=n=>[...document.querySelectorAll(n)],Ni=n=>[Math.floor(n/60),Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":"),Cn=n=>n.units.filter(e=>e.team==="blue"),mr={blue:"#70caff",red:"#ff6d56",neutral:"#ffdda0"},an={get(n,e){try{return JSON.parse(localStorage.getItem("ironbound.3."+n))??e}catch{return e}},put(n,e){try{return localStorage.setItem("ironbound.3."+n,JSON.stringify(e)),!0}catch{return!1}},remove(n){try{localStorage.removeItem("ironbound.3."+n)}catch{}}},ff={Guard:"Protects marksmen and healers within 3 metres, reducing each hit by 3.",Ranger:"Every third shot at the same troop deals 7 extra damage. Keep behind protectors.",Knight:"After riding 4 metres, the next hit on a troop deals 12 extra damage. Charge fades when idle.",Cleric:"Heals wounded allies within 6 metres and never attacks. Select healers and right-click an ally to follow.",Mill:"Adds 2 gold per second once built.",Barracks:"Unlocks knights and clerics. Its own queue takes 30% less time than the Keep.",Bastion:"Automatically attacks enemies within 10 metres.",Plot:"Build a mill, barracks or bastion here.",Fortress:"Capture for 4 gold per second and a defensive garrison.",Tower:"Stand within the circle to capture. Each tower adds 2 gold per second.",Keep:"Defends the realm and produces 2 gold per second."},pf={Guard:"Within 3 metres, protects marksmen and healers for 3 per hit. Paired legionaries block 2 extra ranged damage."};function Xi(n,e){if(e==="Barracks")return`Unlocks ${Be(n,"Knight")} and ${Be(n,"Cleric")}. Its own queue takes 30% less time than headquarters.`;if(e==="Plot")return`Build a ${Be(n,"Mill")}, ${Be(n,"Barracks")} or ${Be(n,"Bastion")} here.`;if(e==="Keep")return"Defends headquarters and produces 2 gold per second.";const t=Vi(n)&&pf[e]||ff[e];return jn.includes(e)&&e!=="Cleric"?Qh(e)+". "+t:t}const ua=["Mill","Barracks","Bastion"],jn=["Guard","Ranger","Knight","Cleric"],Ya=["easy","normal","hard"],Us=n=>n[0].toUpperCase()+n.slice(1);function dt(n,e=!1,t=3400){const i=document.createElement("div"),r=K("#alerts");if(r.lastElementChild?.textContent!==n){for(e&&(i.className="warn"),i.textContent=n,r.append(i);r.childElementCount>3;)r.firstChild.remove();setTimeout(()=>i.remove(),t)}}const mf={Keep:16,Tower:14,Fortress:17,Bastion:13,Mill:7,Barracks:7,Plot:0,Guard:12,Ranger:14,Knight:16,Cleric:13};function nc(n){return n.hp>0&&!n.left?mf[n.kind]??0:0}function kd(n,e,t,i){if(!n.fog)return!0;const r=s=>{if(s.team!==e)return!1;const a=nc(s);return a>0&&(t-s.x)**2+(i-s.z)**2<=a*a};return n.sites.some(r)||n.units.some(r)}function gn(n,e,t){return t.kind==="Plot"&&t.team==="neutral"?!1:!n.fog||t.team===e||t.kind==="Keep"||t.kind==="Tower"||t.kind==="Fortress"||kd(n,e,t.x,t.z)}function gf(n,e){const{game:t,view:i}=n,r=matchMedia("(pointer: coarse)").matches,s=r?"Tap":"Click",a=r?"Tap":"Right-click",o=P=>Be(t,P),l=t.units[1],c=t.units[4],u=t.units.find(P=>P.kind==="Cleric"),d=t.sites.find(P=>P.kind==="Tower"),h=t.sites.find(P=>P.kind==="Fortress"),p=t.sites.find(P=>P.fortId===h.id),_=t.sites.find(P=>P.team==="blue"&&P.kind==="Plot"&&P.x>l.x),x=t.sites[0],m=t.sites[1],[f,y]=t.sites.filter(P=>P.kind==="Plot"&&P.team==="blue"&&P!==_),g=P=>n.ids.includes(P.id),v=P=>n.ids.length===1&&g(P),M=()=>n.ids.length===t.units.length,E={x:l.x+5,z:l.z},w={x:l.x+8,z:l.z-3},A={x:d.x-4,z:d.z+7},S={x:_.x+5,z:_.z},b=P=>l.waypoint&&qe(l.waypoint,P)<1.6,L=P=>K("#squad-panel").hidden?"#squads":P,k=P=>K("#squad-panel").hidden?"Tap Groups (three people).":P,U=P=>({title:"Select all",text:P,button:"#all",key:"KeyF",done:M}),V=(P,O)=>({title:"Upgrade "+O+" of 2",text:()=>{const N=ms(t,P);return`${s} Upgrade for ${N.name} · ${N.cost} gold. ${N.effect}.`},button:"#improve",done:()=>P.rank===O}),B=(P,O)=>({title:"Claim the "+o(P.kind),target:P,text:O,rate:3,done:()=>P.team==="blue"});let H,J,$=-1,Q,ce=[];const be=[{title:"Explore",target:l,text:(r?"Drag the field to pan.":"Pan with WASD or middle-drag.")+" Take your time. Practice keeps your save safe.",done:()=>qe(i.cam,H)>.7},{title:"Zoom",text:r?"Pinch or tap + to zoom. Use − to see more terrain.":"Scroll the wheel over the field or press + or − to zoom.",button:r?"#closer":null,done:()=>Math.abs(i.cam.span-H.span)>.3},{title:"Your first gold",pick:f,text:`Protect your ${o("Keep")} and destroy the red headquarters. Start with 200 gold and +2/s. ${s} the marked plot to open Build.`,done:()=>n.plot===f.id},{title:"Build for income",button:"#Mill",text:`Choose ${o("Mill")} for ${Bt.Mill} gold. It earns +2/s once complete. Each upgrade adds another +1/s.`,done:()=>f.kind==="Mill"},{title:"Watch your treasury",target:f,rate:3,text:()=>`${Math.floor(t.gold)} gold · +${Qn(t)}/s. Workers finish in ${Math.ceil(f.left)}s. Your income will double when this building opens.`,done:()=>!f.left},{title:"Choose a producer",pick:x,text:()=>`Now earning +${Qn(t)}/s. ${s} the ${o("Keep")} to open Recruit. It trains troops and fires at nearby enemies.`,done:()=>n.estate===x.id},{title:"Recruit",button:"#Guard",text:`Choose ${o("Guard")} for ${Bt.Guard} gold. Each recruit reserves one army slot. The card shows training time at this building.`,done:()=>t.queue.length},{title:"First reinforcement",target:x,rate:1.5,text:"Watch the countdown. Each building trains one troop at a time. In battle, select a queued portrait to cancel and refund it.",done:()=>t.stats.trained===1},{title:o("Guard"),enter:()=>{e.choose([]),K("#commands").classList.remove("expanded")},pick:l,text:`${s} the ${o("Guard")}. Infantry deals +40% to cavalry. Hold cancels the enemy’s charge bonus.`,done:()=>v(l)},{title:"Mixed selection",pick:c,box:!0,button:()=>r&&!n.intent?L("#add-unit"):null,text:()=>r&&!n.intent?k("Choose Add a troop to extend your selection."):(r?"Tap":"Drag a box around two troops or Shift-click")+" the "+o("Ranger")+". Archers deal +20% to infantry.",done:()=>n.ids.length>=2},{title:"Select by class",pick:l,byClass:!0,enter:()=>e.choose([]),text:`${r?"Double-tap":"Double-click"} the marked ${o("Guard")} to select every ${o("Guard")} on the map.`,done:()=>t.units.filter(P=>P.kind==="Guard").every(g)},{title:"Save a group",button:()=>L("#assign1"),key:"Digit1",ctrl:!0,text:()=>K("#squad-panel").hidden?r?"Tap Groups (three people) to save a selection.":"Click Groups or press Ctrl + 1 to save this squad. Numbers 1–5 each remember a selection.":"Choose 1 beside Save. Each number remembers a different squad.",done:()=>n.groups[1]?.length},U(`${s} the selection count${r?"":" or press F"} to select your entire army. Your group stays saved.`),{title:"Recall group 1",key:"Digit1",button:()=>r?L("#recall1"):"#groups button",text:()=>r?k("Tap 1 beside Recall to select just your saved squad."):"Click group 1 or press 1 to recall it. Press twice to center the camera.",done:()=>n.ids.length===n.groups[1].length},{title:o("Cleric"),pick:u,text:`${s} the ${o("Cleric")}. This healer tends nearby allies within ${$e.Cleric.range} metres and never attacks.`,done:()=>v(u)},{title:"Escort",order:l,text:`${a} the ${o("Guard")} to follow and heal that ally. A new order ends the escort.`,done:()=>u.escort===l.id},U(`${s} Select all. ${Ot[t.civ].specialty}`),{title:"Advance",order:E,text:`${a} the gold circle. Advancing troops engage enemies and uncover fog as they travel.`,done:()=>b(E)},{title:"Scout through fog",target:E,rate:2,text:"Fog of war starts on in new skirmishes. Scout to reveal enemies. Flags and headquarters stay visible.",done:()=>t.time-J>1.4},{title:"Move",intent:"move",order:w,key:"KeyM",text:`${s} Move, then ${s.toLowerCase()} the circle. In combat, order empty ground to retreat and hold on arrival.`,done:()=>l.mode==="move"},{title:"Hold",target:l,button:"[data-action=hold]",key:"KeyH",text:`${s} Hold to stop and fight in place. Use Hold again to clear the stance.`,done:()=>l.mode==="hold"},{title:"Heal",order:l,intent:"heal",key:"KeyC",enter:()=>{l.hp-=ya},text:`A practice wound! ${s} Heal, then the injured ${o("Guard")}. Restore up to ${ya} HP within ${cs} metres.`,done:()=>t.power>0&&l.hp===l.maxHp},{title:"Plan a route",order:A,intent:"route",text:`${s} Route, then the circle for your first stop. ${r?"Tap more stops to extend it.":"Shift + right-click also adds stops."}`,done:()=>b(A)},{title:"Add a waypoint",order:d,intent:"route",text:`${s} the ${o("Tower")} to queue a capture after the first stop. Troops wait for the flag before moving on.`,done:()=>l.orders?.some(P=>P.captureId===d.id)},{title:"Finish the route",button:"#intent",text:`${s} Done to leave Route mode. You can queue eight extra waypoints.`,done:()=>!n.intent},B(d,"Neutral flags fire lightly at troops inside the ring. Send three to capture fastest. Each captured flag here pays +2 gold/s."),{title:"Recapture",order:h,text:`${a} the red ${o("Fortress")}. Its garrison fires until you turn the flag neutral. Stay to claim it.`,done:()=>l.captureId===h.id},B(h,Xi(t,"Fortress")+" Either side can take it back by holding the ring."),{title:"Split your army",key:"Digit1",button:()=>r?L("#recall1"):"#groups button",text:()=>r&&K("#squad-panel").hidden?"Tap Groups. Leave some troops here to earn extra gold.":"Recall group 1. Each pair inside a friendly flag earns +1 gold/s, up to +2 per flag.",done:()=>n.ids.length===n.groups[1].length&&n.ids.every(P=>n.groups[1].includes(P))},{title:"Guard two flags",order:d,text:`${a} your blue ${o("Tower")}. Send just the infantry back. The others keep earning gold at the castle.`,done:()=>l.waypoint&&qe(l.waypoint,d)<1.5},{title:"Garrison income",target:d,text:()=>`Flag bonus +${Ql(t)}/4 gold/s. One enemy in a ring stops its bonus. Split forces are easier to overwhelm.`,rate:3,done:()=>Ma(t,d)>0&&Ma(t,h)>0},{title:"Castle plots",enter:()=>{t.gold+=2e3},pick:p,text:`Practice grant +2,000 gold. ${s} a marked castle plot. All four buildings are lost if the flag turns neutral.`,done:()=>n.plot===p.id},{title:"Defense or income",button:"#Bastion, #Mill",text:`Choose a ${o("Bastion")} to guard ${$e.Bastion.range} metres or a ${o("Mill")} for 2 gold/s. Save another plot for training.`,done:()=>p.kind!=="Plot"},{title:"Castle works",target:p,rate:3,text:()=>`Your ${o(p.kind)} takes ${$e[p.kind].seconds} seconds to build. Both upgrades improve its ${p.kind==="Mill"?"income":"attack and range"} and health.`,done:()=>!p.left},{title:"Home plots",pick:_,text:()=>`Income is now ${Qn(t)} gold/s. ${s} the marked plot. ${o("Mill")} adds gold. ${o("Bastion")} defends a road.`,done:()=>n.plot===_.id},{title:o("Barracks"),button:"#Barracks",text:`Choose ${o("Barracks")} for ${Bt.Barracks} gold. ${Xi(t,"Barracks")}`,done:()=>_.kind==="Barracks"},{title:"Construction",target:_,rate:3,text:"Watch the scaffolding. A building must finish before you can use or upgrade it.",done:()=>!_.left},{title:"Inspect",pick:_,text:`${s} your new ${o("Barracks")}. Every home building has two upgrades, including your ${o("Keep")}.`,done:()=>n.estate===_.id},V(_,1),V(_,2),{title:"Reinforcements",order:S,intent:"dispatch",text:`${s} Set route, then the circle. Each training building can override the army’s Rally point.`,done:()=>_.route?.length},{title:"Rally at a flag",order:d,intent:"dispatch",text:`${s} your blue ${o("Tower")} to add it. New recruits copy this route when they depart.`,done:()=>_.route?.length===2},{title:"Save the route",button:"#plan-rally",text:`${s} Done on the building panel. Clear removes its route and restores the default.`,done:()=>!n.intent},{title:"Train cavalry",button:"#Knight",text:`Recruit a ${o("Knight")} for ${Bt.Knight} gold. Cavalry deals +30% to archers. Avoid braced infantry.`,done:()=>t.queue.length},{title:"Cavalry",target:S,rate:2,text:`Your ${o("Knight")} scouts ${nc({kind:"Knight",hp:1})} metres and charges for +${Rd} damage after riding ${Na} metres.`,done:()=>t.stats.trained&&t.time-J>5.5},{title:"Expand production",pick:y,text:`${s} this plot. A second ${o("Barracks")} adds a separate queue. Speed bonuses never stack.`,done:()=>n.plot===y.id},{title:"Second training site",button:"#Barracks",text:`Choose ${o("Barracks")}. The first building keeps both upgrades. This one starts at base speed.`,done:()=>y.kind==="Barracks"},{title:"Local upgrades",target:y,rate:3,text:"Training takes 30% less time here than at headquarters. Upgrade once for 42% less or twice for 54% less.",done:()=>!y.left},{title:"Select the new site",pick:y,text:`${s} your second ${o("Barracks")}. Its recruits will leave from here and follow its own route.`,done:()=>n.estate===y.id},{title:"Group production",button:"#batch",text:"Choose All ×2 to select both training buildings. Choose Single later to set individual routes or upgrades.",done:()=>n.batch},{title:"Order a pair",button:"#Ranger",text:`Choose ${o("Ranger")}. For ${2*Bt.Ranger} gold you get one at each building. They train at the same time.`,done:()=>t.queue.length===2},{title:"Army limit",pick:x,text:`${s} your ${o("Keep")}. Each upgrade adds four troop slots and strengthens its defenses.`,done:()=>n.estate===x.id},V(x,1),{title:"Three queues",button:"#Guard",text:`Recruit another ${o("Guard")} here. The ${o("Keep")} can train alongside both other buildings.`,done:()=>t.queue.length===3},{title:"Compare timers",target:x,rate:1,text:()=>`${t.queue.length} still training. Watch the three timers. The upgraded building finishes first. Headquarters uses full training time.`,done:()=>!t.queue.length},{title:"Field equipment",button:"#forge",key:"KeyG",enter:()=>{x.hp-=500},text:()=>`Your army can now reach ${us(t)}. Open Forge for repairs and equipment that lasts this battle.`,done:()=>n.tab==="forge"},{title:"Repairs",button:"#Repair",text:`Practice damage to your ${o("Keep")}! Choose Repair for ${Wi(t,"Repair")} gold. ${on.Repair.effect} at most.`,done:()=>x.hp===x.maxHp},{title:"Equip the army",button:"#Drill",text:`Buy ${on.Drill.title} rank I for ${Wi(t,"Drill")} gold. ${on.Drill.description}`,done:()=>mt(t,"Drill")===1},{title:"Armory",button:"#inspect",key:"KeyI",text:"Open Armory, buy Weapons II, then return to battle. Each slot has two ranks for current and future troops.",done:()=>mt(t,"Drill")===2},{...U(`Your gear applies to current and future troops. ${s} Select all to unite the garrison and your new recruits.`),enter:()=>{e.choose([]),K("#commands").classList.remove("expanded")}},{title:"Win the skirmish",order:m,enter:()=>{m.hp=500},text:`${a} the red headquarters to focus your attack. It starts damaged for practice. Destroy it to win.`,done:()=>t.units.some(P=>P.focus===m.id)},{title:"Final siege",target:m,rate:4,text:()=>`Enemy headquarters · ${Math.ceil(m.hp)} HP. Your troops are marching in. Keep sending reinforcements in a full match.`,done:()=>t.result==="victory"}],F={rate:0,get target(){return Q.pick||Q.order||Q.target},get box(){return Q.box},get byClass(){return Q.byClass},get pointOrder(){return!!Q.order},pick(P,O){return!!P&&Q.pick===P&&!!Q.box==!!O},order(P,O,N,re,le){const ye=Q.order;return!ye||re||le&&Q.intent!=="route"||(Q.intent??null)!==n.intent?!1:ye.kind?N===ye:!N&&qe({x:P,z:O},ye)<1.6},key(P){return P.code==="Escape"?(P.preventDefault(),n.menu.pause(),!1):P.code===Q.key&&!!Q.ctrl===P.ctrlKey?!0:!P.ctrlKey&&/^(Key[WASDP]|Arrow\w+|Equal|Minus|Space)$/.test(P.code)},update(){if(Q.done()){if($===be.length-1)return n.menu.graduate();ae()}_e()},close(){ce.forEach(P=>P.classList.remove("lesson-target")),K("#lesson").hidden=!0,K("#hud").classList.remove("teaching"),K("#locate").onclick=null,n.lesson=null}};function me(){const P=F.target;if(!P)return;const O=innerWidth<innerHeight?22:16;Object.assign(i.cam,{x:P.x,z:P.z,span:Q.rate?O*1.4:O}),i.adjust()}function ae(){Q=be[++$],F.rate=Q.rate??0,J=t.time,Q.enter?.(),e.update(),me(),H={...i.cam},K("#lesson-name").textContent=$+1+" · "+Q.title,K("#progress").value=$+1,K("#locate").hidden=!F.target}function _e(){const P=typeof Q.text=="function"?Q.text():Q.text;K("#instruction").textContent!==P&&(K("#instruction").textContent=P);let O=typeof Q.button=="function"?Q.button():Q.button;Q.intent&&!n.intent&&(O=Q.intent==="dispatch"?"#plan-rally":"[data-action="+Q.intent+"]");const N=O?Ft(O):[];(ce.length!==N.length||ce.some((re,le)=>re!==N[le]))&&(ce.forEach(re=>re.classList.remove("lesson-target")),ce=N,N.forEach(re=>re.classList.add("lesson-target")))}return K("#hud").classList.add("teaching"),K("#lesson").hidden=!1,K("#progress").max=be.length,K("#locate").onclick=me,ae(),_e(),F}const jo={easy:{first:100,interval:71,think:3,patrol:40,minRaid:5,builds:["Bastion","Mill","Barracks"]},normal:{first:78,interval:55,think:1.5,patrol:28,minRaid:6,builds:["Mill","Barracks","Bastion"]},hard:{first:62,interval:43,think:.8,patrol:19,minRaid:6,builds:["Mill","Barracks","Mill"]}};function _f(n,e,t,i,r,s){const a=n.ai,o=n.sites.filter(f=>f.team==="red"&&["Plot","Barracks","Bastion","Mill"].includes(f.kind)),l=o.filter(f=>f.kind==="Plot").sort((f,y)=>f.x-y.x),c=e.builds.slice();if(!n.chapter&&o.length>3){n.difficulty==="hard"?c.push("Bastion","Bastion"):c.push("Mill","Bastion");const f=new Set(o.map(y=>y.fortId).filter(Boolean));for(let y=0;y<f.size;y++)c.push("Bastion","Mill");l.sort((y,g)=>qe(y,n.sites[0])-qe(g,n.sites[0]))}for(const f of o){const y=c.indexOf(f.kind);y>=0&&c.splice(y,1)}const u=o.some(f=>f.kind==="Barracks"&&!f.left),d=c[0],h=i.length>r.filter(f=>qe(f,t)<15).length,p=!n.chapter&&r.filter(f=>f.kind!=="Cleric").length<3;if(d&&l.length&&!h&&!p&&(a.recruits>=2||l.length===o.length)&&(!i.length||d==="Bastion")){const f=d==="Bastion"?l[0]:l.at(-1);if(tc(n,f.id,d,"red"))return;a.recruits=0}if(n.difficulty!=="easy"&&n.time>80&&(t.hp<=t.maxHp-900&&a.gold>=180&&Xo(n,"Repair","red"),r.length>=10&&n.time>=(a.forgeAt??0))){const g=(s.filter(E=>E.kind==="Ranger").length>s.length*.4?["Shield","Drill","Helm","Armor"]:["Drill","Armor","Helm","Shield"]).sort((E,w)=>mt(a,E)-mt(a,w))[0],v=Wi(a,g),M=!n.chapter&&!i.length&&!d&&Qn(n,"red")>=6;if(v&&M&&a.gold<v+45)return;v&&a.gold>=(M?v+45:Math.max(245,v+45))&&(Xo(n,g,"red"),n.chapter||(a.forgeAt=n.time+(n.difficulty==="hard"?29:42)))}if(!n.chapter&&!i.length&&!d&&xf(n,t,r,o)||a.queue.length||n.difficulty==="easy"&&r.length>=15)return;const x=f=>r.filter(y=>y.kind===f).length;let m=x("Guard")+x("Knight")>x("Ranger")*1.65?"Ranger":"Guard";if(u&&!h&&!p&&(x("Cleric")<Math.floor((r.length+1)/6)?m="Cleric":x("Knight")<r.length*(s.filter(f=>f.kind==="Ranger").length>=4?.38:.23)&&(m="Knight")),p&&(m="Guard"),!p&&!n.chapter&&m!=="Cleric"&&s.length>=3){const f=y=>s.filter(g=>g.kind===y).length>s.length/2;f("Knight")&&x("Guard")<r.length*.6?m="Guard":f("Guard")&&x("Ranger")<r.length*.5?m="Ranger":u&&f("Ranger")&&x("Knight")<r.length*.45&&(m="Knight")}Ud(n,m,"red")||a.recruits++}function xf(n,e,t,i){const r=n.ai;if(t.length<8||n.time<(r.investAt??75))return!1;const s=t.length+r.queue.length>=us(n,"red")-3,a=Qn(n,"red")<9,o=s?["Keep","Barracks","Mill","Bastion"]:a?["Mill","Barracks","Bastion","Keep"]:["Barracks","Mill","Bastion","Keep"],l=[e,...i].filter(p=>ms(n,p)),c=p=>o.indexOf(p.kind)+(p.kind==="Keep"&&s?0:4*(p.rank??0)),u=l.sort((p,_)=>c(p)-c(_))[0];if(!u)return!1;const d=ms(n,u).cost,h=s?0:60;return r.gold<d+h?(s||t.length>=12)&&d+h-r.gold<=Qn(n,"red")*14:(Id(n,"red",u.id)||(r.investAt=n.time+(n.difficulty==="hard"?29:45)),!1)}function fr(n,e,t,i){for(const r of e)r.role=i,r.objective=t.id;Nr(n,e,t.x,t.z)}const kc=n=>n.kind==="Guard"||n.kind==="Knight";function Yo(n,e,t){const i=n.slice().sort((a,o)=>qe(a,e)-qe(o,e)),r=[];function s(a){const o=i.findIndex(a);o>=0&&r.length<t&&r.push(...i.splice(o,1))}s(kc),s(a=>a.kind==="Ranger"),s(kc),t>=4&&r.length&&s(a=>a.kind==="Cleric");for(const a of i)r.length<t&&a.kind!=="Cleric"&&r.push(a);return r}function vf(n,e,t,i){for(const r of e){if(r.role==="return"){(!r.goal||qe(r,i)<8)&&(r.role=null);continue}if(!["scout","raid"].includes(r.role)||qe(r,i)<15||r.kind!=="Cleric"&&r.hp>r.maxHp*.32&&(r.goal||r.target))continue;const s=e.filter(l=>l.kind!=="Cleric"&&qe(l,r)<10).length,a=r.hp<r.maxHp*.32&&t.filter(l=>qe(r,l)<9).length>s,o=r.role==="raid"&&!r.goal&&!r.target&&qe(r,n.sites[0])>11;!a&&!o&&(r.kind!=="Cleric"||s)||(r.role="return",r.objective=i.id,Nr(n,[r],i.x-5,i.z,null,"move"))}}function yf(n,e,t,i,r,s,a){const o=n.sites.filter(h=>h.kind==="Fortress");for(const h of o){if(h.team!=="red")continue;const p=i.filter(m=>qe(m,h)<9);if(!p.length||t.length<5)continue;const _=e.filter(m=>m.role==="relief"&&m.objective===h.id),x=p.length+1-_.length;if(!(x<=0))return fr(n,Yo(t,h,Math.min(x,t.length-2)),h,"relief"),!0}const l=n.ai;if(n.time<l.nextScout||t.length<5)return!1;const c=[];for(const h of r){if(e.some(y=>y.role==="scout"&&y.objective===h.id))continue;const p=h.kind==="Fortress",_=i.filter(y=>qe(y,h)<9).length,x=p?h.team==="blue"?6:4:3,m=Math.max(x,_+2);if(m>t.length-1)continue;const f=qe(s,h)+_*6-(p?33:0)-(h.team==="blue"?6:0);c.push({site:h,size:m,score:f})}const u=c.sort((h,p)=>h.score-p.score)[0];if(!u)return!1;const d=Yo(t,u.site,u.size);return d.length<u.size?!1:(fr(n,d,u.site,"scout"),l.nextScout=n.time+a.patrol*.65,!0)}function Mf(n,e){if(n.difficulty==="easy"||n.ai.power>0)return;let t=n.difficulty==="hard"?88:155,i;for(const r of e){if(r.hp===r.maxHp)continue;let s=0;for(const a of e)qe(r,a)<=cs&&(s+=Math.min(ya,a.maxHp-a.hp));s>t&&(t=s,i=r)}i&&Fd(n,i.x,i.z,"red")}function bf(n){const e=n.ai,t=jo[n.difficulty];e.nextThink=n.time+t.think;const[i,r]=n.sites,s=ps(n,"red"),a=ps(n,"blue").filter(x=>gn(n,"red",x)),o=a.filter(x=>qe(x,r)<15),l=!n.chapter&&n.sites.some(x=>x.kind==="Fortress"),c=!n.chapter&&(l||n.difficulty==="hard"),u=n.sites.filter(x=>Vt(x)&&x.team!=="red"&&gn(n,"red",x));_f(n,t,r,o,s,a),Mf(n,s),c&&n.difficulty!=="easy"&&vf(n,s,a,r);for(const x of s)(x.role==="scout"&&!u.some(m=>m.id===x.objective)||x.role==="defend"&&!o.length||x.role==="relief"&&!n.sites.some(m=>m.id===x.objective&&m.team==="red"&&a.some(f=>qe(f,m)<9)))&&(x.role=null);const d=s.filter(x=>!x.role);if(o.length){const x=s.filter(g=>g.role==="defend"),m=o.sort((g,v)=>qe(g,r)-qe(v,r))[0],f=Math.max(0,Math.ceil(o.length*1.3)+2-x.length),y=s.filter(g=>!g.role||g.role==="scout"||c&&g.role==="relief"||g.role==="raid"&&qe(g,r)<19);y.sort((g,v)=>qe(g,r)-qe(v,r)),fr(n,y.slice(0,f),m,"defend"),fr(n,x.filter(g=>!g.goal&&!g.target),m,"defend");return}if(n.chapter!==2&&n.time>=n.nextRaid&&d.length>=t.minRaid){const x=Math.min(d.length-(n.difficulty==="hard"?1:2),t.minRaid+2*n.wave),m=c?Yo(d,i,x):d.sort((f,y)=>f.x-y.x).slice(0,x);if(!m.length)return;fr(n,m,i,"raid"),n.wave++,n.nextRaid=n.time+t.interval,At(n,"raid",m[0],i,{count:m.length});return}if(l)return yf(n,s,d,a,u,r,t);if(n.time<e.nextScout||d.length<5||!u.length)return;const h=x=>qe(r,x)+a.filter(m=>qe(m,x)<7).length*4-(x.team==="blue"&&n.difficulty==="hard"?12:0),p=u.filter(x=>!s.some(m=>m.role==="scout"&&m.objective===x.id)).sort((x,m)=>h(x)-h(m))[0];if(!p)return;const _=d.sort((x,m)=>qe(x,p)-qe(m,p)).slice(0,n.difficulty==="hard"?4:3);fr(n,_,p,"scout"),e.nextScout=n.time+t.patrol}const Pn=[{id:1,map:"vale",difficulty:"easy",name:"The First Banner",brief:"Raise your banners over the vale. Split your company between two towers and send fresh troops to guard them.",objective:"Hold two towers together for 45 seconds or destroy the red keep.",bonus:"Win with no more than three troops lost."},{id:2,map:"ford",difficulty:"normal",name:"Stand at Ember Ford",brief:"Four waves of enemy reinforcements are marching on the bridges. Build defenses near the crossings and keep a reserve at home.",objective:"Defend your keep for four minutes or destroy the red keep.",bonus:"Win with more than half your keep’s health."},{id:3,map:"frost",difficulty:"normal",name:"The Winter Crown",brief:"A runic ward protects the red keep. Hold three towers at once to break it forever, then lead your army through the pass.",objective:"Break the ward and destroy the red keep.",bonus:"Win within six minutes."}],ba=45,gr=240,_s=[{time:38,z:0,kinds:["Guard","Guard","Ranger"]},{time:87,z:-12,kinds:["Guard","Ranger","Ranger","Knight","Guard"]},{time:136,z:12,kinds:["Guard","Guard","Ranger","Knight","Knight","Ranger","Cleric"]},{time:188,z:0,kinds:["Knight","Knight","Knight","Guard","Guard","Ranger","Ranger","Ranger","Cleric","Cleric"]}];function Sf(n){n.mission={progress:0,wardBroken:!1},n.chapter===2&&(n.nextRaid=_s[0].time),n.chapter===3&&(n.sites[1].warded=!0)}const Sa=n=>n.sites.filter(e=>e.kind==="Tower"&&e.team==="blue").length;function $o(n){if(n.practice)return uf(n);if(n.chapter===1)return"Hold 2 towers · "+Math.min(2,Sa(n))+"/2 · "+Math.floor(n.mission.progress)+"/"+ba+"s";if(n.chapter===2){const e=Math.max(0,Math.ceil(gr-n.time-1e-8));return"Defend · "+(Math.floor(e/60)+":"+String(e%60).padStart(2,"0"))+" left · Wave "+n.wave+"/"+_s.length}return n.chapter===3&&!n.mission.wardBroken?"Break the ward · "+Sa(n)+"/3 towers":"Destroy the red "+Be(n.ai,"Keep")}function Oc(n){return n.result!=="victory"?!1:n.chapter===1?n.stats.lost<=3:n.chapter===2?n.sites[0].hp>n.sites[0].maxHp/2:n.chapter===3&&n.time<=360+1e-8}function Tf(n,e){const t=ps(n,"red"),i=Ed-t.length-n.ai.queue.length,r=t.filter(s=>s.role!=="reinforcement").slice(0,Math.max(0,e.kinds.length-i));for(let s=0;s<Math.min(i,e.kinds.length);s++){const a=Gi(n,14+Math.floor(s/4)*1.6,e.z+(s%4-1.5)*1.45),o=bn(n,"red",e.kinds[s],a.x,a.z);At(n,"spawn",o),r.push(o)}for(const s of r)s.role="reinforcement";Nr(n,r,-7,e.z),n.wave++,n.nextRaid=_s[n.wave]?.time??gr,r.length&&At(n,"raid",r[0],n.sites[0],{count:r.length})}function Ef(n,e){const t=n.mission;if(n.chapter===1)t.progress=Sa(n)>=2?t.progress+e:0,t.progress>=ba-1e-8&&(t.progress=ba);else if(n.chapter===2){Math.abs(n.time-gr)<1e-8&&(n.time=gr),t.progress=Math.min(gr,n.time),_s[n.wave]&&n.time>=n.nextRaid-1e-8&&Tf(n,_s[n.wave]);for(const i of n.units)i.role==="reinforcement"&&(!i.goal||i.x<-5)&&(i.role="raid",i.goal={x:n.sites[0].x,z:n.sites[0].z},i.path=null)}else if(n.chapter===3&&!t.wardBroken&&Sa(n)>=3){t.wardBroken=!0;const i=n.sites[1];i.warded=!1,At(n,"ward",i,i,{team:"blue"})}}function wf(n){return n.chapter===1&&n.mission.progress>=ba||n.chapter===2&&n.mission.progress>=gr}function Od(n="vale",e="normal",t=null,i="vale",r="vale",s=Wo){const a=Pn.find(u=>u.id===t);a&&(n=a.map,e=a.difficulty),Object.hasOwn(at,n)||(n="vale"),Object.hasOwn(jo,e)||(e="normal");const o=at[n],l={map:n,civ:ds(i),difficulty:e,chapter:a?.id??null,fog:!a&&!!s,mission:null,time:0,next:1,gold:200,queue:[],power:0,rally:null,units:[],sites:[],result:null,events:[],shots:[],wave:0,nextRaid:jo[e].first,stats:{kills:0,lost:0,earned:0,captures:0,trained:0},ai:{civ:ds(r),gold:200,queue:[],power:0,nextThink:1,nextScout:6,recruits:0}},c=["blue","red"];o.keeps.forEach(({x:u,z:d},h)=>bn(l,c[h],"Keep",u,d));for(const{x:u,z:d}of o.towers)bn(l,"neutral","Tower",u,d);for(const{x:u,z:d}of o.fortresses??[])bn(l,"neutral","Fortress",u,d);return o.plots.forEach((u,d)=>u.forEach(({x:h,z:p})=>bn(l,c[d],"Plot",h,p))),o.spawns.forEach(({x:u,z:d},h)=>{for(let p=0;p<6;p++){const _=bn(l,c[h],p<3?"Guard":"Ranger",u+(p<3?2.5:.3)*(h?-1:1),d+(p%3-1)*1.7);Td(l,_)}}),a&&Sf(l),Bd(l),l}function Bd(n){const e=n.sites.filter(t=>t.kind==="Fortress");at[n.map].estates.forEach((t,i)=>{const r=e[i];if(!n.sites.some(s=>s.fortId===r.id))for(const s of t)bn(n,r.team,"Plot",s.x,s.z).fortId=r.id})}function Af(n,e){for(const t of n.sites)t.left>0&&(t.left=Math.max(0,t.left-e))<=1e-9&&(t.left=t.total=0,At(n,"build",t));for(const t of["blue","red"]){const i=t==="blue",r=i?n:n.ai,s=e*Qn(n,t);r.gold+=s,r.stats&&(r.stats.earned+=s),r.power=Math.max(0,r.power-e);const a=new Set;for(const o of[...r.queue]){const l=n.sites.find(_=>_.id===o.sourceId&&_.team===t&&hi(_)&&_.generation===o.generation)??n.sites[i?0:1];if(o.sourceId=l.id,o.generation=l.generation,a.has(l.id)||(a.add(l.id),(o.left-=e)>1e-9))continue;r.queue.splice(r.queue.indexOf(o),1);const c=i?1:-1,{x:u,z:d}=l.kind==="Keep"?at[n.map].spawns[i?0:1]:Gi(n,l.x+c*2.6,l.z),h=bn(n,t,o.kind,u,d);r.stats&&r.stats.trained++;const p=i||n.duel?gs(r,l):[];p.length?p.forEach((_,x)=>Nr(n,[h],_.x,_.z,null,"advance",x>0)):h.goal=Gi(n,u+2.1*c,d+(h.id%5-2)*1.2),At(n,"spawn",h)}}}function Rf(n,e,t){let i=0;for(const s of n.units)s.hp>0&&qe(e,s)<Sr(e)&&(i+=s.team==="blue"?1:-1);if(!i)return;e.capture=Wt(e.capture+Wt(i,-3,3)*t/(e.kind==="Fortress"?15:9),-1,1);let r=e.team;if(e.capture>=1-1e-9?(e.capture=1,r="blue"):e.capture<=-1+1e-9?(e.capture=-1,r="red"):(r==="blue"&&e.capture<=0||r==="red"&&e.capture>=0)&&(r="neutral"),e.team!==r){const s=e.team;if(e.team=r,e.kind==="Fortress")for(const a of n.sites)a.fortId===e.id&&(a.kind!=="Plot"&&zd(a),a.team=r);e.windup=e.target=null,e.cooldown=0,r!=="neutral"&&Yt(n,r).stats&&Yt(n,r).stats.captures++,At(n,"capture",e,e,{previous:s})}else if(r==="neutral"&&n.time>=(e.nextShot??0)){const s=n.units.find(o=>o.hp>0&&o.team===(i>0?"blue":"red")&&qe(o,e)<Sr(e)),a=.2;e.nextShot=n.time+2,n.shots.push({x:e.x,z:e.z,id:e.id,kind:e.kind,team:r,targetId:s.id,generation:0,left:a}),At(n,"shot",e,s,{duration:a,bonus:0})}}function _r(n,e,t,i){const r=jh(n,e,t),s=qe(e,r);if(s<.3&&r.final||s<1e-7){t===e.goal&&r.final&&(e.goal=null,e.mode=e.holdOnArrival?"hold":"advance",e.holdOnArrival=!1);return}e.moving=!0,e.angle=Math.atan2(r.x-e.x,r.z-e.z);const a=Math.min(s,i*$e[e.kind].speed);e.kind==="Knight"&&(e.ride=Math.min(Na,(e.ride??0)+a),e.rideTime=n.time),e.x+=Math.sin(e.angle)*a,e.z+=Math.cos(e.angle)*a}const fi=n=>n&&n.hp>0&&!n.warded&&!Vt(n)&&n.kind!=="Plot",Ta=(n,e)=>ec(n)+(e.kind==="Keep"?2.8:$e[e.kind].speed?0:1.48),Zo=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z);function Jo(n,e,t){const i=As(n,e),r=Math.min(e.hp,sf(n,t,e,i));if(r){if(i&&(e.team==="blue"&&(n.stats.covered=(n.stats.covered??0)+1),At(n,"protect",i,e)),t.bonus&&t.team==="blue"&&$e[e.kind].speed){const s=t.kind==="Knight"?"charges":"precision";n.stats[s]=(n.stats[s]??0)+1}t.bonus&&$e[e.kind].speed&&At(n,t.kind==="Knight"?"charge":"precision",t,e,{bonus:t.bonus}),e.hp-=r,At(n,"hit",t,e,{damage:r}),!(e.hp>0)&&(At(n,"death",e),$e[e.kind].speed?(e.team==="red"?n.stats.kills++:n.stats.lost++,n.duel&&n.ai.stats[e.team==="red"?"lost":"kills"]++):e.kind!=="Keep"&&zd(e))}}function zd(n){Object.assign(n,{kind:"Plot",rank:0,route:null,hp:1,maxHp:1,cooldown:0,windup:null,left:0,total:0,target:null}),n.generation++}function Cf(n,e,t){n.shots=n.shots.filter(i=>{if((i.left-=t)>1e-9)return!0;const r=e.get(i.targetId);return fi(r)&&(r.generation??0)===i.generation&&Jo(n,r,i),!1})}function Pf(n,e,t){const{id:i,generation:r}=e.windup;e.windup=null;const s=t.get(i);if(!fi(s)||(s.generation??0)!==r||qe(e,s)>Ta(e,s)+.55)return;const a=$e[e.kind];if(a.heal){if(s.team!==e.team||s.hp>=s.maxHp||!$e[s.kind].speed)return;e.cooldown=a.cooldown,Nd(n,e,s,Jl(Yt(n,e.team)));return}if(s.team!==e.team)if(e.cooldown=a.cooldown,a.range>3){const o=Zl(n,e);let l=0;e.kind==="Ranger"&&(e.aim=$e[s.kind].speed?e.aimId===s.id?(e.aim??0)+1:1:0,e.aimId=s.id,e.aim===3&&(e.aim=0,l=rf+(o==="Volley"?4:0)));const c=Math.max(.16,qe(e,s)/20);n.shots.push({x:e.x,z:e.z,id:e.id,targetId:s.id,kind:e.kind,team:e.team,left:c,bonus:l,trait:o,rank:e.rank,generation:r}),At(n,"shot",e,s,{duration:c,bonus:l})}else if(e.kind==="Knight"){const l=!(s.kind==="Guard"&&s.mode==="hold")&&e.ride>=Na&&n.time-e.rideTime<1.5?Rd:0;e.ride=0,Jo(n,s,l?{...e,bonus:l}:e)}else Jo(n,s,e)}function If(n,e,t){const i=$e[e.kind],r=i.speed>0&&e.mode!=="hold";if(e.focus){const c=t.get(e.focus);if(fi(c)&&e.team!==c.team&&gn(n,e.team,c))return c;e.focus=null}const s=t.get(e.target),a=r?8.25:ec(e);if(e.kind==="Ranger"&&(!fi(s)||e.aimId!==s.id||!e.aim)){let c,u=1/0;for(const d of n.units){if(d.team===e.team||d.hp<=0||!["Ranger","Cleric"].includes(d.kind))continue;const h=qe(e,d);if(h>i.range)continue;const p=h+(As(n,d)?2:0)-(d.kind==="Cleric"?2:0);p<u&&(u=p,c=d)}if(c)return c}if(fi(s)&&s.team!==e.team&&$e[s.kind].speed&&qe(e,s)<=(r?a+1.8:a))return s;let o=null,l=a;for(const c of n.units){if(c.team===e.team||c.hp<=0)continue;const u=qe(e,c);u<=l&&(o=c,l=u)}if(o||!i.speed)return o;if(fi(s)&&s.team!==e.team&&qe(e,s)<=Ta(e,s)+(r?5:0))return s;l=1/0;for(const c of n.sites){if(!fi(c)||c.team===e.team)continue;const u=qe(e,c);u<l&&u<=Ta(e,c)+(r?5:0)&&(o=c,l=u)}return o}function Lf(n,e,t,i){e.focus=null;const r=e.mode==="hold",s=$e.Cleric.range,a=t.get(e.escort),o=Jl(Yt(n,e.team));a?.hp||(e.escort=null);let l,c=1/0,u,d=1/0;for(const p of n.units){if(p.team!==e.team||p===e||p.hp<=0)continue;const _=qe(e,p);if(p.kind!=="Cleric"&&p.target&&_<d&&(!e.company||e.company.includes(p.id))&&(u=p,d=_),p.hp>=p.maxHp||_>(r?s:9)||e.escort&&p!==a&&qe(e,a)>s)continue;let x=p.hp;for(const f of n.units)f!==e&&f.hp>0&&f.kind==="Cleric"&&f.team===e.team&&f.windup?.id===p.id&&(x+=o);if(x>=p.maxHp)continue;const m=x/p.maxHp+(_>s?.3:0)-(p===a?.22:0);m<c&&(c=m,l=p)}if(e.target=l?.id??null,l){if(qe(e,l)>s){r||_r(n,e,l,i);return}e.angle=Zo(e,l),e.cooldown<=0&&(e.windup={id:l.id,generation:0,left:.23,duration:.23},At(n,"windup",e,l,{duration:.23}));return}if(r)return;const h=e.escort?a:u&&d<=10&&e.company?u:null;h?qe(e,h)>(h.kind==="Guard"?2.7:3.8)?_r(n,e,h,i):e.angle=Zo(e,h):e.goal&&_r(n,e,e.goal,i)}function Df(n,e,t,i){const r=$e[e.kind];if(e.team==="neutral"||e.hp<=0||!r.damage&&!r.heal||e.left>0)return;if(e.kind==="Knight"&&e.ride&&n.time-e.rideTime>=1.5&&(e.ride=0),e.moving=!1,e.cooldown=Math.max(0,e.cooldown-i),e.windup){(e.windup.left-=i)<=1e-9&&Pf(n,e,t);return}if(e.orders?.length){const o=t.get(e.captureId);(o?o.team===e.team:!e.goal||qe(e,e.goal)<1.25)&&!fi(t.get(e.focus))&&(Object.assign(e,e.orders.shift()),e.path=null,e.target=null)}if(e.captureId){const o=t.get(e.captureId);!o||o.team===e.team?e.captureId=null:!e.goal&&qe(e,o)>=Sr(o)&&(e.goal=Gi(n,o.x,o.z))}if(e.mode==="move"&&e.goal)return _r(n,e,e.goal,i);if(r.heal)return Lf(n,e,t,i);const s=If(n,e,t);if(e.target=s?.id??null,!s){e.goal&&_r(n,e,e.goal,i);return}if(qe(e,s)>Ta(e,s)){r.speed&&e.mode!=="hold"&&_r(n,e,s,i);return}if(r.speed&&(e.angle=Zo(e,s)),e.cooldown>0)return;const a=r.range>3?.23:.32;e.windup={id:s.id,generation:s.generation??0,left:a,duration:a},At(n,"windup",e,s,{duration:a})}function Uf(n){for(let e=0;e<n.units.length;e++){const t=n.units[e];for(let i=e+1;i<n.units.length;i++){const r=n.units[i];if(Math.abs(t.x-r.x)>1.25||Math.abs(t.z-r.z)>1.25)continue;const s=qe(t,r),a=(t.kind==="Knight"||r.kind==="Knight"?1.22:1.04)-s;if(a<=0)continue;const o=(s?(t.x-r.x)/s:1)*a,l=(s?(t.z-r.z)/s:0)*a;let c=t.mode==="hold"?.08:r.mode==="hold"?.92:.5;if(at[n.map].bridges.length&&Math.min(Math.abs(t.x),Math.abs(r.x))<5.5&&t.team===r.team&&c===.5&&!t.target&&!r.target&&!t.windup&&!r.windup){if(t.moving!==r.moving)c=t.moving?.18:.82;else if(t.moving&&Math.cos(t.angle-r.angle)<-.65){const u=Math.min(.55,.06/a);t.x+=l*u,t.z-=o*u,r.x-=l*u,r.z+=o*u}}t.x+=o*c,t.z+=l*c,r.x-=o*(1-c),r.z-=l*(1-c)}Td(n,t)}}function Qo(n,e){if(n.result||!Number.isFinite(e)||e<=0)return;n.time+=e,Af(n,e);for(const r of n.sites)Vt(r)&&Rf(n,r,e);n.chapter&&Ef(n,e),n.practice?df(n):!n.duel&&n.time>=n.ai.nextThink&&bf(n);const t=[...n.sites,...n.units],i=new Map(t.map(r=>[r.id,r]));Cf(n,i,e);for(const r of t)Df(n,r,i,e);n.units=n.units.filter(r=>r.hp>0),Uf(n),n.sites[0].hp?(!n.sites[1].hp||wf(n)||n.practice&&hf(n))&&(n.result="victory"):n.result="defeat"}function Qr(n,e,t){const i="Invalid order";if(!Array.isArray(t)||t.length>7||n.result)return i;const[r,s,a,o,l,c,u]=t,d=Number.isSafeInteger,h=(p,_)=>Number.isFinite(p)&&Number.isFinite(_)&&Math.abs(p)<=at[n.map].width/2&&Math.abs(_)<=at[n.map].depth/2;switch(r){case"train":return typeof s!="string"||!(a==null||d(a))?i:Ud(n,s,e,a);case"cancel":{const p=n.duel?Yt(n,e).queue.findIndex(_=>_.ticket===s):s;return af(n,p,e)}case"build":return d(s)?tc(n,s,a,e):i;case"upgrade":return typeof s=="string"?Xo(n,s,e):i;case"improve":return d(s)?Id(n,e,s):i;case"heal":return h(s,a)?Fd(n,s,a,e):"Choose a point on the battlefield";case"rally":return!(s==null||d(s))||!(a==null||h(a.x,a.z))?i:of(n,s,a&&{x:a.x,z:a.z},o===!0,e);case"order":{if(!Array.isArray(s)||s.length>32||!s.every(d)||!h(a,o)||!["hold","stop","advance","move"].includes(c))return i;if(l!=null&&n.duel){const p=[...n.units,...n.sites].find(_=>_.id===l);if(!p||!gn(n,e,p))return"Target out of sight"}return lf(n,s,a,o,l,c,u===!0,e)}default:return i}}const Bc=n=>n==="blue"?"red":n==="red"?"blue":n;function zc(n){const e=structuredClone(n);for(const t of["civ","gold","queue","lastTicket","power","rally","route","upgrades","repairReady","stats"]){const i=e[t];e[t]=e.ai[t],e.ai[t]=i}[e.sites[0],e.sites[1]]=[e.sites[1],e.sites[0]];for(const t of[...e.units,...e.sites,...e.shots,...e.events])t.team=Bc(t.team),t.previous&&(t.previous=Bc(t.previous)),t.capture&&(t.capture*=-1);return n.result&&(e.result=n.result==="victory"?"defeat":"victory"),e}function Nf({map:n,host:e,guest:t,fog:i}){const r=Od(n,"normal",null,e,t,i);return r.duel=!0,r.lastTicket=r.ai.lastTicket=0,r.ai.stats={...r.stats},r}function Hc(n){let e=2166136261;const t=i=>{e=Math.imul(e^Math.round(i*100),16777619)};for(const i of[...n.units,...n.sites])t(i.id),t(i.hp),t(i.x),t(i.z),t(i.capture??0);for(const i of[n,n.ai])t(i.gold),t(i.power),t(i.queue.length);return e}function Ff(n,e,t,{end:i,waiting:r,warn:s}){const a=Nf(n),o=e?zc(a):a;let l=0,c=!1,u=!1,d=!1,h=!1;const p=[];function _(){d||(d=!0,t.close())}function x(v){d||o.result||(_(),i(v))}function m(v,M){const E=Qr(a,v,M);return E?v==="red"&&t.send(["rejected"]):t.send(["apply",v,M]),E}function f(){if(!h)return;const v=o.events;Object.assign(o,zc(a)),o.events.unshift(...v),a.events.length=0;const M=o.events.length;for(const E of p)Qr(o,"blue",E);o.events.length=M,h=!1}function y(v){if(d)return"Match ended";if(!e)return m("blue",v);if(f(),p.length>=64)return"Waiting for the host";const M=o.events.length,E=Qr(o,"blue",v);if(o.events.length=M,E)return E;p.push(v),t.send(["input",v])}function g(v){if(d||a.result)return;const[M,E,w]=v;if(M==="leave")return x("won");if(M==="pause"&&typeof E=="boolean"){u=E,r(E);return}if(!e&&M==="input")return m("red",E);if(e&&M==="step"&&E===++l){if(Qo(a,1/30),l%150===0&&w!==Hc(a))return x("drift")}else if(e&&M==="apply"&&(E==="blue"||E==="red")){if(Qr(a,E,w))return x("drift");E==="red"&&p.shift()}else if(e&&M==="rejected")p.shift(),s("Order expired · Try again");else return x("lost");h=!0}return t.listen(g,()=>{f(),x("lost")}),{game:o,guest:e,issue:y,sync:f,close:_,get running(){return!e&&!d&&!c&&!u},tick(){Qo(a,1/30),l++,t.send(["step",l,l%150===0?Hc(a):null])},pause(v){d||c===v||(c=v,t.send(["pause",v]))},resign(){t.send(["leave"]),x("resigned")}}}const ic="180",kf=0,Gc=1,Of=2,Hd=1,Gd=2,qn=3,ti=0,en=1,Dn=2,yi=0,xr=1,Vc=2,Wc=3,Xc=4,Bf=5,Oi=100,zf=101,Hf=102,Gf=103,Vf=104,Wf=200,Xf=201,qf=202,Kf=203,el=204,tl=205,jf=206,Yf=207,$f=208,Zf=209,Jf=210,Qf=211,ep=212,tp=213,np=214,nl=0,il=1,rl=2,Er=3,sl=4,al=5,ol=6,ll=7,ka=0,ip=1,rp=2,Mi=0,sp=1,ap=2,op=3,lp=4,cp=5,up=6,dp=7,qc="attached",hp="detached",Vd=300,wr=301,Ar=302,cl=303,ul=304,Oa=306,Rr=1e3,gi=1001,Ea=1002,jt=1003,Wd=1004,es=1005,ln=1006,da=1007,$n=1008,Fn=1009,Xd=1010,qd=1011,xs=1012,rc=1013,qi=1014,En=1015,Rs=1016,sc=1017,ac=1018,vs=1020,Kd=35902,jd=35899,Yd=1021,$d=1022,mn=1023,ys=1026,Ms=1027,oc=1028,lc=1029,Zd=1030,cc=1031,uc=1033,ha=33776,fa=33777,pa=33778,ma=33779,dl=35840,hl=35841,fl=35842,pl=35843,ml=36196,gl=37492,_l=37496,xl=37808,vl=37809,yl=37810,Ml=37811,bl=37812,Sl=37813,Tl=37814,El=37815,wl=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Il=37821,Ll=36492,Dl=36494,Ul=36495,Nl=36283,Fl=36284,kl=36285,Ol=36286,bs=2300,Ss=2301,$a=2302,Kc=2400,jc=2401,Yc=2402,fp=2500,pp=0,Jd=1,Bl=2,mp=3200,gp=3201,Ba=0,_p=1,pi="",Ct="srgb",$t="srgb-linear",wa="linear",_t="srgb",ji=7680,$c=519,xp=512,vp=513,yp=514,Qd=515,Mp=516,bp=517,Sp=518,Tp=519,zl=35044,Zc="300 es",Un=2e3,Aa=2001;class Fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jc=1234567;const ns=Math.PI/180,Cr=180/Math.PI;function wn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function dc(n,e){return(n%e+e)%e}function Ep(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function wp(n,e,t){return n!==e?(t-n)/(e-n):0}function is(n,e,t){return(1-t)*n+t*e}function Ap(n,e,t,i){return is(n,e,1-Math.exp(-t*i))}function Rp(n,e=1){return e-Math.abs(dc(n,e*2)-e)}function Cp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Pp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ip(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Lp(n,e){return n+Math.random()*(e-n)}function Dp(n){return n*(.5-Math.random())}function Up(n){n!==void 0&&(Jc=n);let e=Jc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Np(n){return n*ns}function Fp(n){return n*Cr}function kp(n){return(n&n-1)===0&&n!==0}function Op(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zp(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),h=a((e-i)/2),p=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const eh={DEG2RAD:ns,RAD2DEG:Cr,generateUUID:wn,clamp:nt,euclideanModulo:dc,mapLinear:Ep,inverseLerp:wp,lerp:is,damp:Ap,pingpong:Rp,smoothstep:Cp,smootherstep:Pp,randInt:Ip,randFloat:Lp,randFloatSpread:Dp,seededRandom:Up,degToRad:Np,radToDeg:Fp,isPowerOfTwo:kp,ceilPowerOfTwo:Op,floorPowerOfTwo:Bp,setQuaternionFromProperEuler:zp,normalize:ft,denormalize:Sn};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ti{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const h=s[a+0],p=s[a+1],_=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(d!==x||l!==h||c!==p||u!==_){let m=1-o;const f=l*h+c*p+u*_+d*x,y=f>=0?1:-1,g=1-f*f;if(g>Number.EPSILON){const M=Math.sqrt(g),E=Math.atan2(M,f*y);m=Math.sin(m*E)/M,o=Math.sin(o*E)/M}const v=o*y;if(l=l*m+h*v,c=c*m+p*v,u=u*m+_*v,d=d*m+x*v,m===1-o){const M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],h=s[a+1],p=s[a+2],_=s[a+3];return e[t]=o*_+u*d+l*p-c*h,e[t+1]=l*_+u*h+c*d-o*p,e[t+2]=c*_+u*p+o*h-l*d,e[t+3]=u*_-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),h=l(i/2),p=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d-h*p*_;break;case"YXZ":this._x=h*u*d+c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d+h*p*_;break;case"ZXY":this._x=h*u*d-c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d-h*p*_;break;case"ZYX":this._x=h*u*d-c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d+h*p*_;break;case"YZX":this._x=h*u*d+c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d-h*p*_;break;case"XZY":this._x=h*u*d-c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d+h*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,i=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Za=new X,Qc=new Ti;class Je{constructor(e,t,i,r,s,a,o,l,c){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],_=i[8],x=r[0],m=r[3],f=r[6],y=r[1],g=r[4],v=r[7],M=r[2],E=r[5],w=r[8];return s[0]=a*x+o*y+l*M,s[3]=a*m+o*g+l*E,s[6]=a*f+o*v+l*w,s[1]=c*x+u*y+d*M,s[4]=c*m+u*g+d*E,s[7]=c*f+u*v+d*w,s[2]=h*x+p*y+_*M,s[5]=h*m+p*g+_*E,s[8]=h*f+p*v+_*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,p=c*s-a*l,_=t*d+i*h+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ja=new Je;function th(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ts(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hp(){const n=Ts("canvas");return n.style.display="block",n}const eu={};function Es(n){n in eu||(eu[n]=!0,console.warn(n))}function Gp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const tu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){const n={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_t&&(r.r=ei(r.r),r.g=ei(r.g),r.b=ei(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===pi?wa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$t]:{primaries:e,whitePoint:i,transfer:wa,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),n}const ot=Vp();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Yi;class Wp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yi===void 0&&(Yi=Ts("canvas")),Yi.width=e.width,Yi.height=e.height;const r=Yi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Yi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ts("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ei(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ei(t[i]/255)*255):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xp=0;class hc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Qa(r[a].image)):s.push(Qa(r[a]))}else s=Qa(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Qa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qp=0;const eo=new X;class Pt extends Fr{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,i=gi,r=gi,s=ln,a=$n,o=mn,l=Fn,c=Pt.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=wn(),this.name="",this.source=new hc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(eo).x}get height(){return this.source.getSize(eo).y}get depth(){return this.source.getSize(eo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Vd;Pt.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,i=0,r=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],_=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,v=(p+1)/2,M=(f+1)/2,E=(u+h)/4,w=(d+x)/4,A=(_+m)/4;return g>v&&g>M?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=E/i,s=w/i):v>M?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=E/r,s=A/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=A/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-_)*(m-_)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kp extends Fr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Pt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new hc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends Kp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class nh extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jp extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ni{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(s,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ns.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ns.copy(i.boundingBox)),Ns.applyMatrix4(e.matrixWorld),this.union(Ns)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Fs.subVectors(this.max,Gr),$i.subVectors(e.a,Gr),Zi.subVectors(e.b,Gr),Ji.subVectors(e.c,Gr),ii.subVectors(Zi,$i),ri.subVectors(Ji,Zi),Ai.subVectors($i,Ji);let t=[0,-ii.z,ii.y,0,-ri.z,ri.y,0,-Ai.z,Ai.y,ii.z,0,-ii.x,ri.z,0,-ri.x,Ai.z,0,-Ai.x,-ii.y,ii.x,0,-ri.y,ri.x,0,-Ai.y,Ai.x,0];return!to(t,$i,Zi,Ji,Fs)||(t=[1,0,0,0,1,0,0,0,1],!to(t,$i,Zi,Ji,Fs))?!1:(ks.crossVectors(ii,ri),t=[ks.x,ks.y,ks.z],to(t,$i,Zi,Ji,Fs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zn=[new X,new X,new X,new X,new X,new X,new X,new X],vn=new X,Ns=new ni,$i=new X,Zi=new X,Ji=new X,ii=new X,ri=new X,Ai=new X,Gr=new X,Fs=new X,ks=new X,Ri=new X;function to(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ri.fromArray(n,s);const o=r.x*Math.abs(Ri.x)+r.y*Math.abs(Ri.y)+r.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),u=i.dot(Ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Yp=new ni,Vr=new X,no=new X;class kn{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Yp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);const t=Vr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Vr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(no)),this.expandByPoint(Vr.copy(e.center).sub(no))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Hn=new X,io=new X,Os=new X,si=new X,ro=new X,Bs=new X,so=new X;class za{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){io.copy(e).add(t).multiplyScalar(.5),Os.copy(t).sub(e).normalize(),si.copy(this.origin).sub(io);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Os),o=si.dot(this.direction),l=-si.dot(Os),c=si.lengthSq(),u=Math.abs(1-a*a);let d,h,p,_;if(u>0)if(d=a*l-o,h=a*o-l,_=s*u,d>=0)if(h>=-_)if(h<=_){const x=1/u;d*=x,h*=x,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(io).addScaledVector(Os,h),p}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);const i=Hn.dot(this.direction),r=Hn.dot(Hn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,i,r,s){ro.subVectors(t,e),Bs.subVectors(i,e),so.crossVectors(ro,Bs);let a=this.direction.dot(so),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,e);const l=o*this.direction.dot(Bs.crossVectors(si,Bs));if(l<0)return null;const c=o*this.direction.dot(ro.cross(si));if(c<0||l+c>a)return null;const u=-o*si.dot(so);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class et{constructor(e,t,i,r,s,a,o,l,c,u,d,h,p,_,x,m){et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,d,h,p,_,x,m)}set(e,t,i,r,s,a,o,l,c,u,d,h,p,_,x,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=_,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new et().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Qi.setFromMatrixColumn(e,0).length(),s=1/Qi.setFromMatrixColumn(e,1).length(),a=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,p=a*d,_=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,p=l*d,_=c*u,x=c*d;t[0]=h+x*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,p=l*d,_=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,p=a*d,_=o*u,x=o*d;t[0]=l*u,t[4]=_*c-p,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=_*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+_,t[10]=h-x*d}else if(e.order==="XZY"){const h=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=p*d-_,t[2]=_*d-p,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($p,e,Zp)}lookAt(e,t,i){const r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ai.crossVectors(i,rn),ai.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ai.crossVectors(i,rn)),ai.normalize(),zs.crossVectors(rn,ai),r[0]=ai.x,r[4]=zs.x,r[8]=rn.x,r[1]=ai.y,r[5]=zs.y,r[9]=rn.y,r[2]=ai.z,r[6]=zs.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],_=i[2],x=i[6],m=i[10],f=i[14],y=i[3],g=i[7],v=i[11],M=i[15],E=r[0],w=r[4],A=r[8],S=r[12],b=r[1],L=r[5],k=r[9],U=r[13],V=r[2],B=r[6],H=r[10],J=r[14],$=r[3],Q=r[7],ce=r[11],be=r[15];return s[0]=a*E+o*b+l*V+c*$,s[4]=a*w+o*L+l*B+c*Q,s[8]=a*A+o*k+l*H+c*ce,s[12]=a*S+o*U+l*J+c*be,s[1]=u*E+d*b+h*V+p*$,s[5]=u*w+d*L+h*B+p*Q,s[9]=u*A+d*k+h*H+p*ce,s[13]=u*S+d*U+h*J+p*be,s[2]=_*E+x*b+m*V+f*$,s[6]=_*w+x*L+m*B+f*Q,s[10]=_*A+x*k+m*H+f*ce,s[14]=_*S+x*U+m*J+f*be,s[3]=y*E+g*b+v*V+M*$,s[7]=y*w+g*L+v*B+M*Q,s[11]=y*A+g*k+v*H+M*ce,s[15]=y*S+g*U+v*J+M*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],_=e[3],x=e[7],m=e[11],f=e[15];return _*(+s*l*d-r*c*d-s*o*h+i*c*h+r*o*p-i*l*p)+x*(+t*l*p-t*c*h+s*a*h-r*a*p+r*c*u-s*l*u)+m*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*u-i*c*u)+f*(-r*o*u-t*l*d+t*o*h+r*a*d-i*a*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],_=e[12],x=e[13],m=e[14],f=e[15],y=d*m*c-x*h*c+x*l*p-o*m*p-d*l*f+o*h*f,g=_*h*c-u*m*c-_*l*p+a*m*p+u*l*f-a*h*f,v=u*x*c-_*d*c+_*o*p-a*x*p-u*o*f+a*d*f,M=_*d*l-u*x*l-_*o*h+a*x*h+u*o*m-a*d*m,E=t*y+i*g+r*v+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=y*w,e[1]=(x*h*s-d*m*s-x*r*p+i*m*p+d*r*f-i*h*f)*w,e[2]=(o*m*s-x*l*s+x*r*c-i*m*c-o*r*f+i*l*f)*w,e[3]=(d*l*s-o*h*s-d*r*c+i*h*c+o*r*p-i*l*p)*w,e[4]=g*w,e[5]=(u*m*s-_*h*s+_*r*p-t*m*p-u*r*f+t*h*f)*w,e[6]=(_*l*s-a*m*s-_*r*c+t*m*c+a*r*f-t*l*f)*w,e[7]=(a*h*s-u*l*s+u*r*c-t*h*c-a*r*p+t*l*p)*w,e[8]=v*w,e[9]=(_*d*s-u*x*s-_*i*p+t*x*p+u*i*f-t*d*f)*w,e[10]=(a*x*s-_*o*s+_*i*c-t*x*c-a*i*f+t*o*f)*w,e[11]=(u*o*s-a*d*s-u*i*c+t*d*c+a*i*p-t*o*p)*w,e[12]=M*w,e[13]=(u*x*r-_*d*r+_*i*h-t*x*h-u*i*m+t*d*m)*w,e[14]=(_*o*r-a*x*r-_*i*l+t*x*l+a*i*m-t*o*m)*w,e[15]=(a*d*r-u*o*r+u*i*l-t*d*l-a*i*h+t*o*h)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,p=s*u,_=s*d,x=a*u,m=a*d,f=o*d,y=l*c,g=l*u,v=l*d,M=i.x,E=i.y,w=i.z;return r[0]=(1-(x+f))*M,r[1]=(p+v)*M,r[2]=(_-g)*M,r[3]=0,r[4]=(p-v)*E,r[5]=(1-(h+f))*E,r[6]=(m+y)*E,r[7]=0,r[8]=(_+g)*w,r[9]=(m-y)*w,r[10]=(1-(h+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Qi.set(r[0],r[1],r[2]).length();const a=Qi.set(r[4],r[5],r[6]).length(),o=Qi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],yn.copy(this);const c=1/s,u=1/a,d=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,t.setFromRotationMatrix(yn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Un,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let _,x;if(l)_=s/(a-s),x=a*s/(a-s);else if(o===Un)_=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Aa)_=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Un,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let _,x;if(l)_=1/(a-s),x=a/(a-s);else if(o===Un)_=-2/(a-s),x=-(a+s)/(a-s);else if(o===Aa)_=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Qi=new X,yn=new et,$p=new X(0,0,0),Zp=new X(1,1,1),ai=new X,zs=new X,rn=new X,iu=new et,ru=new Ti;class xn{constructor(e=0,t=0,i=0,r=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ru.setFromEuler(this),this.setFromQuaternion(ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class ih{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jp=0;const su=new X,er=new Ti,Gn=new et,Hs=new X,Wr=new X,Qp=new X,em=new Ti,au=new X(1,0,0),ou=new X(0,1,0),lu=new X(0,0,1),cu={type:"added"},tm={type:"removed"},tr={type:"childadded",child:null},ao={type:"childremoved",child:null};class yt extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new X,t=new xn,i=new Ti,r=new X(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new et},normalMatrix:{value:new Je}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(au,e)}rotateY(e){return this.rotateOnAxis(ou,e)}rotateZ(e){return this.rotateOnAxis(lu,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(au,e)}translateY(e){return this.translateOnAxis(ou,e)}translateZ(e){return this.translateOnAxis(lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hs.copy(e):Hs.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Wr,Hs,this.up):Gn.lookAt(Hs,Wr,this.up),this.quaternion.setFromRotationMatrix(Gn),r&&(Gn.extractRotation(r.matrixWorld),er.setFromRotationMatrix(Gn),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cu),tr.child=e,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tm),ao.child=e,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cu),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}yt.DEFAULT_UP=new X(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new X,Vn=new X,oo=new X,Wn=new X,nr=new X,ir=new X,uu=new X,lo=new X,co=new X,uo=new X,ho=new ut,fo=new ut,po=new ut;class Tn{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Mn.subVectors(e,t),r.cross(Mn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Mn.subVectors(r,t),Vn.subVectors(i,t),oo.subVectors(e,t);const a=Mn.dot(Mn),o=Mn.dot(Vn),l=Mn.dot(oo),c=Vn.dot(Vn),u=Vn.dot(oo),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(c*l-o*u)*h,_=(a*u-o*l)*h;return s.set(1-p-_,_,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return ho.setScalar(0),fo.setScalar(0),po.setScalar(0),ho.fromBufferAttribute(e,t),fo.fromBufferAttribute(e,i),po.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ho,s.x),a.addScaledVector(fo,s.y),a.addScaledVector(po,s.z),a}static isFrontFacing(e,t,i,r){return Mn.subVectors(i,t),Vn.subVectors(e,t),Mn.cross(Vn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Mn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Tn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;nr.subVectors(r,i),ir.subVectors(s,i),lo.subVectors(e,i);const l=nr.dot(lo),c=ir.dot(lo);if(l<=0&&c<=0)return t.copy(i);co.subVectors(e,r);const u=nr.dot(co),d=ir.dot(co);if(u>=0&&d<=u)return t.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(nr,a);uo.subVectors(e,s);const p=nr.dot(uo),_=ir.dot(uo);if(_>=0&&p<=_)return t.copy(s);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(ir,o);const m=u*_-p*d;if(m<=0&&d-u>=0&&p-_>=0)return uu.subVectors(s,r),o=(d-u)/(d-u+(p-_)),t.copy(r).addScaledVector(uu,o);const f=1/(m+x+h);return a=x*f,o=h*f,t.copy(i).addScaledVector(nr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function mo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class He{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=dc(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=mo(a,s,e+1/3),this.g=mo(a,s,e),this.b=mo(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const i=rh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ot.workingToColorSpace(Ht.copy(this),e),Math.round(nt(Ht.r*255,0,255))*65536+Math.round(nt(Ht.g*255,0,255))*256+Math.round(nt(Ht.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Ht.copy(this),t);const i=Ht.r,r=Ht.g,s=Ht.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Ct){ot.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,r=Ht.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Gs);const i=is(oi.h,Gs.h,t),r=is(oi.s,Gs.s,t),s=is(oi.l,Gs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new He;He.NAMES=rh;let nm=0;class _n extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=xr,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=tl,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(i.blending=this.blending),this.side!==ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==el&&(i.blendSrc=this.blendSrc),this.blendDst!==tl&&(i.blendDst=this.blendDst),this.blendEquation!==Oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$c&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Nn extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new X,Vs=new Ze;let im=0;class It{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vs.fromBufferAttribute(this,t),Vs.applyMatrix3(e),this.setXY(t,Vs.x,Vs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Sn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zl&&(e.usage=this.usage),e}}class rm extends It{constructor(e,t,i){super(new Uint8Array(e),t,i)}}class sh extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ah extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}}let sm=0;const dn=new et,go=new yt,rr=new X,sn=new ni,Xr=new ni,Ut=new X;class Zt extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?ah:sh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,i){return dn.makeTranslation(e,t,i),this.applyMatrix4(dn),this}scale(e,t,i){return dn.makeScale(e,t,i),this.applyMatrix4(dn),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(sn.min,Xr.min),sn.expandByPoint(Ut),Ut.addVectors(sn.max,Xr.max),sn.expandByPoint(Ut)):(sn.expandByPoint(Xr.min),sn.expandByPoint(Xr.max))}sn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ut));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ut.fromBufferAttribute(o,c),l&&(rr.fromBufferAttribute(e,c),Ut.add(rr)),r=Math.max(r,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new X,l[A]=new X;const c=new X,u=new X,d=new X,h=new Ze,p=new Ze,_=new Ze,x=new X,m=new X;function f(A,S,b){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,b),h.fromBufferAttribute(s,A),p.fromBufferAttribute(s,S),_.fromBufferAttribute(s,b),u.sub(c),d.sub(c),p.sub(h),_.sub(h);const L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(L),o[A].add(x),o[S].add(x),o[b].add(x),l[A].add(m),l[S].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,S=y.length;A<S;++A){const b=y[A],L=b.start,k=b.count;for(let U=L,V=L+k;U<V;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const g=new X,v=new X,M=new X,E=new X;function w(A){M.fromBufferAttribute(r,A),E.copy(M);const S=o[A];g.copy(S),g.sub(M.multiplyScalar(M.dot(S))).normalize(),v.crossVectors(E,S);const L=v.dot(l[A])<0?-1:1;a.setXYZW(A,g.x,g.y,g.z,L)}for(let A=0,S=y.length;A<S;++A){const b=y[A],L=b.start,k=b.count;for(let U=L,V=L+k;U<V;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new X,s=new X,a=new X,o=new X,l=new X,c=new X,u=new X,d=new X;if(e)for(let h=0,p=e.count;h<p;h+=3){const _=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let p=0,_=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let f=0;f<u;f++)h[_++]=c[p++]}return new It(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Zt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const du=new et,Ci=new za,Ws=new kn,hu=new X,Xs=new X,qs=new X,Ks=new X,_o=new X,js=new X,fu=new X,Ys=new X;class wt extends yt{constructor(e=new Zt,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){js.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(_o.fromBufferAttribute(d,e),a?js.addScaledVector(_o,u):js.addScaledVector(_o.sub(t),u))}t.add(js)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ws.copy(i.boundingSphere),Ws.applyMatrix4(s),Ci.copy(e.ray).recast(e.near),!(Ws.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Ws,hu)===null||Ci.origin.distanceToSquared(hu)>(e.far-e.near)**2))&&(du.copy(s).invert(),Ci.copy(e.ray).applyMatrix4(du),!(i.boundingBox!==null&&Ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const m=h[_],f=a[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,M=g;v<M;v+=3){const E=o.getX(v),w=o.getX(v+1),A=o.getX(v+2);r=$s(this,f,e,i,c,u,d,E,w,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=_,f=x;m<f;m+=3){const y=o.getX(m),g=o.getX(m+1),v=o.getX(m+2);r=$s(this,a,e,i,c,u,d,y,g,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const m=h[_],f=a[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,M=g;v<M;v+=3){const E=v,w=v+1,A=v+2;r=$s(this,f,e,i,c,u,d,E,w,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=_,f=x;m<f;m+=3){const y=m,g=m+1,v=m+2;r=$s(this,a,e,i,c,u,d,y,g,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function am(n,e,t,i,r,s,a,o){let l;if(e.side===en?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ti,o),l===null)return null;Ys.copy(o),Ys.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ys);return c<t.near||c>t.far?null:{distance:c,point:Ys.clone(),object:n}}function $s(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Xs),n.getVertexPosition(l,qs),n.getVertexPosition(c,Ks);const u=am(n,e,t,i,Xs,qs,Ks,fu);if(u){const d=new X;Tn.getBarycoord(fu,Xs,qs,Ks,d),r&&(u.uv=Tn.getInterpolatedAttribute(r,o,l,c,d,new Ze)),s&&(u.uv1=Tn.getInterpolatedAttribute(s,o,l,c,d,new Ze)),a&&(u.normal=Tn.getInterpolatedAttribute(a,o,l,c,d,new X),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new X,materialIndex:0};Tn.getNormal(Xs,qs,Ks,h.normal),u.face=h,u.barycoord=d}return u}class Cs extends Zt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,p=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(d,2));function _(x,m,f,y,g,v,M,E,w,A,S){const b=v/w,L=M/A,k=v/2,U=M/2,V=E/2,B=w+1,H=A+1;let J=0,$=0;const Q=new X;for(let ce=0;ce<H;ce++){const be=ce*L-U;for(let F=0;F<B;F++){const me=F*b-k;Q[x]=me*y,Q[m]=be*g,Q[f]=V,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[f]=E>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(F/w),d.push(1-ce/A),J+=1}}for(let ce=0;ce<A;ce++)for(let be=0;be<w;be++){const F=h+be+B*ce,me=h+be+B*(ce+1),ae=h+(be+1)+B*(ce+1),_e=h+(be+1)+B*ce;l.push(F,me,_e),l.push(me,ae,_e),$+=6}o.addGroup(p,$,S),p+=$,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Kt(n){const e={};for(let t=0;t<n.length;t++){const i=Pr(n[t]);for(const r in i)e[r]=i[r]}return e}function om(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function oh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const lm={clone:Pr,merge:Kt};var cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class lh extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new X,pu=new Ze,mu=new Ze;class Qt extends lh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ns*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const sr=-90,ar=1;class dm extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Qt(sr,ar,e,t);r.layers=this.layers,this.add(r);const s=new Qt(sr,ar,e,t);s.layers=this.layers,this.add(s);const a=new Qt(sr,ar,e,t);a.layers=this.layers,this.add(a);const o=new Qt(sr,ar,e,t);o.layers=this.layers,this.add(o);const l=new Qt(sr,ar,e,t);l.layers=this.layers,this.add(l);const c=new Qt(sr,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Un)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class ch extends Pt{constructor(e=[],t=wr,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hm extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ch(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cs(5,5,5),s=new Si({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:yi});s.uniforms.tEquirect.value=t;const a=new wt(r,s),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=ln),new dm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Zn extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fm={type:"move"};class xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class uh extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zl,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qt=new X;class fc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Sn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Sn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const gu=new X,_u=new ut,xu=new ut,mm=new X,vu=new et,Zs=new X,vo=new kn,yu=new et,yo=new za;class gm extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qc,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zs),this.boundingBox.expandByPoint(Zs)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zs),this.boundingSphere.expandByPoint(Zs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(r),e.ray.intersectsSphere(vo)!==!1&&(yu.copy(r).invert(),yo.copy(e.ray).applyMatrix4(yu),!(this.boundingBox!==null&&yo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;_u.fromBufferAttribute(r.attributes.skinIndex,e),xu.fromBufferAttribute(r.attributes.skinWeight,e),gu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=xu.getComponent(s);if(a!==0){const o=_u.getComponent(s);vu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(mm.copy(gu).applyMatrix4(vu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class dh extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class hh extends Pt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=jt,u=jt,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Mu=new et,_m=new et;class pc{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new et;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:_m;Mu.multiplyMatrices(o,t[s]),Mu.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new pc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new hh(t,e,e,mn,En);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new dh),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const a=t[r];e.bones.push(a.uuid);const o=i[r];e.boneInverses.push(o.toArray())}return e}}class Ra extends It{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const or=new et,bu=new et,Js=[],Su=new ni,xm=new et,qr=new wt,Kr=new kn;class fh extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ra(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,xm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),Su.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(Su)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),Kr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),e.ray.intersectsSphere(Kr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,or),bu.multiplyMatrices(i,or),qr.matrixWorld=bu,qr.raycast(e,Js);for(let a=0,o=Js.length;a<o;a++){const l=Js[a];l.instanceId=s,l.object=this,t.push(l)}Js.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(r*this.count),r,this.count,oc,En));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mo=new X,vm=new X,ym=new Je;class Fi{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Mo.subVectors(i,t).cross(vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Mo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ym.getNormalMatrix(e),r=this.coplanarPoint(Mo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new kn,Mm=new Ze(.5,.5),Qs=new X;class mc{constructor(e=new Fi,t=new Fi,i=new Fi,r=new Fi,s=new Fi,a=new Fi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Un,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],p=s[7],_=s[8],x=s[9],m=s[10],f=s[11],y=s[12],g=s[13],v=s[14],M=s[15];if(r[0].setComponents(c-a,p-u,f-_,M-y).normalize(),r[1].setComponents(c+a,p+u,f+_,M+y).normalize(),r[2].setComponents(c+o,p+d,f+x,M+g).normalize(),r[3].setComponents(c-o,p-d,f-x,M-g).normalize(),i)r[4].setComponents(l,h,m,v).normalize(),r[5].setComponents(c-l,p-h,f-m,M-v).normalize();else if(r[4].setComponents(c-l,p-h,f-m,M-v).normalize(),t===Un)r[5].setComponents(c+l,p+h,f+m,M+v).normalize();else if(t===Aa)r[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);const t=Mm.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Qs.x=r.normal.x>0?e.max.x:e.min.x,Qs.y=r.normal.y>0?e.max.y:e.min.y,Qs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ph extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ca=new X,Pa=new X,Tu=new et,jr=new za,ea=new kn,bo=new X,Eu=new X;class gc extends yt{constructor(e=new Zt,t=new ph){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ca.fromBufferAttribute(t,r-1),Pa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ca.distanceTo(Pa);e.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(r),ea.radius+=s,e.ray.intersectsSphere(ea)===!1)return;Tu.copy(r).invert(),jr.copy(e.ray).applyMatrix4(Tu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let x=p,m=_-1;x<m;x+=c){const f=u.getX(x),y=u.getX(x+1),g=ta(this,e,jr,l,f,y,x);g&&t.push(g)}if(this.isLineLoop){const x=u.getX(_-1),m=u.getX(p),f=ta(this,e,jr,l,x,m,_-1);f&&t.push(f)}}else{const p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=p,m=_-1;x<m;x+=c){const f=ta(this,e,jr,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){const x=ta(this,e,jr,l,_-1,p,_-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ta(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Ca.fromBufferAttribute(o,r),Pa.fromBufferAttribute(o,s),t.distanceSqToSegment(Ca,Pa,bo,Eu)>i)return;bo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(bo);if(!(c<e.near||c>e.far))return{distance:c,point:Eu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const wu=new X,Au=new X;class bm extends gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)wu.fromBufferAttribute(t,r),Au.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+wu.distanceTo(Au);e.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sm extends gc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class mh extends _n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ru=new et,Hl=new za,na=new kn,ia=new X;class Tm extends yt{constructor(e=new Zt,t=new mh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(r),na.radius+=s,e.ray.intersectsSphere(na)===!1)return;Ru.copy(r).invert(),Hl.copy(e.ray).applyMatrix4(Ru);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=h,x=p;_<x;_++){const m=c.getX(_);ia.fromBufferAttribute(d,m),Cu(ia,m,l,r,e,t,this)}}else{const h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=h,x=p;_<x;_++)ia.fromBufferAttribute(d,_),Cu(ia,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Cu(n,e,t,i,r,s,a){const o=Hl.distanceSqToPoint(n);if(o<t){const l=new X;Hl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Pu extends Pt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gh extends Pt{constructor(e,t,i=qi,r,s,a,o=jt,l=jt,c,u=ys,d=1){if(u!==ys&&u!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class _h extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _c extends Zt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],p=[];let _=0;const x=[],m=i/2;let f=0;y(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new kt(d,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(p,2));function y(){const v=new X,M=new X;let E=0;const w=(t-e)/i;for(let A=0;A<=s;A++){const S=[],b=A/s,L=b*(t-e)+e;for(let k=0;k<=r;k++){const U=k/r,V=U*l+o,B=Math.sin(V),H=Math.cos(V);M.x=L*B,M.y=-b*i+m,M.z=L*H,d.push(M.x,M.y,M.z),v.set(B,w,H).normalize(),h.push(v.x,v.y,v.z),p.push(U,1-b),S.push(_++)}x.push(S)}for(let A=0;A<r;A++)for(let S=0;S<s;S++){const b=x[S][A],L=x[S+1][A],k=x[S+1][A+1],U=x[S][A+1];(e>0||S!==0)&&(u.push(b,L,U),E+=3),(t>0||S!==s-1)&&(u.push(L,k,U),E+=3)}c.addGroup(f,E,0),f+=E}function g(v){const M=_,E=new Ze,w=new X;let A=0;const S=v===!0?e:t,b=v===!0?1:-1;for(let k=1;k<=r;k++)d.push(0,m*b,0),h.push(0,b,0),p.push(.5,.5),_++;const L=_;for(let k=0;k<=r;k++){const V=k/r*l+o,B=Math.cos(V),H=Math.sin(V);w.x=S*H,w.y=m*b,w.z=S*B,d.push(w.x,w.y,w.z),h.push(0,b,0),E.x=B*.5+.5,E.y=H*.5*b+.5,p.push(E.x,E.y),_++}for(let k=0;k<r;k++){const U=M+k,V=L+k;v===!0?u.push(V,V+1,U):u.push(V+1,V,U),A+=3}c.addGroup(f,A,v===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xc extends _c{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new xc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vc extends Zt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(s.slice(),3)),this.setAttribute("uv",new kt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const g=new X,v=new X,M=new X;for(let E=0;E<t.length;E+=3)p(t[E+0],g),p(t[E+1],v),p(t[E+2],M),l(g,v,M,y)}function l(y,g,v,M){const E=M+1,w=[];for(let A=0;A<=E;A++){w[A]=[];const S=y.clone().lerp(v,A/E),b=g.clone().lerp(v,A/E),L=E-A;for(let k=0;k<=L;k++)k===0&&A===E?w[A][k]=S:w[A][k]=S.clone().lerp(b,k/L)}for(let A=0;A<E;A++)for(let S=0;S<2*(E-A)-1;S++){const b=Math.floor(S/2);S%2===0?(h(w[A][b+1]),h(w[A+1][b]),h(w[A][b])):(h(w[A][b+1]),h(w[A+1][b+1]),h(w[A+1][b]))}}function c(y){const g=new X;for(let v=0;v<s.length;v+=3)g.x=s[v+0],g.y=s[v+1],g.z=s[v+2],g.normalize().multiplyScalar(y),s[v+0]=g.x,s[v+1]=g.y,s[v+2]=g.z}function u(){const y=new X;for(let g=0;g<s.length;g+=3){y.x=s[g+0],y.y=s[g+1],y.z=s[g+2];const v=m(y)/2/Math.PI+.5,M=f(y)/Math.PI+.5;a.push(v,1-M)}_(),d()}function d(){for(let y=0;y<a.length;y+=6){const g=a[y+0],v=a[y+2],M=a[y+4],E=Math.max(g,v,M),w=Math.min(g,v,M);E>.9&&w<.1&&(g<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),M<.2&&(a[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function p(y,g){const v=y*3;g.x=e[v+0],g.y=e[v+1],g.z=e[v+2]}function _(){const y=new X,g=new X,v=new X,M=new X,E=new Ze,w=new Ze,A=new Ze;for(let S=0,b=0;S<s.length;S+=9,b+=6){y.set(s[S+0],s[S+1],s[S+2]),g.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),E.set(a[b+0],a[b+1]),w.set(a[b+2],a[b+3]),A.set(a[b+4],a[b+5]),M.copy(y).add(g).add(v).divideScalar(3);const L=m(M);x(E,b+0,y,L),x(w,b+2,g,L),x(A,b+4,v,L)}}function x(y,g,v,M){M<0&&y.x===1&&(a[g]=y.x-1),v.x===0&&v.z===0&&(a[g]=M/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.vertices,e.indices,e.radius,e.details)}}class yc extends vc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yc(e.radius,e.detail)}}class _i extends Zt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=t/l,p=[],_=[],x=[],m=[];for(let f=0;f<u;f++){const y=f*h-a;for(let g=0;g<c;g++){const v=g*d-s;_.push(v,-y,0),x.push(0,0,1),m.push(g/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const g=y+c*f,v=y+c*(f+1),M=y+1+c*(f+1),E=y+1+c*f;p.push(g,v,E),p.push(v,M,E)}this.setIndex(p),this.setAttribute("position",new kt(_,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mc extends Zt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/r,p=new X,_=new Ze;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){const f=s+m/i*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,u.push(_.x,_.y)}d+=h}for(let x=0;x<r;x++){const m=x*(i+1);for(let f=0;f<i;f++){const y=f+m,g=y,v=y+i+1,M=y+i+2,E=y+1;o.push(g,v,E),o.push(v,M,E)}}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bc extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class On extends bc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Em extends _n{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Iu extends _n{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wm extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Am extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ra(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Rm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Cm(n){function e(r,s){return n[r]-n[s]}const t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Lu(n,e,t){const i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){const o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=n[o+l]}return r}function xh(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}class Ps{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Pm extends Ps{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(e,t,i){const r=this.parameterPositions;let s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case jc:s=e,o=2*t-i;break;case Yc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:a=e,l=2*i-t;break;case Yc:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,_=(i-t)/(r-t),x=_*_,m=x*_,f=-h*m+2*h*x-h*_,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*_+1,g=(-1-p)*m+(1.5+p)*x+.5*_,v=p*m-p*x;for(let M=0;M!==o;++M)s[M]=f*a[u+M]+y*a[c+M]+g*a[l+M]+v*a[d+M];return s}}class Im extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}}class Lm extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class An{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Im(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bs:t=this.InterpolantFactoryMethodDiscrete;break;case Ss:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){const i=this.times,r=i.length;let s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Rm(r))for(let o=0,l=r.length;o!==l;++o){const c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===$a,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{const d=o*i,h=d-i,p=d+i;for(let _=0;_!==i;++_){const x=t[d+_];if(x!==t[h+_]||x!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*i,h=a*i;for(let p=0;p!==i;++p)t[h+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ss;class kr extends An{constructor(e,t,i){super(e,t,i)}}kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=bs;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;class vh extends An{constructor(e,t,i,r){super(e,t,i,r)}}vh.prototype.ValueTypeName="color";class Ir extends An{constructor(e,t,i,r){super(e,t,i,r)}}Ir.prototype.ValueTypeName="number";class Dm extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Ti.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Lr extends An{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Dm(this.times,this.values,this.getValueSize(),e)}}Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;class Or extends An{constructor(e,t,i){super(e,t,i)}}Or.prototype.ValueTypeName="string";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=bs;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;class Dr extends An{constructor(e,t,i,r){super(e,t,i,r)}}Dr.prototype.ValueTypeName="vector";class Um{constructor(e="",t=-1,i=[],r=fp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Fm(i[a]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(An.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const u=Cm(l);l=Lu(l,1,u),c=Lu(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Ir(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(s);if(u&&u.length>1){const d=u[1];let h=r[d];h||(r[d]=h=[]),h.push(c)}}const a=[];for(const o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(d,h,p,_,x){if(p.length!==0){const m=[],f=[];xh(p,m,f,_),m.length!==0&&x.push(new d(h,m,f))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const p={};let _;for(_=0;_<h.length;_++)if(h[_].morphTargets)for(let x=0;x<h[_].morphTargets.length;x++)p[h[_].morphTargets[x]]=-1;for(const x in p){const m=[],f=[];for(let y=0;y!==h[_].morphTargets.length;++y){const g=h[_];m.push(g.time),f.push(g.morphTarget===x?1:0)}r.push(new Ir(".morphTargetInfluence["+x+"]",m,f))}l=p.length*a}else{const p=".bones["+t[d].name+"]";i(Dr,p+".position",h,"pos",r),i(Lr,p+".quaternion",h,"rot",r),i(Dr,p+".scale",h,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,r=e.length;i!==r;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Nm(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ir;case"vector":case"vector2":case"vector3":case"vector4":return Dr;case"color":return vh;case"quaternion":return Lr;case"bool":case"boolean":return kr;case"string":return Or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Fm(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Nm(n.type);if(n.times===void 0){const t=[],i=[];xh(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const Jn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class km{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Om=new km;class Br{constructor(e){this.manager=e!==void 0?e:Om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Br.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xn={};class Bm extends Error{constructor(e,t){super(e),this.response=t}}class yh extends Br{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Jn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Xn[e]!==void 0){Xn[e].push({onLoad:t,onProgress:i,onError:r});return}Xn[e]=[],Xn[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Xn[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,_=p!==0;let x=0;const m=new ReadableStream({start(f){y();function y(){d.read().then(({done:g,value:v})=>{if(g)f.close();else{x+=v.byteLength;const M=new ProgressEvent("progress",{lengthComputable:_,loaded:x,total:p});for(let E=0,w=u.length;E<w;E++){const A=u[E];A.onProgress&&A.onProgress(M)}f.enqueue(v),y()}},g=>{f.error(g)})}}});return new Response(m)}else throw new Bm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(_=>p.decode(_))}}}).then(c=>{Jn.add(`file:${e}`,c);const u=Xn[e];delete Xn[e];for(let d=0,h=u.length;d<h;d++){const p=u[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=Xn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Xn[e];for(let d=0,h=u.length;d<h;d++){const p=u[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const lr=new WeakMap;class zm extends Br{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Jn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=lr.get(a);d===void 0&&(d=[],lr.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=Ts("img");function l(){u(),t&&t(this);const d=lr.get(this)||[];for(let h=0;h<d.length;h++){const p=d[h];p.onLoad&&p.onLoad(this)}lr.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),Jn.remove(`image:${e}`);const h=lr.get(this)||[];for(let p=0;p<h.length;p++){const _=h[p];_.onError&&_.onError(d)}lr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Jn.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Hm extends Br{constructor(e){super(e)}load(e,t,i,r){const s=new Pt,a=new zm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Ha extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Mh extends Ha{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const So=new et,Du=new X,Uu=new X;class Sc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mc,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Du.setFromMatrixPosition(e.matrixWorld),t.position.copy(Du),Uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uu),t.updateMatrixWorld(),So.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(So,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(So)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Gm extends Sc{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Cr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Vm extends Ha{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Gm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Nu=new et,Yr=new X,To=new X;class Wm extends Sc{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Yr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Yr),To.copy(i.position),To.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(To),i.updateMatrixWorld(),r.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Nu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu,i.coordinateSystem,i.reversedDepth)}}class Xm extends Ha{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Wm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Is extends lh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qm extends Sc{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ia extends Ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new qm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Eo=new WeakMap;class Km extends Br{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Jn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(Eo.has(a)===!0)r&&r(Eo.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Jn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Eo.set(l,c),Jn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Jn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class jm extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Tc="\\[\\]\\.:\\/",Ym=new RegExp("["+Tc+"]","g"),Ec="[^"+Tc+"]",$m="[^"+Tc.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",Ec),Jm=/(WCOD+)?/.source.replace("WCOD",$m),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),tg=new RegExp("^"+Zm+Jm+Qm+eg+"$"),ng=["material","materials","bones","map"];class ig{constructor(e,t,i){const r=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class pt{constructor(e,t,i){this.path=t,this.parsedPath=i||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new pt.Composite(e,t,i):new pt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(e){const t=tg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);ng.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[r];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=ig;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Fu(n,e,t,i){const r=rg(i);switch(t){case Yd:return n*e;case oc:return n*e/r.components*r.byteLength;case lc:return n*e/r.components*r.byteLength;case Zd:return n*e*2/r.components*r.byteLength;case cc:return n*e*2/r.components*r.byteLength;case $d:return n*e*3/r.components*r.byteLength;case mn:return n*e*4/r.components*r.byteLength;case uc:return n*e*4/r.components*r.byteLength;case ha:case fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:case pl:return Math.max(n,16)*Math.max(e,8)/4;case dl:case fl:return Math.max(n,8)*Math.max(e,8)/2;case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ll:case Dl:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nl:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kl:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rg(n){switch(n){case Fn:case Xd:return{byteLength:1,components:1};case xs:case qd:case Rs:return{byteLength:2,components:1};case sc:case ac:return{byteLength:2,components:4};case qi:case rc:case En:return{byteLength:4,components:1};case Kd:case jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ic}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ic);function bh(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function sg(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,_)=>p.start-_.start);let h=0;for(let p=1;p<d.length;p++){const _=d[h],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,_=d.length;p<_;p++){const x=d[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Pg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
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
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,r0=`struct PhysicalMaterial {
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
}`,s0=`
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const s_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,h_=`#if DEPTH_PACKING == 3200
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
}`,f_=`#define DISTANCE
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
}`,p_=`#define DISTANCE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,b_=`#define LAMBERT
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
}`,S_=`#define MATCAP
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
}`,T_=`#define MATCAP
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
}`,E_=`#define NORMAL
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
}`,w_=`#define NORMAL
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
}`,A_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,I_=`#define TOON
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
}`,L_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,F_=`uniform vec3 color;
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
}`,k_=`uniform float rotation;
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
}`,O_=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:ag,alphahash_pars_fragment:og,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:ug,alphatest_pars_fragment:dg,aomap_fragment:hg,aomap_pars_fragment:fg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:_g,bsdfs:xg,iridescence_fragment:vg,bumpmap_pars_fragment:yg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Tg,color_fragment:Eg,color_pars_fragment:wg,color_pars_vertex:Ag,color_vertex:Rg,common:Cg,cube_uv_reflection_fragment:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Ug,emissivemap_pars_fragment:Ng,colorspace_fragment:Fg,colorspace_pars_fragment:kg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:Jg,envmap_vertex:Gg,fog_vertex:Vg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:jg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:$g,lights_pars_begin:Zg,lights_toon_fragment:Qg,lights_toon_pars_fragment:e0,lights_phong_fragment:t0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:r0,lights_fragment_begin:s0,lights_fragment_maps:a0,lights_fragment_end:o0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:d0,map_fragment:h0,map_pars_fragment:f0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:_0,morphinstance_vertex:x0,morphcolor_vertex:v0,morphnormal_vertex:y0,morphtarget_pars_vertex:M0,morphtarget_vertex:b0,normal_fragment_begin:S0,normal_fragment_maps:T0,normal_pars_fragment:E0,normal_pars_vertex:w0,normal_vertex:A0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:L0,opaque_fragment:D0,packing:U0,premultiplied_alpha_fragment:N0,project_vertex:F0,dithering_fragment:k0,dithering_pars_fragment:O0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:G0,shadowmap_vertex:V0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:q0,skinning_vertex:K0,skinnormal_vertex:j0,specularmap_fragment:Y0,specularmap_pars_fragment:$0,tonemapping_fragment:Z0,tonemapping_pars_fragment:J0,transmission_fragment:Q0,transmission_pars_fragment:e_,uv_pars_fragment:t_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:r_,background_vert:s_,background_frag:a_,backgroundCube_vert:o_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:u_,depth_vert:d_,depth_frag:h_,distanceRGBA_vert:f_,distanceRGBA_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:__,linedashed_frag:x_,meshbasic_vert:v_,meshbasic_frag:y_,meshlambert_vert:M_,meshlambert_frag:b_,meshmatcap_vert:S_,meshmatcap_frag:T_,meshnormal_vert:E_,meshnormal_frag:w_,meshphong_vert:A_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:I_,meshtoon_frag:L_,points_vert:D_,points_frag:U_,shadow_vert:N_,shadow_frag:F_,sprite_vert:k_,sprite_frag:O_},Ae={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ln={basic:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Kt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Kt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Kt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Kt([Ae.points,Ae.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Kt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Kt([Ae.common,Ae.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Kt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Kt([Ae.sprite,Ae.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Kt([Ae.common,Ae.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Kt([Ae.lights,Ae.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Ln.physical={uniforms:Kt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const sa={r:0,b:0,g:0},Ii=new xn,B_=new et;function z_(n,e,t,i,r,s,a){const o=new He(0);let l=s===!0?0:1,c,u,d=null,h=0,p=null;function _(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?t:e).get(v)),v}function x(g){let v=!1;const M=_(g);M===null?f(o,l):M&&M.isColor&&(f(M,1),v=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(g,v){const M=_(v);M&&(M.isCubeTexture||M.mapping===Oa)?(u===void 0&&(u=new wt(new Cs(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Pr(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ii.copy(v.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(B_.makeRotationFromEuler(Ii)),u.material.toneMapped=ot.getTransfer(M.colorSpace)!==_t,(d!==M||h!==M.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=M,h=M.version,p=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new wt(new _i(2,2),new Si({name:"BackgroundMaterial",uniforms:Pr(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ot.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,h=M.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function f(g,v){g.getRGB(sa,oh(n)),i.buffers.color.setClear(sa.r,sa.g,sa.b,v,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,v=1){o.set(g),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,f(o,l)},render:x,addToRenderList:m,dispose:y}}function H_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(b,L,k,U,V){let B=!1;const H=d(U,k,L);s!==H&&(s=H,c(s.object)),B=p(b,U,k,V),B&&_(b,U,k,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(b,L,k,U),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,L,k){const U=k.wireframe===!0;let V=i[b.id];V===void 0&&(V={},i[b.id]=V);let B=V[L.id];B===void 0&&(B={},V[L.id]=B);let H=B[U];return H===void 0&&(H=h(l()),B[U]=H),H}function h(b){const L=[],k=[],U=[];for(let V=0;V<t;V++)L[V]=0,k[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:U,object:b,attributes:{},index:null}}function p(b,L,k,U){const V=s.attributes,B=L.attributes;let H=0;const J=k.getAttributes();for(const $ in J)if(J[$].location>=0){const ce=V[$];let be=B[$];if(be===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(be=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(be=b.instanceColor)),ce===void 0||ce.attribute!==be||be&&ce.data!==be.data)return!0;H++}return s.attributesNum!==H||s.index!==U}function _(b,L,k,U){const V={},B=L.attributes;let H=0;const J=k.getAttributes();for(const $ in J)if(J[$].location>=0){let ce=B[$];ce===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor));const be={};be.attribute=ce,ce&&ce.data&&(be.data=ce.data),V[$]=be,H++}s.attributes=V,s.attributesNum=H,s.index=U}function x(){const b=s.newAttributes;for(let L=0,k=b.length;L<k;L++)b[L]=0}function m(b){f(b,0)}function f(b,L){const k=s.newAttributes,U=s.enabledAttributes,V=s.attributeDivisors;k[b]=1,U[b]===0&&(n.enableVertexAttribArray(b),U[b]=1),V[b]!==L&&(n.vertexAttribDivisor(b,L),V[b]=L)}function y(){const b=s.newAttributes,L=s.enabledAttributes;for(let k=0,U=L.length;k<U;k++)L[k]!==b[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function g(b,L,k,U,V,B,H){H===!0?n.vertexAttribIPointer(b,L,k,V,B):n.vertexAttribPointer(b,L,k,U,V,B)}function v(b,L,k,U){x();const V=U.attributes,B=k.getAttributes(),H=L.defaultAttributeValues;for(const J in B){const $=B[J];if($.location>=0){let Q=V[J];if(Q===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){const ce=Q.normalized,be=Q.itemSize,F=e.get(Q);if(F===void 0)continue;const me=F.buffer,ae=F.type,_e=F.bytesPerElement,P=ae===n.INT||ae===n.UNSIGNED_INT||Q.gpuType===rc;if(Q.isInterleavedBufferAttribute){const O=Q.data,N=O.stride,re=Q.offset;if(O.isInstancedInterleavedBuffer){for(let le=0;le<$.locationSize;le++)f($.location+le,O.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let le=0;le<$.locationSize;le++)m($.location+le);n.bindBuffer(n.ARRAY_BUFFER,me);for(let le=0;le<$.locationSize;le++)g($.location+le,be/$.locationSize,ae,ce,N*_e,(re+be/$.locationSize*le)*_e,P)}else{if(Q.isInstancedBufferAttribute){for(let O=0;O<$.locationSize;O++)f($.location+O,Q.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let O=0;O<$.locationSize;O++)m($.location+O);n.bindBuffer(n.ARRAY_BUFFER,me);for(let O=0;O<$.locationSize;O++)g($.location+O,be/$.locationSize,ae,ce,be*_e,be/$.locationSize*O*_e,P)}}else if(H!==void 0){const ce=H[J];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv($.location,ce);break;case 3:n.vertexAttrib3fv($.location,ce);break;case 4:n.vertexAttrib4fv($.location,ce);break;default:n.vertexAttrib1fv($.location,ce)}}}}y()}function M(){A();for(const b in i){const L=i[b];for(const k in L){const U=L[k];for(const V in U)u(U[V].object),delete U[V];delete L[k]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;const L=i[b.id];for(const k in L){const U=L[k];for(const V in U)u(U[V].object),delete U[V];delete L[k]}delete i[b.id]}function w(b){for(const L in i){const k=i[L];if(k[b.id]===void 0)continue;const U=k[b.id];for(const V in U)u(U[V].object),delete U[V];delete k[b.id]}}function A(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function G_(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];t.update(p,i,1)}function l(c,u,d,h){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],u[_],h[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let _=0;for(let x=0;x<d;x++)_+=u[x]*h[x];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function V_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==mn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const A=w===Rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Fn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==En&&!A)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=_>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:M,maxSamples:E}}function W_(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Fi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const _=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{const y=s?0:i,g=y*4;let v=f.clippingState||null;l.value=v,v=u(_,h,g,p);for(let M=0;M!==g;++M)v[M]=t[M];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,_){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,_!==!0||m===null){const f=p+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let g=0,v=p;g!==x;++g,v+=4)a.copy(d[g]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function X_(n){let e=new WeakMap;function t(a,o){return o===cl?a.mapping=wr:o===ul&&(a.mapping=Ar),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===cl||o===ul)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new hm(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const pr=4,ku=[.125,.215,.35,.446,.526,.582],Bi=20,wo=new Is,Ou=new He;let Ao=null,Ro=0,Co=0,Po=!1;const ki=(1+Math.sqrt(5))/2,cr=1/ki,Bu=[new X(-ki,cr,0),new X(ki,cr,0),new X(-cr,0,ki),new X(cr,0,ki),new X(0,ki,-cr),new X(0,ki,cr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],q_=new X;class zu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=q_}=s;Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ao,Ro,Co),this._renderer.xr.enabled=Po,e.scissorTest=!1,aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Rs,format:mn,colorSpace:$t,depthBuffer:!1},r=Hu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K_(s)),this._blurMaterial=j_(s,e,t)}return r}_compileMaterial(e){const t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,wo)}_sceneToCubeUV(e,t,i,r,s){const l=new Qt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Ou),d.toneMapping=Mi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const x=new Nn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new wt(new Cs,x);let f=!1;const y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,f=!0):(x.color.copy(Ou),f=!0);for(let g=0;g<6;g++){const v=g%3;v===0?(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[g],s.y,s.z)):v===1?(l.up.set(0,0,c[g]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[g],s.z)):(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[g]));const M=this._cubeSize;aa(r,v*M,g>2?M:0,M,M),d.setRenderTarget(r),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===wr||e.mapping===Ar;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new wt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;aa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,wo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Bu[(r-s-1)%Bu.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new wt(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),x=s/_,m=isFinite(s)?1+Math.floor(u*x):Bi;m>Bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);const f=[];let y=0;for(let w=0;w<Bi;++w){const A=w/x,S=Math.exp(-A*A/2);f.push(S),w===0?y+=S:w<m&&(y+=2*S)}for(let w=0;w<f.length;w++)f[w]=f[w]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:g}=this;h.dTheta.value=_,h.mipInt.value=g-i;const v=this._sizeLods[r],M=3*v*(r>g-pr?r-g+pr:0),E=4*(this._cubeSize-v);aa(t,M,E,3*v,2*v),l.setRenderTarget(t),l.render(d,wo)}}function K_(n){const e=[],t=[],i=[];let r=n;const s=n-pr+1+ku.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-pr?l=ku[a-n+pr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,x=3,m=2,f=1,y=new Float32Array(x*_*p),g=new Float32Array(m*_*p),v=new Float32Array(f*_*p);for(let E=0;E<p;E++){const w=E%3*2/3-1,A=E>2?0:-1,S=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];y.set(S,x*_*E),g.set(h,m*_*E);const b=[E,E,E,E,E,E];v.set(b,f*_*E)}const M=new Zt;M.setAttribute("position",new It(y,x)),M.setAttribute("uv",new It(g,m)),M.setAttribute("faceIndex",new It(v,f)),e.push(M),r>pr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Hu(n,e,t){const i=new bi(n,e,t);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function aa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function j_(n,e,t){const i=new Float32Array(Bi),r=new X(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Gu(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Vu(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function Y_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===cl||l===ul,u=l===wr||l===Ar;if(c||u){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new zu(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new zu(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function $_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Es("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Z_(n,e,t,i){const r={},s=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(d){const h=[],p=d.index,_=d.attributes.position;let x=0;if(p!==null){const y=p.array;x=p.version;for(let g=0,v=y.length;g<v;g+=3){const M=y[g+0],E=y[g+1],w=y[g+2];h.push(M,E,E,w,w,M)}}else if(_!==void 0){const y=_.array;x=_.version;for(let g=0,v=y.length/3-1;g<v;g+=3){const M=g+0,E=g+1,w=g+2;h.push(M,E,E,w,w,M)}}else return;const m=new(th(h)?ah:sh)(h,1);m.version=x;const f=s.get(d);f&&e.remove(f),s.set(d,m)}function u(d){const h=s.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function J_(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,p){n.drawElements(i,p,s,h*a),t.update(p,i,1)}function c(h,p,_){_!==0&&(n.drawElementsInstanced(i,p,s,h*a,_),t.update(p,i,_))}function u(h,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,_);let m=0;for(let f=0;f<_;f++)m+=p[f];t.update(m,i,1)}function d(h,p,_,x){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,x,0,_);let f=0;for(let y=0;y<_;y++)f+=p[y]*x[y];t.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Q_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ex(n,e,t){const i=new WeakMap,r=new ut;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let b=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var p=b;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],g=o.morphAttributes.color||[];let v=0;_===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let M=o.attributes.position.count*v,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*E*4*d),A=new nh(w,M,E,d);A.type=En,A.needsUpdate=!0;const S=v*4;for(let L=0;L<d;L++){const k=f[L],U=y[L],V=g[L],B=M*E*4*L;for(let H=0;H<k.count;H++){const J=H*S;_===!0&&(r.fromBufferAttribute(k,H),w[B+J+0]=r.x,w[B+J+1]=r.y,w[B+J+2]=r.z,w[B+J+3]=0),x===!0&&(r.fromBufferAttribute(U,H),w[B+J+4]=r.x,w[B+J+5]=r.y,w[B+J+6]=r.z,w[B+J+7]=0),m===!0&&(r.fromBufferAttribute(V,H),w[B+J+8]=r.x,w[B+J+9]=r.y,w[B+J+10]=r.z,w[B+J+11]=V.itemSize===4?r.w:1)}}h={count:d,texture:A,size:new Ze(M,E)},i.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function tx(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Sh=new Pt,Wu=new gh(1,1),Th=new nh,Eh=new jp,wh=new ch,Xu=[],qu=[],Ku=new Float32Array(16),ju=new Float32Array(9),Yu=new Float32Array(4);function zr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Xu[r];if(s===void 0&&(s=new Float32Array(r),Xu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ga(n,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ix(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function ax(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;Yu.set(i),n.uniformMatrix2fv(this.addr,!1,Yu),Dt(t,i)}}function ox(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;ju.set(i),n.uniformMatrix3fv(this.addr,!1,ju),Dt(t,i)}}function lx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;Ku.set(i),n.uniformMatrix4fv(this.addr,!1,Ku),Dt(t,i)}}function cx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ux(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function hx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function fx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function mx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function _x(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Wu.compareFunction=Qd,s=Wu):s=Sh,t.setTexture2D(e||s,r)}function xx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Eh,r)}function vx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||wh,r)}function yx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Th,r)}function Mx(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return rx;case 35666:return sx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return hx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}function bx(n,e){n.uniform1fv(this.addr,e)}function Sx(n,e){const t=zr(e,this.size,2);n.uniform2fv(this.addr,t)}function Tx(n,e){const t=zr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ex(n,e){const t=zr(e,this.size,4);n.uniform4fv(this.addr,t)}function wx(n,e){const t=zr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ax(n,e){const t=zr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rx(n,e){const t=zr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cx(n,e){n.uniform1iv(this.addr,e)}function Px(n,e){n.uniform2iv(this.addr,e)}function Ix(n,e){n.uniform3iv(this.addr,e)}function Lx(n,e){n.uniform4iv(this.addr,e)}function Dx(n,e){n.uniform1uiv(this.addr,e)}function Ux(n,e){n.uniform2uiv(this.addr,e)}function Nx(n,e){n.uniform3uiv(this.addr,e)}function Fx(n,e){n.uniform4uiv(this.addr,e)}function kx(n,e,t){const i=this.cache,r=e.length,s=Ga(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Sh,s[a])}function Ox(n,e,t){const i=this.cache,r=e.length,s=Ga(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Eh,s[a])}function Bx(n,e,t){const i=this.cache,r=e.length,s=Ga(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||wh,s[a])}function zx(n,e,t){const i=this.cache,r=e.length,s=Ga(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Th,s[a])}function Hx(n){switch(n){case 5126:return bx;case 35664:return Sx;case 35665:return Tx;case 35666:return Ex;case 35674:return wx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Ux;case 36295:return Nx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}class Gx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}}class Vx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}}class Wx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Io=/(\w+)(\])?(\[|\.)?/g;function $u(n,e){n.seq.push(e),n.map[e.id]=e}function Xx(n,e,t){const i=n.name,r=i.length;for(Io.lastIndex=0;;){const s=Io.exec(i),a=Io.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){$u(t,c===void 0?new Gx(o,n,e):new Vx(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Wx(o),$u(t,d)),t=d}}}class ga{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Xx(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Zu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const qx=37297;let Kx=0;function jx(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ju=new Je;function Yx(n){ot._getMatrix(Ju,ot.workingColorSpace,n);const e=`mat3( ${Ju.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case wa:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+jx(n.getShaderSource(e),o)}else return s}function $x(n,e){const t=Yx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zx(n,e){let t;switch(e){case sp:t="Linear";break;case ap:t="Reinhard";break;case op:t="Cineon";break;case lp:t="ACESFilmic";break;case up:t="AgX";break;case dp:t="Neutral";break;case cp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oa=new X;function Jx(){ot.getLuminanceCoefficients(oa);const n=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ts).join(`
`)}function ev(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ts(n){return n!==""}function ed(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function td(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(n){return n.replace(nv,rv)}const iv=new Map;function rv(n,e){let t=Qe[e];if(t===void 0){const i=iv.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gl(t)}const sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(n){return n.replace(sv,av)}function av(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function id(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ov(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function lv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case wr:case Ar:e="ENVMAP_TYPE_CUBE";break;case Oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ar&&(e="ENVMAP_MODE_REFRACTION"),e}function uv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ka:e="ENVMAP_BLENDING_MULTIPLY";break;case ip:e="ENVMAP_BLENDING_MIX";break;case rp:e="ENVMAP_BLENDING_ADD";break}return e}function dv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function hv(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=ov(t),c=lv(t),u=cv(t),d=uv(t),h=dv(t),p=Qx(t),_=ev(s),x=r.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ts).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ts).join(`
`),f.length>0&&(f+=`
`)):(m=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),f=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,$x("linearToOutputTexel",t.outputColorSpace),Jx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ts).join(`
`)),a=Gl(a),a=ed(a,t),a=td(a,t),o=Gl(o),o=ed(o,t),o=td(o,t),a=nd(a),o=nd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const g=y+m+a,v=y+f+o,M=Zu(r,r.VERTEX_SHADER,g),E=Zu(r,r.FRAGMENT_SHADER,v);r.attachShader(x,M),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(L){if(n.debug.checkShaderErrors){const k=r.getProgramInfoLog(x)||"",U=r.getShaderInfoLog(M)||"",V=r.getShaderInfoLog(E)||"",B=k.trim(),H=U.trim(),J=V.trim();let $=!0,Q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,M,E);else{const ce=Qu(r,M,"vertex"),be=Qu(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+ce+`
`+be)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||J==="")&&(Q=!1);Q&&(L.diagnostics={runnable:$,programLog:B,vertexShader:{log:H,prefix:m},fragmentShader:{log:J,prefix:f}})}r.deleteShader(M),r.deleteShader(E),A=new ga(r,x),S=tv(r,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,qx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}let fv=0;class pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new mv(e),t.set(e,i)),i}}class mv{constructor(e){this.id=fv++,this.code=e,this.usedTimes=0}}function gv(n,e,t,i,r,s,a){const o=new ih,l=new pv,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,L,k,U){const V=k.fog,B=U.geometry,H=S.isMeshStandardMaterial?k.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),$=J&&J.mapping===Oa?J.image.height:null,Q=_[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ce=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,be=ce!==void 0?ce.length:0;let F=0;B.morphAttributes.position!==void 0&&(F=1),B.morphAttributes.normal!==void 0&&(F=2),B.morphAttributes.color!==void 0&&(F=3);let me,ae,_e,P;if(Q){const lt=Ln[Q];me=lt.vertexShader,ae=lt.fragmentShader}else me=S.vertexShader,ae=S.fragmentShader,l.update(S),_e=l.getVertexShaderID(S),P=l.getFragmentShaderID(S);const O=n.getRenderTarget(),N=n.state.buffers.depth.getReversed(),re=U.isInstancedMesh===!0,le=U.isBatchedMesh===!0,ye=!!S.map,he=!!S.matcap,D=!!J,xe=!!S.aoMap,Pe=!!S.lightMap,Le=!!S.bumpMap,fe=!!S.normalMap,I=!!S.displacementMap,q=!!S.emissiveMap,Z=!!S.metalnessMap,De=!!S.roughnessMap,ge=S.anisotropy>0,C=S.clearcoat>0,T=S.dispersion>0,z=S.iridescence>0,te=S.sheen>0,se=S.transmission>0,ee=ge&&!!S.anisotropyMap,Te=C&&!!S.clearcoatMap,Me=C&&!!S.clearcoatNormalMap,Re=C&&!!S.clearcoatRoughnessMap,Ie=z&&!!S.iridescenceMap,de=z&&!!S.iridescenceThicknessMap,Ee=te&&!!S.sheenColorMap,Ge=te&&!!S.sheenRoughnessMap,Oe=!!S.specularMap,we=!!S.specularColorMap,Ye=!!S.specularIntensityMap,G=se&&!!S.transmissionMap,W=se&&!!S.thicknessMap,ue=!!S.gradientMap,ve=!!S.alphaMap,pe=S.alphaTest>0,oe=!!S.alphaHash,Fe=!!S.extensions;let We=Mi;S.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(We=n.toneMapping);const ht={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:me,fragmentShader:ae,defines:S.defines,customVertexShaderID:_e,customFragmentShaderID:P,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:le,batchingColor:le&&U._colorsTexture!==null,instancing:re,instancingColor:re&&U.instanceColor!==null,instancingMorph:re&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:$t,alphaToCoverage:!!S.alphaToCoverage,map:ye,matcap:he,envMap:D,envMapMode:D&&J.mapping,envMapCubeUVHeight:$,aoMap:xe,lightMap:Pe,bumpMap:Le,normalMap:fe,displacementMap:h&&I,emissiveMap:q,normalMapObjectSpace:fe&&S.normalMapType===_p,normalMapTangentSpace:fe&&S.normalMapType===Ba,metalnessMap:Z,roughnessMap:De,anisotropy:ge,anisotropyMap:ee,clearcoat:C,clearcoatMap:Te,clearcoatNormalMap:Me,clearcoatRoughnessMap:Re,dispersion:T,iridescence:z,iridescenceMap:Ie,iridescenceThicknessMap:de,sheen:te,sheenColorMap:Ee,sheenRoughnessMap:Ge,specularMap:Oe,specularColorMap:we,specularIntensityMap:Ye,transmission:se,transmissionMap:G,thicknessMap:W,gradientMap:ue,opaque:S.transparent===!1&&S.blending===xr&&S.alphaToCoverage===!1,alphaMap:ve,alphaTest:pe,alphaHash:oe,combine:S.combine,mapUv:ye&&x(S.map.channel),aoMapUv:xe&&x(S.aoMap.channel),lightMapUv:Pe&&x(S.lightMap.channel),bumpMapUv:Le&&x(S.bumpMap.channel),normalMapUv:fe&&x(S.normalMap.channel),displacementMapUv:I&&x(S.displacementMap.channel),emissiveMapUv:q&&x(S.emissiveMap.channel),metalnessMapUv:Z&&x(S.metalnessMap.channel),roughnessMapUv:De&&x(S.roughnessMap.channel),anisotropyMapUv:ee&&x(S.anisotropyMap.channel),clearcoatMapUv:Te&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Me&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(S.sheenRoughnessMap.channel),specularMapUv:Oe&&x(S.specularMap.channel),specularColorMapUv:we&&x(S.specularColorMap.channel),specularIntensityMapUv:Ye&&x(S.specularIntensityMap.channel),transmissionMapUv:G&&x(S.transmissionMap.channel),thicknessMapUv:W&&x(S.thicknessMap.channel),alphaMapUv:ve&&x(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(fe||ge),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(ye||ve),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:F,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:ye&&S.map.isVideoTexture===!0&&ot.getTransfer(S.map.colorSpace)===_t,decodeVideoTextureEmissive:q&&S.emissiveMap.isVideoTexture===!0&&ot.getTransfer(S.emissiveMap.colorSpace)===_t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Dn,flipSided:S.side===en,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Fe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&S.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function f(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(y(b,S),g(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function g(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const b=_[S.type];let L;if(b){const k=Ln[b];L=lm.clone(k.uniforms)}else L=S.uniforms;return L}function M(S,b){let L;for(let k=0,U=u.length;k<U;k++){const V=u[k];if(V.cacheKey===b){L=V,++L.usedTimes;break}}return L===void 0&&(L=new hv(n,b,S,s),u.push(L)),L}function E(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function w(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:M,releaseProgram:E,releaseShaderCache:w,programs:u,dispose:A}}function _v(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function xv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function rd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,h,p,_,x,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:_,renderOrder:d.renderOrder,z:x,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=_,f.renderOrder=d.renderOrder,f.z=x,f.group=m),e++,f}function o(d,h,p,_,x,m){const f=a(d,h,p,_,x,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(d,h,p,_,x,m){const f=a(d,h,p,_,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||xv),i.length>1&&i.sort(h||rd),r.length>1&&r.sort(h||rd)}function u(){for(let d=e,h=n.length;d<h;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function vv(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new sd,n.set(i,[a])):r>=s.length?(a=new sd,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function yv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new He};break;case"SpotLight":t={position:new X,direction:new X,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Mv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let bv=0;function Sv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Tv(n){const e=new yv,t=Mv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);const r=new X,s=new et,a=new et;function o(c){let u=0,d=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,_=0,x=0,m=0,f=0,y=0,g=0,v=0,M=0,E=0,w=0;c.sort(Sv);for(let S=0,b=c.length;S<b;S++){const L=c[S],k=L.color,U=L.intensity,V=L.distance,B=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=k.r*U,d+=k.g*U,h+=k.b*U;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],U);w++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,$=t.get(L);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=L.shadow.matrix,y++}i.directional[p]=H,p++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(k).multiplyScalar(U),H.distance=V,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[x]=H;const J=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,J.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[x]=J.matrix,L.castShadow){const $=t.get(L);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,i.spotShadow[x]=$,i.spotShadowMap[x]=B,v++}x++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(k).multiplyScalar(U),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=H,m++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const J=L.shadow,$=t.get(L);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,$.shadowCameraNear=J.camera.near,$.shadowCameraFar=J.camera.far,i.pointShadow[_]=$,i.pointShadowMap[_]=B,i.pointShadowMatrix[_]=L.shadow.matrix,g++}i.point[_]=H,_++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(U),H.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[f]=H,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const A=i.hash;(A.directionalLength!==p||A.pointLength!==_||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==y||A.numPointShadows!==g||A.numSpotShadows!==v||A.numSpotMaps!==M||A.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=v+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,A.directionalLength=p,A.pointLength=_,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=y,A.numPointShadows=g,A.numSpotShadows=v,A.numSpotMaps=M,A.numLightProbes=w,i.version=bv++)}function l(c,u){let d=0,h=0,p=0,_=0,x=0;const m=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const g=c[f];if(g.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(g.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(g.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(g.width*.5,0,0),v.halfHeight.set(0,g.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(g.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function ad(n){const e=new Tv(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Ev(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new ad(n),e.set(r,[o])):s>=a.length?(o=new ad(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`;function Rv(n,e,t){let i=new mc;const r=new Ze,s=new Ze,a=new ut,o=new wm({depthPacking:gp}),l=new Am,c={},u=t.maxTextureSize,d={[ti]:en,[en]:ti,[Dn]:Dn},h=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:wv,fragmentShader:Av}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new Zt;_.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new wt(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hd;let f=this.type;this.render=function(E,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(yi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const U=f!==qn&&this.type===qn,V=f===qn&&this.type!==qn;for(let B=0,H=E.length;B<H;B++){const J=E[B],$=J.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);const Q=$.getFrameExtents();if(r.multiply(Q),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,$.mapSize.y=s.y)),$.map===null||U===!0||V===!0){const be=this.type!==qn?{minFilter:jt,magFilter:jt}:{};$.map!==null&&$.map.dispose(),$.map=new bi(r.x,r.y,be),$.map.texture.name=J.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const ce=$.getViewportCount();for(let be=0;be<ce;be++){const F=$.getViewport(be);a.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),k.viewport(a),$.updateMatrices(J,be),i=$.getFrustum(),v(w,A,$.camera,J,this.type)}$.isPointLightShadow!==!0&&this.type===qn&&y($,A),$.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,L)};function y(E,w){const A=e.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new bi(r.x,r.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,A,h,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,A,p,x,null)}function g(E,w,A,S){let b=null;const L=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)b=L;else if(b=A.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const k=b.uuid,U=w.uuid;let V=c[k];V===void 0&&(V={},c[k]=V);let B=V[U];B===void 0&&(B=b.clone(),V[U]=B,w.addEventListener("dispose",M)),b=B}if(b.visible=w.visible,b.wireframe=w.wireframe,S===qn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:d[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=n.properties.get(b);k.light=A}return b}function v(E,w,A,S,b){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===qn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const U=e.update(E),V=E.material;if(Array.isArray(V)){const B=U.groups;for(let H=0,J=B.length;H<J;H++){const $=B[H],Q=V[$.materialIndex];if(Q&&Q.visible){const ce=g(E,Q,S,b);E.onBeforeShadow(n,E,w,A,U,ce,$),n.renderBufferDirect(A,null,U,ce,E,$),E.onAfterShadow(n,E,w,A,U,ce,$)}}}else if(V.visible){const B=g(E,V,S,b);E.onBeforeShadow(n,E,w,A,U,B,null),n.renderBufferDirect(A,null,U,B,E,null),E.onAfterShadow(n,E,w,A,U,B,null)}}const k=E.children;for(let U=0,V=k.length;U<V;U++)v(k[U],w,A,S,b)}function M(E){E.target.removeEventListener("dispose",M);for(const A in c){const S=c[A],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Cv={[nl]:il,[rl]:ol,[sl]:ll,[Er]:al,[il]:nl,[ol]:rl,[ll]:sl,[al]:Er};function Pv(n,e){function t(){let G=!1;const W=new ut;let ue=null;const ve=new ut(0,0,0,0);return{setMask:function(pe){ue!==pe&&!G&&(n.colorMask(pe,pe,pe,pe),ue=pe)},setLocked:function(pe){G=pe},setClear:function(pe,oe,Fe,We,ht){ht===!0&&(pe*=We,oe*=We,Fe*=We),W.set(pe,oe,Fe,We),ve.equals(W)===!1&&(n.clearColor(pe,oe,Fe,We),ve.copy(W))},reset:function(){G=!1,ue=null,ve.set(-1,0,0,0)}}}function i(){let G=!1,W=!1,ue=null,ve=null,pe=null;return{setReversed:function(oe){if(W!==oe){const Fe=e.get("EXT_clip_control");oe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),W=oe;const We=pe;pe=null,this.setClear(We)}},getReversed:function(){return W},setTest:function(oe){oe?O(n.DEPTH_TEST):N(n.DEPTH_TEST)},setMask:function(oe){ue!==oe&&!G&&(n.depthMask(oe),ue=oe)},setFunc:function(oe){if(W&&(oe=Cv[oe]),ve!==oe){switch(oe){case nl:n.depthFunc(n.NEVER);break;case il:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case sl:n.depthFunc(n.EQUAL);break;case al:n.depthFunc(n.GEQUAL);break;case ol:n.depthFunc(n.GREATER);break;case ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=oe}},setLocked:function(oe){G=oe},setClear:function(oe){pe!==oe&&(W&&(oe=1-oe),n.clearDepth(oe),pe=oe)},reset:function(){G=!1,ue=null,ve=null,pe=null,W=!1}}}function r(){let G=!1,W=null,ue=null,ve=null,pe=null,oe=null,Fe=null,We=null,ht=null;return{setTest:function(lt){G||(lt?O(n.STENCIL_TEST):N(n.STENCIL_TEST))},setMask:function(lt){W!==lt&&!G&&(n.stencilMask(lt),W=lt)},setFunc:function(lt,Bn,Rn){(ue!==lt||ve!==Bn||pe!==Rn)&&(n.stencilFunc(lt,Bn,Rn),ue=lt,ve=Bn,pe=Rn)},setOp:function(lt,Bn,Rn){(oe!==lt||Fe!==Bn||We!==Rn)&&(n.stencilOp(lt,Bn,Rn),oe=lt,Fe=Bn,We=Rn)},setLocked:function(lt){G=lt},setClear:function(lt){ht!==lt&&(n.clearStencil(lt),ht=lt)},reset:function(){G=!1,W=null,ue=null,ve=null,pe=null,oe=null,Fe=null,We=null,ht=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,p=[],_=null,x=!1,m=null,f=null,y=null,g=null,v=null,M=null,E=null,w=new He(0,0,0),A=0,S=!1,b=null,L=null,k=null,U=null,V=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec($)[1]),H=J>=1):$.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=J>=2);let Q=null,ce={};const be=n.getParameter(n.SCISSOR_BOX),F=n.getParameter(n.VIEWPORT),me=new ut().fromArray(be),ae=new ut().fromArray(F);function _e(G,W,ue,ve){const pe=new Uint8Array(4),oe=n.createTexture();n.bindTexture(G,oe),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<ue;Fe++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(W,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(W+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return oe}const P={};P[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),P[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),P[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(n.DEPTH_TEST),a.setFunc(Er),Le(!1),fe(Gc),O(n.CULL_FACE),xe(yi);function O(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function N(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function re(G,W){return d[G]!==W?(n.bindFramebuffer(G,W),d[G]=W,G===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=W),G===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=W),!0):!1}function le(G,W){let ue=p,ve=!1;if(G){ue=h.get(W),ue===void 0&&(ue=[],h.set(W,ue));const pe=G.textures;if(ue.length!==pe.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Fe=pe.length;oe<Fe;oe++)ue[oe]=n.COLOR_ATTACHMENT0+oe;ue.length=pe.length,ve=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,ve=!0);ve&&n.drawBuffers(ue)}function ye(G){return _!==G?(n.useProgram(G),_=G,!0):!1}const he={[Oi]:n.FUNC_ADD,[zf]:n.FUNC_SUBTRACT,[Hf]:n.FUNC_REVERSE_SUBTRACT};he[Gf]=n.MIN,he[Vf]=n.MAX;const D={[Wf]:n.ZERO,[Xf]:n.ONE,[qf]:n.SRC_COLOR,[el]:n.SRC_ALPHA,[Jf]:n.SRC_ALPHA_SATURATE,[$f]:n.DST_COLOR,[jf]:n.DST_ALPHA,[Kf]:n.ONE_MINUS_SRC_COLOR,[tl]:n.ONE_MINUS_SRC_ALPHA,[Zf]:n.ONE_MINUS_DST_COLOR,[Yf]:n.ONE_MINUS_DST_ALPHA,[Qf]:n.CONSTANT_COLOR,[ep]:n.ONE_MINUS_CONSTANT_COLOR,[tp]:n.CONSTANT_ALPHA,[np]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(G,W,ue,ve,pe,oe,Fe,We,ht,lt){if(G===yi){x===!0&&(N(n.BLEND),x=!1);return}if(x===!1&&(O(n.BLEND),x=!0),G!==Bf){if(G!==m||lt!==S){if((f!==Oi||v!==Oi)&&(n.blendEquation(n.FUNC_ADD),f=Oi,v=Oi),lt)switch(G){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vc:n.blendFunc(n.ONE,n.ONE);break;case Wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,g=null,M=null,E=null,w.set(0,0,0),A=0,m=G,S=lt}return}pe=pe||W,oe=oe||ue,Fe=Fe||ve,(W!==f||pe!==v)&&(n.blendEquationSeparate(he[W],he[pe]),f=W,v=pe),(ue!==y||ve!==g||oe!==M||Fe!==E)&&(n.blendFuncSeparate(D[ue],D[ve],D[oe],D[Fe]),y=ue,g=ve,M=oe,E=Fe),(We.equals(w)===!1||ht!==A)&&(n.blendColor(We.r,We.g,We.b,ht),w.copy(We),A=ht),m=G,S=!1}function Pe(G,W){G.side===Dn?N(n.CULL_FACE):O(n.CULL_FACE);let ue=G.side===en;W&&(ue=!ue),Le(ue),G.blending===xr&&G.transparent===!1?xe(yi):xe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);const ve=G.stencilWrite;o.setTest(ve),ve&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),q(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?O(n.SAMPLE_ALPHA_TO_COVERAGE):N(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(G){b!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),b=G)}function fe(G){G!==kf?(O(n.CULL_FACE),G!==L&&(G===Gc?n.cullFace(n.BACK):G===Of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):N(n.CULL_FACE),L=G}function I(G){G!==k&&(H&&n.lineWidth(G),k=G)}function q(G,W,ue){G?(O(n.POLYGON_OFFSET_FILL),(U!==W||V!==ue)&&(n.polygonOffset(W,ue),U=W,V=ue)):N(n.POLYGON_OFFSET_FILL)}function Z(G){G?O(n.SCISSOR_TEST):N(n.SCISSOR_TEST)}function De(G){G===void 0&&(G=n.TEXTURE0+B-1),Q!==G&&(n.activeTexture(G),Q=G)}function ge(G,W,ue){ue===void 0&&(Q===null?ue=n.TEXTURE0+B-1:ue=Q);let ve=ce[ue];ve===void 0&&(ve={type:void 0,texture:void 0},ce[ue]=ve),(ve.type!==G||ve.texture!==W)&&(Q!==ue&&(n.activeTexture(ue),Q=ue),n.bindTexture(G,W||P[G]),ve.type=G,ve.texture=W)}function C(){const G=ce[Q];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(G){me.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),me.copy(G))}function Ge(G){ae.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ae.copy(G))}function Oe(G,W){let ue=c.get(W);ue===void 0&&(ue=new WeakMap,c.set(W,ue));let ve=ue.get(G);ve===void 0&&(ve=n.getUniformBlockIndex(W,G.name),ue.set(G,ve))}function we(G,W){const ve=c.get(W).get(G);l.get(W)!==ve&&(n.uniformBlockBinding(W,ve,G.__bindingPointIndex),l.set(W,ve))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,ce={},d={},h=new WeakMap,p=[],_=null,x=!1,m=null,f=null,y=null,g=null,v=null,M=null,E=null,w=new He(0,0,0),A=0,S=!1,b=null,L=null,k=null,U=null,V=null,me.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:O,disable:N,bindFramebuffer:re,drawBuffers:le,useProgram:ye,setBlending:xe,setMaterial:Pe,setFlipSided:Le,setCullFace:fe,setLineWidth:I,setPolygonOffset:q,setScissorTest:Z,activeTexture:De,bindTexture:ge,unbindTexture:C,compressedTexImage2D:T,compressedTexImage3D:z,texImage2D:Ie,texImage3D:de,updateUBOMapping:Oe,uniformBlockBinding:we,texStorage2D:Me,texStorage3D:Re,texSubImage2D:te,texSubImage3D:se,compressedTexSubImage2D:ee,compressedTexSubImage3D:Te,scissor:Ee,viewport:Ge,reset:Ye}}function Iv(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,T){return p?new OffscreenCanvas(C,T):Ts("canvas")}function x(C,T,z){let te=1;const se=ge(C);if((se.width>z||se.height>z)&&(te=z/Math.max(se.width,se.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ee=Math.floor(te*se.width),Te=Math.floor(te*se.height);d===void 0&&(d=_(ee,Te));const Me=T?_(ee,Te):d;return Me.width=ee,Me.height=Te,Me.getContext("2d").drawImage(C,0,0,ee,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+Te+")."),Me}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(C,T,z,te,se=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=T;if(T===n.RED&&(z===n.FLOAT&&(ee=n.R32F),z===n.HALF_FLOAT&&(ee=n.R16F),z===n.UNSIGNED_BYTE&&(ee=n.R8)),T===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.R8UI),z===n.UNSIGNED_SHORT&&(ee=n.R16UI),z===n.UNSIGNED_INT&&(ee=n.R32UI),z===n.BYTE&&(ee=n.R8I),z===n.SHORT&&(ee=n.R16I),z===n.INT&&(ee=n.R32I)),T===n.RG&&(z===n.FLOAT&&(ee=n.RG32F),z===n.HALF_FLOAT&&(ee=n.RG16F),z===n.UNSIGNED_BYTE&&(ee=n.RG8)),T===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RG8UI),z===n.UNSIGNED_SHORT&&(ee=n.RG16UI),z===n.UNSIGNED_INT&&(ee=n.RG32UI),z===n.BYTE&&(ee=n.RG8I),z===n.SHORT&&(ee=n.RG16I),z===n.INT&&(ee=n.RG32I)),T===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),z===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),z===n.UNSIGNED_INT&&(ee=n.RGB32UI),z===n.BYTE&&(ee=n.RGB8I),z===n.SHORT&&(ee=n.RGB16I),z===n.INT&&(ee=n.RGB32I)),T===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),z===n.UNSIGNED_INT&&(ee=n.RGBA32UI),z===n.BYTE&&(ee=n.RGBA8I),z===n.SHORT&&(ee=n.RGBA16I),z===n.INT&&(ee=n.RGBA32I)),T===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),T===n.RGBA){const Te=se?wa:ot.getTransfer(te);z===n.FLOAT&&(ee=n.RGBA32F),z===n.HALF_FLOAT&&(ee=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ee=Te===_t?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(C,T){let z;return C?T===null||T===qi||T===vs?z=n.DEPTH24_STENCIL8:T===En?z=n.DEPTH32F_STENCIL8:T===xs&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===vs?z=n.DEPTH_COMPONENT24:T===En?z=n.DEPTH_COMPONENT32F:T===xs&&(z=n.DEPTH_COMPONENT16),z}function M(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==jt&&C.minFilter!==ln?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function E(C){const T=C.target;T.removeEventListener("dispose",E),A(T),T.isVideoTexture&&u.delete(T)}function w(C){const T=C.target;T.removeEventListener("dispose",w),b(T)}function A(C){const T=i.get(C);if(T.__webglInit===void 0)return;const z=C.source,te=h.get(z);if(te){const se=te[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(C),Object.keys(te).length===0&&h.delete(z)}i.remove(C)}function S(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const z=C.source,te=h.get(z);delete te[T.__cacheKey],a.memory.textures--}function b(C){const T=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let se=0;se<T.__webglFramebuffer[te].length;se++)n.deleteFramebuffer(T.__webglFramebuffer[te][se]);else n.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)n.deleteFramebuffer(T.__webglFramebuffer[te]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const z=C.textures;for(let te=0,se=z.length;te<se;te++){const ee=i.get(z[te]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(z[te])}i.remove(C)}let L=0;function k(){L=0}function U(){const C=L;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),L+=1,C}function V(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function B(C,T){const z=i.get(C);if(C.isVideoTexture&&Z(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{P(z,C,T);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+T)}function H(C,T){const z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){P(z,C,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+T)}function J(C,T){const z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){P(z,C,T);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+T)}function $(C,T){const z=i.get(C);if(C.version>0&&z.__version!==C.version){O(z,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+T)}const Q={[Rr]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[Ea]:n.MIRRORED_REPEAT},ce={[jt]:n.NEAREST,[Wd]:n.NEAREST_MIPMAP_NEAREST,[es]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[da]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},be={[xp]:n.NEVER,[Tp]:n.ALWAYS,[vp]:n.LESS,[Qd]:n.LEQUAL,[yp]:n.EQUAL,[Sp]:n.GEQUAL,[Mp]:n.GREATER,[bp]:n.NOTEQUAL};function F(C,T){if(T.type===En&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ln||T.magFilter===da||T.magFilter===es||T.magFilter===$n||T.minFilter===ln||T.minFilter===da||T.minFilter===es||T.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Q[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Q[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Q[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ce[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ce[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==es&&T.minFilter!==$n||T.type===En&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function me(C,T){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",E));const te=T.source;let se=h.get(te);se===void 0&&(se={},h.set(te,se));const ee=V(T);if(ee!==C.__cacheKey){se[ee]===void 0&&(se[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),se[ee].usedTimes++;const Te=se[C.__cacheKey];Te!==void 0&&(se[C.__cacheKey].usedTimes--,Te.usedTimes===0&&S(T)),C.__cacheKey=ee,C.__webglTexture=se[ee].texture}return z}function ae(C,T,z){return Math.floor(Math.floor(C/z)/T)}function _e(C,T,z,te){const ee=C.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,z,te,T.data);else{ee.sort((de,Ee)=>de.start-Ee.start);let Te=0;for(let de=1;de<ee.length;de++){const Ee=ee[Te],Ge=ee[de],Oe=Ee.start+Ee.count,we=ae(Ge.start,T.width,4),Ye=ae(Ee.start,T.width,4);Ge.start<=Oe+1&&we===Ye&&ae(Ge.start+Ge.count-1,T.width,4)===we?Ee.count=Math.max(Ee.count,Ge.start+Ge.count-Ee.start):(++Te,ee[Te]=Ge)}ee.length=Te+1;const Me=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let de=0,Ee=ee.length;de<Ee;de++){const Ge=ee[de],Oe=Math.floor(Ge.start/4),we=Math.ceil(Ge.count/4),Ye=Oe%T.width,G=Math.floor(Oe/T.width),W=we,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,Ye,G,W,ue,z,te,T.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function P(C,T,z){let te=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=n.TEXTURE_3D);const se=me(C,T),ee=T.source;t.bindTexture(te,C.__webglTexture,n.TEXTURE0+z);const Te=i.get(ee);if(ee.version!==Te.__version||se===!0){t.activeTexture(n.TEXTURE0+z);const Me=ot.getPrimaries(ot.workingColorSpace),Re=T.colorSpace===pi?null:ot.getPrimaries(T.colorSpace),Ie=T.colorSpace===pi||Me===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let de=x(T.image,!1,r.maxTextureSize);de=De(T,de);const Ee=s.convert(T.format,T.colorSpace),Ge=s.convert(T.type);let Oe=g(T.internalFormat,Ee,Ge,T.colorSpace,T.isVideoTexture);F(te,T);let we;const Ye=T.mipmaps,G=T.isVideoTexture!==!0,W=Te.__version===void 0||se===!0,ue=ee.dataReady,ve=M(T,de);if(T.isDepthTexture)Oe=v(T.format===Ms,T.type),W&&(G?t.texStorage2D(n.TEXTURE_2D,1,Oe,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Oe,de.width,de.height,0,Ee,Ge,null));else if(T.isDataTexture)if(Ye.length>0){G&&W&&t.texStorage2D(n.TEXTURE_2D,ve,Oe,Ye[0].width,Ye[0].height);for(let pe=0,oe=Ye.length;pe<oe;pe++)we=Ye[pe],G?ue&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,we.width,we.height,Ee,Ge,we.data):t.texImage2D(n.TEXTURE_2D,pe,Oe,we.width,we.height,0,Ee,Ge,we.data);T.generateMipmaps=!1}else G?(W&&t.texStorage2D(n.TEXTURE_2D,ve,Oe,de.width,de.height),ue&&_e(T,de,Ee,Ge)):t.texImage2D(n.TEXTURE_2D,0,Oe,de.width,de.height,0,Ee,Ge,de.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&W&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Oe,Ye[0].width,Ye[0].height,de.depth);for(let pe=0,oe=Ye.length;pe<oe;pe++)if(we=Ye[pe],T.format!==mn)if(Ee!==null)if(G){if(ue)if(T.layerUpdates.size>0){const Fe=Fu(we.width,we.height,T.format,T.type);for(const We of T.layerUpdates){const ht=we.data.subarray(We*Fe/we.data.BYTES_PER_ELEMENT,(We+1)*Fe/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,We,we.width,we.height,1,Ee,ht)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,we.width,we.height,de.depth,Ee,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Oe,we.width,we.height,de.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,we.width,we.height,de.depth,Ee,Ge,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Oe,we.width,we.height,de.depth,0,Ee,Ge,we.data)}else{G&&W&&t.texStorage2D(n.TEXTURE_2D,ve,Oe,Ye[0].width,Ye[0].height);for(let pe=0,oe=Ye.length;pe<oe;pe++)we=Ye[pe],T.format!==mn?Ee!==null?G?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,we.width,we.height,Ee,we.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Oe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?ue&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,we.width,we.height,Ee,Ge,we.data):t.texImage2D(n.TEXTURE_2D,pe,Oe,we.width,we.height,0,Ee,Ge,we.data)}else if(T.isDataArrayTexture)if(G){if(W&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Oe,de.width,de.height,de.depth),ue)if(T.layerUpdates.size>0){const pe=Fu(de.width,de.height,T.format,T.type);for(const oe of T.layerUpdates){const Fe=de.data.subarray(oe*pe/de.data.BYTES_PER_ELEMENT,(oe+1)*pe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,de.width,de.height,1,Ee,Ge,Fe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ee,Ge,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,de.width,de.height,de.depth,0,Ee,Ge,de.data);else if(T.isData3DTexture)G?(W&&t.texStorage3D(n.TEXTURE_3D,ve,Oe,de.width,de.height,de.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ee,Ge,de.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,de.width,de.height,de.depth,0,Ee,Ge,de.data);else if(T.isFramebufferTexture){if(W)if(G)t.texStorage2D(n.TEXTURE_2D,ve,Oe,de.width,de.height);else{let pe=de.width,oe=de.height;for(let Fe=0;Fe<ve;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,Oe,pe,oe,0,Ee,Ge,null),pe>>=1,oe>>=1}}else if(Ye.length>0){if(G&&W){const pe=ge(Ye[0]);t.texStorage2D(n.TEXTURE_2D,ve,Oe,pe.width,pe.height)}for(let pe=0,oe=Ye.length;pe<oe;pe++)we=Ye[pe],G?ue&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ee,Ge,we):t.texImage2D(n.TEXTURE_2D,pe,Oe,Ee,Ge,we);T.generateMipmaps=!1}else if(G){if(W){const pe=ge(de);t.texStorage2D(n.TEXTURE_2D,ve,Oe,pe.width,pe.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ge,de)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Ee,Ge,de);m(T)&&f(te),Te.__version=ee.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function O(C,T,z){if(T.image.length!==6)return;const te=me(C,T),se=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);const ee=i.get(se);if(se.version!==ee.__version||te===!0){t.activeTexture(n.TEXTURE0+z);const Te=ot.getPrimaries(ot.workingColorSpace),Me=T.colorSpace===pi?null:ot.getPrimaries(T.colorSpace),Re=T.colorSpace===pi||Te===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Ie=T.isCompressedTexture||T.image[0].isCompressedTexture,de=T.image[0]&&T.image[0].isDataTexture,Ee=[];for(let oe=0;oe<6;oe++)!Ie&&!de?Ee[oe]=x(T.image[oe],!0,r.maxCubemapSize):Ee[oe]=de?T.image[oe].image:T.image[oe],Ee[oe]=De(T,Ee[oe]);const Ge=Ee[0],Oe=s.convert(T.format,T.colorSpace),we=s.convert(T.type),Ye=g(T.internalFormat,Oe,we,T.colorSpace),G=T.isVideoTexture!==!0,W=ee.__version===void 0||te===!0,ue=se.dataReady;let ve=M(T,Ge);F(n.TEXTURE_CUBE_MAP,T);let pe;if(Ie){G&&W&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Ye,Ge.width,Ge.height);for(let oe=0;oe<6;oe++){pe=Ee[oe].mipmaps;for(let Fe=0;Fe<pe.length;Fe++){const We=pe[Fe];T.format!==mn?Oe!==null?G?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,0,0,We.width,We.height,Oe,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,0,0,We.width,We.height,Oe,we,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,Ye,We.width,We.height,0,Oe,we,We.data)}}}else{if(pe=T.mipmaps,G&&W){pe.length>0&&ve++;const oe=ge(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Ye,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(de){G?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ee[oe].width,Ee[oe].height,Oe,we,Ee[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ye,Ee[oe].width,Ee[oe].height,0,Oe,we,Ee[oe].data);for(let Fe=0;Fe<pe.length;Fe++){const ht=pe[Fe].image[oe].image;G?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,0,0,ht.width,ht.height,Oe,we,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,Ye,ht.width,ht.height,0,Oe,we,ht.data)}}else{G?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Oe,we,Ee[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ye,Oe,we,Ee[oe]);for(let Fe=0;Fe<pe.length;Fe++){const We=pe[Fe];G?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,0,0,Oe,we,We.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,Ye,Oe,we,We.image[oe])}}}m(T)&&f(n.TEXTURE_CUBE_MAP),ee.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function N(C,T,z,te,se,ee){const Te=s.convert(z.format,z.colorSpace),Me=s.convert(z.type),Re=g(z.internalFormat,Te,Me,z.colorSpace),Ie=i.get(T),de=i.get(z);if(de.__renderTarget=T,!Ie.__hasExternalTextures){const Ee=Math.max(1,T.width>>ee),Ge=Math.max(1,T.height>>ee);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,Re,Ee,Ge,T.depth,0,Te,Me,null):t.texImage2D(se,ee,Re,Ee,Ge,0,Te,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),q(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,se,de.__webglTexture,0,I(T)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,se,de.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(C,T,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const te=T.depthTexture,se=te&&te.isDepthTexture?te.type:null,ee=v(T.stencilBuffer,se),Te=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=I(T);q(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,ee,T.width,T.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ee,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,C)}else{const te=T.textures;for(let se=0;se<te.length;se++){const ee=te[se],Te=s.convert(ee.format,ee.colorSpace),Me=s.convert(ee.type),Re=g(ee.internalFormat,Te,Me,ee.colorSpace),Ie=I(T);z&&q(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Re,T.width,T.height):q(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Re,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(T.depthTexture);te.__renderTarget=T,(!te.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const se=te.__webglTexture,ee=I(T);if(T.depthTexture.format===ys)q(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(T.depthTexture.format===Ms)q(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ye(C){const T=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const te=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",se)};te.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=te}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const te=C.texture.mipmaps;te&&te.length>0?le(T.__webglFramebuffer[0],C):le(T.__webglFramebuffer,C)}else if(z){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=n.createRenderbuffer(),re(T.__webglDepthbuffer[te],C,!1);else{const se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ee)}}else{const te=C.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),re(T.__webglDepthbuffer,C,!1);else{const se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(C,T,z){const te=i.get(C);T!==void 0&&N(te.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ye(C)}function D(C){const T=C.texture,z=i.get(C),te=i.get(T);C.addEventListener("dispose",w);const se=C.textures,ee=C.isWebGLCubeRenderTarget===!0,Te=se.length>1;if(Te||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=T.version,a.memory.textures++),ee){z.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[Me]=[];for(let Re=0;Re<T.mipmaps.length;Re++)z.__webglFramebuffer[Me][Re]=n.createFramebuffer()}else z.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)z.__webglFramebuffer[Me]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Te)for(let Me=0,Re=se.length;Me<Re;Me++){const Ie=i.get(se[Me]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&q(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Me=0;Me<se.length;Me++){const Re=se[Me];z.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Me]);const Ie=s.convert(Re.format,Re.colorSpace),de=s.convert(Re.type),Ee=g(Re.internalFormat,Ie,de,Re.colorSpace,C.isXRRenderTarget===!0),Ge=I(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Ee,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,z.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),re(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),F(n.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)N(z.__webglFramebuffer[Me][Re],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Re);else N(z.__webglFramebuffer[Me],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(T)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let Me=0,Re=se.length;Me<Re;Me++){const Ie=se[Me],de=i.get(Ie);let Ee=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,de.__webglTexture),F(Ee,Ie),N(z.__webglFramebuffer,C,Ie,n.COLOR_ATTACHMENT0+Me,Ee,0),m(Ie)&&f(Ee)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Me=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,te.__webglTexture),F(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)N(z.__webglFramebuffer[Re],C,T,n.COLOR_ATTACHMENT0,Me,Re);else N(z.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,Me,0);m(T)&&f(Me),t.unbindTexture()}C.depthBuffer&&ye(C)}function xe(C){const T=C.textures;for(let z=0,te=T.length;z<te;z++){const se=T[z];if(m(se)){const ee=y(C),Te=i.get(se).__webglTexture;t.bindTexture(ee,Te),f(ee),t.unbindTexture()}}}const Pe=[],Le=[];function fe(C){if(C.samples>0){if(q(C)===!1){const T=C.textures,z=C.width,te=C.height;let se=n.COLOR_BUFFER_BIT;const ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(C),Me=T.length>1;if(Me)for(let Ie=0;Ie<T.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const Re=C.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ie]);const de=i.get(T[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,z,te,0,0,z,te,se,n.NEAREST),l===!0&&(Pe.length=0,Le.length=0,Pe.push(n.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Pe.push(ee),Le.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let Ie=0;Ie<T.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ie]);const de=i.get(T[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function I(C){return Math.min(r.maxSamples,C.samples)}function q(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Z(C){const T=a.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function De(C,T){const z=C.colorSpace,te=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==$t&&z!==pi&&(ot.getTransfer(z)===_t?(te!==mn||se!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=k,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=$,this.rebindTextures=he,this.setupRenderTarget=D,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=N,this.useMultisampledRTT=q}function Lv(n,e){function t(i,r=pi){let s;const a=ot.getTransfer(r);if(i===Fn)return n.UNSIGNED_BYTE;if(i===sc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xd)return n.BYTE;if(i===qd)return n.SHORT;if(i===xs)return n.UNSIGNED_SHORT;if(i===rc)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===Rs)return n.HALF_FLOAT;if(i===Yd)return n.ALPHA;if(i===$d)return n.RGB;if(i===mn)return n.RGBA;if(i===ys)return n.DEPTH_COMPONENT;if(i===Ms)return n.DEPTH_STENCIL;if(i===oc)return n.RED;if(i===lc)return n.RED_INTEGER;if(i===Zd)return n.RG;if(i===cc)return n.RG_INTEGER;if(i===uc)return n.RGBA_INTEGER;if(i===ha||i===fa||i===pa||i===ma)if(a===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dl||i===hl||i===fl||i===pl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===dl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ml||i===gl||i===_l)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ml||i===gl)return a===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_l)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xl||i===vl||i===yl||i===Ml||i===bl||i===Sl||i===Tl||i===El||i===wl||i===Al||i===Rl||i===Cl||i===Pl||i===Il)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===xl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ll||i===Dl||i===Ul)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ll)return a===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ul)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nl||i===Fl||i===kl||i===Ol)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Nl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`;class Nv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new _h(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Si({vertexShader:Dv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fv extends Fr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,_=null;const x=typeof XRWebGLBinding<"u",m=new Nv,f={},y=t.getContextAttributes();let g=null,v=null;const M=[],E=[],w=new Ze;let A=null;const S=new Qt;S.viewport=new ut;const b=new Qt;b.viewport=new ut;const L=[S,b],k=new jm;let U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let O=M[P];return O===void 0&&(O=new xo,M[P]=O),O.getTargetRaySpace()},this.getControllerGrip=function(P){let O=M[P];return O===void 0&&(O=new xo,M[P]=O),O.getGripSpace()},this.getHand=function(P){let O=M[P];return O===void 0&&(O=new xo,M[P]=O),O.getHandSpace()};function B(P){const O=E.indexOf(P.inputSource);if(O===-1)return;const N=M[O];N!==void 0&&(N.update(P.inputSource,P.frame,c||a),N.dispatchEvent({type:P.type,data:P.inputSource}))}function H(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",J);for(let P=0;P<M.length;P++){const O=E[P];O!==null&&(E[P]=null,M[P].disconnect(O))}U=null,V=null,m.reset();for(const P in f)delete f[P];e.setRenderTarget(g),p=null,h=null,d=null,r=null,v=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){s=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(P){if(r=P,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",H),r.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let N=null,re=null,le=null;y.depth&&(le=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,N=y.stencil?Ms:ys,re=y.stencil?vs:qi);const ye={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(ye),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new bi(h.textureWidth,h.textureHeight,{format:mn,type:Fn,depthTexture:new gh(h.textureWidth,h.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const N={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,N),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new bi(p.framebufferWidth,p.framebufferHeight,{format:mn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),_e.setContext(r),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(P){for(let O=0;O<P.removed.length;O++){const N=P.removed[O],re=E.indexOf(N);re>=0&&(E[re]=null,M[re].disconnect(N))}for(let O=0;O<P.added.length;O++){const N=P.added[O];let re=E.indexOf(N);if(re===-1){for(let ye=0;ye<M.length;ye++)if(ye>=E.length){E.push(N),re=ye;break}else if(E[ye]===null){E[ye]=N,re=ye;break}if(re===-1)break}const le=M[re];le&&le.connect(N)}}const $=new X,Q=new X;function ce(P,O,N){$.setFromMatrixPosition(O.matrixWorld),Q.setFromMatrixPosition(N.matrixWorld);const re=$.distanceTo(Q),le=O.projectionMatrix.elements,ye=N.projectionMatrix.elements,he=le[14]/(le[10]-1),D=le[14]/(le[10]+1),xe=(le[9]+1)/le[5],Pe=(le[9]-1)/le[5],Le=(le[8]-1)/le[0],fe=(ye[8]+1)/ye[0],I=he*Le,q=he*fe,Z=re/(-Le+fe),De=Z*-Le;if(O.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(De),P.translateZ(Z),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),le[10]===-1)P.projectionMatrix.copy(O.projectionMatrix),P.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const ge=he+Z,C=D+Z,T=I-De,z=q+(re-De),te=xe*D/C*ge,se=Pe*D/C*ge;P.projectionMatrix.makePerspective(T,z,te,se,ge,C),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function be(P,O){O===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(O.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(r===null)return;let O=P.near,N=P.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(N=m.depthFar)),k.near=b.near=S.near=O,k.far=b.far=S.far=N,(U!==k.near||V!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),U=k.near,V=k.far),k.layers.mask=P.layers.mask|6,S.layers.mask=k.layers.mask&3,b.layers.mask=k.layers.mask&5;const re=P.parent,le=k.cameras;be(k,re);for(let ye=0;ye<le.length;ye++)be(le[ye],re);le.length===2?ce(k,S,b):k.projectionMatrix.copy(S.projectionMatrix),F(P,k,re)};function F(P,O,N){N===null?P.matrix.copy(O.matrixWorld):(P.matrix.copy(N.matrixWorld),P.matrix.invert(),P.matrix.multiply(O.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(O.projectionMatrix),P.projectionMatrixInverse.copy(O.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Cr*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(P){l=P,h!==null&&(h.fixedFoveation=P),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=P)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(P){return f[P]};let me=null;function ae(P,O){if(u=O.getViewerPose(c||a),_=O,u!==null){const N=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let re=!1;N.length!==k.cameras.length&&(k.cameras.length=0,re=!0);for(let D=0;D<N.length;D++){const xe=N[D];let Pe=null;if(p!==null)Pe=p.getViewport(xe);else{const fe=d.getViewSubImage(h,xe);Pe=fe.viewport,D===0&&(e.setRenderTargetTextures(v,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(v))}let Le=L[D];Le===void 0&&(Le=new Qt,Le.layers.enable(D),Le.viewport=new ut,L[D]=Le),Le.matrix.fromArray(xe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(xe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),D===0&&(k.matrix.copy(Le.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),re===!0&&k.cameras.push(Le)}const le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const D=d.getDepthInformation(N[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(le&&le.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let D=0;D<N.length;D++){const xe=N[D].camera;if(xe){let Pe=f[xe];Pe||(Pe=new _h,f[xe]=Pe);const Le=d.getCameraImage(xe);Pe.sourceTexture=Le}}}}for(let N=0;N<M.length;N++){const re=E[N],le=M[N];re!==null&&le!==void 0&&le.update(re,O,c||a)}me&&me(P,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),_=null}const _e=new bh;_e.setAnimationLoop(ae),this.setAnimationLoop=function(P){me=P},this.dispose=function(){}}}const Li=new xn,kv=new et;function Ov(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,oh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,y,g,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(s(m,f),_(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,g):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===en&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===en&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),g=y.envMap,v=y.envMapRotation;g&&(m.envMap.value=g,Li.copy(v),Li.x*=-1,Li.y*=-1,Li.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(Li)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,g){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=g*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Bv(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,g){const v=g.program;i.uniformBlockBinding(y,v)}function c(y,g){let v=r[y.id];v===void 0&&(_(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",m));const M=g.program;i.updateUBOMapping(y,M);const E=e.render.frame;s[y.id]!==E&&(h(y),s[y.id]=E)}function u(y){const g=d();y.__bindingPointIndex=g;const v=n.createBuffer(),M=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,v),v}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const g=r[y.id],v=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let E=0,w=v.length;E<w;E++){const A=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,b=A.length;S<b;S++){const L=A[S];if(p(L,E,S,M)===!0){const k=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let B=0;B<U.length;B++){const H=U[B],J=x(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,k+V,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,V),V+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,g,v,M){const E=y.value,w=g+"_"+v;if(M[w]===void 0)return typeof E=="number"||typeof E=="boolean"?M[w]=E:M[w]=E.clone(),!0;{const A=M[w];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return M[w]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function _(y){const g=y.uniforms;let v=0;const M=16;for(let w=0,A=g.length;w<A;w++){const S=Array.isArray(g[w])?g[w]:[g[w]];for(let b=0,L=S.length;b<L;b++){const k=S[b],U=Array.isArray(k.value)?k.value:[k.value];for(let V=0,B=U.length;V<B;V++){const H=U[V],J=x(H),$=v%M,Q=$%J.boundary,ce=$+Q;v+=Q,ce!==0&&M-ce<J.storage&&(v+=M-ce),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=J.storage}}}const E=v%M;return E>0&&(v+=M-E),y.__size=v,y.__cache={},this}function x(y){const g={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function m(y){const g=y.target;g.removeEventListener("dispose",m);const v=a.indexOf(g.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function f(){for(const y in r)n.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class zv{constructor(e={}){const{canvas:t=Hp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const y=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=Ct;let E=0,w=0,A=null,S=-1,b=null;const L=new ut,k=new ut;let U=null;const V=new He(0);let B=0,H=t.width,J=t.height,$=1,Q=null,ce=null;const be=new ut(0,0,H,J),F=new ut(0,0,H,J);let me=!1;const ae=new mc;let _e=!1,P=!1;const O=new et,N=new X,re=new ut,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function he(){return A===null?$:1}let D=i;function xe(R,j){return t.getContext(R,j)}try{const R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ic}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",pe,!1),D===null){const j="webgl2";if(D=xe(j,R),D===null)throw xe(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Pe,Le,fe,I,q,Z,De,ge,C,T,z,te,se,ee,Te,Me,Re,Ie,de,Ee,Ge,Oe,we,Ye;function G(){Pe=new $_(D),Pe.init(),Oe=new Lv(D,Pe),Le=new V_(D,Pe,e,Oe),fe=new Pv(D,Pe),Le.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),I=new Q_(D),q=new _v,Z=new Iv(D,Pe,fe,q,Le,Oe,I),De=new X_(v),ge=new Y_(v),C=new sg(D),we=new H_(D,C),T=new Z_(D,C,I,we),z=new tx(D,T,C,I),de=new ex(D,Le,Z),Me=new W_(q),te=new gv(v,De,ge,Pe,Le,we,Me),se=new Ov(v,q),ee=new vv,Te=new Ev(Pe),Ie=new z_(v,De,ge,fe,z,p,l),Re=new Rv(v,z,Le),Ye=new Bv(D,I,Le,fe),Ee=new G_(D,Pe,I),Ge=new J_(D,Pe,I),I.programs=te.programs,v.capabilities=Le,v.extensions=Pe,v.properties=q,v.renderLists=ee,v.shadowMap=Re,v.state=fe,v.info=I}G();const W=new Fv(v,D);this.xr=W,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=Pe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Pe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(H,J,!1))},this.getSize=function(R){return R.set(H,J)},this.setSize=function(R,j,ne=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,J=j,t.width=Math.floor(R*$),t.height=Math.floor(j*$),ne===!0&&(t.style.width=R+"px",t.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(H*$,J*$).floor()},this.setDrawingBufferSize=function(R,j,ne){H=R,J=j,$=ne,t.width=Math.floor(R*ne),t.height=Math.floor(j*ne),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(be)},this.setViewport=function(R,j,ne,ie){R.isVector4?be.set(R.x,R.y,R.z,R.w):be.set(R,j,ne,ie),fe.viewport(L.copy(be).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(F)},this.setScissor=function(R,j,ne,ie){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,j,ne,ie),fe.scissor(k.copy(F).multiplyScalar($).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(R){fe.setScissorTest(me=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,ne=!0){let ie=0;if(R){let Y=!1;if(A!==null){const Se=A.texture.format;Y=Se===uc||Se===cc||Se===lc}if(Y){const Se=A.texture.type,Ce=Se===Fn||Se===qi||Se===xs||Se===vs||Se===sc||Se===ac,ke=Ie.getClearColor(),Ne=Ie.getClearAlpha(),Xe=ke.r,je=ke.g,ze=ke.b;Ce?(_[0]=Xe,_[1]=je,_[2]=ze,_[3]=Ne,D.clearBufferuiv(D.COLOR,0,_)):(x[0]=Xe,x[1]=je,x[2]=ze,x[3]=Ne,D.clearBufferiv(D.COLOR,0,x))}else ie|=D.COLOR_BUFFER_BIT}j&&(ie|=D.DEPTH_BUFFER_BIT),ne&&(ie|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ie.dispose(),ee.dispose(),Te.dispose(),q.dispose(),De.dispose(),ge.dispose(),z.dispose(),we.dispose(),Ye.dispose(),te.dispose(),W.dispose(),W.removeEventListener("sessionstart",Rn),W.removeEventListener("sessionend",Cc),Ei.stop()};function ue(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const R=I.autoReset,j=Re.enabled,ne=Re.autoUpdate,ie=Re.needsUpdate,Y=Re.type;G(),I.autoReset=R,Re.enabled=j,Re.autoUpdate=ne,Re.needsUpdate=ie,Re.type=Y}function pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const j=R.target;j.removeEventListener("dispose",oe),Fe(j)}function Fe(R){We(R),q.remove(R)}function We(R){const j=q.get(R).programs;j!==void 0&&(j.forEach(function(ne){te.releaseProgram(ne)}),R.isShaderMaterial&&te.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,ne,ie,Y,Se){j===null&&(j=le);const Ce=Y.isMesh&&Y.matrixWorld.determinant()<0,ke=kh(R,j,ne,ie,Y);fe.setMaterial(ie,Ce);let Ne=ne.index,Xe=1;if(ie.wireframe===!0){if(Ne=T.getWireframeAttribute(ne),Ne===void 0)return;Xe=2}const je=ne.drawRange,ze=ne.attributes.position;let rt=je.start*Xe,gt=(je.start+je.count)*Xe;Se!==null&&(rt=Math.max(rt,Se.start*Xe),gt=Math.min(gt,(Se.start+Se.count)*Xe)),Ne!==null?(rt=Math.max(rt,0),gt=Math.min(gt,Ne.count)):ze!=null&&(rt=Math.max(rt,0),gt=Math.min(gt,ze.count));const Tt=gt-rt;if(Tt<0||Tt===1/0)return;we.setup(Y,ie,ke,ne,Ne);let vt,xt=Ee;if(Ne!==null&&(vt=C.get(Ne),xt=Ge,xt.setIndex(vt)),Y.isMesh)ie.wireframe===!0?(fe.setLineWidth(ie.wireframeLinewidth*he()),xt.setMode(D.LINES)):xt.setMode(D.TRIANGLES);else if(Y.isLine){let Ve=ie.linewidth;Ve===void 0&&(Ve=1),fe.setLineWidth(Ve*he()),Y.isLineSegments?xt.setMode(D.LINES):Y.isLineLoop?xt.setMode(D.LINE_LOOP):xt.setMode(D.LINE_STRIP)}else Y.isPoints?xt.setMode(D.POINTS):Y.isSprite&&xt.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))xt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ve=Y._multiDrawStarts,bt=Y._multiDrawCounts,ct=Y._multiDrawCount,tn=Ne?C.get(Ne).bytesPerElement:1,Ki=q.get(ie).currentProgram.getUniforms();for(let nn=0;nn<ct;nn++)Ki.setValue(D,"_gl_DrawID",nn),xt.render(Ve[nn]/tn,bt[nn])}else if(Y.isInstancedMesh)xt.renderInstances(rt,Tt,Y.count);else if(ne.isInstancedBufferGeometry){const Ve=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,bt=Math.min(ne.instanceCount,Ve);xt.renderInstances(rt,Tt,bt)}else xt.render(rt,Tt)};function ht(R,j,ne){R.transparent===!0&&R.side===Dn&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,Ds(R,j,ne),R.side=ti,R.needsUpdate=!0,Ds(R,j,ne),R.side=Dn):Ds(R,j,ne)}this.compile=function(R,j,ne=null){ne===null&&(ne=R),f=Te.get(ne),f.init(j),g.push(f),ne.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),R!==ne&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),f.setupLights();const ie=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Se=Y.material;if(Se)if(Array.isArray(Se))for(let Ce=0;Ce<Se.length;Ce++){const ke=Se[Ce];ht(ke,ne,Y),ie.add(ke)}else ht(Se,ne,Y),ie.add(Se)}),f=g.pop(),ie},this.compileAsync=function(R,j,ne=null){const ie=this.compile(R,j,ne);return new Promise(Y=>{function Se(){if(ie.forEach(function(Ce){q.get(Ce).currentProgram.isReady()&&ie.delete(Ce)}),ie.size===0){Y(R);return}setTimeout(Se,10)}Pe.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let lt=null;function Bn(R){lt&&lt(R)}function Rn(){Ei.stop()}function Cc(){Ei.start()}const Ei=new bh;Ei.setAnimationLoop(Bn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(R){lt=R,W.setAnimationLoop(R),R===null?Ei.stop():Ei.start()},W.addEventListener("sessionstart",Rn),W.addEventListener("sessionend",Cc),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(j),j=W.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,j,A),f=Te.get(R,g.length),f.init(j),g.push(f),O.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ae.setFromProjectionMatrix(O,Un,j.reversedDepth),P=this.localClippingEnabled,_e=Me.init(this.clippingPlanes,P),m=ee.get(R,y.length),m.init(),y.push(m),W.enabled===!0&&W.isPresenting===!0){const Se=v.xr.getDepthSensingMesh();Se!==null&&Wa(Se,j,-1/0,v.sortObjects)}Wa(R,j,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Q,ce),ye=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,ye&&Ie.addToRenderList(m,R),this.info.render.frame++,_e===!0&&Me.beginShadows();const ne=f.state.shadowsArray;Re.render(ne,R,j),_e===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=m.opaque,Y=m.transmissive;if(f.setupLights(),j.isArrayCamera){const Se=j.cameras;if(Y.length>0)for(let Ce=0,ke=Se.length;Ce<ke;Ce++){const Ne=Se[Ce];Ic(ie,Y,R,Ne)}ye&&Ie.render(R);for(let Ce=0,ke=Se.length;Ce<ke;Ce++){const Ne=Se[Ce];Pc(m,R,Ne,Ne.viewport)}}else Y.length>0&&Ic(ie,Y,R,j),ye&&Ie.render(R),Pc(m,R,j);A!==null&&w===0&&(Z.updateMultisampleRenderTarget(A),Z.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(v,R,j),we.resetDefaultState(),S=-1,b=null,g.pop(),g.length>0?(f=g[g.length-1],_e===!0&&Me.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Wa(R,j,ne,ie){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ae.intersectsSprite(R)){ie&&re.setFromMatrixPosition(R.matrixWorld).applyMatrix4(O);const Ce=z.update(R),ke=R.material;ke.visible&&m.push(R,Ce,ke,ne,re.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ae.intersectsObject(R))){const Ce=z.update(R),ke=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),re.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),re.copy(Ce.boundingSphere.center)),re.applyMatrix4(R.matrixWorld).applyMatrix4(O)),Array.isArray(ke)){const Ne=Ce.groups;for(let Xe=0,je=Ne.length;Xe<je;Xe++){const ze=Ne[Xe],rt=ke[ze.materialIndex];rt&&rt.visible&&m.push(R,Ce,rt,ne,re.z,ze)}}else ke.visible&&m.push(R,Ce,ke,ne,re.z,null)}}const Se=R.children;for(let Ce=0,ke=Se.length;Ce<ke;Ce++)Wa(Se[Ce],j,ne,ie)}function Pc(R,j,ne,ie){const Y=R.opaque,Se=R.transmissive,Ce=R.transparent;f.setupLightsView(ne),_e===!0&&Me.setGlobalState(v.clippingPlanes,ne),ie&&fe.viewport(L.copy(ie)),Y.length>0&&Ls(Y,j,ne),Se.length>0&&Ls(Se,j,ne),Ce.length>0&&Ls(Ce,j,ne),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ic(R,j,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ie.id]===void 0&&(f.state.transmissionRenderTarget[ie.id]=new bi(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Rs:Fn,minFilter:$n,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const Se=f.state.transmissionRenderTarget[ie.id],Ce=ie.viewport||L;Se.setSize(Ce.z*v.transmissionResolutionScale,Ce.w*v.transmissionResolutionScale);const ke=v.getRenderTarget(),Ne=v.getActiveCubeFace(),Xe=v.getActiveMipmapLevel();v.setRenderTarget(Se),v.getClearColor(V),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),ye&&Ie.render(ne);const je=v.toneMapping;v.toneMapping=Mi;const ze=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),f.setupLightsView(ie),_e===!0&&Me.setGlobalState(v.clippingPlanes,ie),Ls(R,ne,ie),Z.updateMultisampleRenderTarget(Se),Z.updateRenderTargetMipmap(Se),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let gt=0,Tt=j.length;gt<Tt;gt++){const vt=j[gt],xt=vt.object,Ve=vt.geometry,bt=vt.material,ct=vt.group;if(bt.side===Dn&&xt.layers.test(ie.layers)){const tn=bt.side;bt.side=en,bt.needsUpdate=!0,Lc(xt,ne,ie,Ve,bt,ct),bt.side=tn,bt.needsUpdate=!0,rt=!0}}rt===!0&&(Z.updateMultisampleRenderTarget(Se),Z.updateRenderTargetMipmap(Se))}v.setRenderTarget(ke,Ne,Xe),v.setClearColor(V,B),ze!==void 0&&(ie.viewport=ze),v.toneMapping=je}function Ls(R,j,ne){const ie=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,Se=R.length;Y<Se;Y++){const Ce=R[Y],ke=Ce.object,Ne=Ce.geometry,Xe=Ce.group;let je=Ce.material;je.allowOverride===!0&&ie!==null&&(je=ie),ke.layers.test(ne.layers)&&Lc(ke,j,ne,Ne,je,Xe)}}function Lc(R,j,ne,ie,Y,Se){R.onBeforeRender(v,j,ne,ie,Y,Se),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(v,j,ne,ie,R,Se),Y.transparent===!0&&Y.side===Dn&&Y.forceSinglePass===!1?(Y.side=en,Y.needsUpdate=!0,v.renderBufferDirect(ne,j,ie,Y,R,Se),Y.side=ti,Y.needsUpdate=!0,v.renderBufferDirect(ne,j,ie,Y,R,Se),Y.side=Dn):v.renderBufferDirect(ne,j,ie,Y,R,Se),R.onAfterRender(v,j,ne,ie,Y,Se)}function Ds(R,j,ne){j.isScene!==!0&&(j=le);const ie=q.get(R),Y=f.state.lights,Se=f.state.shadowsArray,Ce=Y.state.version,ke=te.getParameters(R,Y.state,Se,j,ne),Ne=te.getProgramCacheKey(ke);let Xe=ie.programs;ie.environment=R.isMeshStandardMaterial?j.environment:null,ie.fog=j.fog,ie.envMap=(R.isMeshStandardMaterial?ge:De).get(R.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",oe),Xe=new Map,ie.programs=Xe);let je=Xe.get(Ne);if(je!==void 0){if(ie.currentProgram===je&&ie.lightsStateVersion===Ce)return Uc(R,ke),je}else ke.uniforms=te.getUniforms(R),R.onBeforeCompile(ke,v),je=te.acquireProgram(ke,Ne),Xe.set(Ne,je),ie.uniforms=ke.uniforms;const ze=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=Me.uniform),Uc(R,ke),ie.needsLights=Bh(R),ie.lightsStateVersion=Ce,ie.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.directionalShadowMap.value=Y.state.directionalShadowMap,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotShadowMap.value=Y.state.spotShadowMap,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMap.value=Y.state.pointShadowMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),ie.currentProgram=je,ie.uniformsList=null,je}function Dc(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=ga.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Uc(R,j){const ne=q.get(R);ne.outputColorSpace=j.outputColorSpace,ne.batching=j.batching,ne.batchingColor=j.batchingColor,ne.instancing=j.instancing,ne.instancingColor=j.instancingColor,ne.instancingMorph=j.instancingMorph,ne.skinning=j.skinning,ne.morphTargets=j.morphTargets,ne.morphNormals=j.morphNormals,ne.morphColors=j.morphColors,ne.morphTargetsCount=j.morphTargetsCount,ne.numClippingPlanes=j.numClippingPlanes,ne.numIntersection=j.numClipIntersection,ne.vertexAlphas=j.vertexAlphas,ne.vertexTangents=j.vertexTangents,ne.toneMapping=j.toneMapping}function kh(R,j,ne,ie,Y){j.isScene!==!0&&(j=le),Z.resetTextureUnits();const Se=j.fog,Ce=ie.isMeshStandardMaterial?j.environment:null,ke=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:$t,Ne=(ie.isMeshStandardMaterial?ge:De).get(ie.envMap||Ce),Xe=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,je=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),ze=!!ne.morphAttributes.position,rt=!!ne.morphAttributes.normal,gt=!!ne.morphAttributes.color;let Tt=Mi;ie.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Tt=v.toneMapping);const vt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,xt=vt!==void 0?vt.length:0,Ve=q.get(ie),bt=f.state.lights;if(_e===!0&&(P===!0||R!==b)){const Xt=R===b&&ie.id===S;Me.setState(ie,R,Xt)}let ct=!1;ie.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==bt.state.version||Ve.outputColorSpace!==ke||Y.isBatchedMesh&&Ve.batching===!1||!Y.isBatchedMesh&&Ve.batching===!0||Y.isBatchedMesh&&Ve.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ve.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ve.instancing===!1||!Y.isInstancedMesh&&Ve.instancing===!0||Y.isSkinnedMesh&&Ve.skinning===!1||!Y.isSkinnedMesh&&Ve.skinning===!0||Y.isInstancedMesh&&Ve.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ve.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ve.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ve.instancingMorph===!1&&Y.morphTexture!==null||Ve.envMap!==Ne||ie.fog===!0&&Ve.fog!==Se||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Me.numPlanes||Ve.numIntersection!==Me.numIntersection)||Ve.vertexAlphas!==Xe||Ve.vertexTangents!==je||Ve.morphTargets!==ze||Ve.morphNormals!==rt||Ve.morphColors!==gt||Ve.toneMapping!==Tt||Ve.morphTargetsCount!==xt)&&(ct=!0):(ct=!0,Ve.__version=ie.version);let tn=Ve.currentProgram;ct===!0&&(tn=Ds(ie,j,Y));let Ki=!1,nn=!1,Hr=!1;const St=tn.getUniforms(),cn=Ve.uniforms;if(fe.useProgram(tn.program)&&(Ki=!0,nn=!0,Hr=!0),ie.id!==S&&(S=ie.id,nn=!0),Ki||b!==R){fe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),St.setValue(D,"projectionMatrix",R.projectionMatrix),St.setValue(D,"viewMatrix",R.matrixWorldInverse);const Jt=St.map.cameraPosition;Jt!==void 0&&Jt.setValue(D,N.setFromMatrixPosition(R.matrixWorld)),Le.logarithmicDepthBuffer&&St.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&St.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,nn=!0,Hr=!0)}if(Y.isSkinnedMesh){St.setOptional(D,Y,"bindMatrix"),St.setOptional(D,Y,"bindMatrixInverse");const Xt=Y.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),St.setValue(D,"boneTexture",Xt.boneTexture,Z))}Y.isBatchedMesh&&(St.setOptional(D,Y,"batchingTexture"),St.setValue(D,"batchingTexture",Y._matricesTexture,Z),St.setOptional(D,Y,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",Y._indirectTexture,Z),St.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&St.setValue(D,"batchingColorTexture",Y._colorsTexture,Z));const un=ne.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&de.update(Y,ne,tn),(nn||Ve.receiveShadow!==Y.receiveShadow)&&(Ve.receiveShadow=Y.receiveShadow,St.setValue(D,"receiveShadow",Y.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(cn.envMap.value=Ne,cn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&j.environment!==null&&(cn.envMapIntensity.value=j.environmentIntensity),nn&&(St.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&Oh(cn,Hr),Se&&ie.fog===!0&&se.refreshFogUniforms(cn,Se),se.refreshMaterialUniforms(cn,ie,$,J,f.state.transmissionRenderTarget[R.id]),ga.upload(D,Dc(Ve),cn,Z)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ga.upload(D,Dc(Ve),cn,Z),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&St.setValue(D,"center",Y.center),St.setValue(D,"modelViewMatrix",Y.modelViewMatrix),St.setValue(D,"normalMatrix",Y.normalMatrix),St.setValue(D,"modelMatrix",Y.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Xt=ie.uniformsGroups;for(let Jt=0,Xa=Xt.length;Jt<Xa;Jt++){const wi=Xt[Jt];Ye.update(wi,tn),Ye.bind(wi,tn)}}return tn}function Oh(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Bh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,j,ne){const ie=q.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),q.get(R.texture).__webglTexture=j,q.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const ne=q.get(R);ne.__webglFramebuffer=j,ne.__useDefaultFramebuffer=j===void 0};const zh=D.createFramebuffer();this.setRenderTarget=function(R,j=0,ne=0){A=R,E=j,w=ne;let ie=!0,Y=null,Se=!1,Ce=!1;if(R){const Ne=q.get(R);if(Ne.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(D.FRAMEBUFFER,null),ie=!1;else if(Ne.__webglFramebuffer===void 0)Z.setupRenderTarget(R);else if(Ne.__hasExternalTextures)Z.rebindTextures(R,q.get(R.texture).__webglTexture,q.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ze=R.depthTexture;if(Ne.__boundDepthTexture!==ze){if(ze!==null&&q.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(R)}}const Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ce=!0);const je=q.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[j])?Y=je[j][ne]:Y=je[j],Se=!0):R.samples>0&&Z.useMultisampledRTT(R)===!1?Y=q.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?Y=je[ne]:Y=je,L.copy(R.viewport),k.copy(R.scissor),U=R.scissorTest}else L.copy(be).multiplyScalar($).floor(),k.copy(F).multiplyScalar($).floor(),U=me;if(ne!==0&&(Y=zh),fe.bindFramebuffer(D.FRAMEBUFFER,Y)&&ie&&fe.drawBuffers(R,Y),fe.viewport(L),fe.scissor(k),fe.setScissorTest(U),Se){const Ne=q.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ne.__webglTexture,ne)}else if(Ce){const Ne=j;for(let Xe=0;Xe<R.textures.length;Xe++){const je=q.get(R.textures[Xe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Xe,je.__webglTexture,ne,Ne)}}else if(R!==null&&ne!==0){const Ne=q.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ne.__webglTexture,ne)}S=-1},this.readRenderTargetPixels=function(R,j,ne,ie,Y,Se,Ce,ke=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ne=Ne[Ce]),Ne){fe.bindFramebuffer(D.FRAMEBUFFER,Ne);try{const Xe=R.textures[ke],je=Xe.format,ze=Xe.type;if(!Le.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-ie&&ne>=0&&ne<=R.height-Y&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ke),D.readPixels(j,ne,ie,Y,Oe.convert(je),Oe.convert(ze),Se))}finally{const Xe=A!==null?q.get(A).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,j,ne,ie,Y,Se,Ce,ke=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ne=Ne[Ce]),Ne)if(j>=0&&j<=R.width-ie&&ne>=0&&ne<=R.height-Y){fe.bindFramebuffer(D.FRAMEBUFFER,Ne);const Xe=R.textures[ke],je=Xe.format,ze=Xe.type;if(!Le.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,rt),D.bufferData(D.PIXEL_PACK_BUFFER,Se.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ke),D.readPixels(j,ne,ie,Y,Oe.convert(je),Oe.convert(ze),0);const gt=A!==null?q.get(A).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,gt);const Tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gp(D,Tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Se),D.deleteBuffer(rt),D.deleteSync(Tt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,ne=0){const ie=Math.pow(2,-ne),Y=Math.floor(R.image.width*ie),Se=Math.floor(R.image.height*ie),Ce=j!==null?j.x:0,ke=j!==null?j.y:0;Z.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,ne,0,0,Ce,ke,Y,Se),fe.unbindTexture()};const Hh=D.createFramebuffer(),Gh=D.createFramebuffer();this.copyTextureToTexture=function(R,j,ne=null,ie=null,Y=0,Se=null){Se===null&&(Y!==0?(Es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=Y,Y=0):Se=0);let Ce,ke,Ne,Xe,je,ze,rt,gt,Tt;const vt=R.isCompressedTexture?R.mipmaps[Se]:R.image;if(ne!==null)Ce=ne.max.x-ne.min.x,ke=ne.max.y-ne.min.y,Ne=ne.isBox3?ne.max.z-ne.min.z:1,Xe=ne.min.x,je=ne.min.y,ze=ne.isBox3?ne.min.z:0;else{const un=Math.pow(2,-Y);Ce=Math.floor(vt.width*un),ke=Math.floor(vt.height*un),R.isDataArrayTexture?Ne=vt.depth:R.isData3DTexture?Ne=Math.floor(vt.depth*un):Ne=1,Xe=0,je=0,ze=0}ie!==null?(rt=ie.x,gt=ie.y,Tt=ie.z):(rt=0,gt=0,Tt=0);const xt=Oe.convert(j.format),Ve=Oe.convert(j.type);let bt;j.isData3DTexture?(Z.setTexture3D(j,0),bt=D.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Z.setTexture2DArray(j,0),bt=D.TEXTURE_2D_ARRAY):(Z.setTexture2D(j,0),bt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,j.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,j.unpackAlignment);const ct=D.getParameter(D.UNPACK_ROW_LENGTH),tn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ki=D.getParameter(D.UNPACK_SKIP_PIXELS),nn=D.getParameter(D.UNPACK_SKIP_ROWS),Hr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,vt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xe),D.pixelStorei(D.UNPACK_SKIP_ROWS,je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ze);const St=R.isDataArrayTexture||R.isData3DTexture,cn=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const un=q.get(R),Xt=q.get(j),Jt=q.get(un.__renderTarget),Xa=q.get(Xt.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Jt.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Xa.__webglFramebuffer);for(let wi=0;wi<Ne;wi++)St&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(R).__webglTexture,Y,ze+wi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(j).__webglTexture,Se,Tt+wi)),D.blitFramebuffer(Xe,je,Ce,ke,rt,gt,Ce,ke,D.DEPTH_BUFFER_BIT,D.NEAREST);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||q.has(R)){const un=q.get(R),Xt=q.get(j);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Hh),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Gh);for(let Jt=0;Jt<Ne;Jt++)St?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,un.__webglTexture,Y,ze+Jt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,un.__webglTexture,Y),cn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.__webglTexture,Se,Tt+Jt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xt.__webglTexture,Se),Y!==0?D.blitFramebuffer(Xe,je,Ce,ke,rt,gt,Ce,ke,D.COLOR_BUFFER_BIT,D.NEAREST):cn?D.copyTexSubImage3D(bt,Se,rt,gt,Tt+Jt,Xe,je,Ce,ke):D.copyTexSubImage2D(bt,Se,rt,gt,Xe,je,Ce,ke);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else cn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(bt,Se,rt,gt,Tt,Ce,ke,Ne,xt,Ve,vt.data):j.isCompressedArrayTexture?D.compressedTexSubImage3D(bt,Se,rt,gt,Tt,Ce,ke,Ne,xt,vt.data):D.texSubImage3D(bt,Se,rt,gt,Tt,Ce,ke,Ne,xt,Ve,vt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Se,rt,gt,Ce,ke,xt,Ve,vt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Se,rt,gt,vt.width,vt.height,xt,vt.data):D.texSubImage2D(D.TEXTURE_2D,Se,rt,gt,Ce,ke,xt,Ve,vt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ct),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,tn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ki),D.pixelStorei(D.UNPACK_SKIP_ROWS,nn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Hr),Se===0&&j.generateMipmaps&&D.generateMipmap(bt),fe.unbindTexture()},this.initRenderTarget=function(R){q.get(R).__webglFramebuffer===void 0&&Z.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Z.setTextureCube(R,0):R.isData3DTexture?Z.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Z.setTexture2DArray(R,0):Z.setTexture2D(R,0),fe.unbindTexture()},this.resetState=function(){E=0,w=0,A=null,fe.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}function Hv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Zt;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const d=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let _=0;_<p.count;++_)d.push(p.getX(_)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(const u in s){const d=od(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][h]);const _=od(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function od(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new It(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,p=u.count;h<p;h++)for(let _=0;_<t;_++){const x=u.getComponent(h,_);o.setComponent(h+d,_,x)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function Gv(n){const e=n.data.array.constructor,t=n.count,i=n.itemSize,r=n.normalized,s=new e(t*i);let a;n.isInstancedInterleavedBufferAttribute?a=new Ra(s,i,r,n.meshPerAttribute):a=new It(s,i,r);for(let o=0;o<t;o++)a.setX(o,n.getX(o)),i>=2&&a.setY(o,n.getY(o)),i>=3&&a.setZ(o,n.getZ(o)),i>=4&&a.setW(o,n.getW(o));return a}function ld(n,e){if(e===pp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Bl||e===Jd){let t=n.getIndex();if(t===null){const a=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,r=[];if(e===Bl)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class Vv extends Br{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jv(t)}),this.register(function(t){return new Yv(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new Zv(t)}),this.register(function(t){return new Jv(t)}),this.register(function(t){return new Qv(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new Kv(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new $v(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new Xv(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new ly(t)})}load(e,t,i,r){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=rs.extractUrlBase(e);a=rs.resolveURL(c,this.path)}else a=rs.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new yh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ah){try{a[it.KHR_BINARY_GLTF]=new cy(e)}catch(d){r&&r(d);return}s=JSON.parse(a[it.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new by(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const d=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(d){case it.KHR_MATERIALS_UNLIT:a[d]=new qv;break;case it.KHR_DRACO_MESH_COMPRESSION:a[d]=new uy(s,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:a[d]=new dy;break;case it.KHR_MESH_QUANTIZATION:a[d]=new hy;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){const i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}}function Wv(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Xv{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let r=t.cache.get(i);if(r)return r;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new He(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],$t);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ia(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xm(u),c.distance=d;break;case"spot":c=new Vm(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),In(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class qv{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Nn}extendParams(e,t,i){const r=[];e.color=new He(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$t),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Ct))}return Promise.all(r)}}class Kv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class jv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ze(o,o)}return Promise.all(s)}}class Yv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class $v{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class Zv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],$t)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ct)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class Jv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class Qv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(o[0],o[1],o[2],$t),Promise.all(s)}}class ey{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class ty{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(o[0],o[1],o[2],$t),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Ct)),Promise.all(s)}}class ny{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class iy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class ry{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class sy{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class ay{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class oy{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=r.byteOffset||0,c=r.byteLength||0,u=r.count,d=r.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(p),u,d,h,r.mode,r.filter),p})})}else return null}}class ly{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const c of r.primitives)if(c.mode!==hn.TRIANGLES&&c.mode!==hn.TRIANGLE_STRIP&&c.mode!==hn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,p=[];for(const _ of d){const x=new et,m=new X,f=new Ti,y=new X(1,1,1),g=new fh(_.geometry,_.material,h);for(let v=0;v<h;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),g.setMatrixAt(v,x.compose(m,f,y));for(const v in l)if(v==="_COLOR_0"){const M=l[v];g.instanceColor=new Ra(M.array,M.itemSize,M.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&_.geometry.setAttribute(v,l[v]);yt.prototype.copy.call(g,_),this.parser.assignFinalMaterial(g),p.push(g)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Ah="glTF",$r=12,cd={JSON:1313821514,BIN:5130562};class cy{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,$r),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ah)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-$r,s=new DataView(e,$r);let a=0;for(;a<r;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===cd.JSON){const c=new Uint8Array(e,$r+a,o);this.content=i.decode(c)}else if(l===cd.BIN){const c=$r+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class uy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const d=Vl[u]||u.toLowerCase();o[d]=a[u]}for(const u in e.attributes){const d=Vl[u]||u.toLowerCase();if(a[u]!==void 0){const h=i.accessors[e.attributes[u]],p=yr[h.componentType];c[d]=p.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,h){r.decodeDracoFile(u,function(p){for(const _ in p.attributes){const x=p.attributes[_],m=l[_];m!==void 0&&(x.normalized=m)}d(p)},o,c,$t,h)})})}}class dy{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class hy{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class Rh extends Ps{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,d=(i-t)/u,h=d*d,p=h*d,_=e*c,x=_-c,m=-2*p+3*h,f=p-h,y=1-m,g=f-h+d;for(let v=0;v!==o;v++){const M=a[x+v+o],E=a[x+v+l]*u,w=a[_+v+o],A=a[_+v]*u;s[v]=y*M+g*E+m*w+f*A}return s}}const fy=new Ti;class py extends Rh{interpolate_(e,t,i,r){const s=super.interpolate_(e,t,i,r);return fy.fromArray(s).normalize().toArray(s),s}}const hn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ud={9728:jt,9729:ln,9984:Wd,9985:da,9986:es,9987:$n},dd={33071:gi,33648:Ea,10497:Rr},Lo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ci={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},my={CUBICSPLINE:void 0,LINEAR:Ss,STEP:bs},Do={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gy(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new bc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),n.DefaultMaterial}function Di(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function In(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _y(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const d=e[c];if(i){const h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;a.push(h)}if(r){const h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;o.push(h)}if(s){const h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],d=c[1],h=c[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=d),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function xy(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vy(n){let e;const t=n.extensions&&n.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uo(t.attributes):e=n.indices+":"+Uo(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Uo(n.targets[i]);return e}function Uo(n){let e="";const t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Wl(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yy(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const My=new et;class by{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&a<98?this.textureLoader=new Hm(this.options.manager):this.textureLoader=new Km(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return Di(s,o,r),In(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const r=i.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())s(u,o.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=e(t[i]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,a){i.load(rs.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){const t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const a=Lo[r.type],o=yr[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new It(c,a,l))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Lo[r.type],c=yr[r.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,_=r.normalized===!0;let x,m;if(p&&p!==d){const f=Math.floor(h/p),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count;let g=t.cache.get(y);g||(x=new c(o,f*p,r.count*p/u),g=new pm(x,p/u),t.cache.add(y,g)),m=new fc(g,l,h%p/u,_)}else o===null?x=new c(r.count*l):x=new c(o,h,r.count*l),m=new It(x,l,_);if(r.sparse!==void 0){const f=Lo.SCALAR,y=yr[r.sparse.indices.componentType],g=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,M=new y(a[1],g,r.sparse.count*f),E=new c(a[2],v,r.sparse.count*l);o!==null&&(m=new It(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,A=M.length;w<A;w++){const S=M[w];if(m.setX(S,E[w*l]),l>=2&&m.setY(S,E[w*l+1]),l>=3&&m.setZ(S,E[w*l+2]),l>=4&&m.setW(S,E[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const h=(s.samplers||{})[a.sampler]||{};return u.magFilter=ud[h.magFilter]||ln,u.minFilter=ud[h.minFilter]||$n,u.wrapS=dd[h.wrapS]||Rr,u.wrapT=dd[h.wrapT]||Rr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==ln,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=r.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const h=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(d){return new Promise(function(h,p){let _=h;t.isImageBitmapLoader===!0&&(_=function(x){const m=new Pt(x);m.needsUpdate=!0,h(m)}),t.load(rs.resolveURL(d,s.path),_,void 0,p)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),In(d,a),d.userData.mimeType=a.mimeType||yy(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){const s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[it.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new mh,_n.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new ph,_n.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||s||a){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return bc}loadMaterial(e){const t=this,i=this.json,r=this.extensions,s=i.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){const d=r[it.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,s,t))}else{const d=s.pbrMetallicRoughness||{};if(o.color=new He(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],$t),o.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Ct)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Dn);const u=s.alphaMode||Do.OPAQUE;if(u===Do.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Do.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Nn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ze(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==Nn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Nn){const d=s.emissiveFactor;o.emissive=new He().setRGB(d[0],d[1],d[2],$t)}return s.emissiveTexture!==void 0&&a!==Nn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ct)),Promise.all(c).then(function(){const d=new a(o);return s.name&&(d.name=s.name),In(d,s),t.associations.set(d,{materials:e}),s.extensions&&Di(r,d,s),d})}createUniqueName(e){const t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,r=this.primitiveCache;function s(o){return i[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return hd(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=vy(c),d=r[u];if(d)a.push(d.promise);else{let h;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=hd(new Zt,c,t),r[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,r=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?gy(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let p=0,_=u.length;p<_;p++){const x=u[p],m=a[p];let f;const y=c[p];if(m.mode===hn.TRIANGLES||m.mode===hn.TRIANGLE_STRIP||m.mode===hn.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new gm(x,y):new wt(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===hn.TRIANGLE_STRIP?f.geometry=ld(f.geometry,Jd):m.mode===hn.TRIANGLE_FAN&&(f.geometry=ld(f.geometry,Bl));else if(m.mode===hn.LINES)f=new bm(x,y);else if(m.mode===hn.LINE_STRIP)f=new gc(x,y);else if(m.mode===hn.LINE_LOOP)f=new Sm(x,y);else if(m.mode===hn.POINTS)f=new Tm(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&xy(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),In(f,s),m.extensions&&Di(r,f,m),t.assignFinalMaterial(f),d.push(f)}for(let p=0,_=d.length;p<_;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&Di(r,d[0],s),d[0];const h=new Zn;s.extensions&&Di(r,h,s),t.associations.set(h,{meshes:e});for(let p=0,_=d.length;p<_;p++)h.add(d[p]);return h})}loadCamera(e){let t;const i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Qt(eh.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Is(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),In(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const d=a[c];if(d){o.push(d);const h=new et;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new pc(o,l)})}loadAnimation(e){const t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let d=0,h=r.channels.length;d<h;d++){const p=r.channels[d],_=r.samplers[p.sampler],x=p.target,m=x.node,f=r.parameters!==void 0?r.parameters[_.input]:_.input,y=r.parameters!==void 0?r.parameters[_.output]:_.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(_),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){const h=d[0],p=d[1],_=d[2],x=d[3],m=d[4],f=[];for(let g=0,v=h.length;g<v;g++){const M=h[g],E=p[g],w=_[g],A=x[g],S=m[g];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const b=i._createAnimationTracks(M,E,w,A,S);if(b)for(let L=0;L<b.length;L++)f.push(b[L])}const y=new Um(s,void 0,f);return In(y,r),y})}createNodeMesh(e){const t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){const a=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){const t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,My)});for(let p=0,_=d.length;p<_;p++)u.add(d[p]);return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new dh:c.length>1?u=new Zn:c.length===1?u=c[0]:u=new yt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(s.name&&(u.userData.name=s.name,u.name=a),In(u,s),s.extensions&&Di(i,u,s),s.matrix!==void 0){const d=new et;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],r=this,s=new Zn;i.name&&(s.name=r.createUniqueName(i.name)),In(s,i),i.extensions&&Di(t,s,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,d=l.length;u<d;u++)s.add(l[u]);const c=u=>{const d=new Map;for(const[h,p]of r.associations)(h instanceof _n||h instanceof Pt)&&d.set(h,p);return u.traverse(h=>{const p=r.associations.get(h);p!=null&&d.set(h,p)}),d};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){const a=[],o=e.name?e.name:e.uuid,l=[];ci[s.path]===ci.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(o);let c;switch(ci[s.path]){case ci.weights:c=Ir;break;case ci.rotation:c=Lr;break;case ci.translation:case ci.scale:c=Dr;break;default:i.itemSize===1?c=Ir:c=Dr;break}const u=r.interpolation!==void 0?my[r.interpolation]:Ss,d=this._getArrayFromAccessor(i);for(let h=0,p=l.length;h<p;h++){const _=new c(l[h]+"."+ci[s.path],t.array,d,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Wl(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const r=this instanceof Lr?py:Rh;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Sy(n,e,t){const i=e.attributes,r=new ni;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new X(l[0],l[1],l[2]),new X(c[0],c[1],c[2])),o.normalized){const u=Wl(yr[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new X,l=new X;for(let c=0,u=s.length;c<u;c++){const d=s[c];if(d.POSITION!==void 0){const h=t.json.accessors[d.POSITION],p=h.min,_=h.max;if(p!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),h.normalized){const x=Wl(yr[h.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;const a=new kn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=a}function hd(n,e,t){const i=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(const a in i){const o=Vl[a]||a.toLowerCase();o in n.attributes||r.push(s(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(a)}return ot.workingColorSpace!==$t&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),In(n,e),Sy(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?_y(n,e.targets,t):n})}const Ac={blossom:{grass:"#77aa68",light:"#b0d67e",shade:"#45856a",path:"#e4bb84",water:"#2a8799",pine:"#174f40",wood:"#c56081",bank:"#f2ce94",flowers:[16748725,16774615,13215727]},savanna:{grass:"#cfa862",light:"#f7ce80",shade:"#a4734a",path:"#e7c593",water:"#137d95",pine:"#565837",wood:"#894821",bank:"#ffe1a0",flowers:[16738860,16767826,16775615]},summer:{grass:"#91b756",light:"#c5cd69",shade:"#57934e",path:"#d2a56b",water:"#318d9a",pine:"#064f41",wood:"#44732c",bank:"#ebcc94",flowers:[16765513,16768693,10848970]},autumn:{grass:"#c39e4c",light:"#debe61",shade:"#748345",path:"#edc789",water:"#378490",pine:"#494829",wood:"#b24916",bank:"#f3ce93",flowers:[15106340,16772010,10883876]},winter:{grass:"#cee2e8",light:"#f9f4e9",shade:"#89aeca",path:"#a7b4b6",water:"#568ea7",pine:"#2c4f65",wood:"#7293a9",bank:"#ebefef",flowers:[15990015,8165822,8950488]}};function Va(n){return()=>(n=n*16807%2147483647)/2147483647}const Ty=(n,e,t)=>Math.max(e,Math.min(t,n));function Ch(n){const e=[...n.roads];for(const[i,r]of n.plots.entries()){const s=n.keeps[i];for(const a of r)e.push([[a.x,a.z],[s.x,s.z]])}const t=[];for(const i of e)for(let r=1;r<i.length;r++){const[s,a]=i[r-1],o=i[r][0]-s,l=i[r][1]-a;t.push({x:s,z:a,dx:o,dz:l,den:1/(o*o+l*l)})}return(i,r)=>{let s=100;for(const a of t){const o=i-a.x,l=r-a.z,c=Ty((o*a.dx+l*a.dz)*a.den,0,1),u=(o-c*a.dx)**2+(l-c*a.dz)**2;u<s&&(s=u)}return Math.sqrt(s)}}function hr(n,e,t){const i=Math.min(n.width/2-Math.abs(e),n.depth/2-Math.abs(t));if(!n.bridges.length)return i;const r=Math.abs(e-(ls(n,t,3.2)?0:Ua(t)))-3.1;return Math.min(i,r)}function Ph(n,e=12){const{width:t,depth:i}=n,r=t/2,s=i/2,a=t*i/4160,o=Ac[n.theme],l=Va(n.seed),c=document.createElement("canvas"),u=c.width=t*e,d=c.height=i*e,h=c.getContext("2d");h.translate(u/2,d/2),h.scale(e,e),h.fillStyle=o.grass,h.fillRect(-r,-s,t,i);function p(m,f,y,g,v){const M=h.createRadialGradient(m,f,0,m,f,y);M.addColorStop(0,g),M.addColorStop(1,g+"00"),h.globalAlpha=v,h.fillStyle=M,h.fillRect(m-y,f-y,y*2,y*2)}for(let m=0;m<450*a;m++)p(l()*t-r,l()*i-s,.5+l()*6,l()<.45?o.shade:o.light,.28+l()*.45);for(const m of n.obstacles)p(m.x,m.z,m.r*1.75,o.pine,.76);const _=Ch(n);function x(m,f){h.lineJoin=h.lineCap="round",h.beginPath();for(let y=0;y<m.length;y++){const[g,v]=m[y];if(!y)h.moveTo(g,v);else{const[M,E]=m[y-1],w=g-M,A=v-E;h.bezierCurveTo(M+w*.35+.26,E+A*.35-.25,g-w*.35-.26,v-A*.35+.25,g,v)}}for(const[y,g]of[[1.75,.12],[1.44,.18],[1.21,.24],[1,.52],[.83,.36]])h.lineWidth=y*f,h.globalAlpha=g,h.strokeStyle=o.path,h.stroke()}n.roads.forEach(m=>x(m,2.15)),n.plots.forEach((m,f)=>{const y=n.keeps[f];for(const g of m)x([[g.x,g.z],[y.x,y.z]],1.24)});for(const m of[...n.keeps,...n.towers,...n.plots.flat(),...n.fortresses,...n.estates.flat()]){const f=n.keeps.includes(m)||n.fortresses.includes(m)?4.3:2.7;p(m.x,m.z,f*1.35,o.path,.97),p(m.x,m.z,f,"#765233",.6)}for(let m=0;m<19e3*Math.sqrt(a);m++){const f=l()*t-r,y=l()*i-s,g=_(f,y);h.fillStyle=g<1.4?l()<.5?"#fff0cd":"#844d32":l()<.5?o.light:o.shade,h.globalAlpha=.08+l()*.18,h.beginPath(),h.ellipse(f,y,.05+l()*.23,.04+l()*.08,l()*2,0,6.29),h.fill()}h.globalAlpha=1;for(let m=0;m<d;m++){const f=m/e-s;for(let y=0;y<u;y++){const g=y/e-r,v=hr(n,g,f)+Math.sin(g*3+f*2)*.05+l()*.05;v<.28&&(h.fillStyle=v<-.46?o.water:v<-.25?"#77bbc1":o.bank,h.fillRect(g,f,1.2/e,1.2/e))}}return c}function Ey(n,e,t){const{width:i,depth:r}=e,s=i/2,a=r/2,o=i*r/4160,l=Va(e.seed+179),c={},u=Ac[e.theme],d=e.theme==="winter",h=e.theme==="autumn",p=e.theme==="blossom",_=e.theme==="savanna",x=Ph(e,Math.min(20,Math.floor(2048/i))),m=new Pu(x);m.colorSpace=Ct,m.anisotropy=4;const f=[-s,-s+.52],y=[-a,-a+.52];if(e.bridges.length){for(let N=-21;N<=21;N++)f.push(N*.22);for(let N=-3*a+2;N<=3*a-2;N++)y.push(N/3)}f.push(s-.52,s),y.push(a-.52,a);const g=new _i(i,r,f.length-1,y.length-1).rotateX(-Math.PI/2),v=g.attributes.position,M=g.attributes.uv;for(let N=0;N<v.count;N++){const re=f[N%f.length],le=y[Math.floor(N/f.length)],ye=hr(e,re,le),he=Math.min(0,ye-.18)*.8;v.setXYZ(N,re,Math.max(-.9,he)-.03,le),M.setXY(N,re/i+.5,.5-le/r)}g.computeVertexNormals();const E=new wt(g,new Iu({map:m}));E.receiveShadow=!0,n.add(E);const w={value:0},A=new Em({color:u.water,shininess:10,specular:3361369});A.onBeforeCompile=N=>{N.uniforms.seconds=w,N.uniforms.ford={value:e.bridges.length?1:0},N.uniforms.shore={value:new Ze(s,a)},N.vertexShader=`varying vec2 groundCoord;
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
  `)};const S=new wt(new _i(480,260).rotateX(-Math.PI/2),A);S.position.y=-.31,S.receiveShadow=!0,n.add(S);const b=Ch(e),L=[],k=[],U=[],V=[],B=[];function H(N,re,le,ye,he=l()*6.28,D=0,xe=16777215,Pe=ye){(c[N]??=[]).push([re,D,le,ye,Pe,ye,he,xe]),["pine","oak","rock","cottage","ruin"].includes(N)&&(L.push({key:N,x:re,z:le,size:ye}),B.push([re,.003,le,ye*1.45,1,ye*1.45,he,16777215]))}for(const N of e.obstacles){const re=N.family==="trees",le=Math.round(N.r*N.r*(re?1.07:.94)),ye=re&&Math.abs(N.x)>s*.65&&N.z>a*.5&&N.x<0&&N.z<a-3&&N.x>-s+3;if(ye){H("cottage",N.x,N.z,1.2,.45),H("cart",N.x+2,N.z+.5,1,-.8);for(let he=-1;he<=1;he++)H("fence",N.x+he*1.7,N.z-2.2,.8,0)}for(let he=0;he<le;he++){const D=he*2.399,xe=Math.sqrt(he/le)*N.r*.94,Pe=N.x+Math.cos(D)*xe,Le=N.z+Math.sin(D)*xe;if(hr(e,Pe,Le)<.45||ye&&xe<3.2)continue;let fe="rock",I=.75+l()*.76;if(re){const Z=l();fe=Z<.09?"stump":Z<.2?"shrub":Z<(d?.94:h||p||_?.4:.66)?"pine":"oak",I*=.62+.37*(1-xe/N.r)+l()*.25}else he===0?fe=d?"crystal":"ruin":I*=.63;const q=fe==="oak"&&p?[16750552,16763102,16773855][he%3]:fe==="oak"&&_?[16759400,16552523,16766570][he%3]:fe==="oak"&&h?[16738097,16749358,16760650][he%3]:fe==="pine"&&d?12050167:16777215;H(fe,Pe,Le,I,void 0,0,q)}for(let he=0;he<N.r*2;he++){const D=l()*6.28,xe=N.r*(.8+l()*.26),Pe=N.x+xe*Math.cos(D),Le=N.z+xe*Math.sin(D);hr(e,Pe,Le)>.25&&H(l()<.5?"rock":"shrub",Pe,Le,.24+l()*.52)}}for(const N of e.bridges)H("bridge",0,N,1,0);for(let N=0;N<580*Math.sqrt(o);N++){const re=l()<.5?-1:1;let le=re*(s-.5+l()*.95),ye=l()*r-a;if(N%2&&(le=l()*i-s,ye=re*(a-.45+l()*.84)),e.bridges.length&&N%3===0){if(ls(e,ye,3.5))continue;le=Ua(ye)+re*(2.95+l()*.68)}const he=.19+l()*.53;H(N%4===0?"reeds":"rock",le,ye,he,void 0,-.29,16777215,he*.82)}for(let N=0;N<4500*o;N++){const re=l()*i-s,le=l()*r-a;if(hr(e,re,le)<.4)continue;if(b(re,le)<1.4){l()<.14&&H("rock",re,le,.055+l()*.14,void 0,-.035,16772297,.07);continue}const ye=l()<.106,he=u.flowers[N%3];for(let D=0;D<4;D++){const xe=re+l()*.5,Pe=le+l()*.5,Le=.08+l()*.17;k.push([xe,.016,Pe,Le,Le*1.35,Le,l()*6.28,d?9482171:h||_?10055725:N%2?6522932:8758840]),ye&&V.push([xe,Le*.59,Pe,.082,.07,.082,l()*4,he])}}for(let N=0;N<2400;N++){const re=(l()-.5)*(i+40),le=(l()-.5)*(r+26);hr(e,re,le)>-.48||U.push([re,-.295,le,.14+l()*1.2,1,.024+l()*.04,0,13303039])}const J=new yt,$=new He;function Q(N,re,le=!0){const ye=new fh(N.geometry,N.material,re.length);return re.forEach(([he,D,xe,Pe,Le,fe,I,q],Z)=>{J.position.set(he,D,xe),J.rotation.y=I,J.scale.set(Pe,Le,fe),J.updateMatrix(),ye.setMatrixAt(Z,J.matrix),ye.setColorAt(Z,$.set(q))}),ye.castShadow=le,ye.receiveShadow=le,n.add(ye),ye}function ce(N,re,le=!0){if((N.geometry.index?.count??N.geometry.attributes.position.count)/3*re.length<11e3)return Q(N,re,le);const he=new Map;for(const D of re){const xe=Math.floor((D[0]+s)/20)+16*Math.floor((D[2]+a)/17.34);he.has(xe)||he.set(xe,[]),he.get(xe).push(D)}for(const D of he.values())Q(N,D,le)}for(const[N,re]of Object.entries(c)){let le=t.getObjectByName(N);if((N==="pine"||N==="oak")&&(d||h||p&&N==="oak"||_)){const ye=le.geometry.clone(),he=ye.getAttribute("color");for(let D=0;D<he.count;D++){const xe=he.getX(D),Pe=he.getZ(D),Le=he.getY(D);if(Le<xe*.88)continue;const fe=.55+Le*.75;p?he.setXYZ(D,fe,fe*.86,fe*.95):d?he.setXYZ(D,fe*.65,fe*.85,fe):N==="oak"?he.setXYZ(D,fe,.58*fe,.22*fe):he.setXYZ(D,xe*1.8,Le*.87,Pe*.52)}le=new wt(ye,le.material)}ce(le,re)}const be=new Iu;ce(new wt(new xc(.36,1.35,3),be),k,!1),ce(new wt(new yc(1,0),be),V,!1);const F=Q(new wt(new _i(1,1).rotateX(-Math.PI/2),new Nn({transparent:!0,opacity:.46,depthWrite:!1})),U,!1),me=document.createElement("canvas");me.width=me.height=64;const ae=me.getContext("2d"),_e=ae.createRadialGradient(32,32,0,32,32,32);_e.addColorStop(0,"#15211dc4"),_e.addColorStop(1,"#15211d00"),ae.fillStyle=_e,ae.fillRect(0,0,64,64);const P=new Nn({map:new Pu(me),transparent:!0,depthWrite:!1}),O=new _i(2,2).rotateX(-Math.PI/2);return Q(new wt(O,P),B,!1),{atlas:x,scenery:L,shadowMat:P,plane:O,animate(N){w.value=N,F.position.x=.13*Math.sin(N*1.7),F.material.opacity=.37+Math.sin(N*1.9)*.1}}}const Mr={vale:"",rome:"Roman",vikings:"Norse",japan:"Japan"};function wy(n,e,t,i){const r=new Map(n.children.map(A=>[A.name,A])),s=new Map;for(const A of r.values()){const S=A.geometry.attributes._slot;S&&(s.set(A.geometry,Uint8Array.from({length:S.count},(L,k)=>S.getX(k))),A.geometry.deleteAttribute("_slot"));const b=A.geometry.attributes._motion;b?.isInterleavedBufferAttribute&&A.geometry.setAttribute("_motion",Gv(b))}const a=new Map,o=new Map,l=(A,S,b)=>S+(S==="neutral"?"":Mr[A.civ]??"")+b,c=(A,S,b,L)=>"Kit"+(Mr[A.civ]||"Vale")+S+b+L;function u(A,S,b){return l(A,S,b)+($e[b].speed?fs(A):"")}for(const A of Object.keys(Ot)){for(const S of["blue","red"])for(const b of[...t.troops,...t.structures]){const L=l({civ:A},S,b);if(!r.get(L)?.geometry.attributes.color)throw Error("Missing faction asset "+L)}for(const S of t.troops)for(const b of vi)for(const L of[1,2]){const k=c({civ:A},S,b,L),U=r.get(k)?.geometry;if(!U)throw Error("Missing equipment "+k);U.attributes._motion||U.setAttribute("_motion",new rm(new Uint8Array(U.attributes.position.count),1))}}function d(A,S){const b=s.get(A);if(!b)return A;const L=[0,...vi.map(V=>mt(S,V))],k=A.index.array.filter(V=>!L[b[V]]),U=new Zt;for(const[V,B]of Object.entries(A.attributes))U.setAttribute(V,B);return U.setIndex(new It(k,1)),U}function h(A,S,b){const L=u(A,S,b),k=r.get(l(A,S,b)).clone();if(!$e[b].speed||fs(A)==="0000")return k;if(!a.has(L)){const U=[d(k.geometry,A)];for(const Q of vi){const ce=mt(A,Q);ce&&U.push(r.get(c(A,b,Q,ce)).geometry)}const V=Hv(U);if(!V)throw Error("Incompatible equipment on "+L);let B=0;const H=new He(S==="red"?14756403:1599195),J=new He(S==="red"?7543090:1257843),$=V.attributes.color;for(const Q of U){const ce=s.get(Q);if(ce){for(let be=0;be<ce.length;be++)if(ce[be]>=5){const F=ce[be]===5?H:J;$.setXYZ(B+be,F.r,F.g,F.b)}}B+=Q.attributes.position.count}V.computeBoundingSphere(),a.set(L,V)}return k.geometry=a.get(L),k}function p(){for(const A of a.values())A.dispose();a.clear(),o.clear()}const _=new uh,x=new Is(-1,1,1,-1,.1,65),m=new Ia(16770501,2.24),f=new Ia(12970751,1.8);m.position.set(-4,7,5),f.position.set(2,4,-4),_.add(m,f,new Mh(15660543,15652526,1.75));const y=new Map;function g(A,S,b,L=0,k=!1){const U=A.width;if(!y.has(U)){const ae=new bi(U,U,{colorSpace:Ct,samples:4});y.set(U,{buffer:ae,bytes:new Uint8Array(U*U*4)})}const{buffer:V,bytes:B}=y.get(U),H=h(S,"blue",b);if(b==="Mill"&&!Mr[S.civ]){const ae=r.get("rotor").clone();ae.position.set(0,2.13,1.16),ae.rotation.z=.45,H.add(ae)}const J=$e[b].speed>0,$=b==="Knight";let Q=b==="Plot"?.22:i[b]*.42,ce=b==="Plot"?2.5:i[b]*.56;if(J){const ae=mt(S,"Helm")||mt(S,"Drill");Q=k?$?1.58:1.14:$?1.41:1.04,ce=k?($?1.16:.93)+(ae?.19:0):$?1.75:1.4}H.rotation.y=L,_.add(H),x.position.set(0,Q+(J?2.35:5.5),10),x.lookAt(0,Q,0),Object.assign(x,{left:-ce,right:ce,top:ce,bottom:-ce}),x.updateProjectionMatrix();const be=e.getRenderTarget();e.setRenderTarget(V),e.render(_,x),e.readRenderTargetPixels(V,0,0,U,U,B),e.setRenderTarget(be),_.remove(H);const F=A.getContext("2d"),me=F.createImageData(U,U);for(let ae=0;ae<U;ae++)me.data.set(B.subarray(ae*U*4,(ae+1)*U*4),(U-1-ae)*U*4);F.putImageData(me,0,0)}function v(A,S){const b=u(A,"blue",S);if(!o.has(b)){const L=document.createElement("canvas");L.width=L.height=128,g(L,A,S,.32,!0),o.set(b,L.toDataURL("image/png"))}return o.get(b)}let M="",E={};function w(A){const S=u(A,"blue","Guard");return S!==M&&(E=Object.fromEntries([...t.troops,...t.structures].map(b=>[b,v(A,b)])),M=S),E}return{key:u,piece:h,clear:p,paint:g,portrait:v,portraits:w}}const ui={library:"./models.glb",troops:["Guard","Ranger","Knight","Cleric"],structures:["Keep","Tower","Fortress","Plot","Barracks","Mill","Bastion"],upgradable:["Keep","Mill","Barracks","Bastion"],scenery:["pine","oak","rock","rotor","cottage","cart","fence","ruin","crystal","shrub","stump","reeds","bridge"]},Ih={Keep:7.35,Tower:5.15,Fortress:6.7,Plot:.6,Barracks:3.85,Mill:3.85,Bastion:4.85,Guard:1.9,Ranger:1.9,Knight:2.56,Cleric:2.1};function Lh(n){return n.kind==="Barracks"&&n.rank?4.15:n.kind==="Bastion"&&n.rank===2?5.5:n.kind==="Mill"&&n.rank===2?4.15:Ih[n.kind]}const zi=.762,Xl=Math.sqrt(1-zi*zi),Ay=Xl,Ry=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n));function fd(n,e){const t=n.material=n.material.clone(),i={walk:{value:0},strike:{value:0},wind:{value:0},hip:{value:e==="Knight"?.75:.4}};n.geometry.attributes._motion&&(t.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=`attribute float _motion; uniform float walk, strike, wind, hip;
`+r.vertexShader.replace("#include <begin_vertex>",`
    vec3 transformed=position;
    if(_motion>3.5){
      transformed.z+=.102*sin(wind*3.8+position.x*3.2)*clamp(position.x,0.,1.);
    }else if(_motion>.5){
      float theta=_motion<2.5?(_motion<1.5?walk:-walk):strike;
      vec2 pivot=_motion<2.5?vec2(hip,0.):vec2(.92,.02);
      float c=cos(theta),s=sin(theta);
      transformed.yz=mat2(c,s,-s,c)*(transformed.yz-pivot)+pivot;
    }`)},t.customProgramCacheKey=()=>"ironbound-rig-v1"),n.userData.pose=i}async function Cy(n){const e=new zv({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Gd;const t=new Vv,i=document.getElementById("model-library"),s=(i?await t.parseAsync(Uint8Array.from(atob(i.textContent),P=>P.charCodeAt(0)).buffer,""):await t.loadAsync(ui.library)).scene,a=["neutralTower","neutralFortress",...["neutral","blue","red"].map(P=>P+"Beacon"),...["blue","red"].flatMap(P=>Object.values(Mr).map(O=>P+O)).flatMap(P=>ui.upgradable.flatMap(O=>[1,2].map(N=>P+O+"Rank"+N))),...ui.scenery,...["blue","red"].flatMap(P=>[...ui.troops,...ui.structures].map(O=>P+O))];for(const P of a)if(!s.getObjectByName(P)?.geometry.attributes.color)throw Error("Missing asset "+P);const o=wy(s,e,ui,Ih);e.setClearColor(0,0);const l=new uh,c=new Is(-1,1,1,-1,.1,215),u=new Ia(16772295,2.05),d=new Mh(15332351,12827297,1.63);u.position.set(-39,60,21),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-49,right:49,top:50,bottom:-50,near:.1,far:160}),u.shadow.mapSize.set(2048,2048),u.shadow.normalBias=.028,u.shadow.bias=-14e-5,u.shadow.radius=2,l.add(u,d);const h={x:-21,z:3,span:26},p=new Map,_=[];let x,m,f,y="high",g=0;const v=()=>Math.min(58,Math.max(innerHeight<=550?24:26.5,36*innerHeight/innerWidth)),M=()=>at[f]??at.vale;let E=innerWidth/innerHeight,w=!1;function A(){const P=innerWidth/innerHeight,O=M(),N=O.keeps[w?1:0],re=O.width>80;Object.assign(h,{x:N.x+(w?-1:1)*(re?2.6:P<.85?5.5:5.9),z:N.z+(w?1:-1)*(re?1.65:P<.85?4:3.35),span:v()+(re?3:0)}),b()}function S(){const P=innerWidth/innerHeight,O=P<1!=E<1,N=M().keeps[w?1:0],re=Math.abs(h.x-N.x)<13&&Math.abs(h.z-N.z+(w?-3.35:3.35))<6;O&&re?A():O&&(h.span=Wt(h.span*E/P,21,v())),E=P,e.setPixelRatio(Math.min(devicePixelRatio,y==="high"?1.65:1)),e.setSize(innerWidth,innerHeight,!1),b()}function b(){const P=h.span/2,O=P*innerWidth/innerHeight,N=M(),re=Math.max(0,N.width/2+3-O),le=Math.max(0,N.depth/2+5-P/zi);h.x=Wt(h.x,-re,re),h.z=Wt(h.z,-le,le),Object.assign(c,{left:-O,right:O,top:P,bottom:-P}),c.position.set(h.x,100*zi,h.z+100*Xl),c.lookAt(h.x,0,h.z),c.updateProjectionMatrix()}function L(P){y=P,e.shadowMap.enabled=P!=="low",S()}window.addEventListener("resize",S),S();function k(P,O,N=0){const re=innerHeight/h.span;return[innerWidth/2+(P-h.x)*re,innerHeight/2+((O-h.z)*zi-N*Xl)*re]}function U(P,O){const N=innerHeight/h.span;return[h.x+(P-innerWidth/2)/N,h.z+(O-innerHeight/2)/N/zi]}function V(P,O=innerWidth/2,N=innerHeight/2){const[re,le]=U(O,N);h.span=Wt(h.span*P,12,Math.max(45,M().depth*.86,Math.min(85,innerHeight/innerWidth*42)));const[ye,he]=U(O,N);h.x+=re-ye,h.z+=le-he,b()}const B=new Set(s.children.map(P=>P.geometry)),H=new Set(s.children.map(P=>P.material));function J(P){const O=p.get(P);O&&(l.remove(O),O.children[0].material.dispose(),O.userData.wing?.material.dispose(),O.userData.beacon?.material.dispose(),p.delete(P))}function $(P,O){if(!$e[P.kind].speed)return;const N=p.get(P.id);if(!N)return;p.delete(P.id);const[re,,le]=N.children;le.visible=!1,re.userData.pose.walk.value=0,re.userData.pose.strike.value=0,_.push({root:N,start:O,side:P.id%2?1:-1,y:N.position.y})}function Q(P){for(let O=_.length-1;O>=0;O--){const{root:N,start:re,side:le,y:ye}=_[O],he=Math.min(1,(P-re)/.88),[D,xe]=N.children;if(he>=1){l.remove(N),D.material.dispose(),_.splice(O,1);continue}const Pe=Math.min(1,he*2.05);D.rotation.z=le*Pe*Pe*1.47,D.position.y=.28*Pe-Math.max(0,he-.54)*2,D.position.z=-.28*Pe,D.material.emissive.setRGB(.22*(1-Pe),.075*(1-Pe),0),xe.scale.setScalar(.85*(1-he)),N.position.y=ye}}function ce(P,O=!1){w=O,Q(1/0);for(const le of p.keys())J(le);if(o.clear(),g=0,f===P)return;if(m){const le=new Set,ye=new Set;m.traverse(he=>{he.geometry&&!B.has(he.geometry)&&le.add(he.geometry),he.material&&!H.has(he.material)&&ye.add(he.material),he.isInstancedMesh&&he.dispose()});for(const he of le)he.dispose();for(const he of ye)he.map?.dispose(),he.dispose();l.remove(m)}f=P;const N=at[P],re=N.width/80;u.position.set(-39,60,21).multiplyScalar(re),Object.assign(u.shadow.camera,{left:-49*re,right:49*re,top:50*re,bottom:-50*re,far:160*re}),u.shadow.camera.updateProjectionMatrix(),u.color.set(P==="frost"?16774109:P==="ford"?16768690:16772548),d.color.set(P==="frost"?14937087:15136255),d.intensity=P==="frost"?1.45:1.62,l.background=new He(4556947),m=new Zn,l.add(m),x=Ey(m,N,s)}const be=new Mc(.91,1,56).rotateX(-Math.PI/2),F=new Nn({color:9892863,transparent:!0,opacity:.94,depthWrite:!1});function me(P,O,N){const re=new Zn,le=o.piece(N,P.team,P.kind);if(le.castShadow=le.receiveShadow=!0,fd(le,P.kind),P.kind==="Mill"&&!Mr[N.civ]){const he=s.getObjectByName("rotor").clone();he.position.set(0,2.13,1.16),he.castShadow=he.receiveShadow=!0,le.add(he)}if(P.rank&&ui.upgradable.includes(P.kind)){const he=s.getObjectByName(O).clone();he.castShadow=he.receiveShadow=!0,fd(he,P.kind),re.userData.wing=he,le.add(he)}if(P.kind==="Fortress"){const he=s.getObjectByName(P.team+"Beacon").clone();he.material=he.material.clone(),he.material.emissive.set(P.team==="blue"?2403583:P.team==="red"?16734513:6668230),he.position.set(0,4.42,-.163),re.userData.beacon=he,le.add(he)}const ye=new wt(x.plane,x.shadowMat);if(ye.scale.setScalar(P.kind==="Keep"||P.kind==="Fortress"?4.6:$e[P.kind].speed?P.kind==="Knight"?1.19:.85:2.25),re.add(le,ye),$e[P.kind].speed){const he=new wt(be,F);he.scale.setScalar(P.kind==="Knight"?.86:.68),he.position.y=.024,re.add(he)}return re.name=O,re.userData.yaw=P.angle||0,p.set(P.id,re),l.add(re),re}function ae(P,O,N=!1,re=[],le=0){b();const ye=P.time+le,he=Wt(ye-g,0,.09);g=ye,Q(ye);const D=new Set;for(const xe of[...P.sites,...P.units]){if(!le&&!gn(P,"blue",xe))continue;const Pe=Yt(P,xe.team),Le=o.key(Pe,xe.team,xe.kind)+(xe.rank&&ui.upgradable.includes(xe.kind)?"Rank"+xe.rank:"");D.add(xe.id);let fe=p.get(xe.id);if(fe?.name!==Le){const z=fe?.userData;J(xe.id),fe=me(xe,Le,Pe),z&&$e[xe.kind].speed&&Object.assign(fe.userData,z)}const[I,q]=fe.children,Z=I.userData.pose,De=!!$e[xe.kind].speed,ge=Math.abs(xe.x)<4.05&&at[f].bridges.some(z=>Math.abs(z-xe.z)<2.82);fe.position.set(xe.x,ge?.061:0,xe.z),q.position.y=.01;const C=fe.userData;if(Z.wind.value=N?0:ye+xe.id,De){fe.children[2].visible=re.includes(xe.id);const z=xe.kind==="Knight",te=z?14:11,se=N?Number(xe.moving):eh.damp(C.stride??0,Number(xe.moving),16,he);C.stride=se;const ee=se*Math.sin(ye*te+xe.id*1.43),Te=!N&&!xe.target&&!xe.windup?(1-se)*Math.sin(ye*1.78+xe.id*2.73):0,Me=xe.windup?1-xe.windup.left/xe.windup.duration:0,Re=Wt(1-($e[xe.kind].cooldown-xe.cooldown)*5,0,1),Ie=Me?Math.sin(Me*Math.PI*.93):0;C.yaw+=Ry(C.yaw,xe.angle)*Math.min(1,he*18),fe.rotation.y=C.yaw+Te*.046,Z.walk.value=ee*.54,Z.strike.value=(Ie*-.68+Re*1.14)*(xe.kind==="Guard"?1:.36)+Te*.056,I.rotation.x=ee*.039-Ie*.13+Re*.21,I.rotation.z=ee*.046+Te*.012,I.position.y=Math.abs(ee)*.066+(N?0:.012*Math.sin(ye*2.7+xe.id)),I.position.z=Re*.22-Ie*.08}else if(fe.rotation.y=(xe.team==="red"?-1:1)*(xe.kind==="Keep"?.43:xe.kind==="Plot"?0:.21),I.scale.y=xe.left?.12+.88*(1-xe.left/xe.total):1,xe.kind==="Mill"&&!Mr[Pe.civ]&&(I.children[0].rotation.z=N?.25:ye*.73),C.beacon){const z=N?0:Math.sin(ye*2.21+xe.id);C.beacon.position.y=4.42+.093*z,C.beacon.rotation.y=N?.43:.71*ye,C.beacon.material.emissiveIntensity=.67+z*.19}const T=Math.max(0,1-(ye-(C.hitAt??-1))/.18);if(I.material.emissive.setRGB(.88*T,.22*T,.1*T),O===xe.id&&I.material.emissive.addScalar(.075),C.wing&&(C.wing.userData.pose.wind.value=Z.wind.value,C.wing.material.emissive.copy(I.material.emissive)),xe.kind==="Keep"&&!xe.hp){const z=N?1:Math.min(1,le/1.1);I.position.y=-4.5*z*z,I.rotation.z=.19*z,I.rotation.x=.08*z,I.position.x=Math.sin(le*43)*.05}}for(const xe of p.keys())D.has(xe)||J(xe);N||x.animate(ye),e.render(l,c)}function _e(P,O){const N=p.get(P);N&&(N.userData.hitAt=O)}return{cam:h,screen:k,ground:U,home:A,zoom:V,setup:ce,render:ae,adjust:b,hit:_e,fall:$,setQuality:L,wardrobe:o,renderer:e,get terrain(){return x},get tilt(){return zi}}}const Yn=4,ss=Math.max(...Object.values(at).map(n=>n.width))+40,as=Math.max(...Object.values(at).map(n=>n.depth))+44,Dh="rgba(5,16,36,.63)";let Ui,No,pd,Fo=-1;function md(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function Py(n){if(!Ui){Ui=md(ss*Yn,as*Yn),No=md(160,160);const t=No.getContext("2d"),i=t.createRadialGradient(80,80,0,80,80,80);i.addColorStop(0,"#000"),i.addColorStop(.83,"#000"),i.addColorStop(1,"#0000"),t.fillStyle=i,t.fillRect(0,0,160,160)}if(pd===n&&n.time>=Fo&&n.time-Fo<.05)return Ui;const e=Ui.getContext("2d");e.globalCompositeOperation="copy",e.fillStyle=Dh,e.fillRect(0,0,Ui.width,Ui.height),e.globalCompositeOperation="destination-out";for(const t of[...n.sites,...n.units]){if(t.team!=="blue")continue;const i=nc(t)*Yn*1.08;i&&e.drawImage(No,(t.x+ss/2)*Yn-i,(t.z+as/2)*Yn-i,2*i,2*i)}return pd=n,Fo=n.time,Ui}function Uh(n,e,t){const i=Py(e);if(!t){const l=at[e.map];n.drawImage(i,(ss-l.width)/2*Yn,(as-l.depth)/2*Yn,l.width*Yn,l.depth*Yn,0,0,n.canvas.width,n.canvas.height);return}const[r,s]=t(-ss/2,-as/2),[a,o]=t(ss/2,as/2);n.drawImage(i,r,s,a-r,o-s),n.fillStyle=Dh,r>0&&n.fillRect(0,0,r,innerHeight),a<innerWidth&&n.fillRect(a,0,innerWidth-a,innerHeight),s>0&&n.fillRect(r,0,a-r,s),o<innerHeight&&n.fillRect(r,o,a-r,innerHeight-o)}const ko=new Map;function Iy(n){if(ko.has(n))return ko.get(n);const e=Ph(n,6),t=e.getContext("2d"),i=Va(n.seed);t.setTransform(6,0,0,6,e.width/2,e.height/2);for(const r of n.obstacles){t.fillStyle=Ac[n.theme].pine+"ad";for(let s=0;s<r.r*r.r*3;s++){const a=i()*6.28,o=Math.sqrt(i())*r.r;t.beginPath(),t.arc(r.x+o*Math.cos(a),r.z+o*Math.sin(a),.36+i()*.63,0,6.29),t.fill()}}for(const r of n.bridges)t.fillStyle="#965f36",t.fillRect(-4,r-2.5,8,5),t.fillStyle="#d6a967",t.fillRect(-4,r-2.15,8,4.3);return t.fillStyle="#17202d40",t.fillRect(-n.width/2,-n.depth/2,n.width,n.depth),ko.set(n,e),e}function ql(n,e,t,i,r,s=null){const a=n.getContext("2d"),o=n.width/e.width,l=n.height/e.depth,c=f=>n.width/2+f*o,u=f=>n.height/2+f*l;a.drawImage(Iy(e),0,0,n.width,n.height),t?.fog&&Uh(a,t);const d=t?t.sites:[...e.keeps.map((f,y)=>({...f,kind:"Keep",team:y?"red":"blue"})),...e.towers.map(f=>({...f,kind:"Tower",team:"neutral"})),...e.fortresses.map(f=>({...f,kind:"Fortress",team:"neutral"}))];for(const f of d){if(f.kind==="Plot"||t&&!gn(t,"blue",f))continue;const y=f.kind==="Keep",g=f.kind==="Tower",v=f.kind==="Fortress",M=y||v?15:g?11:7;if(a.save(),a.translate(c(f.x),u(f.z)),g&&a.rotate(Math.PI/4),a.fillStyle=mr[f.team],a.strokeStyle="#141c2a",a.lineWidth=3,a.fillRect(-M,-M,2*M,2*M),a.strokeRect(-M,-M,2*M,2*M),v){a.fillStyle="#182538",a.fillRect(-10,-9,20,6),a.fillRect(-8,-4,16,13);for(const E of[-6,2])a.fillRect(E,-9,4,3);a.fillStyle=mr[f.team],a.fillRect(-3,3,6,8);for(const E of[-6,2])a.fillRect(E,-9,4,3)}y&&(a.fillStyle="#172c40",a.beginPath(),a.moveTo(-10,-7),a.lineTo(-5,-2),a.lineTo(0,-9),a.lineTo(5,-2),a.lineTo(10,-7),a.lineTo(7,7),a.lineTo(-7,7),a.fill()),a.restore()}if(!t)return;const h=t.units.find(f=>r.includes(f.id)&&(f.orders?.length||f.captureId)),p=s?s.route??t.route:h?[h,...h.orders??[]]:t.route;if(p?.length){const f=s||h||t.sites[0];a.save(),a.lineWidth=4,a.strokeStyle=a.fillStyle=h?"#ffeba9":"#98f0ff",a.shadowColor="#081221",a.shadowBlur=4;let y=f;for(const g of p){const v=g.waypoint||g.goal||g;Number.isFinite(v.x+v.z)&&(a.beginPath(),a.moveTo(c(y.x),u(y.z)),a.lineTo(c(v.x),u(v.z)),a.stroke(),a.beginPath(),a.arc(c(v.x),u(v.z),6,0,Math.PI*2),a.fill(),y=v)}a.restore()}if(t.rally&&!s?.route){const f=c(t.rally.x),y=u(t.rally.z);a.fillStyle="#baf4ff",a.strokeStyle="#16365c",a.lineWidth=2,a.beginPath(),a.moveTo(f,y),a.lineTo(f,y-26),a.lineTo(f+19,y-19),a.lineTo(f,y-10),a.closePath(),a.fill(),a.stroke()}const _=t.sites[0];_.hp<_.maxHp&&t.units.some(f=>f.team==="red"&&Math.hypot(f.x-_.x,f.z-_.z)<11)&&(a.strokeStyle="#ffe3a0",a.lineWidth=4,a.beginPath(),a.arc(c(_.x),u(_.z),27+5*Math.sin(t.time*5),0,2*Math.PI),a.stroke());for(const f of t.units){if(!gn(t,"blue",f))continue;const y=c(f.x),g=u(f.z);a.fillStyle=mr[f.team],a.lineWidth=1.8,a.strokeStyle=r.includes(f.id)?"#fffed9":"#10243b",a.beginPath(),a.arc(y,g,5,0,Math.PI*2),a.fill(),a.stroke()}const[x,m]=i.ground(0,0);a.lineWidth=3,a.strokeStyle="#fff8d9",a.strokeRect(c(x),u(m),(i.cam.x-x)*2*o,(i.cam.z-m)*2*l)}const Nh={Drill:"blade",Shield:"hold",Armor:"armor",Helm:"helm",Repair:"home"},Ly={atlas:"M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17",expand:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",route:"M7 19H17a4 4 0 0 0 0-8H8a3 3 0 0 1 0-6H19m-4-3 4 3-4 3M7 19a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0",staff:"M12 2a5 5 0 1 0 .01 10A5 5 0 0 0 12 2M12 5v4M10 7h4M12 12v10M9 15h6",blade:"M7 14 17 4l5-2-2 5-10 10M4 12l8 8M3 21l5-5M2 19l3 3M13 11l5-5",armor:"M3 5l5-3q1 6 8 0l5 3q-4 4-1 8l-2 8-6-2-6 2-2-8Q7 9 3 5ZM5 11l7 3 7-3M12 14v5",helm:"M4 13v-2a8 8 0 0 1 16 0v2l-3 8-3-2v-5l4-2M4 13l3 8 3-2v-5l-4-2M3 11h18M12 3v13",army:"M12 3a3 3 0 1 0 .01 6A3 3 0 0 0 12 3M5 21v-4a7 6 0 0 1 14 0v4ZM4 7a2 2 0 1 0 .01 4A2 2 0 0 0 4 7M5 14q-4 0-4 5h4M20 7a2 2 0 1 0 .01 4A2 2 0 0 0 20 7M19 14q4 0 4 5h-4",tower:"M5 3v5l2 3-1 9H4v2h16v-2h-2l-1-9 2-3V3h-3v3h-3V3h-2v3H8V3ZM12 14v3M7 10h10",move:"M3 12h17m-6-6 6 6-6 6M4 5l5 7-5 7",hold:"M12 2Q9 5 3 5v7q0 6 9 10 9-4 9-10V5q-6 0-9-3ZM12 6v12",heal:"M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z",flag:"M5 22V3c6-4 8 5 15 1v10c-6 4-9-5-15-1",pause:"M7 5h2v14H7ZM15 5h2v14h-2Z",home:"M2 11 12 3l10 8-3-1v11h-5v-7h-4v7H5V10Z",book:"M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15M5 9l4 1M15 10l4-1M5 13l4 1M15 14l4-1",cog:"M10 2h4l1 3 2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-4 2-2v-2L2 9l2-4 3 1 2-1ZM12 8a4 4 0 1 0 .01 8A4 4 0 0 0 12 8",close:"M5 5 19 19M19 5 5 19",lock:"M5 10h14v11H5ZM8 10V6a4 4 0 1 1 8 0v4M12 14v3",play:"M6 3 21 12 6 21Z",back:"M21 12H3L11 4M3 12l8 8",check:"M3 12l6 6L21 5"},ws=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+Ly[n]+'"/></svg>';function Dy(){document.querySelectorAll("[data-icon]").forEach(n=>n.innerHTML=ws(n.dataset.icon))}let st,Ur,Hi,Kl,Oo=0,_a=0,br;const os={};function Rc(n){br=n,st&&(Ur.gain.setTargetAtTime(br.effects/100,st.currentTime,.04),Hi.gain.setTargetAtTime(br.music/100,st.currentTime,.15))}function jl(){const n=window.AudioContext||window.webkitAudioContext;if(n){if(!st||st.state==="closed"){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}st=new n,_a=0;for(const i of Object.keys(os))delete os[i];Ur=st.createGain(),Hi=st.createGain();const e=st.createDynamicsCompressor();e.connect(st.destination),Ur.connect(e),Hi.connect(e),Rc(br),Kl=st.createBuffer(1,Math.round(st.sampleRate*.5),st.sampleRate);const t=Kl.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}if(st.state!=="running"){st.resume().catch(()=>{});const e=st.createBufferSource();e.buffer=st.createBuffer(1,1,st.sampleRate),e.connect(st.destination),e.start()}}}function Uy(){for(const e of["pointerdown","pointerup","touchend","click","keydown"])window.addEventListener(e,jl,{capture:!0,passive:!0});const n=()=>{st&&!document.hidden&&st.state!=="running"&&jl()};document.addEventListener("visibilitychange",n),window.addEventListener("pageshow",n),window.addEventListener("focus",n)}function Mt(n,e,t,i="triangle",r=0,s=0,a=Ur,o=.009){const l=st.currentTime+r,c=st.createOscillator(),u=st.createGain();c.type=i,c.frequency.setValueAtTime(n,l),s&&c.frequency.exponentialRampToValueAtTime(s,l+t),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(e,l+o),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(u).connect(a),c.start(l),c.stop(l+t+.01)}function ur(n,e,t){const i=st.currentTime,r=st.createBufferSource(),s=st.createBiquadFilter(),a=st.createGain();r.buffer=Kl,s.type="bandpass",s.frequency.value=n,s.Q.value=1.25,a.gain.setValueAtTime(t,i),a.gain.exponentialRampToValueAtTime(.001,i+e),r.connect(s).connect(a).connect(Ur),r.start(),r.stop(i+e)}function Et(n){if(!st||!br.effects||st.state!=="running")return;const e=st.currentTime;if(!(os[n]!=null&&e-os[n]<(n==="hit"?.075:.095)))switch(os[n]=e,n){case"select":Mt(350,.055,.09),Mt(525,.035,.11,"sine",.045);break;case"order":ur(840,.13,.16),Mt(190,.14,.16,"triangle",0,105);break;case"error":Mt(164,.1,.28,"triangle",0,92);break;case"forge":ur(2480,.12,.14),Mt(214,.12,.13,"sine",0,89);for(const t of[659,1330,1977])Mt(t,.052,.43,"sine");Mt(988,.063,.52,"sine",.095);break;case"blessing":Mt(622,.052,.32,"sine"),Mt(932,.032,.36,"sine",.055);break;case"impact":ur(810,.2,.25),Mt(134,.15,.17,"sine",0,46);break;case"buy":Mt(784,.075,.23),Mt(1175,.07,.3,"sine",.07);break;case"spawn":case"build":Mt(293,.11,.42),Mt(440,.12,.52,"triangle",.13);break;case"hit":ur(1750,.16,.25),Mt(124,.14,.11,"sine",0,50),Mt(1730,.024,.22,"sine");break;case"death":ur(330,.32,.32),Mt(108,.17,.34,"triangle",0,39);break;case"shot":ur(3100,.21,.12),Mt(758,.023,.21,"sine",0,302);break;case"raid":for(const t of[110,165,220])Mt(t,.063,1.9,"triangle",0,t*.94,Ur,.09);break;case"cast":case"capture":case"victory":case"defeat":{({victory:[293,440,587,740,880,1175],defeat:[293,277,220,164,147],capture:[392,494,587],cast:[659,784,988,1175]})[n].forEach((i,r)=>Mt(i,.095,1.4,"triangle",r*.143));break}}}function Ny(n){if(!st||st.state!=="running"||!br.music||document.hidden||_a>st.currentTime+.06)return;const e=Oo%8,t=Math.floor(Oo/8)%8,i=[146.83,130.81,98,110,146.83,174.61,130.81,110][t],r=[0,3,4,7].includes(t),s=r?1.1892:1.2599,a=[1,1.498,2,s*2,1.498,2,2.996,2];if(!e)for(const o of[.5,1,1.498,s])Mt(i*o,.073,5.9,"sine",0,0,Hi,.82);(e%2===0||n)&&Mt(i*a[e],.085,1.85,"triangle",0,0,Hi,.026),[0,3,6].includes(e)&&t%2&&Mt(i*[2.996,2*s,2][e/3],.069,2.3,"sine",0,0,Hi,.21),n&&e%4===0&&Mt(97,.093,.5,"sine",0,46,Hi),_a=Math.max(st.currentTime,_a)+(n?.42:.55),Oo++}const Bo=["Base","I","II"];function Fy(n,e,t,i,r,s,a){const o=r?n.game:null,l=n.view.wardrobe,c={civ:o?.civ??s?.civ??i,upgrades:{...o?.upgrades??s?.upgrades}};let u=o?.units.find(y=>y.team==="blue"&&n.ids.includes(y.id))?.kind??"Guard",d=.38;const h=(y,g)=>'<button data-nation="'+y+'">'+g+"</button>";e("armory",`
    <div class="armoryHead"><h2 id="heading">Armory</h2>
    ${o?'<div class="purse">'+Ot[o.civ].name+' · <i class="coin"></i><span id="purse"></span></div>':'<div class="options">'+Object.entries(Ot).map(([y,g])=>h(y,g.short)).join("")+"</div>"}</div>
    <div class="unitTabs">${jn.map(y=>'<button data-role="'+y+'"></button>').join("")}</div>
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
        ${vi.map(y=>`<div class="item" id="item${y}">
          ${ws(Nh[y])}
          <div><strong>${on[y].title}</strong> <em></em><small></small></div>
          <div class="rankChoice">${Bo.map((g,v)=>'<button aria-label="'+on[y].title+" "+g+'" data-piece="'+y+'" data-rank="'+v+'">'+g+"</button>").join("")}</div>
          ${o?'<button class="purchase" data-buy="'+y+'"></button>':""}
        </div>`).join("")}
      </div>
    </div>
    <div class="armoryNote"><span id="armoryHelp"></span>
    <div class="armoryActions">
    ${o?"":'<button id="trySquad" class="primary">Try squad</button>'}
    <button id="leaveArmory" class="${o?"primary":"action"}">${o?"Return to battle":"Done"}</button></div></div>`);const p=K("#mannequin"),_=()=>l.paint(p,c,u,d),x=(y,g)=>{y.classList.toggle("active",g),y.setAttribute("aria-pressed",String(g))};function m(){_();const y=o&&fs(o)!==fs(c);if(K("#gearStatus").textContent=!o||y?"Preview":"Equipped",K("#armoryHelp").textContent=o?y?"Preview only. Buy the next rank to equip it on all troops this battle.":"Battle paused. Purchases equip your whole army. "+Xi(c,u):Xi(c,u),o&&(K("#purse").textContent=Math.floor(o.gold)+" gold"),n.lesson){const M=mt(o,"Drill")===2;K("#armoryHelp").textContent=M?"Rank II equipped. Return to battle to finish the tutorial.":"Preview the ranks, then buy Weapons II for your army.",K("#leaveArmory").classList.toggle("lesson-target",M),K('[data-buy="Drill"]').classList.toggle("lesson-target",!M)}p.setAttribute("aria-label",Be(c,u)+" equipment preview");for(const M of Ft("[data-nation]"))x(M,M.dataset.nation===c.civ);for(const M of Ft("[data-role]")){const E=M.dataset.role;x(M,E===u),M.dataset.civ!==c.civ&&(M.dataset.civ=c.civ,M.innerHTML='<img alt="" src="'+l.portrait({civ:c.civ},E)+'"><span>'+Be(c,E)+"<small>"+mi[E]+"</small></span>")}for(const M of Ft("[data-piece]")){const E=M.dataset.piece,w=Number(M.dataset.rank);x(M,w===mt(c,E)),M.classList.toggle("owned",!!o&&w===mt(o,E))}const g=Tr(c,u),v=Tr(o??{civ:c.civ},u);K(".attributes").innerHTML=[["hp","Health"],g.heal?["heal","Healing"]:["damage","Attack"],["armor","Armor"],["rangedBlock","Ranged block"]].map(([M,E])=>"<div>"+E+'<b class="'+(g[M]===v[M]?"":g[M]>v[M]?"gain":"loss")+'">'+g[M]+"</b></div>").join("");for(const M of vi){const E=K("#item"+M),w=on[M],A=mt(c,M),S=tf(c,u,M);E.querySelector("em").textContent=S[A-1]??"Standard";const b=u==="Cleric"&&M==="Drill";if(M==="Drill"){E.querySelector("svg").outerHTML=ws(b?"staff":"blade");for(const L of E.querySelectorAll("[data-rank]"))L.setAttribute("aria-label",(b?"Staves":w.title)+" "+Bo[L.dataset.rank])}if(E.querySelector("strong").textContent=b?"Staves":w.title,E.querySelector("small").textContent=(b?"+4 healing":w.effect)+" per rank",o){const L=E.querySelector(".purchase"),k=Wi(o,M);L.disabled=!k||o.gold<k||!!n.lesson&&M!=="Drill",L.title=k?S[mt(o,M)]+" · "+w.description:"Fully upgraded",L.innerHTML=k?"<span>Buy "+Bo[mt(o,M)+1]+'</span><span><i class="coin"></i>'+k+"</span>":"Max"}}}for(const y of Ft("[data-nation]"))y.onclick=()=>{c.civ=y.dataset.nation,m()};for(const y of Ft("[data-role]"))y.onclick=()=>{u=y.dataset.role,m()};for(const y of Ft("[data-piece]"))y.onclick=()=>{c.upgrades[y.dataset.piece]=Number(y.dataset.rank),Et("select"),m()};for(const y of Ft("[data-buy]"))y.onclick=()=>{const g=y.dataset.buy;n.lesson&&g!=="Drill"||n.issue("upgrade",g)||(c.upgrades={...o.upgrades},Et("forge"),n.redraw(),n.save(),m())};K("#baseSet").onclick=()=>{c.upgrades={...o?.upgrades},m()},K("#maxSet").onclick=()=>{c.upgrades=Object.fromEntries(vi.map(y=>[y,2])),m()},o||(K("#trySquad").onclick=()=>a(c)),K("#leaveArmory").onclick=t,K("#turnLeft").onclick=()=>{d-=Math.PI/4,_()},K("#turnRight").onclick=()=>{d+=Math.PI/4,_()};let f;p.onpointerdown=y=>{p.setPointerCapture(y.pointerId),f=y.clientX},p.onpointermove=y=>{p.hasPointerCapture(y.pointerId)&&(d+=(y.clientX-f)*.018,f=y.clientX,_())},m()}const La="0.6.2",Fh=[`v=0\r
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
`],gd=n=>btoa(n).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,""),_d=n=>atob(n.replaceAll("-","+").replaceAll("_","/"));function ky({version:n,type:e,id:t,map:i,fog:r,host:s,guest:a,sdp:o}){if(/[^\x09\x0a\x0d\x20-\x7e]/.test(o))throw Error("Unsupported connection details");const l=[n,e,t,i,Number(r),s,a||""].join("|"),c=o.replace(/a=fingerprint:sha-256 ((?:[A-F0-9]{2}:){31}[A-F0-9]{2})/g,(d,h)=>"a=fingerprint:sha-256 "+gd(h.split(":").map(p=>String.fromCharCode(parseInt(p,16))).join(""))),u=Fh.reduce((d,h,p)=>d.replaceAll(h,String.fromCharCode(128+p)),c);return"IB2-"+gd(l+`
`+u)}function Oy(n){const e=n.trim().split("#join=").at(-1).replace(/\s/g,"");if(e.startsWith("IB1-"))return JSON.parse(atob(e.slice(4)));if(!/^IB2-[A-Za-z0-9_-]+$/.test(e))throw Error();const t=_d(e.slice(4)),i=t.indexOf(`
`);if(i<0||i>200)throw Error();const[r,s,a,o,l,c,u]=t.slice(0,i).split("|");if(l!=="0"&&l!=="1")throw Error();const d=t.slice(i+1).replace(/[\x80-\xff]/g,h=>{const p=Fh[h.charCodeAt(0)-128];if(!p)throw Error();return p}).replace(/\x01([\w-]{43})/g,(h,p)=>Array.from(_d(p),_=>_.charCodeAt(0).toString(16).padStart(2,"0").toUpperCase()).join(":"));if(d.length>24e3||d.includes(""))throw Error();return{version:r,type:s,id:a,map:o,fog:l==="1",host:c,guest:u||void 0,sdp:d}}function By(n){const e=location.protocol==="file:"?new URL("https://bossownes.github.io/ironbound/"):new URL(location.pathname,location.origin);return e.hash="join="+n,e.href}function la(n,e){let t;try{if(n.length>24e3||(t=Oy(n),!t||t.type!==e||typeof t.sdp!="string"||t.sdp.length>24e3||!/^m=application /m.test(t.sdp)||/^m=(?!application )/m.test(t.sdp)||typeof t.id!="string"||!/^[a-f0-9]{24}$/.test(t.id)||!xa.includes(t.map)||typeof t.fog!="boolean"||!["host",...e==="answer"?["guest"]:[]].every(c=>typeof t[c]=="string"&&Object.hasOwn(Ot,t[c]))))throw Error()}catch{throw Error(e==="offer"?"Paste a complete invitation from the host.":"Paste the complete reply from your guest.")}if(t.version!==La)throw Error("Different game version. Both players need v"+La+".");const{id:i,map:r,fog:s,host:a,guest:o,sdp:l}=t;return{id:i,map:r,fog:s,host:a,guest:o,sdp:l,type:e}}function zy(n,e,t){const i=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]});let r,s=!1,a,o,l=t,c,u=Date.now(),d=0;function h(){s||(s=!0,clearTimeout(a),clearInterval(c),r?.close(),i.close())}function p(){s||(h(),l())}function _(f){if(!s){if(r?.readyState!=="open"||r.bufferedAmount>65536)return p();try{r.send(JSON.stringify(f))}catch{p()}}}function x(f){if(r||f.label!=="ironbound"||!f.ordered)return p();r=f,f.onclose=f.onerror=p,f.onmessage=({data:y})=>{if(s)return;if(typeof y!="string"||y.length>2048||++d>240)return p();let g;try{g=JSON.parse(y)}catch{return p()}if(!Array.isArray(g))return p();u=Date.now(),g[0]!=="ping"&&o?.(g)},f.onopen=()=>{s||(clearTimeout(a),u=Date.now(),c=setInterval(()=>{if(d=0,Date.now()-u>3e4)return p();_(["ping"])},2e3),e())}}n?i.ondatachannel=f=>x(f.channel):x(i.createDataChannel("ironbound")),i.onconnectionstatechange=()=>{i.connectionState==="failed"&&p()};async function m(f){if(await i.setLocalDescription(n?await i.createAnswer():await i.createOffer()),i.iceGatheringState!=="complete"&&await new Promise(y=>{const g=setTimeout(v,4500);function v(){clearTimeout(g),i.onicegatheringstatechange=null,y()}i.onicegatheringstatechange=()=>{i.iceGatheringState==="complete"&&v()}}),!s)return ky({...f,version:La,type:i.localDescription.type,sdp:i.localDescription.sdp})}return{close:h,send:_,describe:m,listen(f,y){o=f,l=y},async accept({type:f,sdp:y}){await i.setRemoteDescription({type:f,sdp:y}),!n&&r?.readyState!=="open"&&(a=setTimeout(p,25e3))}}}function Hy({show:n,headline:e,button:t,group:i},r,s,a,o){let l,c,u;const d=(M,E)=>n("lobby",e("Multiplayer · Private 1v1",M)+E);function h(){l?.close(),l=null}function p(M){h(),d("Connection ended",'<p role="alert"></p>'+i(t("retry-link","Try again",!0),t("leave-link","Main menu"))),K("#content p").textContent=M,K("#retry-link").onclick=_,K("#leave-link").onclick=a}function _(){d("Challenge a friend","<p>Defend your headquarters and destroy theirs. Each player sees their own army in blue. Solo saves and medals stay untouched.</p>"+i(t("host","Host match",!0),t("join","Join match"))+'<p class="link-note">Share codes privately with someone you trust. A direct WebRTC connection can reveal your IP address to the other player. Google STUN helps find a route. Some networks block direct play.</p>'),K("#host").onclick=()=>f(!1),K("#join").onclick=()=>f(!0)}const x=(M,E,w=!1)=>`<label class="link-field">${E}<textarea id="${M}" spellcheck="false" autocomplete="off" autocapitalize="off" maxlength="24000" ${w?"readonly":""}></textarea></label>`,m=M=>at[M.map].name+(M.fog?" · Fog on":" · Fog off")+" · Host plays "+Ot[M.host].short;function f(M,E=""){c=M,d(M?"Join match":"Host match",'<div class="link-options"><label>Your army<select id="duel-civ">'+wd()+"</select></label>"+(M?"":'<label>Battlefield<select id="duel-map">'+xa.map(w=>`<option value="${w}">${at[w].name}</option>`).join("")+'</select></label><label class="link-fog"><input type="checkbox" checked id="duel-fog"> Fog of war</label>')+"</div>"+(M?E?"<p>Choose an army and send your reply to the host. Join only someone you trust. Direct play can reveal your IP address and uses Google STUN.</p>":x("incoming","Paste the host’s link or invitation code"):"<p>Share a private link with a friend. Keep this window open for their reply.</p>")+'<p id="link-status" role="status"></p>'+i(t("make-code",M?"Create reply":"Create invite link",!0),t("link-back","Back"))),K("#duel-civ").value=r,K("#link-back").onclick=_,E?K("#link-status").textContent=m(la(E,"offer")):M&&(K("#incoming").oninput=()=>{try{K("#link-status").textContent=m(la(K("#incoming").value,"offer"))}catch{K("#link-status").textContent=""}}),K("#make-code").onclick=()=>v(E)}function y(){const M=[u.id,u.map,u.fog,u.host,u.guest].join("/");function E(){const w=l;l=null,s(u,c,w)}l.listen(([w,A])=>{if(A!==M||w!==(c?"start":"ready"))return p("The match settings changed. Exchange fresh codes.");if(c)return E();d("Both armies ready","<p>"+m(u)+" · Guest plays "+Ot[u.guest].short+"</p><p>Opening Pause or Armory pauses both armies. The match runs at 1×.</p>"+i(t("start-duel","Start match",!0))),K("#start-duel").onclick=()=>{l.send(["start",M]),l&&E()}},g),c&&(d("Connected","<p>"+m(u)+'</p><p role="status">Waiting for the host to start. Keep this window open.</p>'),l.send(["ready",M]))}function g(){p("Could not reach the other player. Check both windows are open and try fresh codes or the same Wi-Fi network.")}async function v(M){const E=K("#duel-civ").value;let w;if(c){try{w=la(M||K("#incoming").value,"offer")}catch(S){K("#link-status").textContent=S.message;return}u={id:w.id,map:w.map,fog:w.fog,host:w.host,guest:E}}else u={id:Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,"0")).join(""),map:K("#duel-map").value,fog:K("#duel-fog").checked,host:E};if(!window.RTCPeerConnection)return p("This browser does not support WebRTC. Try a current browser with direct connections enabled.");d("Preparing match",'<p role="status">Gathering connection details…</p>');let A;try{if(A=l=zy(c,y,g),c&&await A.accept(w),l!==A)return;const S=await A.describe(u);if(l!==A)return;const b=c?S:By(S),L=c?{text:b}:{title:"Join my Ironbound match",url:b},k=!!navigator.share&&(!navigator.canShare||navigator.canShare(L));d(c?"Send your reply":"Invite a friend","<p>"+m(u)+"</p>"+(c?"":"<p>Your friend opens the link, chooses an army and sends you one reply.</p>")+i(k?t("share-code",c?"Share reply":"Share invite link",!0):"",t("copy-code",c?"Copy reply":"Copy invite link",!k))+'<details class="invite-detail"><summary>'+(c?"Show reply":"Show invite link")+"</summary>"+x("outgoing",c?"Reply code":"Private link",!0)+"</details>"+(c?"<p>Keep this window open. The host enters your reply and starts the match.</p>":x("incoming","Paste your friend’s reply")+i(t("connect","Connect",!0)))+'<p id="link-status" role="status"></p>');const U=K("#outgoing"),V=K("#link-status");U.value=b,U.onclick=()=>U.select(),k&&(K("#share-code").onclick=async()=>{try{await navigator.share(L)}catch(B){B.name!=="AbortError"&&(V.textContent="Sharing unavailable · Use Copy instead")}}),K("#copy-code").onclick=async()=>{try{await navigator.clipboard.writeText(b),V.textContent="Copied · Share privately"}catch{U.closest("details").open=!0,U.focus(),U.select(),V.textContent="Code selected · Use Copy on your device"}},c||(K("#connect").onclick=async()=>{let B;try{B=la(K("#incoming").value,"answer")}catch(H){V.textContent=H.message;return}if(["id","map","host","fog"].some(H=>B[H]!==u[H])){V.textContent="This reply belongs to another invitation.";return}u.guest=B.guest,K("#connect").disabled=!0,V.textContent="Connecting…";try{await A.accept(B)}catch{l===A&&g()}})}catch{(l===A||!A)&&p("Could not prepare a direct connection. Check the invitation and browser settings.")}}if(o)try{f(!0,o)}catch(M){p(M.message)}else _();return h}const Gy={easy:"The opponent attacks less often, fields fewer troops and skips mass healing.",normal:"Balanced raids and scouting. Both commanders play by the same economy.",hard:"Earlier assaults and faster reactions. Expect aggressive tower contests."},di=K("#dialog"),xd=K("#content"),Nt=(n,e)=>'<div class="eyebrow">'+n+'</div><h2 id="heading">'+e+"</h2>",tt=(n,e,t=!1)=>'<button id="'+n+'" class="'+(t?"primary":"action")+'">'+e+"</button>",Gt=(...n)=>'<div class="actions">'+n.join("")+"</div>",vd=(n,e)=>'<div class="options">'+e.map(([t,i])=>"<button data-"+n+'="'+t+'">'+i+"</button>").join("")+"</div>";function Zr(n,e){Ft("[data-"+n+"]").forEach(t=>{const i=t.dataset[n]===e;t.classList.toggle("active",i),t.setAttribute("aria-pressed",i)})}function Ke(n,e){K("#"+n).onclick=e}function Vy(n){let e,t="",i="",r="vale",s=ds(an.get("civilization","vale")),a="vale",o=Wo,l="normal",c="basics",u=null;const d=()=>{const F=an.get("battle",null);return F?.game?.units&&Object.hasOwn(at,F.game.map)&&Ya.includes(F.game.difficulty)&&!F.game.result?F:null};function h(){const F=d();K("#continue").hidden=!F,K("#campaign").classList.toggle("primary",!F),F&&(K("#continue small").textContent=(F.game.chapter?"Chapter "+F.game.chapter:at[F.game.map].name)+"  ·  "+Ot[F.game.civ??"vale"].short+" · "+Us(F.game.difficulty)+"  ·  "+Ni(F.game.time))}function p(){e?.(),e=null,di.open&&di.close(),t=""}function _(){p(),n.duel?.close(),n.duel=null,n.lesson?.close(),n.phase="title",n.resetInput(),h(),K("#title").hidden=!1,K("#hud").hidden=!0,K("#fx").hidden=!0}function x(){p(),n.duel?.pause(!1),n.phase="playing",n.resetInput(),n.resetClock()}function m(){if(!(t==="result"||t==="lost")){if(t==="lesson-duel")return E();if(t==="pause"||t==="armory"&&i==="battle")return x();if(t==="replace")return u?U(u):V();if(t==="again"||i==="pause"&&t!=="setup")return $();p()}}function f(F,me,ae=!1){t=F,di.dataset.page=F,xd.innerHTML=me,K("#back").hidden=ae,K("#tip").hidden=!0,di.open||di.showModal(),di.scrollTop=0,xd.querySelector(".primary")?.focus({preventScroll:!0})}function y(F){p(),F&&(s=F.game.civ??"vale",a=F.game.ai.civ??"vale",o=!!F.game.fog),an.put("civilization",s),n.start(r,l,F,u,s,u?"vale":a,o)}function g(){if(!d())return y();f("replace",Nt("New battle","Replace saved battle?")+"<p>You have a battle in progress. Starting a new one replaces that save. Completed chapters and medals are kept.</p>"+Gt(tt("replace","Start new battle",!0),tt("cancel","Go back"))),Ke("replace",()=>y()),Ke("cancel",m)}function v(F){p(),n.start("vale","normal",null,null,F.civ,F.civ==="rome"?"vale":"rome",!1,F)}function M(){p(),n.lesson?.close(),n.start("orchard","normal",null,null,s,s==="rome"?"vale":"rome",!0,{tutorial:!0})}function E(){_(),i="title",f("graduation",Nt(Ot[s].name,"Tutorial complete")+"<p>Your saved battle and medals are unchanged.</p>"+H({civ:s})+Gt(tt("finish-lesson","Return to title",!0),tt("repeat-lesson","Replay tutorial"),tt("learn-duel","Learn private 1v1"))),Ke("finish-lesson",_),Ke("repeat-lesson",M),Ke("learn-duel",()=>{f("lesson-duel",Nt("Private 1v1 · Practice","You have an invitation")+"<p>Your friend sent you an invitation. Choose the next step. This exercise stays offline.</p>"+Gt(tt("lesson-host","Host a match"),tt("lesson-join","Join the match"))+'<p id="lesson-feedback" role="status"></p>'),Ke("lesson-host",()=>{K("#lesson-feedback").textContent="Your friend is already hosting. Choose Join to use their invitation."}),Ke("lesson-join",()=>{f("lesson-duel",Nt("Private 1v1 · Practice","Send a reply")+"<p>Open the private invite link to go straight to the lobby. Choose an army and create a reply. Share or copy it for the host and keep the game open. The host pastes it, connects and starts.</p><p>You are always blue. Destroy the red headquarters. Games run at 1× and Pause or Armory pauses both armies. Your solo save stays safe.</p>"+Gt(tt("lesson-ready","Finish practice",!0),tt("lesson-play","Open multiplayer"))),Ke("lesson-ready",E),Ke("lesson-play",w)})})}function w(F){i="title",e=Hy({show:f,headline:Nt,button:tt,group:Gt},s,(me,ae,_e)=>{p(),n.duel=Ff(me,ae,_e,{end:A,waiting:P=>{K("#peerPaused").hidden=!P},warn:P=>dt(P,!0)}),n.start()},_,typeof F=="string"?F:"")}function A(F){n.duel.close(),n.phase="finished",n.resetInput(),K("#peerPaused").hidden=!0;const[me,ae]={victory:["Victory","You destroyed the enemy headquarters."],defeat:["Defeat","Your headquarters fell."],won:["Victory","Your opponent surrendered."],resigned:["Defeat","You surrendered."],lost:["Connection lost","The other player disconnected. This match has ended."],drift:["Match interrupted","The two battles went out of sync. Start a new match with fresh codes."]}[F];f("result",Nt("Private 1v1 · "+Ni(n.game.time),me)+"<p>"+ae+" Your solo save and medals are unchanged.</p>"+Gt(tt("exit","Main menu",!0),tt("new-duel","New private match")),!0),Ke("exit",_),Ke("new-duel",()=>{_(),w()})}function S(F){_(),b({civ:F.civ,upgrades:F.upgrades})}function b(F=null){const me=n.phase==="playing";i=me?"battle":"title",me&&(n.duel?.pause(!0),n.phase="paused",n.resetInput(),n.save()),Fy(n,f,m,s,me,F,v)}function L(){return'<div class="allegiance"><h3>Your army</h3>'+Object.entries(Ot).map(([F,me])=>'<button data-civ="'+F+'"><img alt="" src="'+n.view.wardrobe.portrait({civ:F},"Guard")+'"><span>'+me.name+"</span></button>").join("")+'<span id="specialty"></span></div>'}function k(F){const me=()=>{Zr("civ",s),K("#specialty").textContent=Ot[s].specialty,F?.()};for(const ae of Ft("[data-civ]"))ae.onclick=()=>{s=ae.dataset.civ,me(),Et("select")};me()}function U(F){i="title";const me=an.get("campaign",{}),ae=Pn.find(O=>!me[O.id])?.id??3;u=F??ae;const _e=Pn.map(O=>{const N=me[O.id],re=N?.bonus?"★  Medal earned":N?"✓  Completed":O.id>ae?"Locked":"Available";return'<button data-chapter="'+O.id+'" '+(O.id>ae?"disabled":"")+'><canvas width="480" height="312"></canvas><b>'+O.name+"</b><small>"+re+"</small></button>"}).join("");f("campaign",Nt("Campaign","War for the Vale")+'<div class="maps">'+_e+'</div><div id="brief"></div>'+L()+tt("begin","Begin chapter",!0));function P(O){u=O;const N=Pn[O-1];Zr("chapter",String(O)),K("#brief").innerHTML="<h3>Chapter "+O+" · "+N.name+"</h3><p>"+N.brief+"</p><strong>"+N.objective.replace("your keep","your "+Be({civ:s},"Keep"))+'</strong><p class="bonus">★ &nbsp; '+N.bonus.replace("keep",Be({civ:s},"Keep"))+"</p>"}Ft("[data-chapter]").forEach(O=>{const N=Number(O.dataset.chapter);ql(O.querySelector("canvas"),at[Pn[N-1].map]),O.onclick=()=>{P(N),Et("select")}}),k(()=>P(u)),Ke("begin",g)}function V(){t!=="replace"&&(o=Wo),i="title",u=null;const F=an.get("victories",{}),me=xa.map(_e=>{const P=at[_e],O=Ya.filter(N=>F[_e+"-"+N]).at(-1);return'<button data-map="'+_e+'"><canvas width="480" height="312"></canvas><b>'+P.name+"</b><small>"+(O?"Won on "+Us(O):P.fortresses.length?P.width+" × "+P.depth+" · "+P.fortresses.length+" fort"+(P.fortresses.length>1?"s":""):P.towers.length+" towers")+"</small></button>"}).join("");f("setup",Nt("New skirmish","Choose a battlefield")+'<div class="maps">'+me+'</div><p class="map-desc"></p>'+L()+'<div class="rival"><h3>Opponent</h3><select id="rival" aria-label="Opponent civilization">'+wd()+"</select>"+vd("difficulty",Ya.map(_e=>[_e,Us(_e)]))+'</div><p id="difficultyText"></p><div class="deploy"><label for="fog"><input type="checkbox" id="fog">Fog of war</label>'+tt("begin","Start battle",!0)+"</div>");const ae=()=>{Zr("map",r),Zr("difficulty",l),K(".map-desc").textContent=at[r].description,K("#difficultyText").textContent=Gy[l]+(o?" Both sides must scout.":" Both sides see the whole map.")};Ft("[data-map]").forEach(_e=>{ql(_e.querySelector("canvas"),at[_e.dataset.map]),_e.onclick=()=>{r=_e.dataset.map,ae(),Et("select")}}),Ft("[data-difficulty]").forEach(_e=>_e.onclick=()=>{l=_e.dataset.difficulty,ae(),Et("select")}),k(),K("#fog").checked=o,K("#fog").onchange=_e=>{o=_e.target.checked,ae()},K("#rival").value=a,K("#rival").onchange=_e=>{a=_e.target.value},ae(),Ke("begin",g)}function B(){const F=n.prefs;f("settings",Nt("Ironbound · "+K("#version").textContent,"Settings")+'<hr><div class="settings">'+[["music","Music"],["effects","Sound effects"]].map(([me,ae])=>"<label>"+ae+'<input data-pref="'+me+'" type="range" min="0" max="100" value="'+F[me]+'"></label>').join("")+'<label>Graphics<select data-pref="quality"><option value="high">High</option><option value="standard">Standard</option><option value="low">Low · no shadows</option></select></label>'+[["hints","Battlefield tips"],["health","Always show health bars"],["reduce","Reduce motion"],["edges","Pan at screen edges"]].map(([me,ae])=>"<label>"+ae+'<input data-pref="'+me+'" type="checkbox" '+(F[me]?"checked":"")+"></label>").join("")+"</div>"+Gt(tt("done","Done",!0))),K("[data-pref=quality]").value=F.quality,Ft("[data-pref]").forEach(me=>me.oninput=()=>{F[me.dataset.pref]=me.type==="checkbox"?me.checked:me.type==="range"?Number(me.value):me.value,an.put("preferences",F),Rc(F),document.body.classList.toggle("reduce",F.reduce),me.dataset.pref==="quality"&&(n.view?.setQuality(F.quality),n.redraw()),me.dataset.pref==="effects"&&Et("select")}),Ke("done",m)}function H(F){const me=Be(F,"Keep");return`<p><b>Skirmish</b> · Defend your ${me} and destroy the enemy headquarters. Choose a map, opponent and difficulty. Fog of war starts on.</p>
      <p><b>Multiplayer</b> · In a private 1v1 you are always blue. Destroy the red headquarters. Matches run at 1×. Pause and Armory pause both players. Surrender ends the match. Your solo save stays safe.</p>
      <p><b>Campaign</b> · Check your objective and medal challenge in Pause.</p>
      ${Pn.map(ae=>`<p><b>${ae.id} · ${ae.name}</b> · ${ae.objective.replace("your keep","your "+me)}</p>`).join("")}
      <p><b>Armory</b> · Try squad tests equipment against three waves without replacing a save.</p>`}function J(){const F=i==="pause"?n.game:{civ:s};f("guide",Nt("Field guide","Command "+Ot[F.civ??"vale"].name)+vd("part",[["basics","First steps"],["roster","Army & buildings"],["controls","Controls"]])+'<div class="guide"></div>'+Gt(tt("done","Back")));function me(){Zr("part",c),K(".guide").innerHTML=c==="basics"?`
    <p><b>Tutorial</b> · Choose Tutorial on the title screen for guided practice with your blue army. Focus finds the target. Restart or Skip anytime. Practice awards no medals and keeps your saved battle.</p>
    <p><b>Garrison income.</b> Leave two living troops inside a friendly tower or castle ring for +1 gold/s, or four for +2. Spread troops across flags for up to +4 gold/s per army. A single enemy inside the ring suspends its bonus. The flag still pays base income until neutralized.</p>
    <p><b>Counter their army.</b> Infantry deals +40% against cavalry. Hold cancels the charge bonus. Cavalry deals +30% against archers. Archers deal +20% against infantry. Bonuses use base attack before armor. Support troops heal and do not attack.</p>
    ${Object.entries(Ot).map(([ae,_e])=>`<p><b>${_e.name}</b> · ${_e.specialty} ${jn.map(P=>Be({civ:ae},P)).join(" · ")}</p>`).join("")}
    <p><b>Play a friend.</b> Choose Multiplayer → Host match. Pick the map, fog and army, then create and share a private invite link. Your friend opens it, picks an army and shares a reply. Paste their reply, connect and start. You can also paste a link under Join match. Keep both windows open and use the same version. If direct play fails, try a new link on the same Wi-Fi. Disconnected games cannot resume.</p>
    ${H(F)}
    <p><b>1 &nbsp; Take a tower.</b> Your six starting troops are selected. Right-click a neutral tower, or tap it on a touchscreen. Stand nearby until the flag turns blue. Three soldiers capture as fast as a full army.</p>
    <p><b>2 &nbsp; Fund the army.</b> Select a plot and build a ${Be(F,"Mill")}. Each adds two gold per second. A ${Be(F,"Barracks")} unlocks advanced troops. A ${Be(F,"Bastion")} guards a route.</p>
    <p><b>3 &nbsp; Reinforce.</b> Recruit and set a rally point for new arrivals. Use Heal on a wounded group. Screen archers with infantry, then press F to regroup and attack the red headquarters.</p>
    <p><b>4 &nbsp; Upgrade.</b> The Forge improves every current and future troop for this battle. Weapons add attack or improve healing staves, shields block ranged hits, armor reduces all hits and helmets add health. Press I to inspect both ranks and buy equipment while paused.</p>
    <p><b>${Be(F,"Fortress")} territory.</b> ${xa.filter(ae=>at[ae].fortresses.length).map(ae=>at[ae].name).join(", ")} each have five home plots. Three uncontested troops claim a neutral castle in five seconds. Its garrison defends the ring and earns four gold per second.</p>
    <p><b>Castle plots.</b> Each castle unlocks four nearby plots. Build a ${Be(F,"Bastion")} for defense, a ${Be(F,"Mill")} for income or a ${Be(F,"Barracks")} to train reinforcements. Both upgrade ranks work here. If the flag turns neutral these buildings are lost. The next owner gets empty plots.</p>
    <p><b>Recruit.</b> Select a ${Be(F,"Keep")} or finished ${Be(F,"Barracks")}, then choose a troop card. Each building runs its own queue and deploys troops at its own door. Queue portraits show seconds left. Select one to cancel and refund it.</p>
    <p><b>Parallel training.</b> Select a ${Be(F,"Barracks")} and choose All ×N to order one troop from each completed training building of that type. Single returns to local upgrades and routes. Headquarters can recruit alongside them. Without a selection, skirmishes favor your highest ranked training building.</p>
    <p><b>Building upgrades.</b> Each ${Be(F,"Barracks")} takes 30%, 42% or 54% less time than headquarters for new orders depending on its rank. Bonuses never stack. Upgrade headquarters to raise the army limit to 32. Mills earn more and bastions guard a wider area.</p>
    <p><b>Neutral guards.</b> Towers and castles fire light shots at the side gaining ground inside the capture ring. Bring three troops to claim a point quickly.</p>
    <p><b>Plan a march.</b> Select troops, then use Route to add ground stops or flags. Tap Done to finish. A capture order waits for ownership before the next stop. Hold clears orders.</p>
    <p><b>Retreat.</b> Right-click or tap empty ground while fighting. The squad disengages, then holds the destination without chasing. Give a new order to advance again. Move ignores combat and healing along the way. Route keeps engaging.</p>
    <p><b>Recruit routes.</b> Select a keep or barracks, choose Set route, place stops, then Done. Recruit while it is selected to send troops from that building. Right-click replaces its route. Shift + right-click adds stops. Rally sets the default for buildings with no route.</p>
    <p><b>Repairs</b> · Forge restores up to 900 health to your ${Be(F,"Keep")} every 45 seconds.</p>
    <p><b>Healers never attack.</b> Select a ${Be(F,"Cleric")}, then right-click an ally to follow them. On touch, tap that ally. Hold keeps a healer in place. Move overrides healing.</p>
    <p><b>Fog of war</b> starts on in new skirmishes. Uncheck it before starting to reveal the map to both armies. With fog on, troops, completed buildings and captured flags reveal nearby ground. Cavalry sees the farthest. Headquarters and flag ownership stay visible.</p>
    <p>One battle saves automatically in this browser. Pause to save and leave.</p>`:c==="roster"?[...jn,...ua].map(ae=>'<div class="row"><img alt="" src="'+n.view.wardrobe.portrait(F,ae)+'"><div><b>'+Be(F,ae)+(mi[ae]?" · "+mi[ae]:"")+" · "+Bt[ae]+" gold · "+Tr(F,ae).seconds+"s</b>"+Xi(F,ae)+"</div></div>").join(""):[["Select / add","Click or drag / Shift"],["Select same type","Double-click a unit"],["Select army / home","F / Space"],["Advance or focus","Right-click"],["Healer follow","Right-click or tap an ally"],["Queue up to eight waypoints","Shift + right-click"],["Force move / hold / stop","M / H / X"],["Set rally / heal area","V / C"],["Assign / select group","Ctrl + 1–5 / 1–5"],["Recruit in card order","Q / E / R / T"],["Build / Forge / Armory","B / G / I"],["Forge purchases in order","Q / E / R / T / Y"],["Pan / zoom","WASD, middle drag / wheel"],["Cancel / pause","Esc"],["Touch orders","Tap unit, then target"],["Touch camera","Drag to pan · Pinch or use + / −"],["Tactical map","Tap the map icon, then a destination"],["Hide or restore panels","Tap the four corners icon"],["Select same type on touch","Double-tap a unit"],["Add a single troop","Groups → Add a troop → select unit"],["Groups (three people)","Save or Recall → 1–5"]].map(([ae,_e])=>"<label>"+ae+"<b>"+_e+"</b></label>").join("")}Ft("[data-part]").forEach(ae=>ae.onclick=()=>{c=ae.dataset.part,me()}),me(),Ke("done",m)}function $(){if(!n.game||n.game.result||n.phase==="title")return;n.phase==="playing"&&n.save(),n.duel?.pause(!0),n.phase="paused",i="pause",n.resetInput();const F=n.game;if(F.duel){f("pause",Nt("Private 1v1 · "+Ni(F.time)+" · "+K("#version").textContent,"Battle paused")+"<p>"+at[F.map].name+" · "+$o(F)+"</p><p>Both armies are paused. Both players must resume to continue.</p>"+Gt(tt("resume","Resume",!0),tt("fieldguide","Field guide"),tt("options","Settings"),tt("exit","Surrender"))),Ke("resume",x),Ke("fieldguide",J),Ke("options",B),Ke("exit",()=>{f("again",Nt("Private 1v1","Surrender?")+"<p>Your opponent wins and this match ends.</p>"+Gt(tt("surrender","Surrender"),tt("cancel","Go back",!0))),Ke("surrender",()=>n.duel.resign()),Ke("cancel",$)});return}f("pause",Nt((n.lesson?"Tutorial":F.practice?"Training grounds":at[F.map].name)+" · "+Ni(F.time)+" · "+K("#version").textContent,"Battle paused")+"<p>"+Ot[F.civ].name+" vs "+Ot[F.ai.civ].name+" · "+Us(F.difficulty)+(F.fog?" · Fog of war":"")+" · "+F.stats.kills+' enemies defeated</p><p class="notice">'+$o(F)+"</p>"+(F.chapter?"<p>"+Pn[F.chapter-1].objective+"<br>★ "+Pn[F.chapter-1].bonus+"</p>":"")+Gt(tt("resume","Resume",!0),tt("fieldguide","Field guide"),tt("options","Settings"),tt("restart",n.lesson?"Restart tutorial":"Restart battle"),tt("exit",n.lesson?"Skip tutorial":F.practice?"End practice & return to Armory":"Save & return to title"))),Ke("resume",x),Ke("fieldguide",J),Ke("options",B),Ke("restart",()=>{if(n.lesson)return M();if(F.practice)return v(F.practice);f("again",Nt("Restart battle","Start over?")+"<p>This will replace your current progress on "+at[F.map].name+".</p>"+Gt(tt("again","Restart",!0),tt("cancel","Go back"))),Ke("again",()=>{r=F.map,l=F.difficulty,u=F.chapter,y()}),Ke("cancel",$)}),Ke("exit",()=>{if(n.lesson)return _();if(F.practice)return S(F);n.save()?_():(f("again",Nt("Storage unavailable","Leave without saving?")+"<p>This browser could not save the battle.</p>"+Gt(tt("leave","Leave battle"),tt("cancel","Go back",!0))),Ke("leave",_),Ke("cancel",$))})}function Q(){if(n.game.duel)return A(n.game.result);if(n.lesson)return n.game.result==="victory"?E():_();n.phase="finished",n.resetInput();const F=n.game,me=F.result==="victory";if(F.practice){const O=[["Troops lost",F.stats.lost],["Hits covered",F.stats.covered],["Precision shots",F.stats.precision],["Charges",F.stats.charges],["HP healed",F.stats.healing]];f("result",Nt("Training grounds · "+Ni(F.time),me?"Practice complete":"Practice ended")+"<p>"+(me?"Your squad held the field.":"Your base fell. Keep your healers near the fighting line.")+' Your saved battle is unchanged.</p><hr><div class="results">'+O.map(([N,re])=>"<span><strong>"+(re??0)+"</strong>"+N+"</span>").join("")+"</div>"+Gt(tt("review","Back to Armory",!0),tt("rematch","Repeat practice"),tt("exit","Main menu")),!0),Ke("review",()=>S(F)),Ke("rematch",()=>v(F.practice)),Ke("exit",_);return}if(an.remove("battle"),me&&F.chapter){const O=an.get("campaign",{}),N=O[F.chapter];O[F.chapter]={time:Math.min(N?.time??1/0,F.time),bonus:Oc(F)||N?.bonus||!1},an.put("campaign",O)}else if(me){const O=F.map+"-"+F.difficulty,N=an.get("victories",{});N[O]=Math.min(N[O]||1/0,F.time),an.put("victories",N)}const ae=[["Defeated",F.stats.kills],["Lost",F.stats.lost],["Trained",F.stats.trained],["HP healed",F.stats.healing??0],["Captures",F.stats.captures],["Gold",Math.floor(F.stats.earned)]],_e=me&&F.chapter&&F.chapter<3,P=["","Your banners fly over the Vale. The crossing lies ahead.","You held the ford. The road to Frostfall is open.","The Winter Crown is yours. The campaign is complete."];f("result",Nt(at[F.map].name+" · "+Ni(F.time),me?"Victory":"Defeat")+"<p>"+(me?P[F.chapter]||"The red "+Be(F.ai,"Keep")+" has fallen. The Vale is yours.":"The blue "+Be(F,"Keep")+" has fallen. Try holding a tower and setting a rally point near home.")+"</p>"+(me&&F.chapter?'<p class="bonus">'+(Oc(F)?"★ Medal earned":"☆ Medal challenge")+" · "+Pn[F.chapter-1].bonus+"</p>":"")+'<hr><div class="results">'+ae.map(([O,N])=>"<span><strong>"+N+"</strong>"+O+"</span>").join("")+"</div>"+Gt(_e?tt("next","Next chapter",!0):"",tt("rematch","Play again",!_e),tt("exit","Main menu")),!0),_e&&Ke("next",()=>{_(),U(F.chapter+1)}),Ke("rematch",()=>{r=F.map,l=F.difficulty,u=F.chapter,y()}),Ke("exit",_)}function ce(){n.phase==="playing"&&n.save(),n.phase="lost",n.resetInput(),f("lost",Nt("Display interrupted","Restoring graphics")+"<p>WebGL was interrupted. The battle is suspended.</p>"+Gt(tt("reload","Reload game")),!0),Ke("reload",()=>location.reload())}di.oncancel=F=>{F.preventDefault(),m()},Ke("back",m),Ke("campaign",()=>U()),Ke("skirmish",V),Ke("multiplayer",w),Ke("tutorial",M),Ke("retry",M),Ke("skip",_),Ke("continue",()=>{const F=d();F?y(F):h()}),Ke("pause",$),Ke("armory",()=>b()),Ke("inspect",()=>b()),Ft("[data-open]").forEach(F=>F.onclick=()=>{i="title",F.dataset.open==="guide"?J():B()}),K("#skirmish").disabled=!1,K("#multiplayer").disabled=!1,K("#tutorial").disabled=!1,K("#campaign").disabled=!1,K("#campaign").textContent="Campaign",h();function be(){if(!location.hash.startsWith("#join=")||n.phase!=="title"||di.open)return;const F=location.hash.slice(6);history.replaceState(null,"",location.href.split("#")[0]),w(F)}return window.addEventListener("hashchange",be),be(),{pause:$,resume:x,finish:Q,title:_,lost:ce,close:p,setup:V,armory:b,graduate:E}}const yd={add:"Add a friendly troop",move:"Choose a destination",heal:"Choose wounded allies",rally:"Choose a rally point",route:"Add waypoints",dispatch:"Route for new troops",build:"Choose a blue building plot"},Jr=["KeyQ","KeyE","KeyR","KeyT","KeyY"],Wy={Fortress:3.1,Keep:2.9,Plot:1.95,Mill:1.8,Barracks:1.8,Bastion:1.5,Tower:1.4,Knight:.89},zo=[.5,1,1.5,2];function Xy(n){const{view:e}=n,{cam:t,ground:i,screen:r}=e,s=K("#field"),a=K("#mini"),o=K("#tip"),l=new Set,c=new Map;let u=null,d=null,h="",p="",_="",x=0,m,f,y="",g=null;const v=()=>n.phase==="playing",M=()=>Cn(n.game).filter(I=>n.ids.includes(I.id)),E=()=>n.game.sites.find(I=>I.id===n.estate&&I.team==="blue"&&I.kind!=="Plot"),w=()=>hi(E())?E():null,A=()=>n.game.sites.filter(I=>I.team==="blue"&&I.kind==="Barracks"&&hi(I)),S=()=>n.batch&&w()?.kind==="Barracks"?A():[],b=()=>n.game.sites.filter(I=>I.team==="blue"&&I.kind==="Plot"),L=()=>n.tab==="build"?ua:n.tab==="forge"?Object.keys(on):jn,k=()=>n.tab==="build";function U(I="recruit",q=null){n.batch=!1,I!=="recruit"&&(n.estate=null),K("#commands").classList.add("expanded"),n.tab=I,n.plot=q?.id??null,B(),k()&&!q&&(b().length?V():dt("All plots are in use")),fe()}function V(){const I=b();if(I.some(q=>!q.fortId))e.home();else if(I.length){const q=n.game.sites.find(Z=>Z.id===I[0].fortId);Object.assign(t,{x:q.x,z:q.z}),e.adjust()}}function B(I=null){n.intent=I;const q=K("#intent");if(q.hidden=!I,q.classList.toggle("route-editor",I==="dispatch"||I==="route"),I==="route"||I==="dispatch"){q.textContent=yd[I]+" · Ground or flags · Done ✓",s.style.cursor="crosshair";return}I&&(q.textContent=(yd[I]||"Choose a plot for the "+Be(n.game,I).toLowerCase())+"  ·  Cancel ×"),s.style.cursor=I?"crosshair":"default"}function H(I){Et("error"),dt(I,!0,2200)}function J(I){n.batch=!1,n.estate=null,n.ids=I,n.plot=null,B(),I.length?Et("select"):k()&&U(),fe()}function $(){J(Cn(n.game).map(I=>I.id)),n.ids.length||dt("Recruit troops at your "+Be(n.game,"Keep"))}function Q(I){if(I==="route"&&!n.ids.length)return H("Select troops first");if(I==="hold"&&n.ids.length&&M().every(q=>q.mode==="hold")&&(I="stop"),I==="hold"||I==="stop"){if(!n.ids.length)return H("Select troops first");n.issue("order",n.ids,0,0,null,I),Et("order"),B(),dt(I==="hold"?"Holding position":"Orders cleared",!1,1600)}else I==="move"&&!n.ids.length?H("Select troops first"):I==="heal"&&n.game.power>0?H("Healing ready in "+Math.ceil(n.game.power)+"s"):B(n.intent===I?null:I);fe()}function ce(I,q){const Z=n.issue("build",q,I);if(Z)return H(Z);Et("buy"),dt("Building "+Be(n.game,I)+" · "+$e[I].seconds+"s"),U(),K("#commands").classList.remove("expanded"),fe()}function be(I){if(Object.hasOwn(on,I)){const q=n.issue("upgrade",I);if(q)return H(q);Et(I==="Repair"?"build":"forge"),n.save(),fe();return}if(jn.includes(I)){const q=S();if(q.length&&n.game.gold<Bt[I]*q.length)return H("More gold needed for all buildings");if(q.length&&Cn(n.game).length+n.game.queue.length+q.length>us(n.game))return H("Not enough free army slots");const Z=q.length?q.map(De=>n.issue("train",I,De.id)).find(Boolean):n.issue("train",I,w()?.id);if(Z)return H(Z);Et("buy"),fe()}else{if(Bt[I]>n.game.gold)return H("More gold needed");const q=b();if(!q.length)return H("All building plots are occupied");if(n.plot)return ce(I,n.plot);if(q.length===1)return ce(I,q[0].id);V(),B(n.intent===I?null:I),fe()}}function F(I,q,Z,De=!1,ge=!1){const C=n.game,T=n.intent;if(T==="add"){if(Z?.team!=="blue"||!$e[Z.kind].speed)return H("Choose a friendly troop");(!n.lesson||n.lesson.pick(Z,!0))&&J([...new Set([...n.ids,Z.id])]);return}if(n.lesson&&!n.lesson.order(I,q,Z,De,ge))return;if(T==="heal"){const de=n.issue("heal",I,q);if(de)return H(de);B();return}if(T==="rally"||T==="dispatch"||!T&&w()){const de=w();if(T==="dispatch"&&!de)return B();const Ee=n.issue("rally",de?.id,Vt(Z)?{x:Z.x,z:Z.z}:{x:I,z:q},ge||T==="dispatch");if(Ee)return H(Ee);T!=="dispatch"&&B(),fe(),Et("order"),T!=="dispatch"&&dt("Recruit route · "+gs(C,de).length+" stops · Shift + right-click to add"),n.save();return}if(ua.includes(T))return Z?.kind!=="Plot"||Z.team!=="blue"?H("Choose a blue building plot"):ce(T,Z.id);if(!n.ids.length)return H("Select troops first · Use Select all");ge||=T==="route";const z=!T&&!Z&&!ge&&!n.lesson&&M().some(de=>de.target!=null||de.windup||de.focus!=null||de.mode==="move"),te=De||T==="move"||z;Z&&!te&&(I=Z.x,q=Z.z);const{width:se,depth:ee}=at[C.map];I=Wt(I,1-se/2,se/2-1),q=Wt(q,1-ee/2,ee/2-1);const Te=!te&&Z?.team==="red"&&!Vt(Z)&&Z.kind!=="Plot",Me=!te&&M().every(de=>de.kind==="Cleric"),Re=Me&&Z?.team==="blue"&&Z.kind!=="Cleric"&&!!$e[Z.kind].speed;if(Te&&Me)return H("Healers cannot attack · Choose an ally to follow");if(ge&&M().some(de=>de.orders?.length>=8))return H("Eight waypoints already queued");if(Z?.warded&&!te)return H("Break the ward by holding three towers");const Ie=n.issue("order",n.ids,I,q,Te||Re?Z.id:null,te?"move":"advance",ge);if(Ie)return H(Ie);Re?dt("Healers following "+Be(C,Z.kind)+" · New orders end follow",!1,2200):ge&&T!=="route"&&dt("Waypoint added · Shift + right-click to extend",!1,1450),n.effects.push({type:"go",x:I,z:q,t:C.time,attack:Te}),T!=="route"&&B(),Et("order")}function me(I,q){const Z=innerHeight/t.span,De=n.markers?.find(T=>Math.abs(T.x-I)<=T.width/2&&Math.abs(T.y-q)<13);if(De)return De.site;let ge=1/0,C=null;for(const T of[...n.game.units,...n.game.sites]){if(!gn(n.game,"blue",T))continue;const z=Lh(T),te=(Wy[T.kind]||.6)*Z,[se,ee]=r(T.x,T.z),Te=ee-z*Ay*Z,Me=q-Wt(q,Te+Z*.17,ee),Re=Math.hypot((se-I)/Math.max(te,12),Me/Math.max(11,te*.76));if(T.kind==="Plot"&&T.team==="blue"&&Math.hypot(se-I,ee-q)<17)return T;Re<=1&&Re<ge&&(C=T,ge=Re)}return C}function ae(I,q,Z,De){const ge=me(I,q);if(n.intent)return F(...i(I,q),ge,!1,De);if(n.lesson&&!n.lesson.pick(ge,De)){Z&&n.lesson.pointOrder&&F(...i(I,q),ge);return}if(Z&&ge?.team==="blue"&&!$e[ge.kind].speed&&!Vt(ge)&&re(!1),ge?.team==="blue"&&ge.kind==="Plot"){U("build",ge),dt("Choose a building for this plot",!1,2300);return}if(ge&&ge.team==="blue"&&$e[ge.kind].speed){if(Z&&ge.kind!=="Cleric"&&n.ids.length&&M().every(C=>C.kind==="Cleric"&&C.escort!==ge.id))return F(ge.x,ge.z,ge);if(Z&&g?.id===ge.id&&performance.now()-g.at<450){g=null,J(Cn(n.game).filter(C=>C.kind===ge.kind).map(C=>C.id)),dt(Be(n.game,ge.kind)+" group selected",!1,1250);return}g=Z?{id:ge.id,at:performance.now()}:null,J(De?n.ids.includes(ge.id)?n.ids.filter(C=>C!==ge.id):[...n.ids,ge.id]:[ge.id]);return}if(ge&&ge.team==="blue"&&(ge.kind==="Keep"||ua.includes(ge.kind))){n.estate=ge.id,n.ids=[],U(),hi(ge)&&dt(Z?"Recruit here · Tap Set route to direct troops":"Recruit here · Right-click for rally · Shift to add stops",!1,2e3);return}if(Z&&w())return F(...i(I,q),ge);if(Z||ge){if(n.ids.length)return F(...i(I,q),ge,!1,De);if(ge)return dt(Xi(Yt(n.game,ge.team),ge.kind))}J([])}function _e(I){if(c.delete(I.pointerId),u){if(n.drag=null,c.size===1){const[[te,{x:se,y:ee}]]=c;n.drag={x:se,y:ee,a:se,b:ee,cx:t.x,cz:t.z,pan:!0,touch:!0,pid:te,afterPinch:!0}}c.size<2&&(u=null);return}if(!v()||!n.drag||n.drag.pid!==I.pointerId)return;const{x:q,y:Z,a:De,b:ge,pan:C,touch:T,afterPinch:z}=n.drag;if(n.drag=null,Math.hypot(De-q,ge-Z)<6)I.button===0&&!z&&ae(De,ge,T,I.shiftKey);else if(!C&&(!n.lesson||n.lesson.box)){const te=Cn(n.game).filter(se=>{const[ee,Te]=r(se.x,se.z,.85);return(q-ee)*(De-ee)<=0&&(Z-Te)*(ge-Te)<=0});(!n.lesson||te.length+Number(I.shiftKey)>=2)&&J([...new Set([...I.shiftKey?n.ids:[],...te.map(se=>se.id)])])}}s.oncontextmenu=a.oncontextmenu=I=>I.preventDefault(),s.onpointerdown=I=>{if(!v())return;const{clientX:q,clientY:Z}=I,De=I.pointerType==="touch";if(I.button===2)return!n.lesson&&n.intent&&!["route","dispatch","rally"].includes(n.intent)?B():F(...i(q,Z),me(q,Z),I.altKey,I.shiftKey);if(s.setPointerCapture(I.pointerId),c.set(I.pointerId,{x:q,y:Z}),c.size===2){const[ge,C]=[...c.values()];u={d:Math.hypot(ge.x-C.x,ge.y-C.y)||1,x:(ge.x+C.x)/2,y:(ge.y+C.y)/2},n.drag=null;return}n.drag={x:q,y:Z,a:q,b:Z,cx:t.x,cz:t.z,pan:I.button===1||De,touch:De,pid:I.pointerId}},s.onpointermove=I=>{if(!v())return;const q=I.clientX,Z=I.clientY;if(d={x:q,y:Z,touch:I.pointerType==="touch"},c.has(I.pointerId)&&c.set(I.pointerId,{x:q,y:Z}),u&&c.size===2){const[ge,C]=[...c.values()],T=Math.max(1,Math.hypot(ge.x-C.x,ge.y-C.y)),z=(ge.x+C.x)/2,te=(ge.y+C.y)/2;e.zoom(u.d/T,u.x,u.y),t.x+=(u.x-z)*t.span/innerHeight,t.z+=(u.y-te)*t.span/innerHeight/e.tilt,e.adjust(),u={d:T,x:z,y:te};return}const De=n.drag;De&&(De.a=q,De.b=Z,De.pan&&(t.x=De.cx+(De.x-q)*t.span/innerHeight,t.z=De.cz+(De.y-Z)*t.span/innerHeight/e.tilt))},s.onpointerleave=()=>d=null,s.onpointercancel=()=>{n.drag=null,c.clear(),u=null},s.onpointerup=_e,s.ondblclick=I=>{if(!v()||n.intent||I.pointerType==="touch"||n.lesson&&!n.lesson.byClass)return;const q=me(I.clientX,I.clientY);q?.team==="blue"&&$e[q.kind].speed&&(!n.lesson||n.lesson.pick(q))&&J(Cn(n.game).filter(Z=>Z.kind===q.kind).map(Z=>Z.id))},s.onwheel=I=>{v()&&(I.preventDefault(),e.zoom(Math.exp(I.deltaY*.001),I.clientX,I.clientY))};const P=K("#hud");P.addEventListener("click",I=>{n.lesson&&!I.target.closest("#lesson, .lesson-target, #pause, #closer, #farther, #home")&&I.stopPropagation()},!0);function O(I){K("#squad-panel").hidden=!I,K("#squads").setAttribute("aria-expanded",String(I))}K("#squads").onclick=()=>O(K("#squad-panel").hidden),K("#add-unit").onclick=()=>{O(!1),B("add")};for(let I=1;I<=5;I++)for(const q of["assign","recall"]){const Z=document.createElement("button");Z.textContent=I,Z.id=q+I,Z.onclick=()=>{O(!1),q==="assign"?he(String(I)):D(String(I))},K("#"+q).append(Z)}const N=I=>P.classList.toggle("atlas-open",I),re=I=>{P.classList.toggle("clear-view",I),K("#clearView").setAttribute("aria-pressed",String(I)),K("#clearView").setAttribute("aria-label",I?"Restore command panels":"Hide command panels")};K("#atlas").onclick=()=>{K("#closeAtlas").textContent=n.intent?"Place orders · Done ✓":"Tap to jump · Close ×",N(!0)},K("#closeAtlas").onclick=()=>N(!1),K("#closer").onclick=()=>e.zoom(.78),K("#farther").onclick=()=>e.zoom(1/.78),K("#clearView").onclick=()=>{O(!1),re(!P.classList.contains("clear-view"))};function le(I){if(!v())return;const q=a.getBoundingClientRect(),Z=at[n.game.map],De=((I.clientX-q.left)/q.width-.5)*Z.width,ge=((I.clientY-q.top)/q.height-.5)*Z.depth;if(I.button===2||n.intent&&I.type==="pointerdown"){const C=n.game.sites.find(T=>gn(n.game,"blue",T)&&Math.hypot(T.x-De,T.z-ge)<(Vt(T)?Math.max(2.6,Z.width*5/q.width):2.6));F(De,ge,C,I.altKey,I.shiftKey)}else Object.assign(t,{x:De,z:ge});e.adjust()}a.onpointerdown=I=>{a.setPointerCapture(I.pointerId),le(I)},a.onpointermove=I=>{I.buttons===1&&!n.intent&&le(I)},a.onpointerup=()=>{n.intent||N(!1)},K("#all").onclick=$,K("#batch").onclick=()=>{n.batch=!n.batch,B(),fe()},K("#estate-close").onclick=()=>J([]),K("#improve").onclick=()=>{const I=E();if(!I)return;const q=n.issue("improve",I.id);if(q)return H(q);dt(Ko(n.game,I)+" · Upgrade complete"),Et("forge"),n.save(),fe()},K("#plan-rally").onclick=()=>Q("dispatch"),K("#clear-rally").onclick=()=>{const I=w();I&&(!I.route&&n.game.rally?n.issue("rally",null,null):n.issue("rally",I.id,null),B(),n.save(),fe())},K("#home").onclick=e.home,K("#keepAlert").onclick=e.home;for(const[I,q]of[["recruit","recruit"],["construct","build"],["forge","forge"]])K("#"+I).onclick=()=>{const Z=K("#commands");matchMedia("(pointer:coarse), (max-width:680px)").matches&&n.tab===q&&Z.classList.contains("expanded")?(Z.classList.remove("expanded"),B(),n.plot=null):U(q)};K("#intent").onclick=()=>B(),K("#speed").onclick=()=>{n.speed=zo[(zo.indexOf(n.speed)+1)%zo.length],fe()},Ft("[data-action]").forEach(I=>I.onclick=()=>Q(I.dataset.action));const ye={KeyF:$,Space:e.home,KeyB:()=>U(k()?"recruit":"build"),KeyX:()=>Q("stop"),KeyI:()=>n.menu.armory(),KeyG:()=>U(n.tab==="forge"?"recruit":"forge"),KeyM:()=>Q("move"),KeyH:()=>Q("hold"),KeyV:()=>Q("rally"),KeyC:()=>Q("heal"),Escape:()=>P.classList.contains("atlas-open")?N(!1):P.classList.contains("clear-view")?re(!1):n.intent?B():n.estate?J([]):n.menu.pause(),KeyP:()=>n.menu.pause(),Equal:()=>e.zoom(.82),Minus:()=>e.zoom(1.2)};function he(I){O(!1),n.groups[I]=[...n.ids],dt("Group "+I+" · "+n.ids.length+" assigned",!1,1500),fe()}function D(I){O(!1);const q=Cn(n.game).filter(Z=>n.groups[I]?.includes(Z.id)).map(Z=>Z.id);if(!q.length)return dt("Select troops and press Ctrl + "+I+" to assign");if(J(q),m===I&&performance.now()-x<400){const Z=M();t.x=Z.reduce((De,ge)=>De+ge.x,0)/Z.length,t.z=Z.reduce((De,ge)=>De+ge.z,0)/Z.length}m=I,x=performance.now()}window.addEventListener("keydown",I=>{if(!v()||I.metaKey||I.altKey)return;const q=I.code;if(!(n.lesson&&!n.lesson.key(I))){if(/^Digit[1-5]$/.test(q)){const Z=q.at(-1);if(I.preventDefault(),I.repeat)return;I.ctrlKey?he(Z):D(Z);return}if(!I.ctrlKey&&((ye[q]||q.startsWith("Arrow")||Jr.includes(q))&&I.preventDefault(),l.add(q),!I.repeat))if(jl(),Jr.includes(q)){const Z=L()[Jr.indexOf(q)];Z&&be(Z)}else ye[q]?.()}}),window.addEventListener("keyup",I=>l.delete(I.code));function xe(){O(!1),N(!1),re(!1),l.clear(),n.drag=null,u=null,c.clear(),d=null,n.pointer=null,n.hover=null,o.hidden=!0,f=null,g=null,B()}window.addEventListener("blur",xe);function Pe(I){const q=(ge,C)=>Number(l.has(ge)||l.has(C));let Z=q("KeyD","ArrowRight")-q("KeyA","ArrowLeft"),De=q("KeyS","ArrowDown")-q("KeyW","ArrowUp");n.prefs.edges&&d&&!d.touch&&!n.drag&&(d.x<9&&Z--,d.x>innerWidth-9&&Z++,d.y<9&&De--,d.y>innerHeight-9&&De++),t.x+=I*t.span*Z*.89,t.z+=I*t.span*De*.89,e.adjust(),n.pointer=d,n.hover=d&&!d.touch&&!n.drag?me(d.x,d.y):null,s.style.cursor=n.intent?"crosshair":n.hover?"pointer":n.drag?.pan?"grabbing":"default"}function Le(I){if(I.pointerType==="touch")return;const q=I.target.closest("[data-tip]");if(q===f)return;if(f=q,!q||!v()){o.hidden=!0;return}o.textContent=q.dataset.tip,o.hidden=!1;const Z=q.getBoundingClientRect();o.style.left=Wt(Z.x+Z.width/2-o.offsetWidth/2,10,innerWidth-o.offsetWidth-10)+"px",o.style.top=(Z.top<innerHeight*.5?Z.bottom+15:Z.top-o.offsetHeight-15)+"px"}document.addEventListener("pointerover",Le);function fe(){const I=n.game,q=Cn(I),Z=e.wardrobe.portraits(I),De=I.civ+fs(I),ge=q.filter(W=>n.ids.includes(W.id));n.plot&&!b().some(W=>W.id===n.plot)&&(n.plot=null),n.ids=ge.map(W=>W.id);const C=Ld(I),T=!!C,z=(W,ue)=>{const ve=K(W);ve.textContent!==String(ue)&&(ve.textContent=ue)};z("#gold",Math.floor(I.gold)),z("#rate","+"+Qn(I)+"/s");const te=Ql(I);K("#rate").classList.toggle("garrison",te>0),K(".economy span").dataset.tip=`Income +${Qn(I)}/s · Flag guards +${te}/${qo} per second · Station 2 or 4 troops in an uncontested ring`,z("#pop",q.length+"/"+us(I));const se=E();n.estate&&!se&&(n.estate=null,B()),K("#estate").hidden=!se;const Te=S().length,Me=w()??(I.chapter?null:C),Re=Dd(Me?.kind==="Barracks"?Me:null);if(se){const W=ms(I,se);z("#estate-name",Ko(I,se)+" · "+["I","II","III"][se.rank??0]),z("#estate-hp",Math.ceil(se.hp)+" / "+se.maxHp),K("#batch").hidden=se.kind!=="Barracks"||A().length<2,z("#batch",Te?"Single":"All ×"+A().length),K("#plan-rally").hidden=K("#clear-rally").hidden=!!Te,K("#improve").hidden=!!Te,Te&&z("#estate-name",Te+" × "+Be(I,"Barracks")+" · Recruit one each"),z("#improve b",W?"Upgrade · "+W.name:se.left?"Building · "+Math.ceil(se.left)+"s":"Maximum rank"),z("#improve small",W?.effect??(se.left?"Available when built":se.kind==="Mill"?"+4 gold / s":se.kind==="Barracks"?"54% less training time":se.kind==="Keep"?"32 troops · 34 attack":"30 attack · 12 range")),z("#improve em",W?W.cost+" g":""),K("#improve").disabled=!W,K("#improve").classList.toggle("poor",W?.cost>I.gold),K("#dispatch").hidden=!hi(se);const ue=gs(I,se).length;z("#plan-rally span",n.intent==="dispatch"?"Done · "+ue:ue?"Extend route · "+ue:"Set route"),z("#clear-rally",!se.route&&I.rally?"Clear default":"Clear"),K("#clear-rally").disabled=!ue}z("#level",I.practice?"Training grounds":I.chapter?Pn[I.chapter-1].name:at[I.map].name),z("#goal",$o(I));const Ie=I.sites[0];K("#keepAlert").hidden=Ie.hp>=Ie.maxHp,z("#keepAlert span",Be(I,"Keep")+" · "+Math.ceil(100*Ie.hp/Ie.maxHp)+"%"),z("#towers",I.sites.filter(W=>Vt(W)&&W.team==="blue").length+"/"+I.sites.filter(Vt).length),z("time",Ni(I.time)),z("#pace",n.speed+"×"),z("#count",n.ids.length?n.ids.length+" selected":"Select all"),z("#openplots",b().length),K("#recruit").classList.toggle("active",n.tab==="recruit"),K("#forge").classList.toggle("active",n.tab==="forge"),K("#construct").classList.toggle("active",k());const de=jn.map(W=>ge.filter(ue=>ue.kind===W).length),Ee=Object.keys(n.groups).map(W=>[W,q.filter(ue=>n.groups[W].includes(ue.id))]).filter(([,W])=>W.length),Ge=De+Ee.map(([W,ue])=>W+"-"+ue.length+"-"+ue[0].kind).join();if(y!==Ge){y=Ge,K("#groups").replaceChildren();for(let W=1;W<=5;W++)K("#recall"+W).disabled=!Ee.some(([ue])=>ue===String(W));for(const[W,ue]of Ee){const ve=document.createElement("button");ve.innerHTML="<b>"+W+'</b><img src="'+Z[ue[0].kind]+'" alt="">'+ue.length,ve.dataset.tip="Group "+W+" · Press twice to center",ve.onclick=()=>D(W),K("#groups").append(ve)}}De+de.join()!==h&&(h=De+de.join(),K("#squad").replaceChildren(),de.forEach((W,ue)=>{if(!W)return;const ve=jn[ue],pe=document.createElement("button");pe.innerHTML='<img alt="" src="'+Z[ve]+'">'+W,pe.dataset.tip=Be(I,ve)+" · Select this troop type",pe.onclick=()=>J(M().filter(oe=>oe.kind===ve).map(oe=>oe.id)),K("#squad").append(pe)}));const Oe=n.tab==="forge"&&ge.length>0&&ge.every(W=>W.kind==="Cleric"),we=[n.tab,Re,Te,T,De,Oe].join();K("#inspect").hidden=n.tab!=="forge",_!==we&&(_=we,K("#cards").replaceChildren(),o.hidden=!0,f=null,L().forEach((W,ue)=>{const ve=document.createElement("button"),pe=!T&&["Cleric","Knight"].includes(W);if(ve.id=W,n.tab==="forge"){const Fe=Oe&&W==="Drill",We=on[W],ht=Wi(I,W);ve.className="tech",ve.dataset.tip=(W==="Repair"?We.description.replace("keep",Be(I,"Keep")):We.description)+(W==="Repair"?"":`
`+(We.ranks[mt(I,W)]??"Fully upgraded")+" · Rank "+mt(I,W)+" of 2 · Lasts for this battle."),ve.innerHTML=ws(Fe?"staff":Nh[W])+(W==="Repair"?"":'<div class="pips" aria-label="Rank '+mt(I,W)+' of 2">'+[1,2].map(lt=>'<i class="'+(lt<=mt(I,W)?"full":"")+'"></i>').join("")+"</div>")+"<span>"+(Fe?"Staves":We.title)+"</span><em>"+(Fe?"+4 healing":We.effect)+"</em><small>"+(ht?'<i class="coin"></i>'+ht:"Max rank")+"</small><kbd>"+Jr[ue].at(-1)+"</kbd>",ve.onclick=()=>be(W),K("#cards").append(ve);return}const oe=Tr(I,W);ve.dataset.tip=Be(I,W)+(mi[W]?" · "+mi[W]:"")+" · "+Bt[W]+" gold · "+(oe.seconds*(k()?1:Re)).toFixed(1).replace(".0","")+`s
`+Xi(I,W)+(jn.includes(W)?`
`+oe.hp+" HP · "+(oe.heal?oe.heal+" healing":oe.damage+" attack")+" · "+oe.armor+" armor":"")+(pe?`
Requires a `+Be(I,"Barracks").toLowerCase()+".":""),pe&&(ve.className="locked"),ve.innerHTML='<img alt="" src="'+Z[W]+'">'+(pe?ws("lock"):"")+"<span>"+Be(I,W)+"</span>"+(mi[W]?'<em class="job">'+{Guard:"vs Cavalry",Ranger:"vs Infantry",Knight:"vs Archers",Cleric:"Healer"}[W]+"</em>":"")+'<small><i class="coin"></i>'+Bt[W]*(Te||1)+(mi[W]?" · "+(Te?"×"+Te:Number((oe.seconds*Re).toFixed(1))+"s"):"")+"</small><kbd>"+Jr[ue].at(-1)+"</kbd>",ve.onclick=()=>be(W),K("#cards").append(ve)}));for(const W of K("#cards").children)W.classList.toggle("poor",(n.tab==="forge"?Wi(I,W.id):Bt[W.id])>I.gold),W.classList.toggle("active",n.intent===W.id),W.id==="Repair"&&z("#Repair em",I.repairReady>I.time?"Ready in "+Math.ceil(I.repairReady-I.time)+"s":on.Repair.effect);const Ye=De+I.queue.map(W=>W.kind+W.sourceId+"/"+(W.ticket??"")).join();Ye!==p&&(p=Ye,K("#queue").replaceChildren(),I.queue.forEach((W,ue)=>{const ve=document.createElement("button"),pe=I.sites.find(oe=>oe.id===W.sourceId&&oe.generation===W.generation&&hi(oe))??I.sites[0];ve.dataset.tip=Be(I,pe.kind)+" · Cancel "+Be(I,W.kind)+" · Refund "+Bt[W.kind]+" gold",ve.setAttribute("aria-label",ve.dataset.tip),ve.innerHTML='<img alt="" src="'+Z[W.kind]+'"><span></span><b></b>',ve.onclick=()=>{n.issue("cancel",W.ticket??ue),Et("buy"),o.hidden=!0,fe()},K("#queue").append(ve)})),I.queue.forEach((W,ue)=>{const ve=I.queue.findIndex(oe=>oe.sourceId===W.sourceId)===ue,pe=K("#queue").children[ue];pe.querySelector("span").textContent=ve?Math.ceil(W.left)+"s":"…",pe.querySelector("b").style.width=(ve?100*(1-W.left/W.total):0)+"%"});const G=K("[data-action=heal]");z("[data-action=heal] span",I.power?Math.ceil(I.power)+"s":"Heal"),G.classList.toggle("cooling",I.power>0),Ft("[data-action]").forEach(W=>W.classList.toggle("active",W.dataset.action===n.intent||W.dataset.action==="hold"&&!!n.ids.length&&ge.every(ue=>ue.mode==="hold"))),ql(a,at[I.map],I,e,n.ids,w())}return{update:fe,reset:xe,move:Pe,choose:J,pick:me,changeTab:U,setIntent:B}}const dr={blue:"#b2eeff",red:"#ff8771",neutral:"#ffe09b"},qy={Fortress:3.3,Keep:3.35,Tower:1.75,Plot:1.92,Barracks:2,Mill:1.68,Bastion:1.62,Knight:.83},Ky=(n,e)=>[Math.round(n),Math.round(e)],ca=Va(4327),Md=Array.from({length:180},()=>[ca(),ca(),ca(),ca()]);function jy(n){const{view:e}=n,{screen:t,ground:i,tilt:r}=e,s=K("#fx"),a=s.getContext("2d");let o,l=0,c=-20;function u(){l=Math.min(window.devicePixelRatio,n.prefs.quality==="high"?2:1),s.width=Math.round(innerWidth*l),s.height=Math.round(innerHeight*l),a.setTransform(l,0,0,l,0,0)}window.addEventListener("resize",u);function d(g,v,M,E,w=2,A="",S=1){const[b,L]=t(g,v);a.beginPath(),a.ellipse(b,L,M*o,M*r*o,0,-Math.PI*.5,Math.PI*(2*S-.5)),A&&(a.fillStyle=A,a.fill()),a.lineWidth=w,a.strokeStyle=E,a.stroke()}function h(g,v,M,E,w,A){a.beginPath(),a.moveTo(g,v),a.lineTo(M,E),a.strokeStyle=w,a.lineWidth=A,a.stroke()}function p(g,v,M,E="#fff2d2",w=15,A=null){a.font="600 "+w+'px "Barlow Condensed", sans-serif',a.textAlign="center",a.textBaseline="middle";const S=Math.ceil(a.measureText(M).width)+15;A&&n.markers.push({x:g,y:v,width:S,site:A}),a.fillStyle="#0c1827e0",a.fillRect(g-S/2,v-w*.72,S,w*1.44),a.fillStyle=E,a.fillText(M,g,v+.5)}function _(g){const{x:v,z:M,team:E,kind:w}=g,A=Yt(n.game,E),S=E==="neutral"?w:Ko(A,g),b=$e[w].speed>0,L=w==="Keep",k=Vt(g),U=w==="Plot",V=n.hover?.id===g.id,B=n.plot===g.id||n.estate===g.id,[H,J]=t(v,M);if(H<-110||H>innerWidth+110||J<-40||J>innerHeight+240)return;const $=mr[E],Q=qy[w]||.63;if(b&&!n.ids.includes(g.id)&&(a.beginPath(),a.ellipse(H,J,Q*o,Q*o*r,0,.19*Math.PI,.81*Math.PI),a.strokeStyle="#111d2ca6",a.lineWidth=3.4,a.stroke(),a.strokeStyle=$,a.lineWidth=1.9,a.stroke()),b&&V){const ae={Cleric:$e.Cleric.range,Guard:3,Ranger:$e.Ranger.range}[w];if(ae){const _e=w==="Cleric"?"#8dffb5":dr[E];a.setLineDash([4,6]),d(v,M,ae,_e+"be",1.5,_e+"12"),a.setLineDash([])}if(w==="Guard")for(const _e of n.game.units)_e.team===E&&["Ranger","Cleric"].includes(_e.kind)&&(_e.x-v)**2+(_e.z-M)**2<=9&&gn(n.game,"blue",_e)&&d(_e.x,_e.z,.72,"#ffe5a1",2)}if(b&&E==="blue"&&(V||n.ids.includes(g.id))&&o>=15){if(w==="Knight"&&g.ride>=Na){const ae=Math.sin(g.angle),_e=Math.cos(g.angle);for(const P of[-.32,.32])h(...t(v+_e*P,M-ae*P,.2),...t(v+_e*P-ae*1.5,M-ae*P-_e*1.5,.2),"#ffdf82ce",2.4)}if(w==="Ranger"&&g.aim===2&&g.target===g.aimId&&d(v,M,.7,"#ffdf82",2.1),w==="Cleric"&&g.escort){const ae=n.game.units.find(_e=>_e.id===g.escort);ae&&(a.setLineDash([4,5]),h(H,J,...t(ae.x,ae.z),"#95ffdcb0",1.8),a.setLineDash([]))}}if(g.warded){const ae=n.prefs.reduce?0:Math.sin(n.game.time*2);d(v,M,3.7+.15*ae,"#d2baff",2.2,"#836bf82a"),d(v,M,4.1-.15*ae,"#bcf1ffac",1.35)}if(L&&g.hp<g.maxHp*.55&&!n.prefs.reduce){for(let ae=0;ae<8;ae++){const _e=(n.game.time*.42+ae/8)%1,[P,O]=t(v+Math.sin(ae*17)+_e*1.4,M+.72,3+_e*5);a.globalAlpha=.58*(1-_e),a.fillStyle=_e<.29?"#ffb02f":"#333343",a.beginPath(),a.arc(P,O,o*(.15+_e*.55),0,Math.PI*2),a.fill()}a.globalAlpha=1}if((k&&(V||Math.abs(g.capture)>0&&Math.abs(g.capture)<1)||(V||B)&&(w==="Bastion"||L))&&(a.setLineDash([6,5]),d(v,M,k?Sr(g):ec(g),$+"ca",1.5,$+"14"),a.setLineDash([])),(V&&!b||B)&&(d(v,M,Q,"#0a273991",3.6),d(v,M,Q,B?"#fff1a5":dr[E],V||B?2.6:1.7)),U){if(E==="blue"){const ae=B?16:n.tab==="build"?14:11;n.tab==="build"&&!B&&d(v,M,Q,"#fbe1a2",2,"#ffd87426"),a.fillStyle=B?"#f4c36f":"#133657",a.lineWidth=1.6,a.strokeStyle="#f5d288",a.beginPath(),a.arc(H,J,ae,0,6.29),a.fill(),a.stroke(),h(H-5,J,H+5,J,B?"#172d3c":"#fff0c5",2.2),h(H,J-5,H,J+5,B?"#172d3c":"#fff0c5",2.2),(V||B)&&p(H,J+29,B?"Building plot":"Build here")}return}let[ce,be]=Ky(...t(v,M,Lh(g)+.35));if(!b&&be<(innerHeight<560?79:106)&&J>35&&(be=Math.round(J+Q*r*o+29)),!b&&(H<0||H>innerWidth||J<0))return;b||(ce=Wt(ce,52,innerWidth-52));const F=g.hp<g.maxHp,me=(ae,_e,P,O=4)=>{a.fillStyle="#0a1421ee",a.fillRect(ce-P/2-1.5,be-1.5,P+3,O+3),a.fillStyle=_e,a.fillRect(ce-P/2,be,Math.max(0,P*ae),O)};if(k){const ae=Math.abs(g.capture),_e=ae>0&&ae<.9999;_e&&me(ae,g.capture>0?mr.blue:mr.red,48);const P=w==="Fortress",O=E==="blue"?Ma(n.game,g):0,N="+"+(P?4:2)+(O?" +"+O:"")+" / s",re=_e?Math.round(ae*100)+"%":V||P?(E==="neutral"?"◆  ":E==="red"?"Red ":"")+S+" · "+N:E==="neutral"?"◆  Capture":E==="blue"?N:"Red "+S.toLowerCase();p(ce,be-13,re,dr[E],14,g)}else if(g.left)me(1-g.left/g.total,"#f8c56a",61,5),p(ce,be-15,S+" · "+Math.ceil(g.left)+"s",dr[E],14,g);else if((!b||n.prefs.health||F||V)&&me(g.hp/g.maxHp,$,L?79:b?Wt(o*.85,14,35):51,L?5:b?3:4),L&&(o>18||F||g.warded)||V){const ae=g.warded?"Ward active":V?S+(b?" · "+(Zl(n.game,g)||(As(n.game,g)?"Protected":g.escort?"Following":mi[w]))+"  ":"  ")+Math.ceil(g.hp)+" / "+g.maxHp:E==="blue"?"Blue "+(Vi(A)?S:S.toLowerCase()):"Red "+(Vi(A)?S:S.toLowerCase());p(ce,be-15,ae,g.warded?"#e7cbff":dr[E],15,b?null:g)}}function x(g,v,M){const E=Wt((v-g.t)/g.life,0,1);if(a.globalAlpha=Math.min(1,(1-E)*2),g.type==="go"){const w=g.attack?"#ff7f68":"#feee95";d(g.x,g.z,.35+1.1*(1-E),w,2.7),d(g.x,g.z,.19,w,1.7,w+"7e")}else if(g.type==="shot"){const w=M.get(g.targetId),A=U=>{const V=g.kind==="Keep"||g.kind==="Fortress"?4.6:g.kind==="Bastion"?3.2:1.16,B=w?.kind==="Keep"?2.6:1;return t(g.x+((w?.x??g.tx)-g.x)*U,g.z+((w?.z??g.tz)-g.z)*U,V+(B-V)*U+5.5*U*(1-U))},[S,b]=A(E),[L,k]=A(Math.max(0,E-.2));h(L,k,S,b,"#24150d",3.2),h(L,k,S,b,g.bonus?"#ffe879":dr[g.team],g.bonus?3.5:1.7),a.fillStyle="#fff0b3",a.beginPath(),a.arc(S,b,g.bonus?4:2.4,0,6.29),a.fill()}else if(g.type==="protect"){const[w,A]=t(g.tx,g.tz,1.42);E<.52&&h(...t(g.x,g.z,1.1),w,A,"#ffe499bd",2),a.beginPath(),a.moveTo(w-6,A-5),a.lineTo(w,A-8),a.lineTo(w+6,A-5),a.quadraticCurveTo(w+6,A+3,w,A+7),a.quadraticCurveTo(w-6,A+3,w-6,A-5),a.fillStyle="#214b76",a.fill(),a.strokeStyle="#ffe195",a.lineWidth=1.7,a.stroke()}else if(g.type==="charge"||g.type==="precision"){const[w,A]=t(g.tx,g.tz,1.85+E*1.05);d(g.tx,g.tz,.4+E*1.2,"#ffdb78",2.6),a.textAlign="center",a.font='600 15px "Barlow Condensed"';const S=(g.type==="charge"?"Charge +":"Precision +")+g.bonus;a.strokeStyle="#152233",a.lineWidth=3,a.strokeText(S,w,A),a.fillStyle="#ffebac",a.fillText(S,w,A)}else if(g.type==="equip")d(g.x,g.z,.45+.72*E,"#ffdb83",2);else if(g.type==="cast")d(g.x,g.z,cs*(.87+E*.13),"#76ffc0",3,"#56edb03a");else if(g.type==="heal"){const[w,A]=t(g.tx,g.tz,1.5+1.3*E);g.kind==="Cleric"&&(!n.prefs.reduce&&E<.63&&(h(...t(g.x,g.z,1.8),...t(g.tx,g.tz,1.1),"#63ffae80",4),h(...t(g.x,g.z,1.8),...t(g.tx,g.tz,1.1),"#d2ffce",1.5)),a.textAlign="left",a.font='600 15px "Barlow Condensed"',a.lineWidth=3,a.strokeStyle="#14283b",a.fillStyle="#abffc6",a.strokeText(Math.ceil(g.amount),w+8,A+4),a.fillText(Math.ceil(g.amount),w+8,A+4)),h(w-5,A,w+5,A,"#aaffba",3),h(w,A-5,w,A+5,"#aaffba",3)}else if(g.type==="spawn"||g.type==="build"||g.type==="capture")d(g.x,g.z,.7+2.7*E,"#ffe4a9",2);else{const w=g.type==="death",[A,S]=t(w?g.x:g.tx,w?g.z:g.tz,.9),b=o*(w?1.04:.54);for(let L=0;L<(w?12:6);L++){const k=L*2.399+g.t*3,U=Math.cos(k)*b,V=Math.sin(k)*b,B=w?E*E*o*.4:0;h(A+U*E,S+V*E+B,A+U*(E+.28),S+V*(E+.28)+B,w?"#ffc178":"#ffe5a1",w?4:2)}}a.globalAlpha=1}function m(g){if(n.prefs.reduce||n.prefs.quality==="low"||g.map==="vale")return;const v=g.map==="frost",M=v?150:21;for(let E=0;E<M;E++){const[w,A,S,b]=Md[E],L=g.time*(1+b),k=(w*innerWidth+Math.sin(L*.84+E)*13+L*9)%innerWidth,U=(A*innerHeight+L*18)%innerHeight;a.fillStyle=v?"#ffffffa1":"#ffc355b9",a.beginPath(),a.ellipse(k,U,(v?1.4:3)*(1+S),1+S,L,0,6.3),a.fill()}}function f(g=0){l!==Math.min(window.devicePixelRatio,n.prefs.quality==="high"?2:1)&&u(),a.clearRect(0,0,innerWidth,innerHeight);const v=n.game;n.markers=[],o=innerHeight/e.cam.span,v.fog&&!g&&Uh(a,v,t);const M=[...v.sites,...v.units].filter(U=>gn(v,"blue",U)),E=new Map(M.map(U=>[U.id,U])),w=v.units.filter(U=>n.ids.includes(U.id)&&U.goal),A=E.get(n.estate),S=gs(v,A),b=v.units.find(U=>n.ids.includes(U.id)&&(U.orders?.length||U.captureId)),L=(U,V,B)=>{let H=U;for(const[J,$]of V.entries()){const Q=E.get($.captureId)||$.waypoint||$.goal||$;if(!Number.isFinite(Q.x+Q.z))continue;const[ce,be]=t(Q.x,Q.z);a.setLineDash([7,5]),h(...t(H.x,H.z),ce,be,B,1.9),a.setLineDash([]);const F=Q.kind?Sr(Q)*o*r:0;a.beginPath(),a.arc(ce,be+F,10,0,Math.PI*2),a.fillStyle="#0d2035",a.fill(),a.strokeStyle=B,a.stroke(),a.fillStyle=B,a.font='600 14px "Barlow Condensed"',a.textAlign="center",a.textBaseline="middle",a.fillText(J+1,ce,be+F+.5),H=Q}};if(b&&L(b,[b,...b.orders||[]],"#ffe6a1"),(A&&["Keep","Barracks"].includes(A.kind)||n.intent==="rally"||n.intent==="dispatch")&&L(A||v.sites[0],S,"#9ce6ff"),w.length&&!n.prefs.reduce){a.setLineDash([4,7]);for(const U of w.slice(0,6)){if(U.target||U.focus)continue;const V=U.path?.[0]||U.goal;h(...t(U.x,U.z),...t(V.x,V.z),"#f9ffec74",1)}a.setLineDash([])}if(v.rally&&!A){const[U,V]=t(v.rally.x,v.rally.z);d(v.rally.x,v.rally.z,.6,"#b1e5ff",1.5),h(U,V,U,V-26,"#343746",3),a.fillStyle="#55c9ff",a.beginPath(),a.moveTo(U,V-26),a.lineTo(U+17,V-20),a.lineTo(U,V-15),a.fill()}if(!g)for(const U of M)_(U);if(n.effects=n.effects.filter(U=>(U.life||(U.life=U.duration||{go:.72,cast:1,heal:.55,hit:.23,death:.45}[U.type]||.54),v.time+g-U.t>=U.life?!1:(x(U,v.time+g,E),!0))),g){const U=v.sites.slice(0,2).find(B=>B.hp===0),V=U?[U]:v.sites.filter(B=>B.kind==="Tower"&&B.team==="blue");for(const B of V)if(U){for(let H=0;H<52;H++){const[J,$,Q]=Md[H],ce=Wt((g-.2*$)/1.45,0,1),be=B.x+(J-.5)*ce*10,F=B.z+($-.5)*ce*7,[me,ae]=t(be,F,(1-ce)*2+ce*(1-ce)*Q*10);a.globalAlpha=(1-ce)*.86,a.fillStyle=H%4===0?"#ffbc4f":H%3===0?"#5a4540":"#b09776",a.beginPath(),a.arc(me,ae,o*(.08+ce*Q*.59),0,Math.PI*2),a.fill()}a.globalAlpha=1}else d(B.x,B.z,2+g*2,"#ffe789",2.8,"#ffea9924")}if(n.intent==="heal"&&n.pointer){const{x:U,y:V}=n.pointer;d(...i(U,V),cs,"#8dffd4",2,"#63e6aa44")}m(v);const k=n.lesson?.target;if(k){const[U,V]=t(k.x,k.z,k.kind?.65:0),B=Math.max(19,Math.min(50,o*($e[k.kind]?.speed?.82:1.55)));a.save(),a.translate(U,V),a.beginPath(),a.arc(0,0,B,0,Math.PI*2),a.moveTo(-10,-B-15),a.lineTo(0,-B-6),a.lineTo(10,-B-15);for(const[H,J]of[["#261805",6],["#ffe78d",3]])a.strokeStyle=H,a.lineWidth=J,a.stroke();a.restore()}if(n.drag&&!n.drag.pan){const{x:U,y:V,a:B,b:H}=n.drag;a.fillStyle="#86eaff33",a.strokeStyle="#cbf8ff",a.lineWidth=1,a.fillRect(U,V,B-U,H-V),a.strokeRect(U,V,B-U,H-V)}}function y(g){const v=n.game,M=g.team==="blue";if(g.type==="windup"||v.fog&&!M&&g.type!=="capture"&&(g.type==="raid"||!kd(v,"blue",g.x,g.z))||["protect","charge","precision"].includes(g.type)&&n.prefs.reduce)return;if(g.type==="upgrade"){if(!n.prefs.reduce&&g.improvement!=="Repair")for(const S of v.units)S.team===g.team&&gn(v,"blue",S)&&n.effects.push({type:"equip",x:S.x,z:S.z,t:v.time,life:.56});M&&dt(g.improvement==="Repair"?Be(v,"Keep")+" repaired":(g.improvement==="Drill"?"Weapons and staves":on[g.improvement].title)+" upgraded · All troops equipped");return}const[E,w]=t(g.x,g.z),A=E>-30&&E<innerWidth+30&&w>-30&&w<innerHeight+70;if(g.type==="hit"&&(e.hit(g.targetId,v.time),g.targetId===v.sites[0].id&&(v.time<c||v.time-c>12)&&(c=v.time,dt("Your "+Be(v,"Keep")+" is under attack! · Return home",!0),Et("raid"))),g.type==="death"&&!n.prefs.reduce&&e.fall(g,v.time),g.type==="raid"&&dt("Red army advancing · "+g.count+" troops",!0),g.type==="ward"){dt("Ward broken · Destroy the red keep",!1,5500),Et("capture");return}if(g.type==="capture"&&g.team==="neutral"&&g.previous==="blue"&&g.kind==="Fortress"&&dt(Be(v,g.kind)+" lost · Castle plots cleared",!0),g.type==="capture"&&g.team!=="neutral"&&dt(M?Be(v,g.kind)+" secured · "+(g.kind==="Fortress"?"+4 gold / s · Garrison and 4 plots":"+2 gold / s"):"Red has captured a "+Be(v.ai,g.kind).toLowerCase(),!M),g.type==="improve"){!n.prefs.reduce&&A&&n.effects.push({...g,type:"build",t:v.time});return}g.type==="build"&&M&&dt(Be(v,g.kind)+" complete"+(g.kind==="Barracks"?" · "+Be(v,"Knight")+" and "+Be(v,"Cleric")+" unlocked":"")),g.type==="spawn"&&M&&n.prefs.hints&&!v.rally&&!v.sites.some(S=>S.route?.length)&&v.stats.trained===1&&dt("Reinforcement ready · Use Rally to direct recruits"),(A||g.type==="raid"||g.type==="capture"||M&&["build","spawn","cast"].includes(g.type))&&Et(g.type==="heal"?"blessing":g.type==="hit"&&(g.kind==="Knight"||g.kind==="Bastion"||g.kind==="Keep")?"impact":g.type),g.type!=="raid"&&(A||g.type==="shot"||g.type==="heal")&&n.effects.push({...g,t:v.time})}return{draw:f,event:y}}K("#version").textContent="v"+La;const bd=matchMedia("(pointer:coarse), (max-width:680px)"),Kn={effects:53,music:25,hints:!0,quality:"high",health:!1,edges:!1,reduce:matchMedia("(prefers-reduced-motion:reduce)").matches,...an.get("preferences",{})};document.body.classList.toggle("reduce",Kn.reduce);Dy();for(let n=0;n<38;n++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*96+"%;top:"+Math.random()*110+"%;animation-delay:-"+Math.random()*9+"s",K("#motes").append(e)}Rc(Kn);Uy();let Ue;async function Yy(){const n=K("#field"),e=await Cy(n);e.setQuality(Kn.quality);let t=0,i=0,r=0,s=0,a=null;const o=()=>{t=performance.now(),i=0,r=0};Ue={view:e,prefs:Kn,phase:"title",game:null,resetClock:o,start:h,save:d,redraw:u},Ue.issue=(...x)=>Ue.duel?Ue.duel.issue(x):Qr(Ue.game,"blue",x);const l=Xy(Ue),c=jy(Ue);Ue.resetInput=l.reset,Ue.menu=Vy(Ue);function u(){!Ue.game||Ue.phase==="title"||Ue.phase==="lost"||(e.render(Ue.game,Ue.hover?.id,Kn.reduce,Ue.ids),c.draw(),l.update())}function d(){return!Ue.game||Ue.game.result?!1:(s=Ue.game.time,Ue.game.practice||Ue.game.duel?!0:an.put("battle",{game:Ue.game,cam:e.cam,ids:Ue.ids,groups:Ue.groups,speed:Ue.speed}))}function h(x,m,f,y,g,v,M,E){const w=Ue.duel?.game??f?.game??Od(x,m,y,g,v,M);if(f&&Bd(w),E&&cf(w,E),w.civ??="vale",w.ai.civ??="vale",K(".objective").classList.toggle("roman",Vi(w)),Ue.resetInput(),K("#commands").classList.remove("expanded"),Object.assign(Ue,{game:w,phase:"playing",ids:E?.tutorial?[]:f?.ids??Cn(w).map(A=>A.id),tab:"recruit",plot:null,estate:null,batch:!1,groups:f?.groups??{},speed:f?.speed??1,effects:[]}),K("#speed").disabled=!!w.duel,K("#speed").dataset.tip=w.duel?"Private match · Fixed speed":"Change battle speed",K("#peerPaused").hidden=!0,e.setup(w.map,Ue.duel?.guest),f?Object.assign(e.cam,f.cam):(e.home(),bd.matches?e.zoom(innerWidth>innerHeight?1.46:1.24):E&&innerWidth>innerHeight&&Object.assign(e.cam,{span:22,x:-17.2,z:4.6})),K("#title").hidden=!0,K("#hud").inert=!1,K("#hud").classList.remove("fading"),K("#hud").hidden=K("#fx").hidden=!1,K("#alerts").replaceChildren(),E?.tutorial)Ue.lesson=gf(Ue,l);else if(w.duel)dt("Private 1v1 · You are blue · Destroy the red headquarters",!1,6e3);else if(f)dt("Battle resumed · "+Math.floor(w.gold)+" gold");else if(bd.matches&&Kn.hints)dt("Pinch or tap + / − to zoom in and out · Drag to pan",!1,6e3);else if(w.practice)dt("Hold for 90s or clear all three waves · Practice won’t replace your save",!1,5800);else if(Kn.hints){const A=matchMedia("(pointer:coarse)").matches,S=w.chapter===2?`Build a ${Be(w,"Bastion")} on the eastern plot to defend your ${Be(w,"Keep")}`:w.chapter===1?A?"Double-tap an infantry unit, then tap a flag. Send archers to the next.":"Double-click an infantry unit, then right-click a flag. Send archers to the next.":A?"Tap a tower to capture it with your army":"Right-click a tower to capture it with your troops";dt(S,!1,6400)}u(),o(),Et("capture"),d()||dt("Browser storage unavailable · This battle will not save",!0)}function p(x){const m=Ue.game;for(Ue.duel?.sync(),Ue.duel&&!Ue.duel.running?i=0:i+=x*(Ue.lesson?.rate??Ue.speed);i>=1/30&&!m.result;)Ue.duel?Ue.duel.tick():Qo(m,1/30),i-=1/30;for(const f of m.events)c.event(f);if(m.events.length=0,m.result)if(Et(m.result),Kn.reduce)u(),Ue.menu.finish();else{Ue.phase="ending",Ue.resetInput();const f=m.sites.slice(0,2).find(g=>g.hp===0),y=m.sites.find(g=>g.team==="blue"&&g.kind==="Tower");a={elapsed:0,initial:{...e.cam},target:f??(m.practice?Cn(m)[0]:m.chapter===1?y:null)??m.sites[0]},K("#hud").inert=!0,K("#hud").classList.add("fading")}else m.time-s>8&&d()}function _(x){const m=Math.max(0,Math.min(.2,(x-t)/1e3));if(t=x,Ny(Ue.phase==="playing"),Ue.phase==="playing"&&(l.move(m),Ue.lesson?.update(),Ue.phase==="playing"&&p(m),Ue.phase==="playing"&&(x>=r&&(l.update(),r=x+100),e.render(Ue.game,Ue.hover?.id,Kn.reduce,Ue.ids),c.draw())),Ue.phase==="ending"){const{target:f,initial:y}=a;a.elapsed+=m;const g=1-(1-Math.min(1,a.elapsed/.76))**3;e.cam.x=y.x+(f.x-y.x)*g,e.cam.z=y.z+(f.z-1.9-y.z)*g,e.cam.span=y.span+(16-y.span)*g,e.render(Ue.game,null,!1,[],a.elapsed),c.draw(a.elapsed),a.elapsed>=1.65&&(Ue.menu.finish(),a=null)}requestAnimationFrame(_)}document.addEventListener("visibilitychange",()=>{document.hidden&&Ue.phase==="playing"&&Ue.menu.pause(),document.hidden&&Ue.phase==="ending"&&Ue.menu.finish()}),window.addEventListener("pagehide",()=>{Ue.duel&&Ue.duel.close(),Ue.phase==="playing"&&d()}),window.addEventListener("resize",()=>{!Ue.game||Ue.phase==="title"||u()}),n.addEventListener("webglcontextlost",x=>{x.preventDefault(),Ue.menu.lost()}),n.addEventListener("webglcontextrestored",()=>{Ue.game&&!Ue.game.result?(Ue.menu.pause(),u()):Ue.menu.title()}),requestAnimationFrame(_)}Yy().catch(n=>{console.error(n),K("#campaign").textContent="Retry loading",K("#campaign").disabled=!1,K("#campaign").onclick=()=>location.reload(),K("#loaderror").textContent="The battlefield could not load. Check that hardware acceleration and WebGL 2 are enabled, then retry."});
