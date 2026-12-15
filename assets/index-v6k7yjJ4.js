(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const mn=n=>n.map(([e,t])=>({x:e,z:t})),Dl=n=>n.map(([e,t,...i])=>[-e,-t,...i]),Wn=n=>[...n,...Dl(n)],_d={width:80,depth:52,fortresses:[],keeps:mn([[-26,6],[26,-6]]),spawns:mn([[-21,6],[21,-6]]),plots:[mn([[-31,-1],[-23,-2],[-16,10]]),mn([[31,1],[23,2],[16,-10]])]},xd=Wn([[-38,16,5],[-32,21,5.5],[-23,23,4.5],[-6,24,3.5],[-38,-6,3.7],[-37,-21,7],[-27,-19,4]]);function Da(n,e,t,i,r,s,a,o,l){const c=[];for(const[u,h]of Object.entries({trees:[...xd,...Wn(s)],rocks:Wn(a)}))for(const[d,p,_]of h)c.push({family:u,x:d,z:p,r:_});return{..._d,name:n,theme:e,seed:t,description:i,towers:mn(r),obstacles:c,bridges:o,roads:l}}function vc({name:n,theme:e,seed:t,description:i,width:r,depth:s,keep:a,towers:o,fortresses:l,woods:c,rocks:u,roads:h,bridges:d=[]}){const[p,_]=a,v=[[-7,-5],[1,-8],[10,-6],[-6,6],[9,6]].map(([m,f])=>[p+m,_+f]);return{name:n,theme:e,seed:t,description:i,width:r,depth:s,keeps:mn(Wn([a])),spawns:mn(Wn([[p+5,_]])),plots:[mn(v),mn(Dl(v))],towers:mn(Wn(o)),fortresses:mn(l),obstacles:[...Wn(c).map(([m,f,M])=>({x:m,z:f,r:M,family:"trees"})),...Wn(u).map(([m,f,M])=>({x:m,z:f,r:M,family:"rocks"}))],roads:[...Po(h),...d.map(m=>[[-7,m],[7,m]])],bridges:d}}const ft={vale:Da("The King’s Vale","summer",163,"Open fields and three towers. A good place to learn command.",[[-11,-6],[0,9],[11,5]],[[-17,-14,3.8],[-8,17,3.1],[4,20,2.3]],[[-5,1,1.65],[-28,13,1.9]],[],[[[-28,7],[-21,6],[-13,4],[-3,5],[4,6],[11,5],[17,0],[25,-6]],[[-21,6],[-15,-1],[-11,-6],[-4,-6],[6,-4],[16,-4],[26,-6]],[[-12,4],[-10,-3]],[[-5,5],[0,9],[7,6]]]),ford:Da("Ember Crossing","autumn",2701,"Three bridges divide the valley. Hold the crossings to control the river.",[[-9,-11],[8,-3],[-8,4],[9,12]],[[-17,-7,3.9],[-13,16,4.1],[-6,-20,3.2]],[[-8,-4,1.8],[-21,14,2.1]],[-12,0,12],[...[-12,0,12].map(n=>[[-7,n],[7,n]]),...Po([[[-26,6],[-17,4],[-10,2],[-6,0]],[[-17,4],[-11,10],[-6,12]],[[-22,6],[-21,-9],[-13,-13],[-6,-12]],[[-7,-12],[-11,-7],[-11,0]]])]),frost:Da("Frostfall Pass","winter",872,"A narrow pass and five towers reward flanking moves and split armies.",[[-16,-5],[0,-16],[0,0],[0,16],[16,5]],[[-5,-8,4.7],[-14,18,3.5],[-21,-12,3.4],[-9,-21,3.2]],[[-11,10,2.6],[-1,-7,2.75],[-9,-1,1.75]],[],Po([[[-26,6],[-18,5],[-10,3],[0,0]],[[-18,5],[-16,-5],[-13,-13],[0,-16]],[[-20,6],[-18,13],[-8,16],[0,16]]])),orchard:vc({name:"Crownwood Basin",theme:"blossom",seed:6875,width:120,depth:78,description:"Orchards shelter the flanks. Seize the fortress where the four valley roads meet.",keep:[-44,7],towers:[[-28,-9],[-14,17]],fortresses:[[0,0]],woods:[[-58,20,6.4],[-54,30,5.9],[-46,34,4.5],[-31,36,5.6],[-13,35,3.6],[-59,-6,5.2],[-54,-24,6.9],[-48,-30,5.8],[-34,-35,5.4],[-18,-36,4.8],[-4,-34,4.3],[-39,-16,4.8],[-30,-24,5.8],[-30,22,4.6],[-21,25,3.7],[-14,-9,4.4],[-7,10,2.8]],rocks:[[-44,21,2.6],[-26,8,2.3],[-6,-19,3.4],[-18,-23,2.4],[-21,2,1.8]],roads:[[[-44,7],[-37,7],[-30,4],[-23,-2],[-14,-1],[-7,1],[0,0]],[[-30,4],[-28,-9],[-22,-14],[-13,-18],[-9,-25],[2,-26],[14,-17]],[[-37,7],[-31,13],[-21,16],[-14,17],[-5,18],[5,13],[16,11],[28,9]],[[-28,-9],[-23,-2]],[[-14,17],[-15,8],[-8,3],[0,0]]]}),delta:vc({name:"Sunfire Delta",theme:"savanna",seed:2579,width:144,depth:94,description:"Two fortresses overlook four bridges. Outflank the garrisons along the coast.",keep:[-55,8],towers:[[-36,-11],[-24,22],[-9,-31]],fortresses:Wn([[-12,11]]),bridges:[-30,-12,12,30],woods:[[-70,1,5.9],[-68,23,5.3],[-64,35,7.5],[-55,43,6],[-37,42,5.4],[-23,43,5],[-10,42,4.7],[-68,-19,6],[-64,-35,7.6],[-56,-42,4.4],[-45,-40,5.8],[-29,-44,6],[-14,-42,4.3],[-47,-13,4.2],[-39,-29,6.2],[-54,25,4.2],[-32,15,4.6],[-25,-7,4.9],[-18,2,3.8],[-10,1,3.7],[-13,-21,3.6],[-10,22,3.2]],rocks:[[-28,-31,3.2],[-38,27,3.7],[-21,-18,2.3],[-49,34,3.1],[-24,34,2.7],[-52,-24,3.2]],roads:[[[-55,8],[-48,8],[-37,5],[-30,3],[-23,10],[-13,11],[-7,12]],[[-37,5],[-36,-11],[-31,-16],[-25,-14],[-17,-12],[-7,-12]],[[-31,-16],[-27,-23],[-19,-28],[-9,-31],[-7,-30]],[[-48,8],[-41,15],[-36,22],[-24,22],[-16,27],[-7,30]],[[-24,22],[-23,10]],[[-17,-12],[-14,-3],[-14,6],[-12,11]]]})};function Po(n){return[...n,...n.map(Dl)]}const vd=Object.keys(ft);function ya(n){return .82*Math.sin(n*Math.PI/12)}const ts=(n,e,t=2.18)=>n.bridges.some(i=>Math.abs(e-i)<=t);function Md(n){const e=n.obstacles.map(t=>({...t,r:t.r+.38}));for(const[t,i]of[[n.keeps,3.5],[n.fortresses,3.5],[n.towers,1.92],[n.plots.flat(),2.12]])for(const r of t)e.push({...r,r:i});return e}const Lo=(n,e,t)=>Math.min(t,Math.max(e,n)),Io=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Ua=new Map;function yd(n){const e=ft[n],t=Md(e),i=e.width-1,r=e.width/2-1,s=e.depth/2-1,a=Array.from({length:i*(e.depth-1)},(l,c)=>({x:c%i-r,z:Math.floor(c/i)-s,i:c,neighbors:[]})),o={disks:t,level:e,nodes:a,width:i,maxX:r,maxZ:s};for(const l of a)l.free=pi(o,l,l,.09);for(const l of a)if(l.free)for(const c of[-i-1,-i,-i+1,-1,1,i-1,i,i+1]){const u=a[l.i+c];u?.free&&Math.abs(l.x-u.x)<=1&&pi(o,l,u,.045)&&l.neighbors.push(u.i)}return o}function Ul(n){return Ua.has(n.map)||Ua.set(n.map,yd(n.map)),Ua.get(n.map)}function th(n,e,t,i=0){if(!n.bridges.length)return!1;const r=ts(n,t,3.2)?0:ya(t);return Math.abs(e-r)<3.54+i&&!ts(n,t,2.18-i)}function pi(n,e,t,i=0){const r=t.x-e.x,s=t.z-e.z,a=r*r+s*s;for(const o of n.disks){const l=o.r+i;if(Math.abs(o.x-e.x)>Math.abs(r)+l||Math.abs(o.z-e.z)>Math.abs(s)+l)continue;const c=a?Lo(((o.x-e.x)*r+(o.z-e.z)*s)/a,0,1):0;if((e.x+c*r-o.x)**2+(e.z+c*s-o.z)**2<l*l-1e-5)return!1}if(n.level.bridges.length){const o=Math.max(1,Math.ceil(Math.sqrt(a)*3));for(let l=0;l<=o;l++)if(th(n.level,e.x+r*l/o,e.z+s*l/o,i))return!1}return!0}function Nl(n,e,t){const{level:i,maxX:r,maxZ:s}=n;for(let a=0;a<5;a++){let o=!1;if(e.x=Lo(e.x,-r,r),e.z=Lo(e.z,-s,s),th(i,e.x,e.z,t)){const l=i.bridges.find(c=>Math.abs(c-e.z)<2.8);if(l!==void 0&&Math.abs(e.x)<3.3)e.z=l+Math.sign(e.z-l)*(2.16-t);else{const c=ts(i,e.z,3.2)?0:ya(e.z);e.x=c+(e.x>=c?1:-1)*(3.55+t)}o=!0}for(const l of n.disks){const c=e.x-l.x,u=e.z-l.z,h=l.r+t;if(c*c+u*u>=h*h-1e-6)continue;const d=Math.sqrt(c*c+u*u);e.x=l.x+(d?c/d:1)*h,e.z=l.z+(d?u/d:0)*h,o=!0}if(!o)return e}if(!pi(n,e,e,0)||Math.abs(e.x)>r||Math.abs(e.z)>s){const a=aa(n,e,!1);e.x=a.x,e.z=a.z}return e}function nh(n,e){Nl(Ul(n),e,0)}function Hi(n,e,t){return Nl(Ul(n),{x:e,z:t},.12)}function aa(n,e,t=!0){let i=1/0,r;const{width:s,maxX:a,maxZ:o}=n,l=Math.round(e.x),c=Math.round(e.z);for(let u=1;u<=9&&!r;u+=2)for(let h=Math.max(-o,c-u);h<=Math.min(o,c+u);h++)for(let d=Math.max(-a,l-u);d<=Math.min(a,l+u);d++){const p=n.nodes[(h+o)*s+d+a],_=(e.x-d)**2+(e.z-h)**2;p.free&&_<i&&(!t||pi(n,e,p))&&(i=_,r=p)}return r||(t?aa(n,e,!1):n.nodes.find(u=>u.free))}function bd(n,e,t){const i=aa(n,e),r=aa(n,t),s=new Float32Array(n.nodes.length).fill(1/0),a=new Int16Array(s.length).fill(-1),o=[i],l=new Float32Array(s.length);for(s[i.i]=0;o.length;){let d=0;for(let _=1;_<o.length;_++)l[o[_].i]<l[o[d].i]&&(d=_);const p=o[d];if(o[d]=o[o.length-1],o.pop(),p===r)break;for(const _ of p.neighbors){const v=n.nodes[_],m=s[p.i]+(v.x===p.x||v.z===p.z?1:Math.SQRT2);m+1e-4>=s[_]||(Number.isFinite(s[_])||o.push(v),s[_]=m,a[_]=p.i,l[_]=m+Io(v,r))}}const c=[t];for(let d=r.i;d!==-1;d=a[d]){const{x:p,z:_}=n.nodes[d];c.push({x:p,z:_})}const u=[];let h=e;for(;c.length;){let d=0;for(;d<c.length-1&&!pi(n,h,c[d]);)d++;h=c[d],u.push(h),c.length=d}return u}function Sd(n,e,t){const i=Ul(n);let r=t.x,s=t.z;if(t.kind&&["Keep","Tower","Fortress","Bastion","Mill","Barracks","Plot"].includes(t.kind)){const l=Io(t,e)||1;r+=(e.x-r)/l*.25,s+=(e.z-s)/l*.25}const a=Nl(i,{x:r,z:s,final:!0},.095);if(pi(i,e,a))return e.path=null,a;let o=e.path;for((!o?.length||Io(o.at(-1),a)>1.8||!pi(i,e,o[0]))&&(o=e.path=bd(i,e,a));o.length>1&&pi(i,e,o[1]);)o.shift();return o[0]||a}const gn={Guard:45,Ranger:60,Knight:95,Cleric:80,Mill:130,Bastion:115,Barracks:120},ih=24,Td=42,oa=6,rh=65,Ed=4.6,on=n=>n?.kind==="Tower"||n?.kind==="Fortress",la=n=>n.kind==="Fortress"?5.8:Ed,Bi=n=>n&&!n.left&&(n.kind==="Keep"||n.kind==="Barracks"),Fl=(n,e="blue")=>ih+4*(n.sites[e==="blue"?0:1].rank??0),Ui={vale:{name:"The Vale",short:"Vale",specialty:"Guards train in 5s. Knights and clerics support a fast-moving army."},rome:{name:"Rome",short:"Rome",specialty:"Legionaries have 20 extra health and train in 6s. Pairs within 3 metres block 2 extra ranged damage."}},wd={Guard:"Legionary",Ranger:"Archer",Knight:"Equite",Cleric:"Augur",Keep:"Forum",Mill:"Granary",Barracks:"Castrum",Bastion:"Fort",Tower:"Outpost",Fortress:"Citadel",Plot:"Plot"},Jn=(n,e)=>e==="red"?n.ai:n,At=n=>n?.civ==="rome",bt=(n,e)=>At(n)?wd[e]??e:e,mi=["Drill","Shield","Armor","Helm"],ns=n=>mi.map(e=>gt(n,e)).join(""),An={Drill:{title:"Weapons",ranks:["Tempered","Masterwork"],cost:[170,290],effect:"+2 attack",description:"Fighters gain 2 attack per rank. Healers restore 4 more health per cast."},Shield:{title:"Shields",ranks:["Bound","Heraldic"],cost:[105,185],effect:"−2 ranged",description:"Reduces damage from ranged troops, keeps and defensive towers by 2 per rank."},Armor:{title:"Armor",ranks:["Reinforced","Veteran"],cost:[160,265],effect:"+1 armor",description:"All current and future troops take 1 less damage per hit per rank."},Helm:{title:"Helmets",ranks:["Crested","Ceremonial"],cost:[120,210],effect:"+20 health",description:"Adds 20 current and maximum health per rank to every troop, including new recruits."},Repair:{title:"Repair",cost:[120],effect:"+900 HP",description:"Restore up to 900 health to your keep. Available every 45 seconds."}},Ad={rome:{Guard:[["Veteran","Centurion"],["Legion","Aquila"],["Iron bands","Lion mantle"],["Scarlet crest","Centurion crista"]],Ranger:[["Horn bow","Painted horn"],["Auxiliary","Laurel"],["Leather","Scale mantle"],["Plumed cap","Laurel helm"]],Knight:[["Vexillum","Eagle standard"],["Sunburst","Eagle rider"],["Horse armor","Parade tack"],["Red plume","Ivory bands"]],Cleric:[["Olive staff","Sun wheel"],["Sun disc","Solar seal"],["Purple stole","Temple robes"],["Olive wreath","Sacred veil"]]},vale:{Guard:[["Forged","Frost rune"],["Kite","Winged star"],["Iron plates","Frostguard"],["Visored","Ice wings"]],Ranger:[["Yew bow","Briar bow"],["Woodland","Oak leaf"],["Forester","Leaf mantle"],["Huntsman","Forest hood"]],Knight:[["Pennant","Star banner"],["Knight","Star crest"],["Barding","Royal barding"],["High plume","Winged helm"]],Cleric:[["Crystal staff","Moon staff"],["Star ward","Moon ward"],["Blue stole","Moon robes"],["Ivory mitre","Starlit halo"]]}},Rd=(n,e,t)=>Ad[At(n)?"rome":"vale"][e][mi.indexOf(t)];function gt(n,e){return n?.upgrades?.[e]??0}function is(n,e){return An[e].cost[gt(n,e)]}function ca(n,e,t="blue"){if(n.result||!Object.hasOwn(An,e))return"Unavailable";const i=t==="blue"?n:n.ai,r=n.sites[t==="blue"?0:1],s=is(i,e);if(s===void 0)return"Already at maximum rank";if(e==="Repair"){if(r.hp>=r.maxHp)return At(i)?"Your Forum is at full health":"Your keep is at full health";if(i.repairReady>n.time)return"Repairs available in "+Math.ceil(i.repairReady-n.time)+"s"}if(i.gold<s)return"More gold needed";if(i.gold-=s,e==="Repair")r.hp=Math.min(r.maxHp,r.hp+900),i.repairReady=n.time+45;else if(i.upgrades??={},i.upgrades[e]=gt(i,e)+1,e==="Helm")for(const a of rs(n,t))a.maxHp+=20,a.hp+=20;Ct(n,"upgrade",r,r,{improvement:e})}const hi={Guard:"Protector",Ranger:"Marksman",Knight:"Cavalry",Cleric:"Healer"},Cd=3,Ol=4,Pd=12,Ld=7;function ba(n,e){if(!(e.kind!=="Ranger"&&e.kind!=="Cleric"))return n.units.find(t=>t.team===e.team&&t.kind==="Guard"&&t.hp>0&&(t.x-e.x)**2+(t.z-e.z)**2<=9)}function Id(n,e,t,i=ba(n,t)){const r=e.team==="blue"?n:n.ai,s=t.team==="blue"?n:n.ai,a=Ze[e.kind],o=Ze[t.kind];if(!a.damage)return 0;const l=a.damage+(a.speed?2*gt(r,"Drill"):5*(e.rank??0))+(o.speed?e.bonus??0:0);let c=o.armor+(o.speed?gt(s,"Armor"):0);return i&&(c+=Cd),o.speed&&a.range>3&&(c+=2*gt(s,"Shield"),sh(n,t)&&(c+=2)),Math.max(1,l-c)}function sh(n,e){return e.kind==="Guard"&&At(Jn(n,e.team))&&n.units.some(t=>t.id!==e.id&&t.team===e.team&&t.kind==="Guard"&&t.hp>0&&(t.x-e.x)**2+(t.z-e.z)**2<=9)}const kl=n=>Ze.Cleric.heal+4*gt(n,"Drill");function xr(n,e){const t=Ze[e];if(!t.speed)return t;const i=At(n)&&e==="Guard";return{...t,hp:t.hp+(i?20:0)+20*gt(n,"Helm"),seconds:t.seconds+(i?1:0),armor:t.armor+gt(n,"Armor"),damage:t.heal?0:t.damage+2*gt(n,"Drill"),heal:t.heal?kl(n):0,rangedBlock:gt(n,"Shield")*2}}const Ze={Guard:{hp:150,range:1.58,damage:15,speed:2.95,seconds:5,cooldown:1,armor:1},Ranger:{hp:85,range:7.2,damage:17,speed:2.9,seconds:6,cooldown:1.3,armor:0},Knight:{hp:235,range:1.82,damage:23,speed:4.5,seconds:9,cooldown:1.1,armor:4},Cleric:{hp:100,range:6,damage:0,speed:2.9,seconds:8,cooldown:1.3,armor:0,heal:20},Keep:{hp:4600,range:11,damage:24,speed:0,seconds:0,cooldown:1,armor:2},Bastion:{hp:880,range:10,damage:20,speed:0,seconds:12,cooldown:1,armor:2},Mill:{hp:560,range:0,damage:0,speed:0,seconds:15,armor:0},Barracks:{hp:750,range:0,damage:0,speed:0,seconds:14,armor:1},Plot:{hp:1,range:0,damage:0,speed:0,seconds:0,armor:0},Tower:{hp:1,range:0,damage:0,speed:0,seconds:0,armor:0},Fortress:{hp:1,range:9.5,damage:17,speed:0,seconds:0,cooldown:1.25,armor:0}},zt=(n,e,t)=>Math.max(e,Math.min(t,n)),Ve=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),rs=(n,e)=>n.units.filter(t=>t.team===e);function ss(n,e="blue"){let t=2;for(const i of n.sites)i.team!==e||i.left||(i.kind==="Mill"&&(t+=2+(i.rank??0)),on(i)&&(t+=i.kind==="Fortress"?4:2));return t}const ah={Keep:{cost:[190,330],hp:650,vale:["Crown Hall","High Castle"],rome:["Praetorium","Imperial Palace"]},Mill:{cost:[140,240],hp:180,vale:["Gristmill","Royal Mill"],rome:["Horrea","Annona"]},Barracks:{cost:[130,225],hp:240,vale:["Knight Hall","Royal Academy"],rome:["Legion Camp","Praetorian Camp"]},Bastion:{cost:[125,220],hp:300,vale:["Gatehouse","Star Bastion"],rome:["Castellum","Eagle Fort"]}};function Do(n,e){return ah[e.kind]?.[At(n)?"rome":"vale"][e.rank-1]??bt(n,e.kind)}function ua(n,e){const t=ah[e?.kind],i=e?.rank??0;if(!t||e.left||!e.hp||i>=2)return null;const r={Keep:"+4 army · +5 attack",Mill:"+1 gold / s",Barracks:(i?"54%":"42%")+" less training time",Bastion:"+5 attack · +1 range"}[e.kind];return{name:t[At(Jn(n,e.team))?"rome":"vale"][i],cost:t.cost[i],hp:t.hp,effect:r+" · +"+t.hp+" HP"}}function oh(n,e,t){const i=n.sites.find(a=>a.id===t);if(n.result||!["blue","red"].includes(e)||i?.team!==e)return"Choose your own building";const r=ua(n,i);if(!r)return i.left?"Finish construction first":"No further upgrades";const s=Jn(n,e);if(s.gold<r.cost)return"More gold needed";s.gold-=r.cost,i.rank=(i.rank??0)+1,i.hp+=r.hp,i.maxHp+=r.hp,Ct(n,"improve",i)}const Bl=n=>Ze[n.kind].range+(n.kind==="Bastion"?n.rank??0:0);function lh(n,e="blue"){let t;for(const i of n.sites)i.team===e&&i.kind==="Barracks"&&!i.left&&(!t||(i.rank??0)>(t.rank??0))&&(t=i);return t}const Uo=n=>n?[.7,.58,.46][n.rank??0]:1;function Ct(n,e,t,i=t,r={}){n.events.push({type:e,team:t.team,x:t.x,z:t.z,tx:i.x,tz:i.z,id:t.id,targetId:i.id,kind:t.kind,...r})}function Xn(n,e,t,i,r){const{hp:s,speed:a}=xr(Jn(n,e),t),o={id:n.next++,team:e,kind:t,x:i,z:r,hp:s,maxHp:s,moving:!1,angle:0,cooldown:0};return a?(Object.assign(o,{angle:e==="blue"?1.95:-1.2,mode:"advance",goal:null,focus:null,target:null,windup:null,path:null}),n.units.push(o)):(Object.assign(o,{capture:0,left:0,total:0,generation:0,rank:0}),n.sites.push(o)),o}function ch(n,e,t="blue",i=null){if(n.result||!Object.hasOwn(Ze,e)||!Ze[e].speed)return"Unavailable";const r=t==="blue"?n:n.ai,s=lh(n,t);if(!s&&(e==="Knight"||e==="Cleric"))return At(r)?"Build a castrum first":"Build a barracks first";const a=i!=null?n.sites.find(l=>l.id===i):!n.chapter&&(e==="Knight"||e==="Cleric")&&s?s:n.sites[t==="blue"?0:1];if(!Bi(a)||a.team!==t)return"Choose a completed training building";if(rs(n,t).length+r.queue.length>=Fl(n,t))return"Army at capacity";if(r.gold<gn[e])return"More gold needed";const o=xr(r,e).seconds*Uo(s);r.gold-=gn[e],r.queue.push({kind:e,left:o,total:o,sourceId:a.id,generation:a.generation})}function Dd(n,e){if(n.result||!Number.isInteger(e)||!n.queue[e])return"No training at that position";const[t]=n.queue.splice(e,1);n.gold+=gn[t.kind]}function zl(n,e,t,i="blue"){const r=n.sites.find(l=>l.id===e);if(n.result||!["Mill","Bastion","Barracks"].includes(t))return"Unavailable";if(!r||r.team!==i||r.kind!=="Plot")return"Choose an empty plot at home";const s=i==="blue"?n:n.ai;if(s.gold<gn[t])return"More gold needed";s.gold-=gn[t];const{seconds:a,hp:o}=Ze[t];Object.assign(r,{kind:t,hp:o,maxHp:o,left:a,total:a,rank:0,route:null}),r.generation++}function uh(n,e,t,i){const r=Math.min(i,t.maxHp-t.hp);r<=0||(t.hp+=r,e.team==="blue"&&e.kind==="Cleric"&&(n.stats.healing=(n.stats.healing??0)+r),Ct(n,"heal",e,t,{amount:r}))}function hh(n,e,t,i="blue"){const r=ft[n.map];if(n.result||!Number.isFinite(e+t)||Math.abs(e)>(r.width??80)/2||Math.abs(t)>(r.depth??52)/2)return"Choose a point on the battlefield";const s=i==="blue"?n:n.ai;if(s.power>0)return"Healing is recharging";const a={x:e,z:t,team:i,id:0,kind:"Power"},o=n.units.filter(l=>l.team===i&&l.hp<l.maxHp&&Ve(l,a)<=oa);if(!o.length)return"Target wounded allies";s.power=Td,Ct(n,"cast",a);for(const l of o)uh(n,a,l,rh)}function as(n,e){return e?.route??n.route??(n.rally?[n.rally]:[])}function Na(n,e,t,i=!1){const r=e==null?null:n.sites.find(l=>l.id===e);if(n.result||e!=null&&(!Bi(r)||r.team!=="blue"))return"Choose your keep or barracks";const s=r||n;if(!t){s.route=null,r||(n.rally=null);return}const a=i?[...as(n,r)]:[];if(a.length>=9)return"Route full · Nine stops maximum";if(!Number.isFinite(t.x+t.z))return"Choose a destination";const o=n.sites.find(l=>on(l)&&Ve(l,t)<1.5);a.push(o?{x:o.x,z:o.z,captureId:o.id}:Hi(n,t.x,t.z)),s.route=a,r||(n.rally=a[0])}function Mc(n,e,t,i,r=null,s="advance",a=!1){(s==="hold"||s==="stop")&&(t=i=0),!(n.result||!Number.isFinite(t+i))&&Cr(n,n.units.filter(o=>o.team==="blue"&&e.includes(o.id)),t,i,r,s,a)}function Cr(n,e,t,i,r=null,s="advance",a=!1){if(!e.length)return;const o=e.length,l=Math.ceil(Math.sqrt(o*1.4)),c=Math.ceil(o/l),u=t-e.reduce((x,T)=>x+T.x,0)/o,h=i-e.reduce((x,T)=>x+T.z,0)/o,d=Math.hypot(u,h),p=d?u/d:1,_=d?h/d:0,v=x=>x.z*p-x.x*_,m=x=>Ze[x.kind].range>3?1:0,f=s==="advance"?n.sites.find(x=>on(x)&&Math.hypot(x.x-t,x.z-i)<1.5):null;e.sort((x,T)=>m(x)-m(T)||v(x)-v(T));const M=r&&n.units.find(x=>x.id===r&&x.team===e[0].team&&x.kind!=="Cleric"),g=e.filter(x=>x.kind!=="Cleric").map(x=>x.id);e.forEach((x,T)=>{const A=Math.floor(T/l),w=(T%l-(Math.min(l,o-A*l)-1)/2)*1.38,P=((c-1)/2-A)*1.48,y=s==="hold"||s==="stop",b=x.kind==="Cleric"&&s==="advance",I={goal:y?null:Hi(n,t+p*P-_*w,i+_*P+p*w),focus:y||s==="move"||b||M||f?null:r,escort:b&&M?M.id:null,company:b&&g.length?g:null,mode:s==="stop"?"advance":s,captureId:f?.id??null,waypoint:y?null:{x:t,z:i}};if(I.escort&&(I.goal=null),a&&!y&&(x.goal||x.focus||x.captureId||x.orders?.length)){x.orders??=[],x.orders.length<8&&x.orders.push(I);return}Object.assign(x,I),x.orders=[],x.path=null,x.target=null,x.moving=!1,(s!=="advance"||r&&x.windup?.id!==r)&&(x.windup=null)})}const Sa=[{at:8,line:["Guard","Ranger","Guard","Ranger"]},{at:31,line:["Knight","Guard","Guard","Ranger","Ranger","Cleric"]},{at:54,line:["Knight","Knight","Guard","Guard","Guard","Ranger","Ranger","Cleric"]}];function Ud(n,e){n.practice={civ:n.civ,upgrades:{...e.upgrades}},n.upgrades={...e.upgrades},n.units=[];const t=n.sites.find(r=>r.kind==="Plot"&&r.team==="blue");zl(n,t.id,"Barracks"),t.left=t.total=0,n.gold=1800;const i=[["Guard",-18,4],["Guard",-18,6],["Guard",-18,8],["Ranger",-20,5],["Ranger",-20,7],["Knight",-19,1.8],["Knight",-19,10.2],["Cleric",-22,6]];for(const[r,s,a]of i){const o=Xn(n,"blue",r,s,a);o.angle=.65}n.units[1].hp-=55,n.nextRaid=Sa[0].at}function Nd(n){const e=Sa[n.wave];return e?"Wave "+(n.wave+1)+" / 3 · Arrives in "+Math.ceil(e.at-n.time)+"s":"Final wave · Hold "+Math.ceil(90-n.time)+"s"}function Fd(n){Math.abs(n.time-90)<1e-8&&(n.time=90);const e=Sa[n.wave];if(!e||n.time+1e-8<e.at)return;const t=e.line.map((i,r)=>{const s=Hi(n,-5+Math.floor(r/5)*1.6,2+r%5*1.72),a=Xn(n,"red",i,s.x,s.z);return Ct(n,"spawn",a),a});Cr(n,t,n.sites[0].x,n.sites[0].z),n.wave++,Ct(n,"raid",t[0],n.sites[0],{count:t.length})}function Od(n){return n.time>=90-1e-8||n.wave===Sa.length&&!n.units.some(e=>e.team==="red"&&Ze[e.kind].damage>0)}const kd={Keep:16,Tower:14,Fortress:17,Bastion:13,Mill:7,Barracks:7,Plot:0,Guard:12,Ranger:14,Knight:16,Cleric:13};function dh(n){return n.hp>0&&!n.left?kd[n.kind]??0:0}function fh(n,e,t,i){if(!n.fog)return!0;const r=s=>{if(s.team!==e)return!1;const a=dh(s);return a>0&&(t-s.x)**2+(i-s.z)**2<=a*a};return n.sites.some(r)||n.units.some(r)}function Mn(n,e,t){return!n.fog||t.team===e||t.kind==="Keep"||t.kind==="Tower"||t.kind==="Fortress"||fh(n,e,t.x,t.z)}const No={easy:{first:100,interval:71,think:3,patrol:40,minRaid:5,builds:["Bastion","Mill","Barracks"]},normal:{first:78,interval:55,think:1.5,patrol:28,minRaid:6,builds:["Mill","Barracks","Bastion"]},hard:{first:62,interval:43,think:.8,patrol:19,minRaid:6,builds:["Mill","Barracks","Mill"]}};function Bd(n,e,t,i,r,s){const a=n.ai,o=n.sites.filter(f=>f.team==="red"&&["Plot","Barracks","Bastion","Mill"].includes(f.kind)),l=o.filter(f=>f.kind==="Plot").sort((f,M)=>f.x-M.x),c=e.builds.slice();!n.chapter&&o.length>3&&(n.difficulty==="hard"?c.push("Bastion","Bastion"):c.push("Mill","Bastion"),l.sort((f,M)=>Ve(f,n.sites[0])-Ve(M,n.sites[0])));for(const f of o){const M=c.indexOf(f.kind);M>=0&&c.splice(M,1)}const u=o.some(f=>f.kind==="Barracks"&&!f.left),h=c[0],d=i.length>r.filter(f=>Ve(f,t)<15).length,p=!n.chapter&&r.filter(f=>f.kind!=="Cleric").length<3;if(h&&l.length&&!d&&!p&&(a.recruits>=2||l.length===o.length)&&(!i.length||h==="Bastion")){const f=h==="Bastion"?l[0]:l.at(-1);if(zl(n,f.id,h,"red"))return;a.recruits=0}if(n.difficulty!=="easy"&&n.time>80&&(t.hp<=t.maxHp-900&&a.gold>=180&&ca(n,"Repair","red"),r.length>=10&&n.time>=(a.forgeAt??0))){const g=(s.filter(A=>A.kind==="Ranger").length>s.length*.4?["Shield","Drill","Helm","Armor"]:["Drill","Armor","Helm","Shield"]).sort((A,w)=>gt(a,A)-gt(a,w))[0],x=is(a,g),T=!n.chapter&&!i.length&&!h&&ss(n,"red")>=6;if(x&&T&&a.gold<x+45)return;x&&a.gold>=(T?x+45:Math.max(245,x+45))&&(ca(n,g,"red"),n.chapter||(a.forgeAt=n.time+(n.difficulty==="hard"?29:42)))}if(!n.chapter&&!i.length&&!h&&zd(n,t,r,o)||a.queue.length||n.difficulty==="easy"&&r.length>=15)return;const v=f=>r.filter(M=>M.kind===f).length;let m=v("Guard")+v("Knight")>v("Ranger")*1.65?"Ranger":"Guard";u&&!d&&!p&&(v("Cleric")<Math.floor((r.length+1)/6)?m="Cleric":v("Knight")<r.length*(s.filter(f=>f.kind==="Ranger").length>=4?.38:.23)&&(m="Knight")),p&&(m="Guard"),ch(n,m,"red")||a.recruits++}function zd(n,e,t,i){const r=n.ai;if(t.length<8||n.time<(r.investAt??75))return!1;const s=t.length+r.queue.length>=Fl(n,"red")-3,a=ss(n,"red")<9,o=s?["Keep","Barracks","Mill","Bastion"]:a?["Mill","Barracks","Bastion","Keep"]:["Barracks","Mill","Bastion","Keep"],l=[e,...i].filter(p=>ua(n,p)),c=p=>o.indexOf(p.kind)+(p.kind==="Keep"&&s?0:4*(p.rank??0)),u=l.sort((p,_)=>c(p)-c(_))[0];if(!u)return!1;const h=ua(n,u).cost,d=s?0:60;return r.gold<h+d?(s||t.length>=12)&&h+d-r.gold<=ss(n,"red")*14:(oh(n,"red",u.id)||(r.investAt=n.time+(n.difficulty==="hard"?29:45)),!1)}function cr(n,e,t,i){for(const r of e)r.role=i,r.objective=t.id;Cr(n,e,t.x,t.z)}const yc=n=>n.kind==="Guard"||n.kind==="Knight";function Fo(n,e,t){const i=n.slice().sort((a,o)=>Ve(a,e)-Ve(o,e)),r=[];function s(a){const o=i.findIndex(a);o>=0&&r.length<t&&r.push(...i.splice(o,1))}s(yc),s(a=>a.kind==="Ranger"),s(yc),t>=4&&r.length&&s(a=>a.kind==="Cleric");for(const a of i)r.length<t&&a.kind!=="Cleric"&&r.push(a);return r}function Hd(n,e,t,i){for(const r of e){if(r.role==="return"){(!r.goal||Ve(r,i)<8)&&(r.role=null);continue}if(!["scout","raid"].includes(r.role)||Ve(r,i)<15||r.kind!=="Cleric"&&r.hp>r.maxHp*.32&&(r.goal||r.target))continue;const s=e.filter(l=>l.kind!=="Cleric"&&Ve(l,r)<10).length,a=r.hp<r.maxHp*.32&&t.filter(l=>Ve(r,l)<9).length>s,o=r.role==="raid"&&!r.goal&&!r.target&&Ve(r,n.sites[0])>11;!a&&!o&&(r.kind!=="Cleric"||s)||(r.role="return",r.objective=i.id,Cr(n,[r],i.x-5,i.z,null,"move"))}}function Gd(n,e,t,i,r,s,a){const o=n.sites.filter(d=>d.kind==="Fortress");for(const d of o){if(d.team!=="red")continue;const p=i.filter(m=>Ve(m,d)<9);if(!p.length||t.length<5)continue;const _=e.filter(m=>m.role==="relief"&&m.objective===d.id),v=p.length+1-_.length;if(!(v<=0))return cr(n,Fo(t,d,Math.min(v,t.length-2)),d,"relief"),!0}const l=n.ai;if(n.time<l.nextScout||t.length<5)return!1;const c=[];for(const d of r){if(e.some(M=>M.role==="scout"&&M.objective===d.id))continue;const p=d.kind==="Fortress",_=i.filter(M=>Ve(M,d)<9).length,v=p?d.team==="blue"?6:4:3,m=Math.max(v,_+2);if(m>t.length-1)continue;const f=Ve(s,d)+_*6-(p?33:0)-(d.team==="blue"?6:0);c.push({site:d,size:m,score:f})}const u=c.sort((d,p)=>d.score-p.score)[0];if(!u)return!1;const h=Fo(t,u.site,u.size);return h.length<u.size?!1:(cr(n,h,u.site,"scout"),l.nextScout=n.time+a.patrol*.65,!0)}function Vd(n,e){if(n.difficulty==="easy"||n.ai.power>0)return;let t=n.difficulty==="hard"?88:155,i;for(const r of e){if(r.hp===r.maxHp)continue;let s=0;for(const a of e)Ve(r,a)<=oa&&(s+=Math.min(rh,a.maxHp-a.hp));s>t&&(t=s,i=r)}i&&hh(n,i.x,i.z,"red")}function Wd(n){const e=n.ai,t=No[n.difficulty];e.nextThink=n.time+t.think;const[i,r]=n.sites,s=rs(n,"red"),a=rs(n,"blue").filter(v=>Mn(n,"red",v)),o=a.filter(v=>Ve(v,r)<15),l=!n.chapter&&n.sites.some(v=>v.kind==="Fortress"),c=!n.chapter&&(l||n.difficulty==="hard"),u=n.sites.filter(v=>on(v)&&v.team!=="red"&&Mn(n,"red",v));Bd(n,t,r,o,s,a),Vd(n,s),c&&n.difficulty!=="easy"&&Hd(n,s,a,r);for(const v of s)(v.role==="scout"&&!u.some(m=>m.id===v.objective)||v.role==="defend"&&!o.length||v.role==="relief"&&!n.sites.some(m=>m.id===v.objective&&m.team==="red"&&a.some(f=>Ve(f,m)<9)))&&(v.role=null);const h=s.filter(v=>!v.role);if(o.length){const v=s.filter(g=>g.role==="defend"),m=o.sort((g,x)=>Ve(g,r)-Ve(x,r))[0],f=Math.max(0,Math.ceil(o.length*1.3)+2-v.length),M=s.filter(g=>!g.role||g.role==="scout"||c&&g.role==="relief"||g.role==="raid"&&Ve(g,r)<19);M.sort((g,x)=>Ve(g,r)-Ve(x,r)),cr(n,M.slice(0,f),m,"defend"),cr(n,v.filter(g=>!g.goal&&!g.target),m,"defend");return}if(n.chapter!==2&&n.time>=n.nextRaid&&h.length>=t.minRaid){const v=Math.min(h.length-(n.difficulty==="hard"?1:2),t.minRaid+2*n.wave),m=c?Fo(h,i,v):h.sort((f,M)=>f.x-M.x).slice(0,v);if(!m.length)return;cr(n,m,i,"raid"),n.wave++,n.nextRaid=n.time+t.interval,Ct(n,"raid",m[0],i,{count:m.length});return}if(l)return Gd(n,s,h,a,u,r,t);if(n.time<e.nextScout||h.length<5||!u.length)return;const d=v=>Ve(r,v)+a.filter(m=>Ve(m,v)<7).length*4-(v.team==="blue"&&n.difficulty==="hard"?12:0),p=u.filter(v=>!s.some(m=>m.role==="scout"&&m.objective===v.id)).sort((v,m)=>d(v)-d(m))[0];if(!p)return;const _=h.sort((v,m)=>Ve(v,p)-Ve(m,p)).slice(0,n.difficulty==="hard"?4:3);cr(n,_,p,"scout"),e.nextScout=n.time+t.patrol}const Gn=[{id:1,map:"vale",difficulty:"easy",name:"The First Banner",brief:"Raise your banners over the vale. Split your company between two towers and send fresh troops to guard them.",objective:"Hold two towers together for 45 seconds or destroy the red keep.",bonus:"Win with no more than three troops lost."},{id:2,map:"ford",difficulty:"normal",name:"Stand at Ember Ford",brief:"Four waves of enemy reinforcements are marching on the bridges. Build defenses near the crossings and keep a reserve at home.",objective:"Defend your keep for four minutes or destroy the red keep.",bonus:"Win with more than half your keep’s health."},{id:3,map:"frost",difficulty:"normal",name:"The Winter Crown",brief:"A runic ward protects the red keep. Hold three towers at once to break it forever, then lead your army through the pass.",objective:"Break the ward and destroy the red keep.",bonus:"Win within six minutes."}],ha=45,hr=240,os=[{time:38,z:0,kinds:["Guard","Guard","Ranger"]},{time:87,z:-12,kinds:["Guard","Ranger","Ranger","Knight","Guard"]},{time:136,z:12,kinds:["Guard","Guard","Ranger","Knight","Knight","Ranger","Cleric"]},{time:188,z:0,kinds:["Knight","Knight","Knight","Guard","Guard","Ranger","Ranger","Ranger","Cleric","Cleric"]}];function Xd(n){n.mission={progress:0,wardBroken:!1},n.chapter===2&&(n.nextRaid=os[0].time),n.chapter===3&&(n.sites[1].warded=!0)}const da=n=>n.sites.filter(e=>e.kind==="Tower"&&e.team==="blue").length;function ph(n){if(n.practice)return Nd(n);if(n.chapter===1)return"Hold 2 towers · "+Math.min(2,da(n))+"/2 · "+Math.floor(n.mission.progress)+"/"+ha+"s";if(n.chapter===2){const e=Math.max(0,Math.ceil(hr-n.time-1e-8));return"Defend · "+(Math.floor(e/60)+":"+String(e%60).padStart(2,"0"))+" left · Wave "+n.wave+"/"+os.length}return n.chapter===3&&!n.mission.wardBroken?"Break the ward · "+da(n)+"/3 towers":n.ai.civ==="rome"?"Destroy the red Forum":"Destroy the red keep"}function bc(n){return n.result!=="victory"?!1:n.chapter===1?n.stats.lost<=3:n.chapter===2?n.sites[0].hp>n.sites[0].maxHp/2:n.chapter===3&&n.time<=360+1e-8}function qd(n,e){const t=rs(n,"red"),i=ih-t.length-n.ai.queue.length,r=t.filter(s=>s.role!=="reinforcement").slice(0,Math.max(0,e.kinds.length-i));for(let s=0;s<Math.min(i,e.kinds.length);s++){const a=Hi(n,14+Math.floor(s/4)*1.6,e.z+(s%4-1.5)*1.45),o=Xn(n,"red",e.kinds[s],a.x,a.z);Ct(n,"spawn",o),r.push(o)}for(const s of r)s.role="reinforcement";Cr(n,r,-7,e.z),n.wave++,n.nextRaid=os[n.wave]?.time??hr,r.length&&Ct(n,"raid",r[0],n.sites[0],{count:r.length})}function Kd(n,e){const t=n.mission;if(n.chapter===1)t.progress=da(n)>=2?t.progress+e:0,t.progress>=ha-1e-8&&(t.progress=ha);else if(n.chapter===2){Math.abs(n.time-hr)<1e-8&&(n.time=hr),t.progress=Math.min(hr,n.time),os[n.wave]&&n.time>=n.nextRaid-1e-8&&qd(n,os[n.wave]);for(const i of n.units)i.role==="reinforcement"&&(!i.goal||i.x<-5)&&(i.role="raid",i.goal={x:n.sites[0].x,z:n.sites[0].z},i.path=null)}else if(n.chapter===3&&!t.wardBroken&&da(n)>=3){t.wardBroken=!0;const i=n.sites[1];i.warded=!1,Ct(n,"ward",i,i,{team:"blue"})}}function jd(n){return n.chapter===1&&n.mission.progress>=ha||n.chapter===2&&n.mission.progress>=hr}function Yd(n="vale",e="normal",t=null,i="vale",r="vale",s=!1){const a=Gn.find(u=>u.id===t);a&&(n=a.map,e=a.difficulty),Object.hasOwn(ft,n)||(n="vale"),Object.hasOwn(No,e)||(e="normal");const o=ft[n],l={map:n,civ:i==="rome"?"rome":"vale",difficulty:e,chapter:a?.id??null,fog:!a&&!!s,mission:null,time:0,next:1,gold:200,queue:[],power:0,rally:null,units:[],sites:[],result:null,events:[],shots:[],wave:0,nextRaid:No[e].first,stats:{kills:0,lost:0,earned:0,captures:0,trained:0},ai:{civ:r==="rome"?"rome":"vale",gold:200,queue:[],power:0,nextThink:1,nextScout:6,recruits:0}},c=["blue","red"];o.keeps.forEach(({x:u,z:h},d)=>Xn(l,c[d],"Keep",u,h));for(const{x:u,z:h}of o.towers)Xn(l,"neutral","Tower",u,h);for(const{x:u,z:h}of o.fortresses??[])Xn(l,"neutral","Fortress",u,h);return o.plots.forEach((u,h)=>u.forEach(({x:d,z:p})=>Xn(l,c[h],"Plot",d,p))),o.spawns.forEach(({x:u,z:h},d)=>{for(let p=0;p<6;p++){const _=Xn(l,c[d],p<3?"Guard":"Ranger",u+(p<3?2.5:.3)*(d?-1:1),h+(p%3-1)*1.7);nh(l,_)}}),a&&Xd(l),l}function $d(n,e){for(const t of n.sites)t.left>0&&(t.left=Math.max(0,t.left-e))<=1e-9&&(t.left=t.total=0,Ct(n,"build",t));for(const t of["blue","red"]){const i=t==="blue",r=i?n:n.ai,s=e*ss(n,t);r.gold+=s,i&&(n.stats.earned+=s),r.power=Math.max(0,r.power-e);const a=r.queue[0];if(!a||(a.left-=e)>1e-9)continue;r.queue.shift();const o=i?1:-1,l=n.sites.find(p=>p.id===a.sourceId&&p.team===t&&Bi(p)&&p.generation===a.generation)??n.sites[i?0:1],{x:c,z:u}=l.kind==="Keep"?ft[n.map].spawns[i?0:1]:Hi(n,l.x+o*2.6,l.z),h=Xn(n,t,a.kind,c,u);i&&n.stats.trained++;const d=i?as(n,l):[];d.length?d.forEach((p,_)=>Cr(n,[h],p.x,p.z,null,"advance",_>0)):h.goal=Hi(n,c+2.1*o,u+(h.id%5-2)*1.2),Ct(n,"spawn",h)}}function Zd(n,e,t){let i=0;for(const s of n.units)s.hp>0&&Ve(e,s)<la(e)&&(i+=s.team==="blue"?1:-1);if(!i)return;e.capture=zt(e.capture+zt(i,-3,3)*t/(e.kind==="Fortress"?15:9),-1,1);let r=e.team;e.capture>=1-1e-9?(e.capture=1,r="blue"):e.capture<=-1+1e-9?(e.capture=-1,r="red"):(r==="blue"&&e.capture<=0||r==="red"&&e.capture>=0)&&(r="neutral"),e.team!==r&&(e.team=r,e.windup=e.target=null,e.cooldown=0,r==="blue"&&n.stats.captures++,Ct(n,"capture",e))}function dr(n,e,t,i){const r=Sd(n,e,t),s=Ve(e,r);if(s<.3&&r.final||s<1e-7){t===e.goal&&r.final&&(e.goal=null,e.mode="advance");return}e.moving=!0,e.angle=Math.atan2(r.x-e.x,r.z-e.z);const a=Math.min(s,i*Ze[e.kind].speed);e.kind==="Knight"&&(e.ride=Math.min(Ol,(e.ride??0)+a),e.rideTime=n.time),e.x+=Math.sin(e.angle)*a,e.z+=Math.cos(e.angle)*a}const ci=n=>n&&n.hp>0&&!n.warded&&!on(n)&&n.kind!=="Plot",fa=(n,e)=>Bl(n)+(e.kind==="Keep"?2.8:Ze[e.kind].speed?0:1.48),Oo=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z);function ko(n,e,t){const i=ba(n,e),r=Math.min(e.hp,Id(n,t,e,i));if(r){if(i&&(e.team==="blue"&&(n.stats.covered=(n.stats.covered??0)+1),Ct(n,"protect",i,e)),t.bonus&&t.team==="blue"&&Ze[e.kind].speed){const s=t.kind==="Knight"?"charges":"precision";n.stats[s]=(n.stats[s]??0)+1}t.bonus&&Ze[e.kind].speed&&Ct(n,t.kind==="Knight"?"charge":"precision",t,e,{bonus:t.bonus}),e.hp-=r,Ct(n,"hit",t,e,{damage:r}),!(e.hp>0)&&(Ct(n,"death",e),Ze[e.kind].speed?e.team==="red"?n.stats.kills++:n.stats.lost++:e.kind!=="Keep"&&(Object.assign(e,{kind:"Plot",rank:0,route:null,hp:1,maxHp:1,cooldown:0,windup:null,left:0,total:0,target:null}),e.generation++))}}function Jd(n,e,t){n.shots=n.shots.filter(i=>{if((i.left-=t)>1e-9)return!0;const r=e.get(i.targetId);return ci(r)&&(r.generation??0)===i.generation&&ko(n,r,i),!1})}function Qd(n,e,t){const{id:i,generation:r}=e.windup;e.windup=null;const s=t.get(i);if(!ci(s)||(s.generation??0)!==r||Ve(e,s)>fa(e,s)+.55)return;const a=Ze[e.kind];if(a.heal){if(s.team!==e.team||s.hp>=s.maxHp||!Ze[s.kind].speed)return;e.cooldown=a.cooldown,uh(n,e,s,kl(Jn(n,e.team)));return}if(s.team!==e.team)if(e.cooldown=a.cooldown,a.range>3){let o=0;e.kind==="Ranger"&&(e.aim=Ze[s.kind].speed?e.aimId===s.id?(e.aim??0)+1:1:0,e.aimId=s.id,e.aim===3&&(e.aim=0,o=Ld));const l=Math.max(.16,Ve(e,s)/20);n.shots.push({x:e.x,z:e.z,id:e.id,targetId:s.id,kind:e.kind,team:e.team,left:l,bonus:o,rank:e.rank,generation:r}),Ct(n,"shot",e,s,{duration:l,bonus:o})}else if(e.kind==="Knight"){const o=e.ride>=Ol&&n.time-e.rideTime<1.5?Pd:0;e.ride=0,ko(n,s,o?{...e,bonus:o}:e)}else ko(n,s,e)}function ef(n,e,t){const i=Ze[e.kind],r=i.speed>0&&e.mode!=="hold";if(e.focus){const c=t.get(e.focus);if(ci(c)&&e.team!==c.team&&Mn(n,e.team,c))return c;e.focus=null}const s=t.get(e.target),a=r?8.25:Bl(e);if(e.kind==="Ranger"&&(!ci(s)||e.aimId!==s.id||!e.aim)){let c,u=1/0;for(const h of n.units){if(h.team===e.team||h.hp<=0||!["Ranger","Cleric"].includes(h.kind))continue;const d=Ve(e,h);if(d>i.range)continue;const p=d+(ba(n,h)?2:0)-(h.kind==="Cleric"?2:0);p<u&&(u=p,c=h)}if(c)return c}if(ci(s)&&s.team!==e.team&&Ze[s.kind].speed&&Ve(e,s)<=(r?a+1.8:a))return s;let o=null,l=a;for(const c of n.units){if(c.team===e.team||c.hp<=0)continue;const u=Ve(e,c);u<=l&&(o=c,l=u)}if(o||!i.speed)return o;if(ci(s)&&s.team!==e.team&&Ve(e,s)<=fa(e,s)+(r?5:0))return s;l=1/0;for(const c of n.sites){if(!ci(c)||c.team===e.team)continue;const u=Ve(e,c);u<l&&u<=fa(e,c)+(r?5:0)&&(o=c,l=u)}return o}function tf(n,e,t,i){e.focus=null;const r=e.mode==="hold",s=Ze.Cleric.range,a=t.get(e.escort),o=kl(Jn(n,e.team));a?.hp||(e.escort=null);let l,c=1/0,u,h=1/0;for(const p of n.units){if(p.team!==e.team||p===e||p.hp<=0)continue;const _=Ve(e,p);if(p.kind!=="Cleric"&&p.target&&_<h&&(!e.company||e.company.includes(p.id))&&(u=p,h=_),p.hp>=p.maxHp||_>(r?s:9)||e.escort&&p!==a&&Ve(e,a)>s)continue;let v=p.hp;for(const f of n.units)f!==e&&f.hp>0&&f.kind==="Cleric"&&f.team===e.team&&f.windup?.id===p.id&&(v+=o);if(v>=p.maxHp)continue;const m=v/p.maxHp+(_>s?.3:0)-(p===a?.22:0);m<c&&(c=m,l=p)}if(e.target=l?.id??null,l){if(Ve(e,l)>s){r||dr(n,e,l,i);return}e.angle=Oo(e,l),e.cooldown<=0&&(e.windup={id:l.id,generation:0,left:.23,duration:.23},Ct(n,"windup",e,l,{duration:.23}));return}if(r)return;const d=e.escort?a:u&&h<=10&&e.company?u:null;d?Ve(e,d)>(d.kind==="Guard"?2.7:3.8)?dr(n,e,d,i):e.angle=Oo(e,d):e.goal&&dr(n,e,e.goal,i)}function nf(n,e,t,i){const r=Ze[e.kind];if(e.team==="neutral"||e.hp<=0||!r.damage&&!r.heal||e.left>0)return;if(e.kind==="Knight"&&e.ride&&n.time-e.rideTime>=1.5&&(e.ride=0),e.moving=!1,e.cooldown=Math.max(0,e.cooldown-i),e.windup){(e.windup.left-=i)<=1e-9&&Qd(n,e,t);return}if(e.orders?.length){const o=t.get(e.captureId);(o?o.team===e.team:!e.goal||Ve(e,e.goal)<1.25)&&!ci(t.get(e.focus))&&(Object.assign(e,e.orders.shift()),e.path=null,e.target=null)}if(e.captureId){const o=t.get(e.captureId);!o||o.team===e.team?e.captureId=null:!e.goal&&Ve(e,o)>=la(o)&&(e.goal=Hi(n,o.x,o.z))}if(e.mode==="move"&&e.goal)return dr(n,e,e.goal,i);if(r.heal)return tf(n,e,t,i);const s=ef(n,e,t);if(e.target=s?.id??null,!s){e.goal&&dr(n,e,e.goal,i);return}if(Ve(e,s)>fa(e,s)){r.speed&&e.mode!=="hold"&&dr(n,e,s,i);return}if(r.speed&&(e.angle=Oo(e,s)),e.cooldown>0)return;const a=r.range>3?.23:.32;e.windup={id:s.id,generation:s.generation??0,left:a,duration:a},Ct(n,"windup",e,s,{duration:a})}function rf(n){for(let e=0;e<n.units.length;e++){const t=n.units[e];for(let i=e+1;i<n.units.length;i++){const r=n.units[i];if(Math.abs(t.x-r.x)>1.25||Math.abs(t.z-r.z)>1.25)continue;const s=Ve(t,r),a=(t.kind==="Knight"||r.kind==="Knight"?1.22:1.04)-s;if(a<=0)continue;const o=(s?(t.x-r.x)/s:1)*a,l=(s?(t.z-r.z)/s:0)*a;let c=t.mode==="hold"?.08:r.mode==="hold"?.92:.5;if(ft[n.map].bridges.length&&Math.min(Math.abs(t.x),Math.abs(r.x))<5.5&&t.team===r.team&&c===.5&&!t.target&&!r.target&&!t.windup&&!r.windup){if(t.moving!==r.moving)c=t.moving?.18:.82;else if(t.moving&&Math.cos(t.angle-r.angle)<-.65){const u=Math.min(.55,.06/a);t.x+=l*u,t.z-=o*u,r.x-=l*u,r.z+=o*u}}t.x+=o*c,t.z+=l*c,r.x-=o*(1-c),r.z-=l*(1-c)}nh(n,t)}}function sf(n,e){if(n.result||!Number.isFinite(e)||e<=0)return;n.time+=e,$d(n,e);for(const r of n.sites)on(r)&&Zd(n,r,e);n.chapter&&Kd(n,e),n.practice?Fd(n):n.time>=n.ai.nextThink&&Wd(n);const t=[...n.sites,...n.units],i=new Map(t.map(r=>[r.id,r]));Jd(n,i,e);for(const r of t)nf(n,r,i,e);n.units=n.units.filter(r=>r.hp>0),rf(n),n.sites[0].hp?(!n.sites[1].hp||jd(n)||n.practice&&Od(n))&&(n.result="victory"):n.result="defeat"}const Hl="180",af=0,Sc=1,of=2,mh=1,gh=2,Hn=3,Zn=0,Yt=1,wn=2,gi=0,fr=1,Tc=2,Ec=3,wc=4,lf=5,Ni=100,cf=101,uf=102,hf=103,df=104,ff=200,pf=201,mf=202,gf=203,Bo=204,zo=205,_f=206,xf=207,vf=208,Mf=209,yf=210,bf=211,Sf=212,Tf=213,Ef=214,Ho=0,Go=1,Vo=2,vr=3,Wo=4,Xo=5,qo=6,Ko=7,Ta=0,wf=1,Af=2,_i=0,Rf=1,Cf=2,Pf=3,Lf=4,If=5,Df=6,Uf=7,Ac="attached",Nf="detached",_h=300,Mr=301,yr=302,jo=303,Yo=304,Ea=306,br=1e3,di=1001,pa=1002,Wt=1003,xh=1004,Kr=1005,tn=1006,Qs=1007,Kn=1008,Pn=1009,vh=1010,Mh=1011,ls=1012,Gl=1013,Gi=1014,vn=1015,xs=1016,Vl=1017,Wl=1018,cs=1020,yh=35902,bh=35899,Sh=1021,Th=1022,ln=1023,us=1026,hs=1027,Xl=1028,ql=1029,Eh=1030,Kl=1031,jl=1033,ea=33776,ta=33777,na=33778,ia=33779,$o=35840,Zo=35841,Jo=35842,Qo=35843,el=36196,tl=37492,nl=37496,il=37808,rl=37809,sl=37810,al=37811,ol=37812,ll=37813,cl=37814,ul=37815,hl=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,_l=36492,xl=36494,vl=36495,Ml=36283,yl=36284,bl=36285,Sl=36286,ds=2300,fs=2301,Fa=2302,Rc=2400,Cc=2401,Pc=2402,Ff=2500,Of=0,wh=1,Tl=2,kf=3200,Bf=3201,wa=0,zf=1,ui="",Pt="srgb",Xt="srgb-linear",ma="linear",ut="srgb",Wi=7680,Lc=519,Hf=512,Gf=513,Vf=514,Ah=515,Wf=516,Xf=517,qf=518,Kf=519,El=35044,Ic="300 es",Rn=2e3,ga=2001;class Pr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dc=1234567;const $r=Math.PI/180,Sr=180/Math.PI;function yn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Yl(n,e){return(n%e+e)%e}function jf(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Yf(n,e,t){return n!==e?(t-n)/(e-n):0}function Zr(n,e,t){return(1-t)*n+t*e}function $f(n,e,t,i){return Zr(n,e,1-Math.exp(-t*i))}function Zf(n,e=1){return e-Math.abs(Yl(n,e*2)-e)}function Jf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ep(n,e){return n+Math.floor(Math.random()*(e-n+1))}function tp(n,e){return n+Math.random()*(e-n)}function np(n){return n*(.5-Math.random())}function ip(n){n!==void 0&&(Dc=n);let e=Dc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rp(n){return n*$r}function sp(n){return n*Sr}function ap(n){return(n&n-1)===0&&n!==0}function op(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cp(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),h=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function _n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function at(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Rh={DEG2RAD:$r,RAD2DEG:Sr,generateUUID:yn,clamp:Je,euclideanModulo:Yl,mapLinear:jf,inverseLerp:Yf,lerp:Zr,damp:$f,pingpong:Zf,smoothstep:Jf,smootherstep:Qf,randInt:ep,randFloat:tp,randFloatSpread:np,seededRandom:ip,degToRad:rp,radToDeg:sp,isPowerOfTwo:ap,ceilPowerOfTwo:op,floorPowerOfTwo:lp,setQuaternionFromProperEuler:cp,normalize:at,denormalize:_n};class qe{constructor(e=0,t=0){qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Mi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const d=s[a+0],p=s[a+1],_=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=_,e[t+3]=v;return}if(h!==v||l!==d||c!==p||u!==_){let m=1-o;const f=l*d+c*p+u*_+h*v,M=f>=0?1:-1,g=1-f*f;if(g>Number.EPSILON){const T=Math.sqrt(g),A=Math.atan2(T,f*M);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}const x=o*M;if(l=l*m+d*x,c=c*m+p*x,u=u*m+_*x,h=h*m+v*x,m===1-o){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],d=s[a+1],p=s[a+2],_=s[a+3];return e[t]=o*_+u*h+l*p-c*d,e[t+1]=l*_+u*d+c*h-o*p,e[t+2]=c*_+u*p+o*d-l*h,e[t+3]=u*_-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),d=l(i/2),p=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h-d*p*_;break;case"YXZ":this._x=d*u*h+c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h+d*p*_;break;case"ZXY":this._x=d*u*h-c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h-d*p*_;break;case"ZYX":this._x=d*u*h-c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h+d*p*_;break;case"YZX":this._x=d*u*h+c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h-d*p*_;break;case"XZY":this._x=d*u*h-c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oa.copy(this).projectOnVector(e),this.sub(Oa)}reflect(e){return this.sub(Oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oa=new z,Uc=new Mi;class je{constructor(e,t,i,r,s,a,o,l,c){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],_=i[8],v=r[0],m=r[3],f=r[6],M=r[1],g=r[4],x=r[7],T=r[2],A=r[5],w=r[8];return s[0]=a*v+o*M+l*T,s[3]=a*m+o*g+l*A,s[6]=a*f+o*x+l*w,s[1]=c*v+u*M+h*T,s[4]=c*m+u*g+h*A,s[7]=c*f+u*x+h*w,s[2]=d*v+p*M+_*T,s[5]=d*m+p*g+_*A,s[8]=d*f+p*x+_*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,p=c*s-a*l,_=t*h+i*d+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ka.makeScale(e,t)),this}rotate(e){return this.premultiply(ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ka=new je;function Ch(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ps(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function up(){const n=ps("canvas");return n.style.display="block",n}const Nc={};function ms(n){n in Nc||(Nc[n]=!0,console.warn(n))}function hp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Fc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){const n={enabled:!0,workingColorSpace:Xt,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ut&&(r.r=$n(r.r),r.g=$n(r.g),r.b=$n(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ui?ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xt]:{primaries:e,whitePoint:i,transfer:ma,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),n}const tt=dp();function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Xi;class fp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xi===void 0&&(Xi=ps("canvas")),Xi.width=e.width,Xi.height=e.height;const r=Xi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Xi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ps("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=$n(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($n(t[i]/255)*255):t[i]=$n(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pp=0;class $l{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ba(r[a].image)):s.push(Ba(r[a]))}else s=Ba(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ba(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mp=0;const za=new z;class Lt extends Pr{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,i=di,r=di,s=tn,a=Kn,o=ln,l=Pn,c=Lt.DEFAULT_ANISOTROPY,u=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=yn(),this.name="",this.source=new $l(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(za).x}get height(){return this.source.getSize(za).y}get depth(){return this.source.getSize(za).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case br:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case br:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=_h;Lt.DEFAULT_ANISOTROPY=1;class it{constructor(e=0,t=0,i=0,r=1){it.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],_=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,x=(p+1)/2,T=(f+1)/2,A=(u+d)/4,w=(h+v)/4,P=(_+m)/4;return g>x&&g>T?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=A/i,s=w/i):x>T?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=A/r,s=P/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=w/s,r=P/s),this.set(i,r,s,t),this}let M=Math.sqrt((m-_)*(m-_)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(h-v)/M,this.z=(d-u)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gp extends Pr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Lt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new $l(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends gp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ph extends Lt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _p extends Lt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hn):hn.fromBufferAttribute(s,a),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ts.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ts.copy(i.boundingBox)),Ts.applyMatrix4(e.matrixWorld),this.union(Ts)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),Es.subVectors(this.max,Fr),qi.subVectors(e.a,Fr),Ki.subVectors(e.b,Fr),ji.subVectors(e.c,Fr),ei.subVectors(Ki,qi),ti.subVectors(ji,Ki),Si.subVectors(qi,ji);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-Si.z,Si.y,ei.z,0,-ei.x,ti.z,0,-ti.x,Si.z,0,-Si.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-Si.y,Si.x,0];return!Ha(t,qi,Ki,ji,Es)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,qi,Ki,ji,Es))?!1:(ws.crossVectors(ei,ti),t=[ws.x,ws.y,ws.z],Ha(t,qi,Ki,ji,Es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Un=[new z,new z,new z,new z,new z,new z,new z,new z],hn=new z,Ts=new Qn,qi=new z,Ki=new z,ji=new z,ei=new z,ti=new z,Si=new z,Fr=new z,Es=new z,ws=new z,Ti=new z;function Ha(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ti.fromArray(n,s);const o=r.x*Math.abs(Ti.x)+r.y*Math.abs(Ti.y)+r.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),u=i.dot(Ti);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const xp=new Qn,Or=new z,Ga=new z;class Ln{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);const t=Or.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Or,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(Ga)),this.expandByPoint(Or.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Nn=new z,Va=new z,As=new z,ni=new z,Wa=new z,Rs=new z,Xa=new z;class Aa{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Va.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(Va);const s=e.distanceTo(t)*.5,a=-this.direction.dot(As),o=ni.dot(this.direction),l=-ni.dot(As),c=ni.lengthSq(),u=Math.abs(1-a*a);let h,d,p,_;if(u>0)if(h=a*l-o,d=a*o-l,_=s*u,h>=0)if(d>=-_)if(d<=_){const v=1/u;h*=v,d*=v,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Va).addScaledVector(As,d),p}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);const i=Nn.dot(this.direction),r=Nn.dot(Nn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,i,r,s){Wa.subVectors(t,e),Rs.subVectors(i,e),Xa.crossVectors(Wa,Rs);let a=this.direction.dot(Xa),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);const l=o*this.direction.dot(Rs.crossVectors(ni,Rs));if(l<0)return null;const c=o*this.direction.dot(Wa.cross(ni));if(c<0||l+c>a)return null;const u=-o*ni.dot(Xa);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e{constructor(e,t,i,r,s,a,o,l,c,u,h,d,p,_,v,m){$e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,d,p,_,v,m)}set(e,t,i,r,s,a,o,l,c,u,h,d,p,_,v,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=_,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Yi.setFromMatrixColumn(e,0).length(),s=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*u,p=a*h,_=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+_*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,_=c*u,v=c*h;t[0]=d+v*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,_=c*u,v=c*h;t[0]=d-v*o,t[4]=-a*h,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*h,_=o*u,v=o*h;t[0]=l*u,t[4]=_*c-p,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,_=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=_*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+_,t[10]=d-v*h}else if(e.order==="XZY"){const d=a*l,p=a*c,_=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=a*u,t[9]=p*h-_,t[2]=_*h-p,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,Mp)}lookAt(e,t,i){const r=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ii.crossVectors(i,Jt),ii.lengthSq()===0&&(Math.abs(i.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ii.crossVectors(i,Jt)),ii.normalize(),Cs.crossVectors(Jt,ii),r[0]=ii.x,r[4]=Cs.x,r[8]=Jt.x,r[1]=ii.y,r[5]=Cs.y,r[9]=Jt.y,r[2]=ii.z,r[6]=Cs.z,r[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],_=i[2],v=i[6],m=i[10],f=i[14],M=i[3],g=i[7],x=i[11],T=i[15],A=r[0],w=r[4],P=r[8],y=r[12],b=r[1],I=r[5],U=r[9],N=r[13],V=r[2],L=r[6],F=r[10],q=r[14],H=r[3],ne=r[7],te=r[11],le=r[15];return s[0]=a*A+o*b+l*V+c*H,s[4]=a*w+o*I+l*L+c*ne,s[8]=a*P+o*U+l*F+c*te,s[12]=a*y+o*N+l*q+c*le,s[1]=u*A+h*b+d*V+p*H,s[5]=u*w+h*I+d*L+p*ne,s[9]=u*P+h*U+d*F+p*te,s[13]=u*y+h*N+d*q+p*le,s[2]=_*A+v*b+m*V+f*H,s[6]=_*w+v*I+m*L+f*ne,s[10]=_*P+v*U+m*F+f*te,s[14]=_*y+v*N+m*q+f*le,s[3]=M*A+g*b+x*V+T*H,s[7]=M*w+g*I+x*L+T*ne,s[11]=M*P+g*U+x*F+T*te,s[15]=M*y+g*N+x*q+T*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],_=e[3],v=e[7],m=e[11],f=e[15];return _*(+s*l*h-r*c*h-s*o*d+i*c*d+r*o*p-i*l*p)+v*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*u-s*l*u)+m*(+t*c*h-t*o*p-s*a*h+i*a*p+s*o*u-i*c*u)+f*(-r*o*u-t*l*h+t*o*d+r*a*h-i*a*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],_=e[12],v=e[13],m=e[14],f=e[15],M=h*m*c-v*d*c+v*l*p-o*m*p-h*l*f+o*d*f,g=_*d*c-u*m*c-_*l*p+a*m*p+u*l*f-a*d*f,x=u*v*c-_*h*c+_*o*p-a*v*p-u*o*f+a*h*f,T=_*h*l-u*v*l-_*o*d+a*v*d+u*o*m-a*h*m,A=t*M+i*g+r*x+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return e[0]=M*w,e[1]=(v*d*s-h*m*s-v*r*p+i*m*p+h*r*f-i*d*f)*w,e[2]=(o*m*s-v*l*s+v*r*c-i*m*c-o*r*f+i*l*f)*w,e[3]=(h*l*s-o*d*s-h*r*c+i*d*c+o*r*p-i*l*p)*w,e[4]=g*w,e[5]=(u*m*s-_*d*s+_*r*p-t*m*p-u*r*f+t*d*f)*w,e[6]=(_*l*s-a*m*s-_*r*c+t*m*c+a*r*f-t*l*f)*w,e[7]=(a*d*s-u*l*s+u*r*c-t*d*c-a*r*p+t*l*p)*w,e[8]=x*w,e[9]=(_*h*s-u*v*s-_*i*p+t*v*p+u*i*f-t*h*f)*w,e[10]=(a*v*s-_*o*s+_*i*c-t*v*c-a*i*f+t*o*f)*w,e[11]=(u*o*s-a*h*s-u*i*c+t*h*c+a*i*p-t*o*p)*w,e[12]=T*w,e[13]=(u*v*r-_*h*r+_*i*d-t*v*d-u*i*m+t*h*m)*w,e[14]=(_*o*r-a*v*r-_*i*l+t*v*l+a*i*m-t*o*m)*w,e[15]=(a*h*r-u*o*r+u*i*l-t*h*l-a*i*d+t*o*d)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,p=s*u,_=s*h,v=a*u,m=a*h,f=o*h,M=l*c,g=l*u,x=l*h,T=i.x,A=i.y,w=i.z;return r[0]=(1-(v+f))*T,r[1]=(p+x)*T,r[2]=(_-g)*T,r[3]=0,r[4]=(p-x)*A,r[5]=(1-(d+f))*A,r[6]=(m+M)*A,r[7]=0,r[8]=(_+g)*w,r[9]=(m-M)*w,r[10]=(1-(d+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Yi.set(r[0],r[1],r[2]).length();const a=Yi.set(r[4],r[5],r[6]).length(),o=Yi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],dn.copy(this);const c=1/s,u=1/a,h=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,t.setFromRotationMatrix(dn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Rn,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let _,v;if(l)_=s/(a-s),v=a*s/(a-s);else if(o===Rn)_=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===ga)_=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Rn,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let _,v;if(l)_=1/(a-s),v=a/(a-s);else if(o===Rn)_=-2/(a-s),v=-(a+s)/(a-s);else if(o===ga)_=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Yi=new z,dn=new $e,vp=new z(0,0,0),Mp=new z(1,1,1),ii=new z,Cs=new z,Jt=new z,kc=new $e,Bc=new Mi;class un{constructor(e=0,t=0,i=0,r=un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class Lh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yp=0;const zc=new z,$i=new Mi,Fn=new $e,Ps=new z,kr=new z,bp=new z,Sp=new Mi,Hc=new z(1,0,0),Gc=new z(0,1,0),Vc=new z(0,0,1),Wc={type:"added"},Tp={type:"removed"},Zi={type:"childadded",child:null},qa={type:"childremoved",child:null};class xt extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new z,t=new un,i=new Mi,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new $e},normalMatrix:{value:new je}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Vc,e)}translateOnAxis(e,t){return zc.copy(e).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ps.copy(e):Ps.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(kr,Ps,this.up):Fn.lookAt(Ps,kr,this.up),this.quaternion.setFromRotationMatrix(Fn),r&&(Fn.extractRotation(r.matrixWorld),$i.setFromRotationMatrix(Fn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tp),qa.child=e,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}xt.DEFAULT_UP=new z(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new z,On=new z,Ka=new z,kn=new z,Ji=new z,Qi=new z,Xc=new z,ja=new z,Ya=new z,$a=new z,Za=new it,Ja=new it,Qa=new it;class xn{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),fn.subVectors(e,t),r.cross(fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){fn.subVectors(r,t),On.subVectors(i,t),Ka.subVectors(e,t);const a=fn.dot(fn),o=fn.dot(On),l=fn.dot(Ka),c=On.dot(On),u=On.dot(Ka),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,_=(a*u-o*l)*d;return s.set(1-p-_,_,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Za.setScalar(0),Ja.setScalar(0),Qa.setScalar(0),Za.fromBufferAttribute(e,t),Ja.fromBufferAttribute(e,i),Qa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Za,s.x),a.addScaledVector(Ja,s.y),a.addScaledVector(Qa,s.z),a}static isFrontFacing(e,t,i,r){return fn.subVectors(i,t),On.subVectors(e,t),fn.cross(On).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),fn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return xn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ji.subVectors(r,i),Qi.subVectors(s,i),ja.subVectors(e,i);const l=Ji.dot(ja),c=Qi.dot(ja);if(l<=0&&c<=0)return t.copy(i);Ya.subVectors(e,r);const u=Ji.dot(Ya),h=Qi.dot(Ya);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Ji,a);$a.subVectors(e,s);const p=Ji.dot($a),_=Qi.dot($a);if(_>=0&&p<=_)return t.copy(s);const v=p*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Qi,o);const m=u*_-p*h;if(m<=0&&h-u>=0&&p-_>=0)return Xc.subVectors(s,r),o=(h-u)/(h-u+(p-_)),t.copy(r).addScaledVector(Xc,o);const f=1/(m+v+d);return a=v*f,o=d*f,t.copy(i).addScaledVector(Ji,a).addScaledVector(Qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function eo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Fe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=Yl(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=eo(a,s,e+1/3),this.g=eo(a,s,e),this.b=eo(a,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Pt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const i=Ih[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return tt.workingToColorSpace(Bt.copy(this),e),Math.round(Je(Bt.r*255,0,255))*65536+Math.round(Je(Bt.g*255,0,255))*256+Math.round(Je(Bt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Bt.copy(this),t);const i=Bt.r,r=Bt.g,s=Bt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Pt){tt.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,i=Bt.g,r=Bt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Ls);const i=Zr(ri.h,Ls.h,t),r=Zr(ri.s,Ls.s,t),s=Zr(ri.l,Ls.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Fe;Fe.NAMES=Ih;let Ep=0;class cn extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=fr,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=zo,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bo&&(i.blendSrc=this.blendSrc),this.blendDst!==zo&&(i.blendDst=this.blendDst),this.blendEquation!==Ni&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Cn extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new z,Is=new qe;let wp=0;class It{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=El,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Is.fromBufferAttribute(this,t),Is.applyMatrix3(e),this.setXY(t,Is.x,Is.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==El&&(e.usage=this.usage),e}}class Ap extends It{constructor(e,t,i){super(new Uint8Array(e),t,i)}}class Dh extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Uh extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ft extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Rp=0;const sn=new $e,to=new xt,er=new z,Qt=new Qn,Br=new Qn,Nt=new z;class qt extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ch(e)?Uh:Dh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,i){return sn.makeTranslation(e,t,i),this.applyMatrix4(sn),this}scale(e,t,i){return sn.makeScale(e,t,i),this.applyMatrix4(sn),this}lookAt(e){return to.lookAt(e),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(Qt.min,Br.min),Qt.expandByPoint(Nt),Nt.addVectors(Qt.max,Br.max),Qt.expandByPoint(Nt)):(Qt.expandByPoint(Br.min),Qt.expandByPoint(Br.max))}Qt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Nt.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(e,c),Nt.add(er)),r=Math.max(r,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new z,l[P]=new z;const c=new z,u=new z,h=new z,d=new qe,p=new qe,_=new qe,v=new z,m=new z;function f(P,y,b){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,y),_.fromBufferAttribute(s,b),u.sub(c),h.sub(c),p.sub(d),_.sub(d);const I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(I),o[P].add(v),o[y].add(v),o[b].add(v),l[P].add(m),l[y].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,y=M.length;P<y;++P){const b=M[P],I=b.start,U=b.count;for(let N=I,V=I+U;N<V;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const g=new z,x=new z,T=new z,A=new z;function w(P){T.fromBufferAttribute(r,P),A.copy(T);const y=o[P];g.copy(y),g.sub(T.multiplyScalar(T.dot(y))).normalize(),x.crossVectors(A,y);const I=x.dot(l[P])<0?-1:1;a.setXYZW(P,g.x,g.y,g.z,I)}for(let P=0,y=M.length;P<y;++P){const b=M[P],I=b.start,U=b.count;for(let N=I,V=I+U;N<V;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){const _=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,_=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let f=0;f<u;f++)d[_++]=c[p++]}return new It(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qc=new $e,Ei=new Aa,Ds=new Ln,Kc=new z,Us=new z,Ns=new z,Fs=new z,no=new z,Os=new z,jc=new z,ks=new z;class wt extends xt{constructor(e=new qt,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Os.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(no.fromBufferAttribute(h,e),a?Os.addScaledVector(no,u):Os.addScaledVector(no.sub(t),u))}t.add(Os)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ds.copy(i.boundingSphere),Ds.applyMatrix4(s),Ei.copy(e.ray).recast(e.near),!(Ds.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Ds,Kc)===null||Ei.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&(qc.copy(s).invert(),Ei.copy(e.ray).applyMatrix4(qc),!(i.boundingBox!==null&&Ei.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){const m=d[_],f=a[m.materialIndex],M=Math.max(m.start,p.start),g=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,T=g;x<T;x+=3){const A=o.getX(x),w=o.getX(x+1),P=o.getX(x+2);r=Bs(this,f,e,i,c,u,h,A,w,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=_,f=v;m<f;m+=3){const M=o.getX(m),g=o.getX(m+1),x=o.getX(m+2);r=Bs(this,a,e,i,c,u,h,M,g,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){const m=d[_],f=a[m.materialIndex],M=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,T=g;x<T;x+=3){const A=x,w=x+1,P=x+2;r=Bs(this,f,e,i,c,u,h,A,w,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=_,f=v;m<f;m+=3){const M=m,g=m+1,x=m+2;r=Bs(this,a,e,i,c,u,h,M,g,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Cp(n,e,t,i,r,s,a,o){let l;if(e.side===Yt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Zn,o),l===null)return null;ks.copy(o),ks.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ks);return c<t.near||c>t.far?null:{distance:c,point:ks.clone(),object:n}}function Bs(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Us),n.getVertexPosition(l,Ns),n.getVertexPosition(c,Fs);const u=Cp(n,e,t,i,Us,Ns,Fs,jc);if(u){const h=new z;xn.getBarycoord(jc,Us,Ns,Fs,h),r&&(u.uv=xn.getInterpolatedAttribute(r,o,l,c,h,new qe)),s&&(u.uv1=xn.getInterpolatedAttribute(s,o,l,c,h,new qe)),a&&(u.normal=xn.getInterpolatedAttribute(a,o,l,c,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new z,materialIndex:0};xn.getNormal(Us,Ns,Fs,d.normal),u.face=d,u.barycoord=h}return u}class vs extends qt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(h,2));function _(v,m,f,M,g,x,T,A,w,P,y){const b=x/w,I=T/P,U=x/2,N=T/2,V=A/2,L=w+1,F=P+1;let q=0,H=0;const ne=new z;for(let te=0;te<F;te++){const le=te*I-N;for(let Ie=0;Ie<L;Ie++){const Ge=Ie*b-U;ne[v]=Ge*M,ne[m]=le*g,ne[f]=V,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[f]=A>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(Ie/w),h.push(1-te/P),q+=1}}for(let te=0;te<P;te++)for(let le=0;le<w;le++){const Ie=d+le+L*te,Ge=d+le+L*(te+1),Me=d+(le+1)+L*(te+1),J=d+(le+1)+L*te;l.push(Ie,Ge,J),l.push(Ge,Me,J),H+=6}o.addGroup(p,H,y),p+=H,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Tr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Vt(n){const e={};for(let t=0;t<n.length;t++){const i=Tr(n[t]);for(const r in i)e[r]=i[r]}return e}function Pp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Nh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Lp={clone:Tr,merge:Vt};var Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vi extends cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Fh extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new z,Yc=new qe,$c=new qe;class jt extends Fh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,Yc,$c),t.subVectors($c,Yc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($r*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const tr=-90,nr=1;class Up extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new jt(tr,nr,e,t);r.layers=this.layers,this.add(r);const s=new jt(tr,nr,e,t);s.layers=this.layers,this.add(s);const a=new jt(tr,nr,e,t);a.layers=this.layers,this.add(a);const o=new jt(tr,nr,e,t);o.layers=this.layers,this.add(o);const l=new jt(tr,nr,e,t);l.layers=this.layers,this.add(l);const c=new jt(tr,nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Oh extends Lt{constructor(e=[],t=Mr,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Np extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Oh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vs(5,5,5),s=new vi({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:gi});s.uniforms.tEquirect.value=t;const a=new wt(r,s),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=tn),new Up(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class jn extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fp={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class kh extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Op{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=El,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gt=new z;class Zl{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Zc=new z,Jc=new it,Qc=new it,kp=new z,eu=new $e,zs=new z,ro=new Ln,tu=new $e,so=new Aa;class Bp extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ac,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zs),this.boundingBox.expandByPoint(zs)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zs),this.boundingSphere.expandByPoint(zs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(r),e.ray.intersectsSphere(ro)!==!1&&(tu.copy(r).invert(),so.copy(e.ray).applyMatrix4(tu),!(this.boundingBox!==null&&so.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,so)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new it,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ac?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;Jc.fromBufferAttribute(r.attributes.skinIndex,e),Qc.fromBufferAttribute(r.attributes.skinWeight,e),Zc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=Qc.getComponent(s);if(a!==0){const o=Jc.getComponent(s);eu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(kp.copy(Zc).applyMatrix4(eu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Bh extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zh extends Lt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Wt,u=Wt,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const nu=new $e,zp=new $e;class Jl{constructor(e=[],t=[]){this.uuid=yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new $e;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:zp;nu.multiplyMatrices(o,t[s]),nu.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Jl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new zh(t,e,e,ln,vn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Bh),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const a=t[r];e.bones.push(a.uuid);const o=i[r];e.boneInverses.push(o.toArray())}return e}}class _a extends It{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ir=new $e,iu=new $e,Hs=[],ru=new Qn,Hp=new $e,zr=new wt,Hr=new Ln;class Hh extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _a(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Hp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ir),ru.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(ru)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ir),Hr.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(i),e.ray.intersectsSphere(Hr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ir),iu.multiplyMatrices(i,ir),zr.matrixWorld=iu,zr.raycast(e,Hs);for(let a=0,o=Hs.length;a<o;a++){const l=Hs[a];l.instanceId=s,l.object=this,t.push(l)}Hs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new zh(new Float32Array(r*this.count),r,this.count,Xl,vn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ao=new z,Gp=new z,Vp=new je;class Ii{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ao.subVectors(i,t).cross(Gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ao),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Vp.getNormalMatrix(e),r=this.coplanarPoint(ao).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Ln,Wp=new qe(.5,.5),Gs=new z;class Ql{constructor(e=new Ii,t=new Ii,i=new Ii,r=new Ii,s=new Ii,a=new Ii){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],p=s[7],_=s[8],v=s[9],m=s[10],f=s[11],M=s[12],g=s[13],x=s[14],T=s[15];if(r[0].setComponents(c-a,p-u,f-_,T-M).normalize(),r[1].setComponents(c+a,p+u,f+_,T+M).normalize(),r[2].setComponents(c+o,p+h,f+v,T+g).normalize(),r[3].setComponents(c-o,p-h,f-v,T-g).normalize(),i)r[4].setComponents(l,d,m,x).normalize(),r[5].setComponents(c-l,p-d,f-m,T-x).normalize();else if(r[4].setComponents(c-l,p-d,f-m,T-x).normalize(),t===Rn)r[5].setComponents(c+l,p+d,f+m,T+x).normalize();else if(t===ga)r[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);const t=Wp.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Gs.x=r.normal.x>0?e.max.x:e.min.x,Gs.y=r.normal.y>0?e.max.y:e.min.y,Gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gh extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xa=new z,va=new z,su=new $e,Gr=new Aa,Vs=new Ln,oo=new z,au=new z;class ec extends xt{constructor(e=new qt,t=new Gh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)xa.fromBufferAttribute(t,r-1),va.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=xa.distanceTo(va);e.setAttribute("lineDistance",new Ft(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere),Vs.applyMatrix4(r),Vs.radius+=s,e.ray.intersectsSphere(Vs)===!1)return;su.copy(r).invert(),Gr.copy(e.ray).applyMatrix4(su);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let v=p,m=_-1;v<m;v+=c){const f=u.getX(v),M=u.getX(v+1),g=Ws(this,e,Gr,l,f,M,v);g&&t.push(g)}if(this.isLineLoop){const v=u.getX(_-1),m=u.getX(p),f=Ws(this,e,Gr,l,v,m,_-1);f&&t.push(f)}}else{const p=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let v=p,m=_-1;v<m;v+=c){const f=Ws(this,e,Gr,l,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){const v=Ws(this,e,Gr,l,_-1,p,_-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ws(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(xa.fromBufferAttribute(o,r),va.fromBufferAttribute(o,s),t.distanceSqToSegment(xa,va,oo,au)>i)return;oo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(oo);if(!(c<e.near||c>e.far))return{distance:c,point:au.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const ou=new z,lu=new z;class Xp extends ec{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)ou.fromBufferAttribute(t,r),lu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ou.distanceTo(lu);e.setAttribute("lineDistance",new Ft(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qp extends ec{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Vh extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cu=new $e,wl=new Aa,Xs=new Ln,qs=new z;class Kp extends xt{constructor(e=new qt,t=new Vh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere),Xs.applyMatrix4(r),Xs.radius+=s,e.ray.intersectsSphere(Xs)===!1)return;cu.copy(r).invert(),wl.copy(e.ray).applyMatrix4(cu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=d,v=p;_<v;_++){const m=c.getX(_);qs.fromBufferAttribute(h,m),uu(qs,m,l,r,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,v=p;_<v;_++)qs.fromBufferAttribute(h,_),uu(qs,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function uu(n,e,t,i,r,s,a){const o=wl.distanceSqToPoint(n);if(o<t){const l=new z;wl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class hu extends Lt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wh extends Lt{constructor(e,t,i=Gi,r,s,a,o=Wt,l=Wt,c,u=us,h=1){if(u!==us&&u!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $l(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Xh extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class tc extends qt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],p=[];let _=0;const v=[],m=i/2;let f=0;M(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(p,2));function M(){const x=new z,T=new z;let A=0;const w=(t-e)/i;for(let P=0;P<=s;P++){const y=[],b=P/s,I=b*(t-e)+e;for(let U=0;U<=r;U++){const N=U/r,V=N*l+o,L=Math.sin(V),F=Math.cos(V);T.x=I*L,T.y=-b*i+m,T.z=I*F,h.push(T.x,T.y,T.z),x.set(L,w,F).normalize(),d.push(x.x,x.y,x.z),p.push(N,1-b),y.push(_++)}v.push(y)}for(let P=0;P<r;P++)for(let y=0;y<s;y++){const b=v[y][P],I=v[y+1][P],U=v[y+1][P+1],N=v[y][P+1];(e>0||y!==0)&&(u.push(b,I,N),A+=3),(t>0||y!==s-1)&&(u.push(I,U,N),A+=3)}c.addGroup(f,A,0),f+=A}function g(x){const T=_,A=new qe,w=new z;let P=0;const y=x===!0?e:t,b=x===!0?1:-1;for(let U=1;U<=r;U++)h.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),_++;const I=_;for(let U=0;U<=r;U++){const V=U/r*l+o,L=Math.cos(V),F=Math.sin(V);w.x=y*F,w.y=m*b,w.z=y*L,h.push(w.x,w.y,w.z),d.push(0,b,0),A.x=L*.5+.5,A.y=F*.5*b+.5,p.push(A.x,A.y),_++}for(let U=0;U<r;U++){const N=T+U,V=I+U;x===!0?u.push(V,V+1,N):u.push(V+1,V,N),P+=3}c.addGroup(f,P,x===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nc extends tc{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new nc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ic extends qt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(s.slice(),3)),this.setAttribute("uv",new Ft(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const g=new z,x=new z,T=new z;for(let A=0;A<t.length;A+=3)p(t[A+0],g),p(t[A+1],x),p(t[A+2],T),l(g,x,T,M)}function l(M,g,x,T){const A=T+1,w=[];for(let P=0;P<=A;P++){w[P]=[];const y=M.clone().lerp(x,P/A),b=g.clone().lerp(x,P/A),I=A-P;for(let U=0;U<=I;U++)U===0&&P===A?w[P][U]=y:w[P][U]=y.clone().lerp(b,U/I)}for(let P=0;P<A;P++)for(let y=0;y<2*(A-P)-1;y++){const b=Math.floor(y/2);y%2===0?(d(w[P][b+1]),d(w[P+1][b]),d(w[P][b])):(d(w[P][b+1]),d(w[P+1][b+1]),d(w[P+1][b]))}}function c(M){const g=new z;for(let x=0;x<s.length;x+=3)g.x=s[x+0],g.y=s[x+1],g.z=s[x+2],g.normalize().multiplyScalar(M),s[x+0]=g.x,s[x+1]=g.y,s[x+2]=g.z}function u(){const M=new z;for(let g=0;g<s.length;g+=3){M.x=s[g+0],M.y=s[g+1],M.z=s[g+2];const x=m(M)/2/Math.PI+.5,T=f(M)/Math.PI+.5;a.push(x,1-T)}_(),h()}function h(){for(let M=0;M<a.length;M+=6){const g=a[M+0],x=a[M+2],T=a[M+4],A=Math.max(g,x,T),w=Math.min(g,x,T);A>.9&&w<.1&&(g<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function p(M,g){const x=M*3;g.x=e[x+0],g.y=e[x+1],g.z=e[x+2]}function _(){const M=new z,g=new z,x=new z,T=new z,A=new qe,w=new qe,P=new qe;for(let y=0,b=0;y<s.length;y+=9,b+=6){M.set(s[y+0],s[y+1],s[y+2]),g.set(s[y+3],s[y+4],s[y+5]),x.set(s[y+6],s[y+7],s[y+8]),A.set(a[b+0],a[b+1]),w.set(a[b+2],a[b+3]),P.set(a[b+4],a[b+5]),T.copy(M).add(g).add(x).divideScalar(3);const I=m(T);v(A,b+0,M,I),v(w,b+2,g,I),v(P,b+4,x,I)}}function v(M,g,x,T){T<0&&M.x===1&&(a[g]=M.x-1),x.x===0&&x.z===0&&(a[g]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.vertices,e.indices,e.radius,e.details)}}class rc extends ic{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new rc(e.radius,e.detail)}}class fi extends qt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,p=[],_=[],v=[],m=[];for(let f=0;f<u;f++){const M=f*d-a;for(let g=0;g<c;g++){const x=g*h-s;_.push(x,-M,0),v.push(0,0,1),m.push(g/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const g=M+c*f,x=M+c*(f+1),T=M+1+c*(f+1),A=M+1+c*f;p.push(g,x,A),p.push(x,T,A)}this.setIndex(p),this.setAttribute("position",new Ft(_,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.width,e.height,e.widthSegments,e.heightSegments)}}class sc extends qt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let h=e;const d=(t-e)/r,p=new z,_=new qe;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){const f=s+m/i*a;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,u.push(_.x,_.y)}h+=d}for(let v=0;v<r;v++){const m=v*(i+1);for(let f=0;f<i;f++){const M=f+m,g=M,x=M+i+1,T=M+i+2,A=M+1;o.push(g,x,A),o.push(x,T,A)}}this.setIndex(o),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ac extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class In extends ac{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class jp extends cn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Fe(16777215),this.specular=new Fe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class du extends cn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yp extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $p extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ks(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Jp(n){function e(r,s){return n[r]-n[s]}const t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function fu(n,e,t){const i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){const o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=n[o+l]}return r}function qh(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}class Ms{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Qp extends Ms{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(e,t,i){const r=this.parameterPositions;let s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cc:s=e,o=2*t-i;break;case Pc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:a=e,l=2*i-t;break;case Pc:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(i-t)/(r-t),v=_*_,m=v*_,f=-d*m+2*d*v-d*_,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*_+1,g=(-1-p)*m+(1.5+p)*v+.5*_,x=p*m-p*v;for(let T=0;T!==o;++T)s[T]=f*a[u+T]+M*a[c+T]+g*a[l+T]+x*a[h+T];return s}}class em extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*h+a[l+d]*u;return s}}class tm extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class bn{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case fs:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return fs;case this.InterpolantFactoryMethodSmooth:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){const i=this.times,r=i.length;let s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Zp(r))for(let o=0,l=r.length;o!==l;++o){const c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Fa,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{const h=o*i,d=h-i,p=h+i;for(let _=0;_!==i;++_){const v=t[h+_];if(v!==t[d+_]||v!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=fs;class Lr extends bn{constructor(e,t,i){super(e,t,i)}}Lr.prototype.ValueTypeName="bool";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=ds;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;class Kh extends bn{constructor(e,t,i,r){super(e,t,i,r)}}Kh.prototype.ValueTypeName="color";class Er extends bn{constructor(e,t,i,r){super(e,t,i,r)}}Er.prototype.ValueTypeName="number";class nm extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Mi.slerpFlat(s,0,a,c-o,a,c,l);return s}}class wr extends bn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new nm(this.times,this.values,this.getValueSize(),e)}}wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ir extends bn{constructor(e,t,i){super(e,t,i)}}Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=ds;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;class Ar extends bn{constructor(e,t,i,r){super(e,t,i,r)}}Ar.prototype.ValueTypeName="vector";class im{constructor(e="",t=-1,i=[],r=Ff){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(sm(i[a]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(bn.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const u=Jp(l);l=fu(l,1,u),c=fu(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Er(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(s);if(u&&u.length>1){const h=u[1];let d=r[h];d||(r[h]=d=[]),d.push(c)}}const a=[];for(const o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(h,d,p,_,v){if(p.length!==0){const m=[],f=[];qh(p,m,f,_),m.length!==0&&v.push(new h(d,m,f))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const p={};let _;for(_=0;_<d.length;_++)if(d[_].morphTargets)for(let v=0;v<d[_].morphTargets.length;v++)p[d[_].morphTargets[v]]=-1;for(const v in p){const m=[],f=[];for(let M=0;M!==d[_].morphTargets.length;++M){const g=d[_];m.push(g.time),f.push(g.morphTarget===v?1:0)}r.push(new Er(".morphTargetInfluence["+v+"]",m,f))}l=p.length*a}else{const p=".bones["+t[h].name+"]";i(Ar,p+".position",d,"pos",r),i(wr,p+".quaternion",d,"rot",r),i(Ar,p+".scale",d,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,r=e.length;i!==r;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function rm(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Er;case"vector":case"vector2":case"vector3":case"vector4":return Ar;case"color":return Kh;case"quaternion":return wr;case"bool":case"boolean":return Lr;case"string":return Ir}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function sm(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=rm(n.type);if(n.times===void 0){const t=[],i=[];qh(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const Yn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class am{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],_=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const om=new am;class Dr{constructor(e){this.manager=e!==void 0?e:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Dr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bn={};class lm extends Error{constructor(e,t){super(e),this.response=t}}class jh extends Dr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Yn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Bn[e]!==void 0){Bn[e].push({onLoad:t,onProgress:i,onError:r});return}Bn[e]=[],Bn[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Bn[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,_=p!==0;let v=0;const m=new ReadableStream({start(f){M();function M(){h.read().then(({done:g,value:x})=>{if(g)f.close();else{v+=x.byteLength;const T=new ProgressEvent("progress",{lengthComputable:_,loaded:v,total:p});for(let A=0,w=u.length;A<w;A++){const P=u[A];P.onProgress&&P.onProgress(T)}f.enqueue(x),M()}},g=>{f.error(g)})}}});return new Response(m)}else throw new lm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(_=>p.decode(_))}}}).then(c=>{Yn.add(`file:${e}`,c);const u=Bn[e];delete Bn[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=Bn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Bn[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const rr=new WeakMap;class cm extends Dr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Yn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=rr.get(a);h===void 0&&(h=[],rr.set(a,h)),h.push({onLoad:t,onError:r})}return a}const o=ps("img");function l(){u(),t&&t(this);const h=rr.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onLoad&&p.onLoad(this)}rr.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),Yn.remove(`image:${e}`);const d=rr.get(this)||[];for(let p=0;p<d.length;p++){const _=d[p];_.onError&&_.onError(h)}rr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yn.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class um extends Dr{constructor(e){super(e)}load(e,t,i,r){const s=new Lt,a=new cm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Ra extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Yh extends Ra{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const lo=new $e,pu=new z,mu=new z;class oc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ql,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(pu),mu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mu),t.updateMatrixWorld(),lo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class hm extends oc{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Sr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class dm extends Ra{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new hm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const gu=new $e,Vr=new z,co=new z;class fm extends oc{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Vr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Vr),co.copy(i.position),co.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(co),i.updateMatrixWorld(),r.makeTranslation(-Vr.x,-Vr.y,-Vr.z),gu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gu,i.coordinateSystem,i.reversedDepth)}}class pm extends Ra{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ys extends Fh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mm extends oc{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ma extends Ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new mm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Jr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const uo=new WeakMap;class gm extends Dr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Yn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(uo.has(a)===!0)r&&r(uo.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Yn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),uo.set(l,c),Yn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Yn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class _m extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const lc="\\[\\]\\.:\\/",xm=new RegExp("["+lc+"]","g"),cc="[^"+lc+"]",vm="[^"+lc.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",cc),ym=/(WCOD+)?/.source.replace("WCOD",vm),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),Tm=new RegExp("^"+Mm+ym+bm+Sm+"$"),Em=["material","materials","bones","map"];class wm{constructor(e,t,i){const r=i||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class ot{constructor(e,t,i){this.path=t,this.parsedPath=i||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,i):new ot(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(e){const t=Tm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);Em.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[r];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=wm;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function _u(n,e,t,i){const r=Am(i);switch(t){case Sh:return n*e;case Xl:return n*e/r.components*r.byteLength;case ql:return n*e/r.components*r.byteLength;case Eh:return n*e*2/r.components*r.byteLength;case Kl:return n*e*2/r.components*r.byteLength;case Th:return n*e*3/r.components*r.byteLength;case ln:return n*e*4/r.components*r.byteLength;case jl:return n*e*4/r.components*r.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zo:case Qo:return Math.max(n,16)*Math.max(e,8)/4;case $o:case Jo:return Math.max(n,8)*Math.max(e,8)/2;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _l:case xl:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ml:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bl:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Am(n){switch(n){case Pn:case vh:return{byteLength:1,components:1};case ls:case Mh:case xs:return{byteLength:2,components:1};case Vl:case Wl:return{byteLength:2,components:4};case Gi:case Gl:case vn:return{byteLength:4,components:1};case yh:case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hl);function $h(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Rm(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<h.length;p++){const _=h[d],v=h[p];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){const v=h[p];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,Ag=`struct PhysicalMaterial {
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
}`,Rg=`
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f0=`float getShadowMask() {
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,N0=`#if DEPTH_PACKING == 3200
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
}`,F0=`#define DISTANCE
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
}`,O0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,Y0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,t_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,s_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,o_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Cm,alphahash_pars_fragment:Pm,alphamap_fragment:Lm,alphamap_pars_fragment:Im,alphatest_fragment:Dm,alphatest_pars_fragment:Um,aomap_fragment:Nm,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:km,begin_vertex:Bm,beginnormal_vertex:zm,bsdfs:Hm,iridescence_fragment:Gm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Km,color_fragment:jm,color_pars_fragment:Ym,color_pars_vertex:$m,color_vertex:Zm,common:Jm,cube_uv_reflection_fragment:Qm,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:rg,colorspace_fragment:sg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:lg,envmap_pars_fragment:cg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:yg,envmap_vertex:hg,fog_vertex:dg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:_g,lights_lambert_fragment:xg,lights_lambert_pars_fragment:vg,lights_pars_begin:Mg,lights_toon_fragment:bg,lights_toon_pars_fragment:Sg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Eg,lights_physical_fragment:wg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Rg,lights_fragment_maps:Cg,lights_fragment_end:Pg,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ug,map_fragment:Ng,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:kg,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Kg,normal_pars_fragment:jg,normal_pars_vertex:Yg,normal_vertex:$g,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:e0,iridescence_pars_fragment:t0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:r0,project_vertex:s0,dithering_fragment:a0,dithering_pars_fragment:o0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:c0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:h0,shadowmap_vertex:d0,shadowmask_pars_fragment:f0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:_0,specularmap_fragment:x0,specularmap_pars_fragment:v0,tonemapping_fragment:M0,tonemapping_pars_fragment:y0,transmission_fragment:b0,transmission_pars_fragment:S0,uv_pars_fragment:T0,uv_pars_vertex:E0,uv_vertex:w0,worldpos_vertex:A0,background_vert:R0,background_frag:C0,backgroundCube_vert:P0,backgroundCube_frag:L0,cube_vert:I0,cube_frag:D0,depth_vert:U0,depth_frag:N0,distanceRGBA_vert:F0,distanceRGBA_frag:O0,equirect_vert:k0,equirect_frag:B0,linedashed_vert:z0,linedashed_frag:H0,meshbasic_vert:G0,meshbasic_frag:V0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:q0,meshmatcap_frag:K0,meshnormal_vert:j0,meshnormal_frag:Y0,meshphong_vert:$0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:Q0,meshtoon_vert:e_,meshtoon_frag:t_,points_vert:n_,points_frag:i_,shadow_vert:r_,shadow_frag:s_,sprite_vert:a_,sprite_frag:o_},be={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},En={basic:{uniforms:Vt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Vt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Vt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Vt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Vt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Vt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Vt([be.points,be.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Vt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Vt([be.common,be.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Vt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Vt([be.sprite,be.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Vt([be.common,be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Vt([be.lights,be.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};En.physical={uniforms:Vt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const js={r:0,b:0,g:0},Ai=new un,l_=new $e;function c_(n,e,t,i,r,s,a){const o=new Fe(0);let l=s===!0?0:1,c,u,h=null,d=0,p=null;function _(g){let x=g.isScene===!0?g.background:null;return x&&x.isTexture&&(x=(g.backgroundBlurriness>0?t:e).get(x)),x}function v(g){let x=!1;const T=_(g);T===null?f(o,l):T&&T.isColor&&(f(T,1),x=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(g,x){const T=_(x);T&&(T.isCubeTexture||T.mapping===Ea)?(u===void 0&&(u=new wt(new vs(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Tr(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ai.copy(x.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(Ai)),u.material.toneMapped=tt.getTransfer(T.colorSpace)!==ut,(h!==T||d!==T.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,p=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new wt(new fi(2,2),new vi({name:"BackgroundMaterial",uniforms:Tr(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=tt.getTransfer(T.colorSpace)!==ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function f(g,x){g.getRGB(js,Nh(n)),i.buffers.color.setClear(js.r,js.g,js.b,x,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,x=1){o.set(g),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,f(o,l)},render:v,addToRenderList:m,dispose:M}}function u_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(b,I,U,N,V){let L=!1;const F=h(N,U,I);s!==F&&(s=F,c(s.object)),L=p(b,N,U,V),L&&_(b,N,U,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,x(b,I,U,N),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,I,U){const N=U.wireframe===!0;let V=i[b.id];V===void 0&&(V={},i[b.id]=V);let L=V[I.id];L===void 0&&(L={},V[I.id]=L);let F=L[N];return F===void 0&&(F=d(l()),L[N]=F),F}function d(b){const I=[],U=[],N=[];for(let V=0;V<t;V++)I[V]=0,U[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:N,object:b,attributes:{},index:null}}function p(b,I,U,N){const V=s.attributes,L=I.attributes;let F=0;const q=U.getAttributes();for(const H in q)if(q[H].location>=0){const te=V[H];let le=L[H];if(le===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),te===void 0||te.attribute!==le||le&&te.data!==le.data)return!0;F++}return s.attributesNum!==F||s.index!==N}function _(b,I,U,N){const V={},L=I.attributes;let F=0;const q=U.getAttributes();for(const H in q)if(q[H].location>=0){let te=L[H];te===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(te=b.instanceColor));const le={};le.attribute=te,te&&te.data&&(le.data=te.data),V[H]=le,F++}s.attributes=V,s.attributesNum=F,s.index=N}function v(){const b=s.newAttributes;for(let I=0,U=b.length;I<U;I++)b[I]=0}function m(b){f(b,0)}function f(b,I){const U=s.newAttributes,N=s.enabledAttributes,V=s.attributeDivisors;U[b]=1,N[b]===0&&(n.enableVertexAttribArray(b),N[b]=1),V[b]!==I&&(n.vertexAttribDivisor(b,I),V[b]=I)}function M(){const b=s.newAttributes,I=s.enabledAttributes;for(let U=0,N=I.length;U<N;U++)I[U]!==b[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function g(b,I,U,N,V,L,F){F===!0?n.vertexAttribIPointer(b,I,U,V,L):n.vertexAttribPointer(b,I,U,N,V,L)}function x(b,I,U,N){v();const V=N.attributes,L=U.getAttributes(),F=I.defaultAttributeValues;for(const q in L){const H=L[q];if(H.location>=0){let ne=V[q];if(ne===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),ne!==void 0){const te=ne.normalized,le=ne.itemSize,Ie=e.get(ne);if(Ie===void 0)continue;const Ge=Ie.buffer,Me=Ie.type,J=Ie.bytesPerElement,W=Me===n.INT||Me===n.UNSIGNED_INT||ne.gpuType===Gl;if(ne.isInterleavedBufferAttribute){const j=ne.data,G=j.stride,ae=ne.offset;if(j.isInstancedInterleavedBuffer){for(let R=0;R<H.locationSize;R++)f(H.location+R,j.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let R=0;R<H.locationSize;R++)m(H.location+R);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let R=0;R<H.locationSize;R++)g(H.location+R,le/H.locationSize,Me,te,G*J,(ae+le/H.locationSize*R)*J,W)}else{if(ne.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)f(H.location+j,ne.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let j=0;j<H.locationSize;j++)m(H.location+j);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let j=0;j<H.locationSize;j++)g(H.location+j,le/H.locationSize,Me,te,le*J,le/H.locationSize*j*J,W)}}else if(F!==void 0){const te=F[q];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(H.location,te);break;case 3:n.vertexAttrib3fv(H.location,te);break;case 4:n.vertexAttrib4fv(H.location,te);break;default:n.vertexAttrib1fv(H.location,te)}}}}M()}function T(){P();for(const b in i){const I=i[b];for(const U in I){const N=I[U];for(const V in N)u(N[V].object),delete N[V];delete I[U]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;const I=i[b.id];for(const U in I){const N=I[U];for(const V in N)u(N[V].object),delete N[V];delete I[U]}delete i[b.id]}function w(b){for(const I in i){const U=i[I];if(U[b.id]===void 0)continue;const N=U[b.id];for(const V in N)u(N[V].object),delete N[V];delete U[b.id]}}function P(){y(),a=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function h_(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let _=0;_<h;_++)p+=u[_];t.update(p,i,1)}function l(c,u,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],u[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let _=0;for(let v=0;v<h;v++)_+=u[v]*d[v];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function d_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==ln&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const P=w===xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Pn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==vn&&!P)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:g,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function f_(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ii,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const _=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{const M=s?0:i,g=M*4;let x=f.clippingState||null;l.value=x,x=u(_,d,g,p);for(let T=0;T!==g;++T)x[T]=t[T];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,_){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,_!==!0||m===null){const f=p+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let g=0,x=p;g!==v;++g,x+=4)a.copy(h[g]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function p_(n){let e=new WeakMap;function t(a,o){return o===jo?a.mapping=Mr:o===Yo&&(a.mapping=yr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===jo||o===Yo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Np(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const ur=4,xu=[.125,.215,.35,.446,.526,.582],Fi=20,ho=new ys,vu=new Fe;let fo=null,po=0,mo=0,go=!1;const Di=(1+Math.sqrt(5))/2,sr=1/Di,Mu=[new z(-Di,sr,0),new z(Di,sr,0),new z(-sr,0,Di),new z(sr,0,Di),new z(0,Di,-sr),new z(0,Di,sr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],m_=new z;class yu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=m_}=s;fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fo,po,mo),this._renderer.xr.enabled=go,e.scissorTest=!1,Ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:xs,format:ln,colorSpace:Xt,depthBuffer:!1},r=bu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g_(s)),this._blurMaterial=__(s,e,t)}return r}_compileMaterial(e){const t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,ho)}_sceneToCubeUV(e,t,i,r,s){const l=new jt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(vu),h.toneMapping=_i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const v=new Cn({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),m=new wt(new vs,v);let f=!1;const M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,f=!0):(v.color.copy(vu),f=!0);for(let g=0;g<6;g++){const x=g%3;x===0?(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[g],s.y,s.z)):x===1?(l.up.set(0,0,c[g]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[g],s.z)):(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[g]));const T=this._cubeSize;Ys(r,x*T,g>2?T:0,T,T),h.setRenderTarget(r),f&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Mr||e.mapping===yr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new wt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Ys(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ho)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Mu[(r-s-1)%Mu.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new wt(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Fi-1),v=s/_,m=isFinite(s)?1+Math.floor(u*v):Fi;m>Fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);const f=[];let M=0;for(let w=0;w<Fi;++w){const P=w/v,y=Math.exp(-P*P/2);f.push(y),w===0?M+=y:w<m&&(M+=2*y)}for(let w=0;w<f.length;w++)f[w]=f[w]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:g}=this;d.dTheta.value=_,d.mipInt.value=g-i;const x=this._sizeLods[r],T=3*x*(r>g-ur?r-g+ur:0),A=4*(this._cubeSize-x);Ys(t,T,A,3*x,2*x),l.setRenderTarget(t),l.render(h,ho)}}function g_(n){const e=[],t=[],i=[];let r=n;const s=n-ur+1+xu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-ur?l=xu[a-n+ur-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,_=6,v=3,m=2,f=1,M=new Float32Array(v*_*p),g=new Float32Array(m*_*p),x=new Float32Array(f*_*p);for(let A=0;A<p;A++){const w=A%3*2/3-1,P=A>2?0:-1,y=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];M.set(y,v*_*A),g.set(d,m*_*A);const b=[A,A,A,A,A,A];x.set(b,f*_*A)}const T=new qt;T.setAttribute("position",new It(M,v)),T.setAttribute("uv",new It(g,m)),T.setAttribute("faceIndex",new It(x,f)),e.push(T),r>ur&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function bu(n,e,t){const i=new xi(n,e,t);return i.texture.mapping=Ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ys(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function __(n,e,t){const i=new Float32Array(Fi),r=new z(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Su(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Tu(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function x_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===jo||l===Yo,u=l===Mr||l===yr;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new yu(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new yu(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function v_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ms("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function M_(n,e,t,i){const r={},s=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(h){const d=[],p=h.index,_=h.attributes.position;let v=0;if(p!==null){const M=p.array;v=p.version;for(let g=0,x=M.length;g<x;g+=3){const T=M[g+0],A=M[g+1],w=M[g+2];d.push(T,A,A,w,w,T)}}else if(_!==void 0){const M=_.array;v=_.version;for(let g=0,x=M.length/3-1;g<x;g+=3){const T=g+0,A=g+1,w=g+2;d.push(T,A,A,w,w,T)}}else return;const m=new(Ch(d)?Uh:Dh)(d,1);m.version=v;const f=s.get(h);f&&e.remove(f),s.set(h,m)}function u(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function y_(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*a),t.update(p,i,1)}function c(d,p,_){_!==0&&(n.drawElementsInstanced(i,p,s,d*a,_),t.update(p,i,_))}function u(d,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,_);let m=0;for(let f=0;f<_;f++)m+=p[f];t.update(m,i,1)}function h(d,p,_,v){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,v,0,_);let f=0;for(let M=0;M<_;M++)f+=p[M]*v[M];t.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function b_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function S_(n,e,t){const i=new WeakMap,r=new it;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let b=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var p=b;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],g=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let T=o.attributes.position.count*x,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const w=new Float32Array(T*A*4*h),P=new Ph(w,T,A,h);P.type=vn,P.needsUpdate=!0;const y=x*4;for(let I=0;I<h;I++){const U=f[I],N=M[I],V=g[I],L=T*A*4*I;for(let F=0;F<U.count;F++){const q=F*y;_===!0&&(r.fromBufferAttribute(U,F),w[L+q+0]=r.x,w[L+q+1]=r.y,w[L+q+2]=r.z,w[L+q+3]=0),v===!0&&(r.fromBufferAttribute(N,F),w[L+q+4]=r.x,w[L+q+5]=r.y,w[L+q+6]=r.z,w[L+q+7]=0),m===!0&&(r.fromBufferAttribute(V,F),w[L+q+8]=r.x,w[L+q+9]=r.y,w[L+q+10]=r.z,w[L+q+11]=V.itemSize===4?r.w:1)}}d={count:h,texture:P,size:new qe(T,A)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const v=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function T_(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Zh=new Lt,Eu=new Wh(1,1),Jh=new Ph,Qh=new _p,ed=new Oh,wu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function Ur(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=wu[r];if(s===void 0&&(s=new Float32Array(r),wu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ca(n,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function E_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function w_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function A_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function R_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function C_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Pu.set(i),n.uniformMatrix2fv(this.addr,!1,Pu),Ut(t,i)}}function P_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Cu.set(i),n.uniformMatrix3fv(this.addr,!1,Cu),Ut(t,i)}}function L_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Ru.set(i),n.uniformMatrix4fv(this.addr,!1,Ru),Ut(t,i)}}function I_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function D_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function U_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function N_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function F_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function O_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function k_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function B_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function z_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Eu.compareFunction=Ah,s=Eu):s=Zh,t.setTexture2D(e||s,r)}function H_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Qh,r)}function G_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ed,r)}function V_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Jh,r)}function W_(n){switch(n){case 5126:return E_;case 35664:return w_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return I_;case 35667:case 35671:return D_;case 35668:case 35672:return U_;case 35669:case 35673:return N_;case 5125:return F_;case 36294:return O_;case 36295:return k_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}function X_(n,e){n.uniform1fv(this.addr,e)}function q_(n,e){const t=Ur(e,this.size,2);n.uniform2fv(this.addr,t)}function K_(n,e){const t=Ur(e,this.size,3);n.uniform3fv(this.addr,t)}function j_(n,e){const t=Ur(e,this.size,4);n.uniform4fv(this.addr,t)}function Y_(n,e){const t=Ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $_(n,e){const t=Ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Z_(n,e){const t=Ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function J_(n,e){n.uniform1iv(this.addr,e)}function Q_(n,e){n.uniform2iv(this.addr,e)}function ex(n,e){n.uniform3iv(this.addr,e)}function tx(n,e){n.uniform4iv(this.addr,e)}function nx(n,e){n.uniform1uiv(this.addr,e)}function ix(n,e){n.uniform2uiv(this.addr,e)}function rx(n,e){n.uniform3uiv(this.addr,e)}function sx(n,e){n.uniform4uiv(this.addr,e)}function ax(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Zh,s[a])}function ox(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Qh,s[a])}function lx(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ed,s[a])}function cx(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Jh,s[a])}function ux(n){switch(n){case 5126:return X_;case 35664:return q_;case 35665:return K_;case 35666:return j_;case 35674:return Y_;case 35675:return $_;case 35676:return Z_;case 5124:case 35670:return J_;case 35667:case 35671:return Q_;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return rx;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}class hx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=W_(t.type)}}class dx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ux(t.type)}}class fx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const _o=/(\w+)(\])?(\[|\.)?/g;function Lu(n,e){n.seq.push(e),n.map[e.id]=e}function px(n,e,t){const i=n.name,r=i.length;for(_o.lastIndex=0;;){const s=_o.exec(i),a=_o.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Lu(t,c===void 0?new hx(o,n,e):new dx(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new fx(o),Lu(t,h)),t=h}}}class ra{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);px(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Iu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const mx=37297;let gx=0;function _x(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Du=new je;function xx(n){tt._getMatrix(Du,tt.workingColorSpace,n);const e=`mat3( ${Du.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case ma:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Uu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+_x(n.getShaderSource(e),o)}else return s}function vx(n,e){const t=xx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mx(n,e){let t;switch(e){case Rf:t="Linear";break;case Cf:t="Reinhard";break;case Pf:t="Cineon";break;case Lf:t="ACESFilmic";break;case Df:t="AgX";break;case Uf:t="Neutral";break;case If:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $s=new z;function yx(){tt.getLuminanceCoefficients($s);const n=$s.x.toFixed(4),e=$s.y.toFixed(4),t=$s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function Sx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function jr(n){return n!==""}function Nu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(n){return n.replace(Ex,Ax)}const wx=new Map;function Ax(n,e){let t=Ye[e];if(t===void 0){const i=wx.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Al(t)}const Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(n){return n.replace(Rx,Cx)}function Cx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ku(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Px(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===mh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Lx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mr:case yr:e="ENVMAP_TYPE_CUBE";break;case Ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ix(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===yr&&(e="ENVMAP_MODE_REFRACTION"),e}function Dx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ta:e="ENVMAP_BLENDING_MULTIPLY";break;case wf:e="ENVMAP_BLENDING_MIX";break;case Af:e="ENVMAP_BLENDING_ADD";break}return e}function Ux(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Nx(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Px(t),c=Lx(t),u=Ix(t),h=Dx(t),d=Ux(t),p=bx(t),_=Sx(s),v=r.createProgram();let m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(jr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(jr).join(`
`),f.length>0&&(f+=`
`)):(m=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),f=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?Ye.tonemapping_pars_fragment:"",t.toneMapping!==_i?Mx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,vx("linearToOutputTexel",t.outputColorSpace),yx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),a=Al(a),a=Nu(a,t),a=Fu(a,t),o=Al(o),o=Nu(o,t),o=Fu(o,t),a=Ou(a),o=Ou(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const g=M+m+a,x=M+f+o,T=Iu(r,r.VERTEX_SHADER,g),A=Iu(r,r.FRAGMENT_SHADER,x);r.attachShader(v,T),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(I){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(v)||"",N=r.getShaderInfoLog(T)||"",V=r.getShaderInfoLog(A)||"",L=U.trim(),F=N.trim(),q=V.trim();let H=!0,ne=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,A);else{const te=Uu(r,T,"vertex"),le=Uu(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+te+`
`+le)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(F===""||q==="")&&(ne=!1);ne&&(I.diagnostics={runnable:H,programLog:L,vertexShader:{log:F,prefix:m},fragmentShader:{log:q,prefix:f}})}r.deleteShader(T),r.deleteShader(A),P=new ra(r,v),y=Tx(r,v)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,mx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}let Fx=0;class Ox{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new kx(e),t.set(e,i)),i}}class kx{constructor(e){this.id=Fx++,this.code=e,this.usedTimes=0}}function Bx(n,e,t,i,r,s,a){const o=new Lh,l=new Ox,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,I,U,N){const V=U.fog,L=N.geometry,F=y.isMeshStandardMaterial?U.environment:null,q=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),H=q&&q.mapping===Ea?q.image.height:null,ne=_[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const te=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,le=te!==void 0?te.length:0;let Ie=0;L.morphAttributes.position!==void 0&&(Ie=1),L.morphAttributes.normal!==void 0&&(Ie=2),L.morphAttributes.color!==void 0&&(Ie=3);let Ge,Me,J,W;if(ne){const rt=En[ne];Ge=rt.vertexShader,Me=rt.fragmentShader}else Ge=y.vertexShader,Me=y.fragmentShader,l.update(y),J=l.getVertexShaderID(y),W=l.getFragmentShaderID(y);const j=n.getRenderTarget(),G=n.state.buffers.depth.getReversed(),ae=N.isInstancedMesh===!0,R=N.isBatchedMesh===!0,O=!!y.map,Z=!!y.matcap,E=!!q,ie=!!y.aoMap,ue=!!y.lightMap,oe=!!y.bumpMap,re=!!y.normalMap,Ce=!!y.displacementMap,xe=!!y.emissiveMap,Ae=!!y.metalnessMap,lt=!!y.roughnessMap,We=y.anisotropy>0,D=y.clearcoat>0,S=y.dispersion>0,Y=y.iridescence>0,se=y.sheen>0,B=y.transmission>0,$=We&&!!y.anisotropyMap,me=D&&!!y.clearcoatMap,he=D&&!!y.clearcoatNormalMap,ye=D&&!!y.clearcoatRoughnessMap,Pe=Y&&!!y.iridescenceMap,de=Y&&!!y.iridescenceThicknessMap,Se=se&&!!y.sheenColorMap,ke=se&&!!y.sheenRoughnessMap,Ue=!!y.specularMap,Te=!!y.specularColorMap,Ke=!!y.specularIntensityMap,k=B&&!!y.transmissionMap,_e=B&&!!y.thicknessMap,ve=!!y.gradientMap,Re=!!y.alphaMap,pe=y.alphaTest>0,ce=!!y.alphaHash,De=!!y.extensions;let Xe=_i;y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Xe=n.toneMapping);const pt={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:Ge,fragmentShader:Me,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:W,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:R,batchingColor:R&&N._colorsTexture!==null,instancing:ae,instancingColor:ae&&N.instanceColor!==null,instancingMorph:ae&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xt,alphaToCoverage:!!y.alphaToCoverage,map:O,matcap:Z,envMap:E,envMapMode:E&&q.mapping,envMapCubeUVHeight:H,aoMap:ie,lightMap:ue,bumpMap:oe,normalMap:re,displacementMap:d&&Ce,emissiveMap:xe,normalMapObjectSpace:re&&y.normalMapType===zf,normalMapTangentSpace:re&&y.normalMapType===wa,metalnessMap:Ae,roughnessMap:lt,anisotropy:We,anisotropyMap:$,clearcoat:D,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ye,dispersion:S,iridescence:Y,iridescenceMap:Pe,iridescenceThicknessMap:de,sheen:se,sheenColorMap:Se,sheenRoughnessMap:ke,specularMap:Ue,specularColorMap:Te,specularIntensityMap:Ke,transmission:B,transmissionMap:k,thicknessMap:_e,gradientMap:ve,opaque:y.transparent===!1&&y.blending===fr&&y.alphaToCoverage===!1,alphaMap:Re,alphaTest:pe,alphaHash:ce,combine:y.combine,mapUv:O&&v(y.map.channel),aoMapUv:ie&&v(y.aoMap.channel),lightMapUv:ue&&v(y.lightMap.channel),bumpMapUv:oe&&v(y.bumpMap.channel),normalMapUv:re&&v(y.normalMap.channel),displacementMapUv:Ce&&v(y.displacementMap.channel),emissiveMapUv:xe&&v(y.emissiveMap.channel),metalnessMapUv:Ae&&v(y.metalnessMap.channel),roughnessMapUv:lt&&v(y.roughnessMap.channel),anisotropyMapUv:$&&v(y.anisotropyMap.channel),clearcoatMapUv:me&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:ke&&v(y.sheenRoughnessMap.channel),specularMapUv:Ue&&v(y.specularMap.channel),specularColorMapUv:Te&&v(y.specularColorMap.channel),specularIntensityMapUv:Ke&&v(y.specularIntensityMap.channel),transmissionMapUv:k&&v(y.transmissionMap.channel),thicknessMapUv:_e&&v(y.thicknessMap.channel),alphaMapUv:Re&&v(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(re||We),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(O||Re),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:G,skinning:N.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:O&&y.map.isVideoTexture===!0&&tt.getTransfer(y.map.colorSpace)===ut,decodeVideoTextureEmissive:xe&&y.emissiveMap.isVideoTexture===!0&&tt.getTransfer(y.emissiveMap.colorSpace)===ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===wn,flipSided:y.side===Yt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:De&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&y.extensions.multiDraw===!0||R)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function f(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const I in y.defines)b.push(I),b.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(M(b,y),g(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const b=_[y.type];let I;if(b){const U=En[b];I=Lp.clone(U.uniforms)}else I=y.uniforms;return I}function T(y,b){let I;for(let U=0,N=u.length;U<N;U++){const V=u[U];if(V.cacheKey===b){I=V,++I.usedTimes;break}}return I===void 0&&(I=new Nx(n,b,y,s),u.push(I)),I}function A(y){if(--y.usedTimes===0){const b=u.indexOf(y);u[b]=u[u.length-1],u.pop(),y.destroy()}}function w(y){l.remove(y)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:w,programs:u,dispose:P}}function zx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Hx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,d,p,_,v,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:_,renderOrder:h.renderOrder,z:v,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=_,f.renderOrder=h.renderOrder,f.z=v,f.group=m),e++,f}function o(h,d,p,_,v,m){const f=a(h,d,p,_,v,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(h,d,p,_,v,m){const f=a(h,d,p,_,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||Hx),i.length>1&&i.sort(d||Bu),r.length>1&&r.sort(d||Bu)}function u(){for(let h=e,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Gx(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new zu,n.set(i,[a])):r>=s.length?(a=new zu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Vx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Wx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Xx=0;function qx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Kx(n){const e=new Vx,t=Wx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const r=new z,s=new $e,a=new $e;function o(c){let u=0,h=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,_=0,v=0,m=0,f=0,M=0,g=0,x=0,T=0,A=0,w=0;c.sort(qx);for(let y=0,b=c.length;y<b;y++){const I=c[y],U=I.color,N=I.intensity,V=I.distance,L=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*N,h+=U.g*N,d+=U.b*N;else if(I.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(I.sh.coefficients[F],N);w++}else if(I.isDirectionalLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const q=I.shadow,H=t.get(I);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=L,i.directionalShadowMatrix[p]=I.shadow.matrix,M++}i.directional[p]=F,p++}else if(I.isSpotLight){const F=e.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(U).multiplyScalar(N),F.distance=V,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,i.spot[v]=F;const q=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,q.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[v]=q.matrix,I.castShadow){const H=t.get(I);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=L,x++}v++}else if(I.isRectAreaLight){const F=e.get(I);F.color.copy(U).multiplyScalar(N),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=F,m++}else if(I.isPointLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){const q=I.shadow,H=t.get(I);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,i.pointShadow[_]=H,i.pointShadowMap[_]=L,i.pointShadowMatrix[_]=I.shadow.matrix,g++}i.point[_]=F,_++}else if(I.isHemisphereLight){const F=e.get(I);F.skyColor.copy(I.color).multiplyScalar(N),F.groundColor.copy(I.groundColor).multiplyScalar(N),i.hemi[f]=F,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==p||P.pointLength!==_||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==M||P.numPointShadows!==g||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,P.directionalLength=p,P.pointLength=_,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=M,P.numPointShadows=g,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=w,i.version=Xx++)}function l(c,u){let h=0,d=0,p=0,_=0,v=0;const m=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const g=c[f];if(g.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(g.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(g.isRectAreaLight){const x=i.rectArea[_];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(g.width*.5,0,0),x.halfHeight.set(0,g.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(g.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),d++}else if(g.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Hu(n){const e=new Kx(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function jx(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Hu(n),e.set(r,[o])):s>=a.length?(o=new Hu(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`;function Zx(n,e,t){let i=new Ql;const r=new qe,s=new qe,a=new it,o=new Yp({depthPacking:Bf}),l=new $p,c={},u=t.maxTextureSize,h={[Zn]:Yt,[Yt]:Zn,[wn]:wn},d=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Yx,fragmentShader:$x}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new qt;_.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new wt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mh;let f=this.type;this.render=function(A,w,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=n.getRenderTarget(),b=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(gi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=f!==Hn&&this.type===Hn,V=f===Hn&&this.type!==Hn;for(let L=0,F=A.length;L<F;L++){const q=A[L],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const ne=H.getFrameExtents();if(r.multiply(ne),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,H.mapSize.y=s.y)),H.map===null||N===!0||V===!0){const le=this.type!==Hn?{minFilter:Wt,magFilter:Wt}:{};H.map!==null&&H.map.dispose(),H.map=new xi(r.x,r.y,le),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const te=H.getViewportCount();for(let le=0;le<te;le++){const Ie=H.getViewport(le);a.set(s.x*Ie.x,s.y*Ie.y,s.x*Ie.z,s.y*Ie.w),U.viewport(a),H.updateMatrices(q,le),i=H.getFrustum(),x(w,P,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===Hn&&M(H,P),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(y,b,I)};function M(A,w){const P=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new xi(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,P,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,P,p,v,null)}function g(A,w,P,y){let b=null;const I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=P.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const U=b.uuid,N=w.uuid;let V=c[U];V===void 0&&(V={},c[U]=V);let L=V[N];L===void 0&&(L=b.clone(),V[N]=L,w.addEventListener("dispose",T)),b=L}if(b.visible=w.visible,b.wireframe=w.wireframe,y===Hn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:h[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=n.properties.get(b);U.light=P}return b}function x(A,w,P,y,b){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Hn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const N=e.update(A),V=A.material;if(Array.isArray(V)){const L=N.groups;for(let F=0,q=L.length;F<q;F++){const H=L[F],ne=V[H.materialIndex];if(ne&&ne.visible){const te=g(A,ne,y,b);A.onBeforeShadow(n,A,w,P,N,te,H),n.renderBufferDirect(P,null,N,te,A,H),A.onAfterShadow(n,A,w,P,N,te,H)}}}else if(V.visible){const L=g(A,V,y,b);A.onBeforeShadow(n,A,w,P,N,L,null),n.renderBufferDirect(P,null,N,L,A,null),A.onAfterShadow(n,A,w,P,N,L,null)}}const U=A.children;for(let N=0,V=U.length;N<V;N++)x(U[N],w,P,y,b)}function T(A){A.target.removeEventListener("dispose",T);for(const P in c){const y=c[P],b=A.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const Jx={[Ho]:Go,[Vo]:qo,[Wo]:Ko,[vr]:Xo,[Go]:Ho,[qo]:Vo,[Ko]:Wo,[Xo]:vr};function Qx(n,e){function t(){let k=!1;const _e=new it;let ve=null;const Re=new it(0,0,0,0);return{setMask:function(pe){ve!==pe&&!k&&(n.colorMask(pe,pe,pe,pe),ve=pe)},setLocked:function(pe){k=pe},setClear:function(pe,ce,De,Xe,pt){pt===!0&&(pe*=Xe,ce*=Xe,De*=Xe),_e.set(pe,ce,De,Xe),Re.equals(_e)===!1&&(n.clearColor(pe,ce,De,Xe),Re.copy(_e))},reset:function(){k=!1,ve=null,Re.set(-1,0,0,0)}}}function i(){let k=!1,_e=!1,ve=null,Re=null,pe=null;return{setReversed:function(ce){if(_e!==ce){const De=e.get("EXT_clip_control");ce?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),_e=ce;const Xe=pe;pe=null,this.setClear(Xe)}},getReversed:function(){return _e},setTest:function(ce){ce?j(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(ce){ve!==ce&&!k&&(n.depthMask(ce),ve=ce)},setFunc:function(ce){if(_e&&(ce=Jx[ce]),Re!==ce){switch(ce){case Ho:n.depthFunc(n.NEVER);break;case Go:n.depthFunc(n.ALWAYS);break;case Vo:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case Wo:n.depthFunc(n.EQUAL);break;case Xo:n.depthFunc(n.GEQUAL);break;case qo:n.depthFunc(n.GREATER);break;case Ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=ce}},setLocked:function(ce){k=ce},setClear:function(ce){pe!==ce&&(_e&&(ce=1-ce),n.clearDepth(ce),pe=ce)},reset:function(){k=!1,ve=null,Re=null,pe=null,_e=!1}}}function r(){let k=!1,_e=null,ve=null,Re=null,pe=null,ce=null,De=null,Xe=null,pt=null;return{setTest:function(rt){k||(rt?j(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(rt){_e!==rt&&!k&&(n.stencilMask(rt),_e=rt)},setFunc:function(rt,Dn,Sn){(ve!==rt||Re!==Dn||pe!==Sn)&&(n.stencilFunc(rt,Dn,Sn),ve=rt,Re=Dn,pe=Sn)},setOp:function(rt,Dn,Sn){(ce!==rt||De!==Dn||Xe!==Sn)&&(n.stencilOp(rt,Dn,Sn),ce=rt,De=Dn,Xe=Sn)},setLocked:function(rt){k=rt},setClear:function(rt){pt!==rt&&(n.clearStencil(rt),pt=rt)},reset:function(){k=!1,_e=null,ve=null,Re=null,pe=null,ce=null,De=null,Xe=null,pt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,p=[],_=null,v=!1,m=null,f=null,M=null,g=null,x=null,T=null,A=null,w=new Fe(0,0,0),P=0,y=!1,b=null,I=null,U=null,N=null,V=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,q=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=q>=2);let ne=null,te={};const le=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),Ge=new it().fromArray(le),Me=new it().fromArray(Ie);function J(k,_e,ve,Re){const pe=new Uint8Array(4),ce=n.createTexture();n.bindTexture(k,ce),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<ve;De++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(_e+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return ce}const W={};W[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(vr),oe(!1),re(Sc),j(n.CULL_FACE),ie(gi);function j(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function G(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function ae(k,_e){return h[k]!==_e?(n.bindFramebuffer(k,_e),h[k]=_e,k===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=_e),k===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function R(k,_e){let ve=p,Re=!1;if(k){ve=d.get(_e),ve===void 0&&(ve=[],d.set(_e,ve));const pe=k.textures;if(ve.length!==pe.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,De=pe.length;ce<De;ce++)ve[ce]=n.COLOR_ATTACHMENT0+ce;ve.length=pe.length,Re=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ve)}function O(k){return _!==k?(n.useProgram(k),_=k,!0):!1}const Z={[Ni]:n.FUNC_ADD,[cf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};Z[hf]=n.MIN,Z[df]=n.MAX;const E={[ff]:n.ZERO,[pf]:n.ONE,[mf]:n.SRC_COLOR,[Bo]:n.SRC_ALPHA,[yf]:n.SRC_ALPHA_SATURATE,[vf]:n.DST_COLOR,[_f]:n.DST_ALPHA,[gf]:n.ONE_MINUS_SRC_COLOR,[zo]:n.ONE_MINUS_SRC_ALPHA,[Mf]:n.ONE_MINUS_DST_COLOR,[xf]:n.ONE_MINUS_DST_ALPHA,[bf]:n.CONSTANT_COLOR,[Sf]:n.ONE_MINUS_CONSTANT_COLOR,[Tf]:n.CONSTANT_ALPHA,[Ef]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(k,_e,ve,Re,pe,ce,De,Xe,pt,rt){if(k===gi){v===!0&&(G(n.BLEND),v=!1);return}if(v===!1&&(j(n.BLEND),v=!0),k!==lf){if(k!==m||rt!==y){if((f!==Ni||x!==Ni)&&(n.blendEquation(n.FUNC_ADD),f=Ni,x=Ni),rt)switch(k){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tc:n.blendFunc(n.ONE,n.ONE);break;case Ec:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ec:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,g=null,T=null,A=null,w.set(0,0,0),P=0,m=k,y=rt}return}pe=pe||_e,ce=ce||ve,De=De||Re,(_e!==f||pe!==x)&&(n.blendEquationSeparate(Z[_e],Z[pe]),f=_e,x=pe),(ve!==M||Re!==g||ce!==T||De!==A)&&(n.blendFuncSeparate(E[ve],E[Re],E[ce],E[De]),M=ve,g=Re,T=ce,A=De),(Xe.equals(w)===!1||pt!==P)&&(n.blendColor(Xe.r,Xe.g,Xe.b,pt),w.copy(Xe),P=pt),m=k,y=!1}function ue(k,_e){k.side===wn?G(n.CULL_FACE):j(n.CULL_FACE);let ve=k.side===Yt;_e&&(ve=!ve),oe(ve),k.blending===fr&&k.transparent===!1?ie(gi):ie(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);const Re=k.stencilWrite;o.setTest(Re),Re&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),xe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(k){b!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),b=k)}function re(k){k!==af?(j(n.CULL_FACE),k!==I&&(k===Sc?n.cullFace(n.BACK):k===of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),I=k}function Ce(k){k!==U&&(F&&n.lineWidth(k),U=k)}function xe(k,_e,ve){k?(j(n.POLYGON_OFFSET_FILL),(N!==_e||V!==ve)&&(n.polygonOffset(_e,ve),N=_e,V=ve)):G(n.POLYGON_OFFSET_FILL)}function Ae(k){k?j(n.SCISSOR_TEST):G(n.SCISSOR_TEST)}function lt(k){k===void 0&&(k=n.TEXTURE0+L-1),ne!==k&&(n.activeTexture(k),ne=k)}function We(k,_e,ve){ve===void 0&&(ne===null?ve=n.TEXTURE0+L-1:ve=ne);let Re=te[ve];Re===void 0&&(Re={type:void 0,texture:void 0},te[ve]=Re),(Re.type!==k||Re.texture!==_e)&&(ne!==ve&&(n.activeTexture(ve),ne=ve),n.bindTexture(k,_e||W[k]),Re.type=k,Re.texture=_e)}function D(){const k=te[ne];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function B(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(k){Ge.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Ge.copy(k))}function ke(k){Me.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Me.copy(k))}function Ue(k,_e){let ve=c.get(_e);ve===void 0&&(ve=new WeakMap,c.set(_e,ve));let Re=ve.get(k);Re===void 0&&(Re=n.getUniformBlockIndex(_e,k.name),ve.set(k,Re))}function Te(k,_e){const Re=c.get(_e).get(k);l.get(_e)!==Re&&(n.uniformBlockBinding(_e,Re,k.__bindingPointIndex),l.set(_e,Re))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ne=null,te={},h={},d=new WeakMap,p=[],_=null,v=!1,m=null,f=null,M=null,g=null,x=null,T=null,A=null,w=new Fe(0,0,0),P=0,y=!1,b=null,I=null,U=null,N=null,V=null,Ge.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:G,bindFramebuffer:ae,drawBuffers:R,useProgram:O,setBlending:ie,setMaterial:ue,setFlipSided:oe,setCullFace:re,setLineWidth:Ce,setPolygonOffset:xe,setScissorTest:Ae,activeTexture:lt,bindTexture:We,unbindTexture:D,compressedTexImage2D:S,compressedTexImage3D:Y,texImage2D:Pe,texImage3D:de,updateUBOMapping:Ue,uniformBlockBinding:Te,texStorage2D:he,texStorage3D:ye,texSubImage2D:se,texSubImage3D:B,compressedTexSubImage2D:$,compressedTexSubImage3D:me,scissor:Se,viewport:ke,reset:Ke}}function ev(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,S){return p?new OffscreenCanvas(D,S):ps("canvas")}function v(D,S,Y){let se=1;const B=We(D);if((B.width>Y||B.height>Y)&&(se=Y/Math.max(B.width,B.height)),se<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const $=Math.floor(se*B.width),me=Math.floor(se*B.height);h===void 0&&(h=_($,me));const he=S?_($,me):h;return he.width=$,he.height=me,he.getContext("2d").drawImage(D,0,0,$,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+$+"x"+me+")."),he}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){n.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(D,S,Y,se,B=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let $=S;if(S===n.RED&&(Y===n.FLOAT&&($=n.R32F),Y===n.HALF_FLOAT&&($=n.R16F),Y===n.UNSIGNED_BYTE&&($=n.R8)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&($=n.R8UI),Y===n.UNSIGNED_SHORT&&($=n.R16UI),Y===n.UNSIGNED_INT&&($=n.R32UI),Y===n.BYTE&&($=n.R8I),Y===n.SHORT&&($=n.R16I),Y===n.INT&&($=n.R32I)),S===n.RG&&(Y===n.FLOAT&&($=n.RG32F),Y===n.HALF_FLOAT&&($=n.RG16F),Y===n.UNSIGNED_BYTE&&($=n.RG8)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&($=n.RG8UI),Y===n.UNSIGNED_SHORT&&($=n.RG16UI),Y===n.UNSIGNED_INT&&($=n.RG32UI),Y===n.BYTE&&($=n.RG8I),Y===n.SHORT&&($=n.RG16I),Y===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&($=n.RGB8UI),Y===n.UNSIGNED_SHORT&&($=n.RGB16UI),Y===n.UNSIGNED_INT&&($=n.RGB32UI),Y===n.BYTE&&($=n.RGB8I),Y===n.SHORT&&($=n.RGB16I),Y===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&($=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&($=n.RGBA16UI),Y===n.UNSIGNED_INT&&($=n.RGBA32UI),Y===n.BYTE&&($=n.RGBA8I),Y===n.SHORT&&($=n.RGBA16I),Y===n.INT&&($=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){const me=B?ma:tt.getTransfer(se);Y===n.FLOAT&&($=n.RGBA32F),Y===n.HALF_FLOAT&&($=n.RGBA16F),Y===n.UNSIGNED_BYTE&&($=me===ut?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(D,S){let Y;return D?S===null||S===Gi||S===cs?Y=n.DEPTH24_STENCIL8:S===vn?Y=n.DEPTH32F_STENCIL8:S===ls&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gi||S===cs?Y=n.DEPTH_COMPONENT24:S===vn?Y=n.DEPTH_COMPONENT32F:S===ls&&(Y=n.DEPTH_COMPONENT16),Y}function T(D,S){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Wt&&D.minFilter!==tn?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function A(D){const S=D.target;S.removeEventListener("dispose",A),P(S),S.isVideoTexture&&u.delete(S)}function w(D){const S=D.target;S.removeEventListener("dispose",w),b(S)}function P(D){const S=i.get(D);if(S.__webglInit===void 0)return;const Y=D.source,se=d.get(Y);if(se){const B=se[S.__cacheKey];B.usedTimes--,B.usedTimes===0&&y(D),Object.keys(se).length===0&&d.delete(Y)}i.remove(D)}function y(D){const S=i.get(D);n.deleteTexture(S.__webglTexture);const Y=D.source,se=d.get(Y);delete se[S.__cacheKey],a.memory.textures--}function b(D){const S=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(S.__webglFramebuffer[se]))for(let B=0;B<S.__webglFramebuffer[se].length;B++)n.deleteFramebuffer(S.__webglFramebuffer[se][B]);else n.deleteFramebuffer(S.__webglFramebuffer[se]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[se])}else{if(Array.isArray(S.__webglFramebuffer))for(let se=0;se<S.__webglFramebuffer.length;se++)n.deleteFramebuffer(S.__webglFramebuffer[se]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let se=0;se<S.__webglColorRenderbuffer.length;se++)S.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[se]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Y=D.textures;for(let se=0,B=Y.length;se<B;se++){const $=i.get(Y[se]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(Y[se])}i.remove(D)}let I=0;function U(){I=0}function N(){const D=I;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),I+=1,D}function V(D){const S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function L(D,S){const Y=i.get(D);if(D.isVideoTexture&&Ae(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){const se=D.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,D,S);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function F(D,S){const Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){W(Y,D,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function q(D,S){const Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){W(Y,D,S);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function H(D,S){const Y=i.get(D);if(D.version>0&&Y.__version!==D.version){j(Y,D,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}const ne={[br]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[pa]:n.MIRRORED_REPEAT},te={[Wt]:n.NEAREST,[xh]:n.NEAREST_MIPMAP_NEAREST,[Kr]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[Qs]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},le={[Hf]:n.NEVER,[Kf]:n.ALWAYS,[Gf]:n.LESS,[Ah]:n.LEQUAL,[Vf]:n.EQUAL,[qf]:n.GEQUAL,[Wf]:n.GREATER,[Xf]:n.NOTEQUAL};function Ie(D,S){if(S.type===vn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===tn||S.magFilter===Qs||S.magFilter===Kr||S.magFilter===Kn||S.minFilter===tn||S.minFilter===Qs||S.minFilter===Kr||S.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,ne[S.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,ne[S.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,ne[S.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,te[S.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,te[S.minFilter]),S.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,le[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Wt||S.minFilter!==Kr&&S.minFilter!==Kn||S.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ge(D,S){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",A));const se=S.source;let B=d.get(se);B===void 0&&(B={},d.set(se,B));const $=V(S);if($!==D.__cacheKey){B[$]===void 0&&(B[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),B[$].usedTimes++;const me=B[D.__cacheKey];me!==void 0&&(B[D.__cacheKey].usedTimes--,me.usedTimes===0&&y(S)),D.__cacheKey=$,D.__webglTexture=B[$].texture}return Y}function Me(D,S,Y){return Math.floor(Math.floor(D/Y)/S)}function J(D,S,Y,se){const $=D.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,se,S.data);else{$.sort((de,Se)=>de.start-Se.start);let me=0;for(let de=1;de<$.length;de++){const Se=$[me],ke=$[de],Ue=Se.start+Se.count,Te=Me(ke.start,S.width,4),Ke=Me(Se.start,S.width,4);ke.start<=Ue+1&&Te===Ke&&Me(ke.start+ke.count-1,S.width,4)===Te?Se.count=Math.max(Se.count,ke.start+ke.count-Se.start):(++me,$[me]=ke)}$.length=me+1;const he=n.getParameter(n.UNPACK_ROW_LENGTH),ye=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let de=0,Se=$.length;de<Se;de++){const ke=$[de],Ue=Math.floor(ke.start/4),Te=Math.ceil(ke.count/4),Ke=Ue%S.width,k=Math.floor(Ue/S.width),_e=Te,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,Ke,k,_e,ve,Y,se,S.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function W(D,S,Y){let se=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=n.TEXTURE_3D);const B=Ge(D,S),$=S.source;t.bindTexture(se,D.__webglTexture,n.TEXTURE0+Y);const me=i.get($);if($.version!==me.__version||B===!0){t.activeTexture(n.TEXTURE0+Y);const he=tt.getPrimaries(tt.workingColorSpace),ye=S.colorSpace===ui?null:tt.getPrimaries(S.colorSpace),Pe=S.colorSpace===ui||he===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let de=v(S.image,!1,r.maxTextureSize);de=lt(S,de);const Se=s.convert(S.format,S.colorSpace),ke=s.convert(S.type);let Ue=g(S.internalFormat,Se,ke,S.colorSpace,S.isVideoTexture);Ie(se,S);let Te;const Ke=S.mipmaps,k=S.isVideoTexture!==!0,_e=me.__version===void 0||B===!0,ve=$.dataReady,Re=T(S,de);if(S.isDepthTexture)Ue=x(S.format===hs,S.type),_e&&(k?t.texStorage2D(n.TEXTURE_2D,1,Ue,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ue,de.width,de.height,0,Se,ke,null));else if(S.isDataTexture)if(Ke.length>0){k&&_e&&t.texStorage2D(n.TEXTURE_2D,Re,Ue,Ke[0].width,Ke[0].height);for(let pe=0,ce=Ke.length;pe<ce;pe++)Te=Ke[pe],k?ve&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Te.width,Te.height,Se,ke,Te.data):t.texImage2D(n.TEXTURE_2D,pe,Ue,Te.width,Te.height,0,Se,ke,Te.data);S.generateMipmaps=!1}else k?(_e&&t.texStorage2D(n.TEXTURE_2D,Re,Ue,de.width,de.height),ve&&J(S,de,Se,ke)):t.texImage2D(n.TEXTURE_2D,0,Ue,de.width,de.height,0,Se,ke,de.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){k&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ue,Ke[0].width,Ke[0].height,de.depth);for(let pe=0,ce=Ke.length;pe<ce;pe++)if(Te=Ke[pe],S.format!==ln)if(Se!==null)if(k){if(ve)if(S.layerUpdates.size>0){const De=_u(Te.width,Te.height,S.format,S.type);for(const Xe of S.layerUpdates){const pt=Te.data.subarray(Xe*De/Te.data.BYTES_PER_ELEMENT,(Xe+1)*De/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Xe,Te.width,Te.height,1,Se,pt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Te.width,Te.height,de.depth,Se,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Ue,Te.width,Te.height,de.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Te.width,Te.height,de.depth,Se,ke,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Ue,Te.width,Te.height,de.depth,0,Se,ke,Te.data)}else{k&&_e&&t.texStorage2D(n.TEXTURE_2D,Re,Ue,Ke[0].width,Ke[0].height);for(let pe=0,ce=Ke.length;pe<ce;pe++)Te=Ke[pe],S.format!==ln?Se!==null?k?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,Te.width,Te.height,Se,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Ue,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ve&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Te.width,Te.height,Se,ke,Te.data):t.texImage2D(n.TEXTURE_2D,pe,Ue,Te.width,Te.height,0,Se,ke,Te.data)}else if(S.isDataArrayTexture)if(k){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ue,de.width,de.height,de.depth),ve)if(S.layerUpdates.size>0){const pe=_u(de.width,de.height,S.format,S.type);for(const ce of S.layerUpdates){const De=de.data.subarray(ce*pe/de.data.BYTES_PER_ELEMENT,(ce+1)*pe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,de.width,de.height,1,Se,ke,De)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Se,ke,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,de.width,de.height,de.depth,0,Se,ke,de.data);else if(S.isData3DTexture)k?(_e&&t.texStorage3D(n.TEXTURE_3D,Re,Ue,de.width,de.height,de.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Se,ke,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,de.width,de.height,de.depth,0,Se,ke,de.data);else if(S.isFramebufferTexture){if(_e)if(k)t.texStorage2D(n.TEXTURE_2D,Re,Ue,de.width,de.height);else{let pe=de.width,ce=de.height;for(let De=0;De<Re;De++)t.texImage2D(n.TEXTURE_2D,De,Ue,pe,ce,0,Se,ke,null),pe>>=1,ce>>=1}}else if(Ke.length>0){if(k&&_e){const pe=We(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Re,Ue,pe.width,pe.height)}for(let pe=0,ce=Ke.length;pe<ce;pe++)Te=Ke[pe],k?ve&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Se,ke,Te):t.texImage2D(n.TEXTURE_2D,pe,Ue,Se,ke,Te);S.generateMipmaps=!1}else if(k){if(_e){const pe=We(de);t.texStorage2D(n.TEXTURE_2D,Re,Ue,pe.width,pe.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,ke,de)}else t.texImage2D(n.TEXTURE_2D,0,Ue,Se,ke,de);m(S)&&f(se),me.__version=$.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function j(D,S,Y){if(S.image.length!==6)return;const se=Ge(D,S),B=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Y);const $=i.get(B);if(B.version!==$.__version||se===!0){t.activeTexture(n.TEXTURE0+Y);const me=tt.getPrimaries(tt.workingColorSpace),he=S.colorSpace===ui?null:tt.getPrimaries(S.colorSpace),ye=S.colorSpace===ui||me===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const Pe=S.isCompressedTexture||S.image[0].isCompressedTexture,de=S.image[0]&&S.image[0].isDataTexture,Se=[];for(let ce=0;ce<6;ce++)!Pe&&!de?Se[ce]=v(S.image[ce],!0,r.maxCubemapSize):Se[ce]=de?S.image[ce].image:S.image[ce],Se[ce]=lt(S,Se[ce]);const ke=Se[0],Ue=s.convert(S.format,S.colorSpace),Te=s.convert(S.type),Ke=g(S.internalFormat,Ue,Te,S.colorSpace),k=S.isVideoTexture!==!0,_e=$.__version===void 0||se===!0,ve=B.dataReady;let Re=T(S,ke);Ie(n.TEXTURE_CUBE_MAP,S);let pe;if(Pe){k&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ke,ke.width,ke.height);for(let ce=0;ce<6;ce++){pe=Se[ce].mipmaps;for(let De=0;De<pe.length;De++){const Xe=pe[De];S.format!==ln?Ue!==null?k?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,0,0,Xe.width,Xe.height,Ue,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,Ke,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,0,0,Xe.width,Xe.height,Ue,Te,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De,Ke,Xe.width,Xe.height,0,Ue,Te,Xe.data)}}}else{if(pe=S.mipmaps,k&&_e){pe.length>0&&Re++;const ce=We(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ke,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(de){k?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Se[ce].width,Se[ce].height,Ue,Te,Se[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ke,Se[ce].width,Se[ce].height,0,Ue,Te,Se[ce].data);for(let De=0;De<pe.length;De++){const pt=pe[De].image[ce].image;k?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,0,0,pt.width,pt.height,Ue,Te,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,Ke,pt.width,pt.height,0,Ue,Te,pt.data)}}else{k?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ue,Te,Se[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ke,Ue,Te,Se[ce]);for(let De=0;De<pe.length;De++){const Xe=pe[De];k?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,0,0,Ue,Te,Xe.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De+1,Ke,Ue,Te,Xe.image[ce])}}}m(S)&&f(n.TEXTURE_CUBE_MAP),$.__version=B.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function G(D,S,Y,se,B,$){const me=s.convert(Y.format,Y.colorSpace),he=s.convert(Y.type),ye=g(Y.internalFormat,me,he,Y.colorSpace),Pe=i.get(S),de=i.get(Y);if(de.__renderTarget=S,!Pe.__hasExternalTextures){const Se=Math.max(1,S.width>>$),ke=Math.max(1,S.height>>$);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?t.texImage3D(B,$,ye,Se,ke,S.depth,0,me,he,null):t.texImage2D(B,$,ye,Se,ke,0,me,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,B,de.__webglTexture,0,Ce(S)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,B,de.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(D,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,D),S.depthBuffer){const se=S.depthTexture,B=se&&se.isDepthTexture?se.type:null,$=x(S.stencilBuffer,B),me=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=Ce(S);xe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,$,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,$,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,$,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,D)}else{const se=S.textures;for(let B=0;B<se.length;B++){const $=se[B],me=s.convert($.format,$.colorSpace),he=s.convert($.type),ye=g($.internalFormat,me,he,$.colorSpace),Pe=Ce(S);Y&&xe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,ye,S.width,S.height):xe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,ye,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ye,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function R(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=i.get(S.depthTexture);se.__renderTarget=S,(!se.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),L(S.depthTexture,0);const B=se.__webglTexture,$=Ce(S);if(S.depthTexture.format===us)xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0);else if(S.depthTexture.format===hs)xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function O(D){const S=i.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){const se=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){const B=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",B)};se.addEventListener("dispose",B),S.__depthDisposeCallback=B}S.__boundDepthTexture=se}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const se=D.texture.mipmaps;se&&se.length>0?R(S.__webglFramebuffer[0],D):R(S.__webglFramebuffer,D)}else if(Y){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=n.createRenderbuffer(),ae(S.__webglDepthbuffer[se],D,!1);else{const B=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,$)}}else{const se=D.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ae(S.__webglDepthbuffer,D,!1);else{const B=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Z(D,S,Y){const se=i.get(D);S!==void 0&&G(se.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&O(D)}function E(D){const S=D.texture,Y=i.get(D),se=i.get(S);D.addEventListener("dispose",w);const B=D.textures,$=D.isWebGLCubeRenderTarget===!0,me=B.length>1;if(me||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=S.version,a.memory.textures++),$){Y.__webglFramebuffer=[];for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[he]=[];for(let ye=0;ye<S.mipmaps.length;ye++)Y.__webglFramebuffer[he][ye]=n.createFramebuffer()}else Y.__webglFramebuffer[he]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let he=0;he<S.mipmaps.length;he++)Y.__webglFramebuffer[he]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(me)for(let he=0,ye=B.length;he<ye;he++){const Pe=i.get(B[he]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&xe(D)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let he=0;he<B.length;he++){const ye=B[he];Y.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[he]);const Pe=s.convert(ye.format,ye.colorSpace),de=s.convert(ye.type),Se=g(ye.internalFormat,Pe,de,ye.colorSpace,D.isXRRenderTarget===!0),ke=Ce(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Se,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,Y.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,S);for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)G(Y.__webglFramebuffer[he][ye],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ye);else G(Y.__webglFramebuffer[he],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(S)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let he=0,ye=B.length;he<ye;he++){const Pe=B[he],de=i.get(Pe);let Se=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Se=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,de.__webglTexture),Ie(Se,Pe),G(Y.__webglFramebuffer,D,Pe,n.COLOR_ATTACHMENT0+he,Se,0),m(Pe)&&f(Se)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(he=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,se.__webglTexture),Ie(he,S),S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)G(Y.__webglFramebuffer[ye],D,S,n.COLOR_ATTACHMENT0,he,ye);else G(Y.__webglFramebuffer,D,S,n.COLOR_ATTACHMENT0,he,0);m(S)&&f(he),t.unbindTexture()}D.depthBuffer&&O(D)}function ie(D){const S=D.textures;for(let Y=0,se=S.length;Y<se;Y++){const B=S[Y];if(m(B)){const $=M(D),me=i.get(B).__webglTexture;t.bindTexture($,me),f($),t.unbindTexture()}}}const ue=[],oe=[];function re(D){if(D.samples>0){if(xe(D)===!1){const S=D.textures,Y=D.width,se=D.height;let B=n.COLOR_BUFFER_BIT;const $=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(D),he=S.length>1;if(he)for(let Pe=0;Pe<S.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);const ye=D.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Pe=0;Pe<S.length;Pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[Pe]);const de=i.get(S[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,Y,se,0,0,Y,se,B,n.NEAREST),l===!0&&(ue.length=0,oe.length=0,ue.push(n.COLOR_ATTACHMENT0+Pe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ue.push($),oe.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Pe=0;Pe<S.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,me.__webglColorRenderbuffer[Pe]);const de=i.get(S[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const S=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ce(D){return Math.min(r.maxSamples,D.samples)}function xe(D){const S=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(D){const S=a.render.frame;u.get(D)!==S&&(u.set(D,S),D.update())}function lt(D,S){const Y=D.colorSpace,se=D.format,B=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==Xt&&Y!==ui&&(tt.getTransfer(Y)===ut?(se!==ln||B!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function We(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=L,this.setTexture2DArray=F,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Z,this.setupRenderTarget=E,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=G,this.useMultisampledRTT=xe}function tv(n,e){function t(i,r=ui){let s;const a=tt.getTransfer(r);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vh)return n.BYTE;if(i===Mh)return n.SHORT;if(i===ls)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===vn)return n.FLOAT;if(i===xs)return n.HALF_FLOAT;if(i===Sh)return n.ALPHA;if(i===Th)return n.RGB;if(i===ln)return n.RGBA;if(i===us)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===Xl)return n.RED;if(i===ql)return n.RED_INTEGER;if(i===Eh)return n.RG;if(i===Kl)return n.RG_INTEGER;if(i===jl)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(a===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$o||i===Zo||i===Jo||i===Qo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===$o)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===el||i===tl||i===nl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===el||i===tl)return a===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===nl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===il||i===rl||i===sl||i===al||i===ol||i===ll||i===cl||i===ul||i===hl||i===dl||i===fl||i===pl||i===ml||i===gl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===il)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===al)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ol)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ll)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ml)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===xl||i===vl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===_l)return a===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ml||i===yl||i===bl||i===Sl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ml)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`;class rv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Xh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vi({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sv extends Pr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,_=null;const v=typeof XRWebGLBinding<"u",m=new rv,f={},M=t.getContextAttributes();let g=null,x=null;const T=[],A=[],w=new qe;let P=null;const y=new jt;y.viewport=new it;const b=new jt;b.viewport=new it;const I=[y,b],U=new _m;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=T[W];return j===void 0&&(j=new io,T[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=T[W];return j===void 0&&(j=new io,T[W]=j),j.getGripSpace()},this.getHand=function(W){let j=T[W];return j===void 0&&(j=new io,T[W]=j),j.getHandSpace()};function L(W){const j=A.indexOf(W.inputSource);if(j===-1)return;const G=T[j];G!==void 0&&(G.update(W.inputSource,W.frame,c||a),G.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",q);for(let W=0;W<T.length;W++){const j=A[W];j!==null&&(A[W]=null,T[W].disconnect(j))}N=null,V=null,m.reset();for(const W in f)delete f[W];e.setRenderTarget(g),p=null,d=null,h=null,r=null,x=null,J.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",F),r.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,ae=null,R=null;M.depth&&(R=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=M.stencil?hs:us,ae=M.stencil?cs:Gi);const O={colorFormat:t.RGBA8,depthFormat:R,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(O),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new xi(d.textureWidth,d.textureHeight,{format:ln,type:Pn,depthTexture:new Wh(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const G={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,G),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new xi(p.framebufferWidth,p.framebufferHeight,{format:ln,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),J.setContext(r),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(W){for(let j=0;j<W.removed.length;j++){const G=W.removed[j],ae=A.indexOf(G);ae>=0&&(A[ae]=null,T[ae].disconnect(G))}for(let j=0;j<W.added.length;j++){const G=W.added[j];let ae=A.indexOf(G);if(ae===-1){for(let O=0;O<T.length;O++)if(O>=A.length){A.push(G),ae=O;break}else if(A[O]===null){A[O]=G,ae=O;break}if(ae===-1)break}const R=T[ae];R&&R.connect(G)}}const H=new z,ne=new z;function te(W,j,G){H.setFromMatrixPosition(j.matrixWorld),ne.setFromMatrixPosition(G.matrixWorld);const ae=H.distanceTo(ne),R=j.projectionMatrix.elements,O=G.projectionMatrix.elements,Z=R[14]/(R[10]-1),E=R[14]/(R[10]+1),ie=(R[9]+1)/R[5],ue=(R[9]-1)/R[5],oe=(R[8]-1)/R[0],re=(O[8]+1)/O[0],Ce=Z*oe,xe=Z*re,Ae=ae/(-oe+re),lt=Ae*-oe;if(j.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(lt),W.translateZ(Ae),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),R[10]===-1)W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const We=Z+Ae,D=E+Ae,S=Ce-lt,Y=xe+(ae-lt),se=ie*E/D*We,B=ue*E/D*We;W.projectionMatrix.makePerspective(S,Y,se,B,We,D),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function le(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let j=W.near,G=W.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(G=m.depthFar)),U.near=b.near=y.near=j,U.far=b.far=y.far=G,(N!==U.near||V!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,V=U.far),U.layers.mask=W.layers.mask|6,y.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;const ae=W.parent,R=U.cameras;le(U,ae);for(let O=0;O<R.length;O++)le(R[O],ae);R.length===2?te(U,y,b):U.projectionMatrix.copy(y.projectionMatrix),Ie(W,U,ae)};function Ie(W,j,G){G===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(G.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Sr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(W){return f[W]};let Ge=null;function Me(W,j){if(u=j.getViewerPose(c||a),_=j,u!==null){const G=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ae=!1;G.length!==U.cameras.length&&(U.cameras.length=0,ae=!0);for(let E=0;E<G.length;E++){const ie=G[E];let ue=null;if(p!==null)ue=p.getViewport(ie);else{const re=h.getViewSubImage(d,ie);ue=re.viewport,E===0&&(e.setRenderTargetTextures(x,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(x))}let oe=I[E];oe===void 0&&(oe=new jt,oe.layers.enable(E),oe.viewport=new it,I[E]=oe),oe.matrix.fromArray(ie.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ie.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ue.x,ue.y,ue.width,ue.height),E===0&&(U.matrix.copy(oe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ae===!0&&U.cameras.push(oe)}const R=r.enabledFeatures;if(R&&R.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const E=h.getDepthInformation(G[0]);E&&E.isValid&&E.texture&&m.init(E,r.renderState)}if(R&&R.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let E=0;E<G.length;E++){const ie=G[E].camera;if(ie){let ue=f[ie];ue||(ue=new Xh,f[ie]=ue);const oe=h.getCameraImage(ie);ue.sourceTexture=oe}}}}for(let G=0;G<T.length;G++){const ae=A[G],R=T[G];ae!==null&&R!==void 0&&R.update(ae,j,c||a)}Ge&&Ge(W,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),_=null}const J=new $h;J.setAnimationLoop(Me),this.setAnimationLoop=function(W){Ge=W},this.dispose=function(){}}}const Ri=new un,av=new $e;function ov(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Nh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,M,g,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),_(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,g):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Yt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Yt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),g=M.envMap,x=M.envMapRotation;g&&(m.envMap.value=g,Ri.copy(x),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),m.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(Ri)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,g){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=g*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Yt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lv(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,g){const x=g.program;i.uniformBlockBinding(M,x)}function c(M,g){let x=r[M.id];x===void 0&&(_(M),x=u(M),r[M.id]=x,M.addEventListener("dispose",m));const T=g.program;i.updateUBOMapping(M,T);const A=e.render.frame;s[M.id]!==A&&(d(M),s[M.id]=A)}function u(M){const g=h();M.__bindingPointIndex=g;const x=n.createBuffer(),T=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,x),x}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const g=r[M.id],x=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let A=0,w=x.length;A<w;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,b=P.length;y<b;y++){const I=P[y];if(p(I,A,y,T)===!0){const U=I.__offset,N=Array.isArray(I.value)?I.value:[I.value];let V=0;for(let L=0;L<N.length;L++){const F=N[L],q=v(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,U+V,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):(F.toArray(I.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,g,x,T){const A=M.value,w=g+"_"+x;if(T[w]===void 0)return typeof A=="number"||typeof A=="boolean"?T[w]=A:T[w]=A.clone(),!0;{const P=T[w];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[w]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function _(M){const g=M.uniforms;let x=0;const T=16;for(let w=0,P=g.length;w<P;w++){const y=Array.isArray(g[w])?g[w]:[g[w]];for(let b=0,I=y.length;b<I;b++){const U=y[b],N=Array.isArray(U.value)?U.value:[U.value];for(let V=0,L=N.length;V<L;V++){const F=N[V],q=v(F),H=x%T,ne=H%q.boundary,te=H+ne;x+=ne,te!==0&&T-te<q.storage&&(x+=T-te),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=q.storage}}}const A=x%T;return A>0&&(x+=T-A),M.__size=x,M.__cache={},this}function v(M){const g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=48,g.storage=48):M.isMatrix4?(g.boundary=64,g.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),g}function m(M){const g=M.target;g.removeEventListener("dispose",m);const x=a.indexOf(g.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function f(){for(const M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class cv{constructor(e={}){const{canvas:t=up(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const M=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Pt;let A=0,w=0,P=null,y=-1,b=null;const I=new it,U=new it;let N=null;const V=new Fe(0);let L=0,F=t.width,q=t.height,H=1,ne=null,te=null;const le=new it(0,0,F,q),Ie=new it(0,0,F,q);let Ge=!1;const Me=new Ql;let J=!1,W=!1;const j=new $e,G=new z,ae=new it,R={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let O=!1;function Z(){return P===null?H:1}let E=i;function ie(C,X){return t.getContext(C,X)}try{const C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hl}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",pe,!1),E===null){const X="webgl2";if(E=ie(X,C),E===null)throw ie(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ue,oe,re,Ce,xe,Ae,lt,We,D,S,Y,se,B,$,me,he,ye,Pe,de,Se,ke,Ue,Te,Ke;function k(){ue=new v_(E),ue.init(),Ue=new tv(E,ue),oe=new d_(E,ue,e,Ue),re=new Qx(E,ue),oe.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),Ce=new b_(E),xe=new zx,Ae=new ev(E,ue,re,xe,oe,Ue,Ce),lt=new p_(x),We=new x_(x),D=new Rm(E),Te=new u_(E,D),S=new M_(E,D,Ce,Te),Y=new T_(E,S,D,Ce),de=new S_(E,oe,Ae),he=new f_(xe),se=new Bx(x,lt,We,ue,oe,Te,he),B=new ov(x,xe),$=new Gx,me=new jx(ue),Pe=new c_(x,lt,We,re,Y,p,l),ye=new Zx(x,Y,oe),Ke=new lv(E,Ce,oe,re),Se=new h_(E,ue,Ce),ke=new y_(E,ue,Ce),Ce.programs=se.programs,x.capabilities=oe,x.extensions=ue,x.properties=xe,x.renderLists=$,x.shadowMap=ye,x.state=re,x.info=Ce}k();const _e=new sv(x,E);this.xr=_e,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const C=ue.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ue.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(F,q,!1))},this.getSize=function(C){return C.set(F,q)},this.setSize=function(C,X,Q=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,q=X,t.width=Math.floor(C*H),t.height=Math.floor(X*H),Q===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(F*H,q*H).floor()},this.setDrawingBufferSize=function(C,X,Q){F=C,q=X,H=Q,t.width=Math.floor(C*Q),t.height=Math.floor(X*Q),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(le)},this.setViewport=function(C,X,Q,ee){C.isVector4?le.set(C.x,C.y,C.z,C.w):le.set(C,X,Q,ee),re.viewport(I.copy(le).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Ie)},this.setScissor=function(C,X,Q,ee){C.isVector4?Ie.set(C.x,C.y,C.z,C.w):Ie.set(C,X,Q,ee),re.scissor(U.copy(Ie).multiplyScalar(H).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(C){re.setScissorTest(Ge=C)},this.setOpaqueSort=function(C){ne=C},this.setTransparentSort=function(C){te=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,Q=!0){let ee=0;if(C){let K=!1;if(P!==null){const ge=P.texture.format;K=ge===jl||ge===Kl||ge===ql}if(K){const ge=P.texture.type,Ee=ge===Pn||ge===Gi||ge===ls||ge===cs||ge===Vl||ge===Wl,Le=Pe.getClearColor(),we=Pe.getClearAlpha(),Be=Le.r,He=Le.g,Ne=Le.b;Ee?(_[0]=Be,_[1]=He,_[2]=Ne,_[3]=we,E.clearBufferuiv(E.COLOR,0,_)):(v[0]=Be,v[1]=He,v[2]=Ne,v[3]=we,E.clearBufferiv(E.COLOR,0,v))}else ee|=E.COLOR_BUFFER_BIT}X&&(ee|=E.DEPTH_BUFFER_BIT),Q&&(ee|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Pe.dispose(),$.dispose(),me.dispose(),xe.dispose(),lt.dispose(),We.dispose(),Y.dispose(),Te.dispose(),Ke.dispose(),se.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Sn),_e.removeEventListener("sessionend",fc),yi.stop()};function ve(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const C=Ce.autoReset,X=ye.enabled,Q=ye.autoUpdate,ee=ye.needsUpdate,K=ye.type;k(),Ce.autoReset=C,ye.enabled=X,ye.autoUpdate=Q,ye.needsUpdate=ee,ye.type=K}function pe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ce(C){const X=C.target;X.removeEventListener("dispose",ce),De(X)}function De(C){Xe(C),xe.remove(C)}function Xe(C){const X=xe.get(C).programs;X!==void 0&&(X.forEach(function(Q){se.releaseProgram(Q)}),C.isShaderMaterial&&se.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,Q,ee,K,ge){X===null&&(X=R);const Ee=K.isMesh&&K.matrixWorld.determinant()<0,Le=hd(C,X,Q,ee,K);re.setMaterial(ee,Ee);let we=Q.index,Be=1;if(ee.wireframe===!0){if(we=S.getWireframeAttribute(Q),we===void 0)return;Be=2}const He=Q.drawRange,Ne=Q.attributes.position;let et=He.start*Be,ct=(He.start+He.count)*Be;ge!==null&&(et=Math.max(et,ge.start*Be),ct=Math.min(ct,(ge.start+ge.count)*Be)),we!==null?(et=Math.max(et,0),ct=Math.min(ct,we.count)):Ne!=null&&(et=Math.max(et,0),ct=Math.min(ct,Ne.count));const St=ct-et;if(St<0||St===1/0)return;Te.setup(K,ee,Le,Q,we);let _t,dt=Se;if(we!==null&&(_t=D.get(we),dt=ke,dt.setIndex(_t)),K.isMesh)ee.wireframe===!0?(re.setLineWidth(ee.wireframeLinewidth*Z()),dt.setMode(E.LINES)):dt.setMode(E.TRIANGLES);else if(K.isLine){let Oe=ee.linewidth;Oe===void 0&&(Oe=1),re.setLineWidth(Oe*Z()),K.isLineSegments?dt.setMode(E.LINES):K.isLineLoop?dt.setMode(E.LINE_LOOP):dt.setMode(E.LINE_STRIP)}else K.isPoints?dt.setMode(E.POINTS):K.isSprite&&dt.setMode(E.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))dt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Oe=K._multiDrawStarts,Mt=K._multiDrawCounts,nt=K._multiDrawCount,$t=we?D.get(we).bytesPerElement:1,Vi=xe.get(ee).currentProgram.getUniforms();for(let Zt=0;Zt<nt;Zt++)Vi.setValue(E,"_gl_DrawID",Zt),dt.render(Oe[Zt]/$t,Mt[Zt])}else if(K.isInstancedMesh)dt.renderInstances(et,St,K.count);else if(Q.isInstancedBufferGeometry){const Oe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Mt=Math.min(Q.instanceCount,Oe);dt.renderInstances(et,St,Mt)}else dt.render(et,St)};function pt(C,X,Q){C.transparent===!0&&C.side===wn&&C.forceSinglePass===!1?(C.side=Yt,C.needsUpdate=!0,Ss(C,X,Q),C.side=Zn,C.needsUpdate=!0,Ss(C,X,Q),C.side=wn):Ss(C,X,Q)}this.compile=function(C,X,Q=null){Q===null&&(Q=C),f=me.get(Q),f.init(X),g.push(f),Q.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),C!==Q&&C.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),f.setupLights();const ee=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const ge=K.material;if(ge)if(Array.isArray(ge))for(let Ee=0;Ee<ge.length;Ee++){const Le=ge[Ee];pt(Le,Q,K),ee.add(Le)}else pt(ge,Q,K),ee.add(ge)}),f=g.pop(),ee},this.compileAsync=function(C,X,Q=null){const ee=this.compile(C,X,Q);return new Promise(K=>{function ge(){if(ee.forEach(function(Ee){xe.get(Ee).currentProgram.isReady()&&ee.delete(Ee)}),ee.size===0){K(C);return}setTimeout(ge,10)}ue.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let rt=null;function Dn(C){rt&&rt(C)}function Sn(){yi.stop()}function fc(){yi.start()}const yi=new $h;yi.setAnimationLoop(Dn),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(C){rt=C,_e.setAnimationLoop(C),C===null?yi.stop():yi.start()},_e.addEventListener("sessionstart",Sn),_e.addEventListener("sessionend",fc),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(X),X=_e.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,X,P),f=me.get(C,g.length),f.init(X),g.push(f),j.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Me.setFromProjectionMatrix(j,Rn,X.reversedDepth),W=this.localClippingEnabled,J=he.init(this.clippingPlanes,W),m=$.get(C,M.length),m.init(),M.push(m),_e.enabled===!0&&_e.isPresenting===!0){const ge=x.xr.getDepthSensingMesh();ge!==null&&La(ge,X,-1/0,x.sortObjects)}La(C,X,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,te),O=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,O&&Pe.addToRenderList(m,C),this.info.render.frame++,J===!0&&he.beginShadows();const Q=f.state.shadowsArray;ye.render(Q,C,X),J===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=m.opaque,K=m.transmissive;if(f.setupLights(),X.isArrayCamera){const ge=X.cameras;if(K.length>0)for(let Ee=0,Le=ge.length;Ee<Le;Ee++){const we=ge[Ee];mc(ee,K,C,we)}O&&Pe.render(C);for(let Ee=0,Le=ge.length;Ee<Le;Ee++){const we=ge[Ee];pc(m,C,we,we.viewport)}}else K.length>0&&mc(ee,K,C,X),O&&Pe.render(C),pc(m,C,X);P!==null&&w===0&&(Ae.updateMultisampleRenderTarget(P),Ae.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(x,C,X),Te.resetDefaultState(),y=-1,b=null,g.pop(),g.length>0?(f=g[g.length-1],J===!0&&he.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function La(C,X,Q,ee){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Me.intersectsSprite(C)){ee&&ae.setFromMatrixPosition(C.matrixWorld).applyMatrix4(j);const Ee=Y.update(C),Le=C.material;Le.visible&&m.push(C,Ee,Le,Q,ae.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Me.intersectsObject(C))){const Ee=Y.update(C),Le=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ae.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ae.copy(Ee.boundingSphere.center)),ae.applyMatrix4(C.matrixWorld).applyMatrix4(j)),Array.isArray(Le)){const we=Ee.groups;for(let Be=0,He=we.length;Be<He;Be++){const Ne=we[Be],et=Le[Ne.materialIndex];et&&et.visible&&m.push(C,Ee,et,Q,ae.z,Ne)}}else Le.visible&&m.push(C,Ee,Le,Q,ae.z,null)}}const ge=C.children;for(let Ee=0,Le=ge.length;Ee<Le;Ee++)La(ge[Ee],X,Q,ee)}function pc(C,X,Q,ee){const K=C.opaque,ge=C.transmissive,Ee=C.transparent;f.setupLightsView(Q),J===!0&&he.setGlobalState(x.clippingPlanes,Q),ee&&re.viewport(I.copy(ee)),K.length>0&&bs(K,X,Q),ge.length>0&&bs(ge,X,Q),Ee.length>0&&bs(Ee,X,Q),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function mc(C,X,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ee.id]===void 0&&(f.state.transmissionRenderTarget[ee.id]=new xi(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?xs:Pn,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const ge=f.state.transmissionRenderTarget[ee.id],Ee=ee.viewport||I;ge.setSize(Ee.z*x.transmissionResolutionScale,Ee.w*x.transmissionResolutionScale);const Le=x.getRenderTarget(),we=x.getActiveCubeFace(),Be=x.getActiveMipmapLevel();x.setRenderTarget(ge),x.getClearColor(V),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),O&&Pe.render(Q);const He=x.toneMapping;x.toneMapping=_i;const Ne=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),f.setupLightsView(ee),J===!0&&he.setGlobalState(x.clippingPlanes,ee),bs(C,Q,ee),Ae.updateMultisampleRenderTarget(ge),Ae.updateRenderTargetMipmap(ge),ue.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ct=0,St=X.length;ct<St;ct++){const _t=X[ct],dt=_t.object,Oe=_t.geometry,Mt=_t.material,nt=_t.group;if(Mt.side===wn&&dt.layers.test(ee.layers)){const $t=Mt.side;Mt.side=Yt,Mt.needsUpdate=!0,gc(dt,Q,ee,Oe,Mt,nt),Mt.side=$t,Mt.needsUpdate=!0,et=!0}}et===!0&&(Ae.updateMultisampleRenderTarget(ge),Ae.updateRenderTargetMipmap(ge))}x.setRenderTarget(Le,we,Be),x.setClearColor(V,L),Ne!==void 0&&(ee.viewport=Ne),x.toneMapping=He}function bs(C,X,Q){const ee=X.isScene===!0?X.overrideMaterial:null;for(let K=0,ge=C.length;K<ge;K++){const Ee=C[K],Le=Ee.object,we=Ee.geometry,Be=Ee.group;let He=Ee.material;He.allowOverride===!0&&ee!==null&&(He=ee),Le.layers.test(Q.layers)&&gc(Le,X,Q,we,He,Be)}}function gc(C,X,Q,ee,K,ge){C.onBeforeRender(x,X,Q,ee,K,ge),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(x,X,Q,ee,C,ge),K.transparent===!0&&K.side===wn&&K.forceSinglePass===!1?(K.side=Yt,K.needsUpdate=!0,x.renderBufferDirect(Q,X,ee,K,C,ge),K.side=Zn,K.needsUpdate=!0,x.renderBufferDirect(Q,X,ee,K,C,ge),K.side=wn):x.renderBufferDirect(Q,X,ee,K,C,ge),C.onAfterRender(x,X,Q,ee,K,ge)}function Ss(C,X,Q){X.isScene!==!0&&(X=R);const ee=xe.get(C),K=f.state.lights,ge=f.state.shadowsArray,Ee=K.state.version,Le=se.getParameters(C,K.state,ge,X,Q),we=se.getProgramCacheKey(Le);let Be=ee.programs;ee.environment=C.isMeshStandardMaterial?X.environment:null,ee.fog=X.fog,ee.envMap=(C.isMeshStandardMaterial?We:lt).get(C.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Be===void 0&&(C.addEventListener("dispose",ce),Be=new Map,ee.programs=Be);let He=Be.get(we);if(He!==void 0){if(ee.currentProgram===He&&ee.lightsStateVersion===Ee)return xc(C,Le),He}else Le.uniforms=se.getUniforms(C),C.onBeforeCompile(Le,x),He=se.acquireProgram(Le,we),Be.set(we,He),ee.uniforms=Le.uniforms;const Ne=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ne.clippingPlanes=he.uniform),xc(C,Le),ee.needsLights=fd(C),ee.lightsStateVersion=Ee,ee.needsLights&&(Ne.ambientLightColor.value=K.state.ambient,Ne.lightProbe.value=K.state.probe,Ne.directionalLights.value=K.state.directional,Ne.directionalLightShadows.value=K.state.directionalShadow,Ne.spotLights.value=K.state.spot,Ne.spotLightShadows.value=K.state.spotShadow,Ne.rectAreaLights.value=K.state.rectArea,Ne.ltc_1.value=K.state.rectAreaLTC1,Ne.ltc_2.value=K.state.rectAreaLTC2,Ne.pointLights.value=K.state.point,Ne.pointLightShadows.value=K.state.pointShadow,Ne.hemisphereLights.value=K.state.hemi,Ne.directionalShadowMap.value=K.state.directionalShadowMap,Ne.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ne.spotShadowMap.value=K.state.spotShadowMap,Ne.spotLightMatrix.value=K.state.spotLightMatrix,Ne.spotLightMap.value=K.state.spotLightMap,Ne.pointShadowMap.value=K.state.pointShadowMap,Ne.pointShadowMatrix.value=K.state.pointShadowMatrix),ee.currentProgram=He,ee.uniformsList=null,He}function _c(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=ra.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function xc(C,X){const Q=xe.get(C);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function hd(C,X,Q,ee,K){X.isScene!==!0&&(X=R),Ae.resetTextureUnits();const ge=X.fog,Ee=ee.isMeshStandardMaterial?X.environment:null,Le=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Xt,we=(ee.isMeshStandardMaterial?We:lt).get(ee.envMap||Ee),Be=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,He=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ne=!!Q.morphAttributes.position,et=!!Q.morphAttributes.normal,ct=!!Q.morphAttributes.color;let St=_i;ee.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(St=x.toneMapping);const _t=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,dt=_t!==void 0?_t.length:0,Oe=xe.get(ee),Mt=f.state.lights;if(J===!0&&(W===!0||C!==b)){const Ht=C===b&&ee.id===y;he.setState(ee,C,Ht)}let nt=!1;ee.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Mt.state.version||Oe.outputColorSpace!==Le||K.isBatchedMesh&&Oe.batching===!1||!K.isBatchedMesh&&Oe.batching===!0||K.isBatchedMesh&&Oe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Oe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Oe.instancing===!1||!K.isInstancedMesh&&Oe.instancing===!0||K.isSkinnedMesh&&Oe.skinning===!1||!K.isSkinnedMesh&&Oe.skinning===!0||K.isInstancedMesh&&Oe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Oe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Oe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Oe.instancingMorph===!1&&K.morphTexture!==null||Oe.envMap!==we||ee.fog===!0&&Oe.fog!==ge||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==he.numPlanes||Oe.numIntersection!==he.numIntersection)||Oe.vertexAlphas!==Be||Oe.vertexTangents!==He||Oe.morphTargets!==Ne||Oe.morphNormals!==et||Oe.morphColors!==ct||Oe.toneMapping!==St||Oe.morphTargetsCount!==dt)&&(nt=!0):(nt=!0,Oe.__version=ee.version);let $t=Oe.currentProgram;nt===!0&&($t=Ss(ee,X,K));let Vi=!1,Zt=!1,Nr=!1;const yt=$t.getUniforms(),nn=Oe.uniforms;if(re.useProgram($t.program)&&(Vi=!0,Zt=!0,Nr=!0),ee.id!==y&&(y=ee.id,Zt=!0),Vi||b!==C){re.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),yt.setValue(E,"projectionMatrix",C.projectionMatrix),yt.setValue(E,"viewMatrix",C.matrixWorldInverse);const Kt=yt.map.cameraPosition;Kt!==void 0&&Kt.setValue(E,G.setFromMatrixPosition(C.matrixWorld)),oe.logarithmicDepthBuffer&&yt.setValue(E,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&yt.setValue(E,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Zt=!0,Nr=!0)}if(K.isSkinnedMesh){yt.setOptional(E,K,"bindMatrix"),yt.setOptional(E,K,"bindMatrixInverse");const Ht=K.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),yt.setValue(E,"boneTexture",Ht.boneTexture,Ae))}K.isBatchedMesh&&(yt.setOptional(E,K,"batchingTexture"),yt.setValue(E,"batchingTexture",K._matricesTexture,Ae),yt.setOptional(E,K,"batchingIdTexture"),yt.setValue(E,"batchingIdTexture",K._indirectTexture,Ae),yt.setOptional(E,K,"batchingColorTexture"),K._colorsTexture!==null&&yt.setValue(E,"batchingColorTexture",K._colorsTexture,Ae));const rn=Q.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&de.update(K,Q,$t),(Zt||Oe.receiveShadow!==K.receiveShadow)&&(Oe.receiveShadow=K.receiveShadow,yt.setValue(E,"receiveShadow",K.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(nn.envMap.value=we,nn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&X.environment!==null&&(nn.envMapIntensity.value=X.environmentIntensity),Zt&&(yt.setValue(E,"toneMappingExposure",x.toneMappingExposure),Oe.needsLights&&dd(nn,Nr),ge&&ee.fog===!0&&B.refreshFogUniforms(nn,ge),B.refreshMaterialUniforms(nn,ee,H,q,f.state.transmissionRenderTarget[C.id]),ra.upload(E,_c(Oe),nn,Ae)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ra.upload(E,_c(Oe),nn,Ae),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&yt.setValue(E,"center",K.center),yt.setValue(E,"modelViewMatrix",K.modelViewMatrix),yt.setValue(E,"normalMatrix",K.normalMatrix),yt.setValue(E,"modelMatrix",K.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Ht=ee.uniformsGroups;for(let Kt=0,Ia=Ht.length;Kt<Ia;Kt++){const bi=Ht[Kt];Ke.update(bi,$t),Ke.bind(bi,$t)}}return $t}function dd(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function fd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,X,Q){const ee=xe.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),xe.get(C.texture).__webglTexture=X,xe.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const Q=xe.get(C);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};const pd=E.createFramebuffer();this.setRenderTarget=function(C,X=0,Q=0){P=C,A=X,w=Q;let ee=!0,K=null,ge=!1,Ee=!1;if(C){const we=xe.get(C);if(we.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(E.FRAMEBUFFER,null),ee=!1;else if(we.__webglFramebuffer===void 0)Ae.setupRenderTarget(C);else if(we.__hasExternalTextures)Ae.rebindTextures(C,xe.get(C.texture).__webglTexture,xe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ne=C.depthTexture;if(we.__boundDepthTexture!==Ne){if(Ne!==null&&xe.has(Ne)&&(C.width!==Ne.image.width||C.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(C)}}const Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ee=!0);const He=xe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(He[X])?K=He[X][Q]:K=He[X],ge=!0):C.samples>0&&Ae.useMultisampledRTT(C)===!1?K=xe.get(C).__webglMultisampledFramebuffer:Array.isArray(He)?K=He[Q]:K=He,I.copy(C.viewport),U.copy(C.scissor),N=C.scissorTest}else I.copy(le).multiplyScalar(H).floor(),U.copy(Ie).multiplyScalar(H).floor(),N=Ge;if(Q!==0&&(K=pd),re.bindFramebuffer(E.FRAMEBUFFER,K)&&ee&&re.drawBuffers(C,K),re.viewport(I),re.scissor(U),re.setScissorTest(N),ge){const we=xe.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+X,we.__webglTexture,Q)}else if(Ee){const we=X;for(let Be=0;Be<C.textures.length;Be++){const He=xe.get(C.textures[Be]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Be,He.__webglTexture,Q,we)}}else if(C!==null&&Q!==0){const we=xe.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,we.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(C,X,Q,ee,K,ge,Ee,Le=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=xe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),we){re.bindFramebuffer(E.FRAMEBUFFER,we);try{const Be=C.textures[Le],He=Be.format,Ne=Be.type;if(!oe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-ee&&Q>=0&&Q<=C.height-K&&(C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Le),E.readPixels(X,Q,ee,K,Ue.convert(He),Ue.convert(Ne),ge))}finally{const Be=P!==null?xe.get(P).__webglFramebuffer:null;re.bindFramebuffer(E.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,X,Q,ee,K,ge,Ee,Le=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=xe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),we)if(X>=0&&X<=C.width-ee&&Q>=0&&Q<=C.height-K){re.bindFramebuffer(E.FRAMEBUFFER,we);const Be=C.textures[Le],He=Be.format,Ne=Be.type;if(!oe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,et),E.bufferData(E.PIXEL_PACK_BUFFER,ge.byteLength,E.STREAM_READ),C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Le),E.readPixels(X,Q,ee,K,Ue.convert(He),Ue.convert(Ne),0);const ct=P!==null?xe.get(P).__webglFramebuffer:null;re.bindFramebuffer(E.FRAMEBUFFER,ct);const St=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await hp(E,St,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,et),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ge),E.deleteBuffer(et),E.deleteSync(St),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,Q=0){const ee=Math.pow(2,-Q),K=Math.floor(C.image.width*ee),ge=Math.floor(C.image.height*ee),Ee=X!==null?X.x:0,Le=X!==null?X.y:0;Ae.setTexture2D(C,0),E.copyTexSubImage2D(E.TEXTURE_2D,Q,0,0,Ee,Le,K,ge),re.unbindTexture()};const md=E.createFramebuffer(),gd=E.createFramebuffer();this.copyTextureToTexture=function(C,X,Q=null,ee=null,K=0,ge=null){ge===null&&(K!==0?(ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=K,K=0):ge=0);let Ee,Le,we,Be,He,Ne,et,ct,St;const _t=C.isCompressedTexture?C.mipmaps[ge]:C.image;if(Q!==null)Ee=Q.max.x-Q.min.x,Le=Q.max.y-Q.min.y,we=Q.isBox3?Q.max.z-Q.min.z:1,Be=Q.min.x,He=Q.min.y,Ne=Q.isBox3?Q.min.z:0;else{const rn=Math.pow(2,-K);Ee=Math.floor(_t.width*rn),Le=Math.floor(_t.height*rn),C.isDataArrayTexture?we=_t.depth:C.isData3DTexture?we=Math.floor(_t.depth*rn):we=1,Be=0,He=0,Ne=0}ee!==null?(et=ee.x,ct=ee.y,St=ee.z):(et=0,ct=0,St=0);const dt=Ue.convert(X.format),Oe=Ue.convert(X.type);let Mt;X.isData3DTexture?(Ae.setTexture3D(X,0),Mt=E.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ae.setTexture2DArray(X,0),Mt=E.TEXTURE_2D_ARRAY):(Ae.setTexture2D(X,0),Mt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,X.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,X.unpackAlignment);const nt=E.getParameter(E.UNPACK_ROW_LENGTH),$t=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Vi=E.getParameter(E.UNPACK_SKIP_PIXELS),Zt=E.getParameter(E.UNPACK_SKIP_ROWS),Nr=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,_t.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,_t.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Be),E.pixelStorei(E.UNPACK_SKIP_ROWS,He),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ne);const yt=C.isDataArrayTexture||C.isData3DTexture,nn=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const rn=xe.get(C),Ht=xe.get(X),Kt=xe.get(rn.__renderTarget),Ia=xe.get(Ht.__renderTarget);re.bindFramebuffer(E.READ_FRAMEBUFFER,Kt.__webglFramebuffer),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ia.__webglFramebuffer);for(let bi=0;bi<we;bi++)yt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,xe.get(C).__webglTexture,K,Ne+bi),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,xe.get(X).__webglTexture,ge,St+bi)),E.blitFramebuffer(Be,He,Ee,Le,et,ct,Ee,Le,E.DEPTH_BUFFER_BIT,E.NEAREST);re.bindFramebuffer(E.READ_FRAMEBUFFER,null),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||xe.has(C)){const rn=xe.get(C),Ht=xe.get(X);re.bindFramebuffer(E.READ_FRAMEBUFFER,md),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,gd);for(let Kt=0;Kt<we;Kt++)yt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,rn.__webglTexture,K,Ne+Kt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,rn.__webglTexture,K),nn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ht.__webglTexture,ge,St+Kt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ht.__webglTexture,ge),K!==0?E.blitFramebuffer(Be,He,Ee,Le,et,ct,Ee,Le,E.COLOR_BUFFER_BIT,E.NEAREST):nn?E.copyTexSubImage3D(Mt,ge,et,ct,St+Kt,Be,He,Ee,Le):E.copyTexSubImage2D(Mt,ge,et,ct,Be,He,Ee,Le);re.bindFramebuffer(E.READ_FRAMEBUFFER,null),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else nn?C.isDataTexture||C.isData3DTexture?E.texSubImage3D(Mt,ge,et,ct,St,Ee,Le,we,dt,Oe,_t.data):X.isCompressedArrayTexture?E.compressedTexSubImage3D(Mt,ge,et,ct,St,Ee,Le,we,dt,_t.data):E.texSubImage3D(Mt,ge,et,ct,St,Ee,Le,we,dt,Oe,_t):C.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ge,et,ct,Ee,Le,dt,Oe,_t.data):C.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ge,et,ct,_t.width,_t.height,dt,_t.data):E.texSubImage2D(E.TEXTURE_2D,ge,et,ct,Ee,Le,dt,Oe,_t);E.pixelStorei(E.UNPACK_ROW_LENGTH,nt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,$t),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Vi),E.pixelStorei(E.UNPACK_SKIP_ROWS,Zt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Nr),ge===0&&X.generateMipmaps&&E.generateMipmap(Mt),re.unbindTexture()},this.initRenderTarget=function(C){xe.get(C).__webglFramebuffer===void 0&&Ae.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ae.setTextureCube(C,0):C.isData3DTexture?Ae.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ae.setTexture2DArray(C,0):Ae.setTexture2D(C,0),re.unbindTexture()},this.resetState=function(){A=0,w=0,P=null,re.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}function uv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new qt;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let _=0;_<p.count;++_)h.push(p.getX(_)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Gu(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const p=[];for(let v=0;v<a[u].length;++v)p.push(a[u][v][d]);const _=Gu(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function Gu(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new It(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let d=0,p=u.count;d<p;d++)for(let _=0;_<t;_++){const v=u.getComponent(d,_);o.setComponent(d+h,_,v)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function hv(n){const e=n.data.array.constructor,t=n.count,i=n.itemSize,r=n.normalized,s=new e(t*i);let a;n.isInstancedInterleavedBufferAttribute?a=new _a(s,i,r,n.meshPerAttribute):a=new It(s,i,r);for(let o=0;o<t;o++)a.setX(o,n.getX(o)),i>=2&&a.setY(o,n.getY(o)),i>=3&&a.setZ(o,n.getZ(o)),i>=4&&a.setW(o,n.getW(o));return a}function Vu(n,e){if(e===Of)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Tl||e===wh){let t=n.getIndex();if(t===null){const a=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,r=[];if(e===Tl)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class dv extends Dr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _v(t)}),this.register(function(t){return new xv(t)}),this.register(function(t){return new Av(t)}),this.register(function(t){return new Rv(t)}),this.register(function(t){return new Cv(t)}),this.register(function(t){return new Mv(t)}),this.register(function(t){return new yv(t)}),this.register(function(t){return new bv(t)}),this.register(function(t){return new Sv(t)}),this.register(function(t){return new gv(t)}),this.register(function(t){return new Tv(t)}),this.register(function(t){return new vv(t)}),this.register(function(t){return new wv(t)}),this.register(function(t){return new Ev(t)}),this.register(function(t){return new pv(t)}),this.register(function(t){return new Pv(t)}),this.register(function(t){return new Lv(t)})}load(e,t,i,r){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Jr.extractUrlBase(e);a=Jr.resolveURL(c,this.path)}else a=Jr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new jh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===td){try{a[Qe.KHR_BINARY_GLTF]=new Iv(e)}catch(h){r&&r(h);return}s=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Xv(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case Qe.KHR_MATERIALS_UNLIT:a[h]=new mv;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[h]=new Dv(s,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[h]=new Uv;break;case Qe.KHR_MESH_QUANTIZATION:a[h]=new Nv;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){const i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}}function fv(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class pv{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let r=t.cache.get(i);if(r)return r;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new Fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Xt);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ma(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new pm(u),c.distance=h;break;case"spot":c=new dm(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Tn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class mv{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Cn}extendParams(e,t,i){const r=[];e.color=new Fe(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Xt),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Pt))}return Promise.all(r)}}class gv{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class _v{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(o,o)}return Promise.all(s)}}class xv{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class vv{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class Mv{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Xt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Pt)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class yv{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class bv{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(o[0],o[1],o[2],Xt),Promise.all(s)}}class Sv{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Tv{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(o[0],o[1],o[2],Xt),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Pt)),Promise.all(s)}}class Ev{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class wv{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class Av{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class Rv{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class Cv{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class Pv{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,r.mode,r.filter),p})})}else return null}}class Lv{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const c of r.primitives)if(c.mode!==an.TRIANGLES&&c.mode!==an.TRIANGLE_STRIP&&c.mode!==an.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(const _ of h){const v=new $e,m=new z,f=new Mi,M=new z(1,1,1),g=new Hh(_.geometry,_.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,x),l.SCALE&&M.fromBufferAttribute(l.SCALE,x),g.setMatrixAt(x,v.compose(m,f,M));for(const x in l)if(x==="_COLOR_0"){const T=l[x];g.instanceColor=new _a(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&_.geometry.setAttribute(x,l[x]);xt.prototype.copy.call(g,_),this.parser.assignFinalMaterial(g),p.push(g)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const td="glTF",Wr=12,Wu={JSON:1313821514,BIN:5130562};class Iv{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Wr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==td)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Wr,s=new DataView(e,Wr);let a=0;for(;a<r;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===Wu.JSON){const c=new Uint8Array(e,Wr+a,o);this.content=i.decode(c)}else if(l===Wu.BIN){const c=Wr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Dv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=Rl[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Rl[u]||u.toLowerCase();if(a[u]!==void 0){const d=i.accessors[e.attributes[u]],p=mr[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(p){for(const _ in p.attributes){const v=p.attributes[_],m=l[_];m!==void 0&&(v.normalized=m)}h(p)},o,c,Xt,d)})})}}class Uv{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Nv{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}}class nd extends Ms{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(i-t)/u,d=h*h,p=d*h,_=e*c,v=_-c,m=-2*p+3*d,f=p-d,M=1-m,g=f-d+h;for(let x=0;x!==o;x++){const T=a[v+x+o],A=a[v+x+l]*u,w=a[_+x+o],P=a[_+x]*u;s[x]=M*T+g*A+m*w+f*P}return s}}const Fv=new Mi;class Ov extends nd{interpolate_(e,t,i,r){const s=super.interpolate_(e,t,i,r);return Fv.fromArray(s).normalize().toArray(s),s}}const an={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xu={9728:Wt,9729:tn,9984:xh,9985:Qs,9986:Kr,9987:Kn},qu={33071:di,33648:pa,10497:br},xo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},kv={CUBICSPLINE:void 0,LINEAR:fs,STEP:ds},vo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bv(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ac({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),n.DefaultMaterial}function Ci(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Tn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zv(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(i){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(d)}if(r){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(d)}if(s){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Hv(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gv(n){let e;const t=n.extensions&&n.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Mo(t.attributes):e=n.indices+":"+Mo(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Mo(n.targets[i]);return e}function Mo(n){let e="";const t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Cl(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vv(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Wv=new $e;class Xv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&a<98?this.textureLoader=new um(this.options.manager):this.textureLoader=new gm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return Ci(s,o,r),Tn(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const r=i.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())s(u,o.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=e(t[i]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,a){i.load(Jr.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){const t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const a=xo[r.type],o=mr[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new It(c,a,l))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=xo[r.type],c=mr[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,_=r.normalized===!0;let v,m;if(p&&p!==h){const f=Math.floor(d/p),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count;let g=t.cache.get(M);g||(v=new c(o,f*p,r.count*p/u),g=new Op(v,p/u),t.cache.add(M,g)),m=new Zl(g,l,d%p/u,_)}else o===null?v=new c(r.count*l):v=new c(o,d,r.count*l),m=new It(v,l,_);if(r.sparse!==void 0){const f=xo.SCALAR,M=mr[r.sparse.indices.componentType],g=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,T=new M(a[1],g,r.sparse.count*f),A=new c(a[2],x,r.sparse.count*l);o!==null&&(m=new It(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,P=T.length;w<P;w++){const y=T[w];if(m.setX(y,A[w*l]),l>=2&&m.setY(y,A[w*l+1]),l>=3&&m.setZ(y,A[w*l+2]),l>=4&&m.setW(y,A[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(s.samplers||{})[a.sampler]||{};return u.magFilter=Xu[d.magFilter]||tn,u.minFilter=Xu[d.minFilter]||Kn,u.wrapS=qu[d.wrapS]||br,u.wrapT=qu[d.wrapT]||br,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Wt&&u.minFilter!==tn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=r.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const d=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(v){const m=new Lt(v);m.needsUpdate=!0,d(m)}),t.load(Jr.resolveURL(h,s.path),_,void 0,p)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Tn(h,a),h.userData.mimeType=a.mimeType||Vv(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){const s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[Qe.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Vh,cn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Gh,cn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||s||a){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ac}loadMaterial(e){const t=this,i=this.json,r=this.extensions,s=i.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){const h=r[Qe.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{const h=s.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Xt),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Pt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=wn);const u=s.alphaMode||vo.OPAQUE;if(u===vo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===vo.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Cn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new qe(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==Cn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Cn){const h=s.emissiveFactor;o.emissive=new Fe().setRGB(h[0],h[1],h[2],Xt)}return s.emissiveTexture!==void 0&&a!==Cn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Pt)),Promise.all(c).then(function(){const h=new a(o);return s.name&&(h.name=s.name),Tn(h,s),t.associations.set(h,{materials:e}),s.extensions&&Ci(r,h,s),h})}createUniqueName(e){const t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,r=this.primitiveCache;function s(o){return i[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ku(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=Gv(c),h=r[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Ku(new qt,c,t),r[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,r=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?Bv(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,_=u.length;p<_;p++){const v=u[p],m=a[p];let f;const M=c[p];if(m.mode===an.TRIANGLES||m.mode===an.TRIANGLE_STRIP||m.mode===an.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new Bp(v,M):new wt(v,M),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===an.TRIANGLE_STRIP?f.geometry=Vu(f.geometry,wh):m.mode===an.TRIANGLE_FAN&&(f.geometry=Vu(f.geometry,Tl));else if(m.mode===an.LINES)f=new Xp(v,M);else if(m.mode===an.LINE_STRIP)f=new ec(v,M);else if(m.mode===an.LINE_LOOP)f=new qp(v,M);else if(m.mode===an.POINTS)f=new Kp(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Hv(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),Tn(f,s),m.extensions&&Ci(r,f,m),t.assignFinalMaterial(f),h.push(f)}for(let p=0,_=h.length;p<_;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return s.extensions&&Ci(r,h[0],s),h[0];const d=new jn;s.extensions&&Ci(r,d,s),t.associations.set(d,{meshes:e});for(let p=0,_=h.length;p<_;p++)d.add(h[p]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new jt(Rh.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new ys(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Tn(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new $e;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Jl(o,l)})}loadAnimation(e){const t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){const p=r.channels[h],_=r.samplers[p.sampler],v=p.target,m=v.node,f=r.parameters!==void 0?r.parameters[_.input]:_.input,M=r.parameters!==void 0?r.parameters[_.output]:_.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",M)),c.push(_),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],p=h[1],_=h[2],v=h[3],m=h[4],f=[];for(let g=0,x=d.length;g<x;g++){const T=d[g],A=p[g],w=_[g],P=v[g],y=m[g];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const b=i._createAnimationTracks(T,A,w,P,y);if(b)for(let I=0;I<b.length;I++)f.push(b[I])}const M=new im(s,void 0,f);return Tn(M,r),M})}createNodeMesh(e){const t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){const a=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){const t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Wv)});for(let p=0,_=h.length;p<_;p++)u.add(h[p]);return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new Bh:c.length>1?u=new jn:c.length===1?u=c[0]:u=new xt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),Tn(u,s),s.extensions&&Ci(i,u,s),s.matrix!==void 0){const h=new $e;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],r=this,s=new jn;i.name&&(s.name=r.createUniqueName(i.name)),Tn(s,i),i.extensions&&Ci(t,s,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);const c=u=>{const h=new Map;for(const[d,p]of r.associations)(d instanceof cn||d instanceof Lt)&&h.set(d,p);return u.traverse(d=>{const p=r.associations.get(d);p!=null&&h.set(d,p)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){const a=[],o=e.name?e.name:e.uuid,l=[];ai[s.path]===ai.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(ai[s.path]){case ai.weights:c=Er;break;case ai.rotation:c=wr;break;case ai.translation:case ai.scale:c=Ar;break;default:i.itemSize===1?c=Er:c=Ar;break}const u=r.interpolation!==void 0?kv[r.interpolation]:fs,h=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){const _=new c(l[d]+"."+ai[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Cl(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const r=this instanceof wr?Ov:nd;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function qv(n,e,t){const i=e.attributes,r=new Qn;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),o.normalized){const u=Cl(mr[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new z,l=new z;for(let c=0,u=s.length;c<u;c++){const h=s[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],p=d.min,_=d.max;if(p!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),d.normalized){const v=Cl(mr[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;const a=new Ln;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=a}function Ku(n,e,t){const i=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(const a in i){const o=Rl[a]||a.toLowerCase();o in n.attributes||r.push(s(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(a)}return tt.workingColorSpace!==Xt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Tn(n,e),qv(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?zv(n,e.targets,t):n})}const hc={blossom:{grass:"#77aa68",light:"#b0d67e",shade:"#45856a",path:"#e4bb84",water:"#2a8799",pine:"#174f40",wood:"#c56081",bank:"#f2ce94",flowers:[16748725,16774615,13215727]},savanna:{grass:"#cfa862",light:"#f7ce80",shade:"#a4734a",path:"#e7c593",water:"#137d95",pine:"#565837",wood:"#894821",bank:"#ffe1a0",flowers:[16738860,16767826,16775615]},summer:{grass:"#91b756",light:"#c5cd69",shade:"#57934e",path:"#d2a56b",water:"#318d9a",pine:"#064f41",wood:"#44732c",bank:"#ebcc94",flowers:[16765513,16768693,10848970]},autumn:{grass:"#c39e4c",light:"#debe61",shade:"#748345",path:"#edc789",water:"#378490",pine:"#494829",wood:"#b24916",bank:"#f3ce93",flowers:[15106340,16772010,10883876]},winter:{grass:"#cee2e8",light:"#f9f4e9",shade:"#89aeca",path:"#a7b4b6",water:"#568ea7",pine:"#2c4f65",wood:"#7293a9",bank:"#ebefef",flowers:[15990015,8165822,8950488]}};function Pa(n){return()=>(n=n*16807%2147483647)/2147483647}const Kv=(n,e,t)=>Math.max(e,Math.min(t,n));function id(n){const e=[...n.roads];for(const[i,r]of n.plots.entries()){const s=n.keeps[i];for(const a of r)e.push([[a.x,a.z],[s.x,s.z]])}const t=[];for(const i of e)for(let r=1;r<i.length;r++){const[s,a]=i[r-1],o=i[r][0]-s,l=i[r][1]-a;t.push({x:s,z:a,dx:o,dz:l,den:1/(o*o+l*l)})}return(i,r)=>{let s=100;for(const a of t){const o=i-a.x,l=r-a.z,c=Kv((o*a.dx+l*a.dz)*a.den,0,1),u=(o-c*a.dx)**2+(l-c*a.dz)**2;u<s&&(s=u)}return Math.sqrt(s)}}function lr(n,e,t){const i=Math.min(n.width/2-Math.abs(e),n.depth/2-Math.abs(t));if(!n.bridges.length)return i;const r=Math.abs(e-(ts(n,t,3.2)?0:ya(t)))-3.1;return Math.min(i,r)}function rd(n,e=12){const{width:t,depth:i}=n,r=t/2,s=i/2,a=t*i/4160,o=hc[n.theme],l=Pa(n.seed),c=document.createElement("canvas"),u=c.width=t*e,h=c.height=i*e,d=c.getContext("2d");d.translate(u/2,h/2),d.scale(e,e),d.fillStyle=o.grass,d.fillRect(-r,-s,t,i);function p(m,f,M,g,x){const T=d.createRadialGradient(m,f,0,m,f,M);T.addColorStop(0,g),T.addColorStop(1,g+"00"),d.globalAlpha=x,d.fillStyle=T,d.fillRect(m-M,f-M,M*2,M*2)}for(let m=0;m<450*a;m++)p(l()*t-r,l()*i-s,.5+l()*6,l()<.45?o.shade:o.light,.28+l()*.45);for(const m of n.obstacles)p(m.x,m.z,m.r*1.75,o.pine,.76);const _=id(n);function v(m,f){d.lineJoin=d.lineCap="round",d.beginPath();for(let M=0;M<m.length;M++){const[g,x]=m[M];if(!M)d.moveTo(g,x);else{const[T,A]=m[M-1],w=g-T,P=x-A;d.bezierCurveTo(T+w*.35+.26,A+P*.35-.25,g-w*.35-.26,x-P*.35+.25,g,x)}}for(const[M,g]of[[1.75,.12],[1.44,.18],[1.21,.24],[1,.52],[.83,.36]])d.lineWidth=M*f,d.globalAlpha=g,d.strokeStyle=o.path,d.stroke()}n.roads.forEach(m=>v(m,2.15)),n.plots.forEach((m,f)=>{const M=n.keeps[f];for(const g of m)v([[g.x,g.z],[M.x,M.z]],1.24)});for(const m of[...n.keeps,...n.towers,...n.plots.flat(),...n.fortresses]){const f=n.keeps.includes(m)||n.fortresses.includes(m)?4.3:2.7;p(m.x,m.z,f*1.35,o.path,.97),p(m.x,m.z,f,"#765233",.6)}for(let m=0;m<19e3*Math.sqrt(a);m++){const f=l()*t-r,M=l()*i-s,g=_(f,M);d.fillStyle=g<1.4?l()<.5?"#fff0cd":"#844d32":l()<.5?o.light:o.shade,d.globalAlpha=.08+l()*.18,d.beginPath(),d.ellipse(f,M,.05+l()*.23,.04+l()*.08,l()*2,0,6.29),d.fill()}d.globalAlpha=1;for(let m=0;m<h;m++){const f=m/e-s;for(let M=0;M<u;M++){const g=M/e-r,x=lr(n,g,f)+Math.sin(g*3+f*2)*.05+l()*.05;x<.28&&(d.fillStyle=x<-.46?o.water:x<-.25?"#77bbc1":o.bank,d.fillRect(g,f,1.2/e,1.2/e))}}return c}function jv(n,e,t){const{width:i,depth:r}=e,s=i/2,a=r/2,o=i*r/4160,l=Pa(e.seed+179),c={},u=hc[e.theme],h=e.theme==="winter",d=e.theme==="autumn",p=e.theme==="blossom",_=e.theme==="savanna",v=rd(e,Math.min(20,Math.floor(2048/i))),m=new hu(v);m.colorSpace=Pt,m.anisotropy=4;const f=[-s,-s+.52],M=[-a,-a+.52];if(e.bridges.length){for(let G=-21;G<=21;G++)f.push(G*.22);for(let G=-3*a+2;G<=3*a-2;G++)M.push(G/3)}f.push(s-.52,s),M.push(a-.52,a);const g=new fi(i,r,f.length-1,M.length-1).rotateX(-Math.PI/2),x=g.attributes.position,T=g.attributes.uv;for(let G=0;G<x.count;G++){const ae=f[G%f.length],R=M[Math.floor(G/f.length)],O=lr(e,ae,R),Z=Math.min(0,O-.18)*.8;x.setXYZ(G,ae,Math.max(-.9,Z)-.03,R),T.setXY(G,ae/i+.5,.5-R/r)}g.computeVertexNormals();const A=new wt(g,new du({map:m}));A.receiveShadow=!0,n.add(A);const w={value:0},P=new jp({color:u.water,shininess:10,specular:3361369});P.onBeforeCompile=G=>{G.uniforms.seconds=w,G.uniforms.ford={value:e.bridges.length?1:0},G.uniforms.shore={value:new qe(s,a)},G.vertexShader=`varying vec2 groundCoord;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundCoord=position.xz;`),G.fragmentShader=`varying vec2 groundCoord; uniform float seconds,ford; uniform vec2 shore;
`+G.fragmentShader.replace("#include <color_fragment>",`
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
  `)};const y=new wt(new fi(480,260).rotateX(-Math.PI/2),P);y.position.y=-.31,y.receiveShadow=!0,n.add(y);const b=id(e),I=[],U=[],N=[],V=[],L=[];function F(G,ae,R,O,Z=l()*6.28,E=0,ie=16777215,ue=O){(c[G]??=[]).push([ae,E,R,O,ue,O,Z,ie]),["pine","oak","rock","cottage","ruin"].includes(G)&&(I.push({key:G,x:ae,z:R,size:O}),L.push([ae,.003,R,O*1.45,1,O*1.45,Z,16777215]))}for(const G of e.obstacles){const ae=G.family==="trees",R=Math.round(G.r*G.r*(ae?1.07:.94)),O=ae&&Math.abs(G.x)>s*.65&&G.z>a*.5&&G.x<0&&G.z<a-3&&G.x>-s+3;if(O){F("cottage",G.x,G.z,1.2,.45),F("cart",G.x+2,G.z+.5,1,-.8);for(let Z=-1;Z<=1;Z++)F("fence",G.x+Z*1.7,G.z-2.2,.8,0)}for(let Z=0;Z<R;Z++){const E=Z*2.399,ie=Math.sqrt(Z/R)*G.r*.94,ue=G.x+Math.cos(E)*ie,oe=G.z+Math.sin(E)*ie;if(lr(e,ue,oe)<.45||O&&ie<3.2)continue;let re="rock",Ce=.75+l()*.76;if(ae){const Ae=l();re=Ae<.09?"stump":Ae<.2?"shrub":Ae<(h?.94:d||p||_?.4:.66)?"pine":"oak",Ce*=.62+.37*(1-ie/G.r)+l()*.25}else Z===0?re=h?"crystal":"ruin":Ce*=.63;const xe=re==="oak"&&p?[16750552,16763102,16773855][Z%3]:re==="oak"&&_?[16759400,16552523,16766570][Z%3]:re==="oak"&&d?[16738097,16749358,16760650][Z%3]:re==="pine"&&h?12050167:16777215;F(re,ue,oe,Ce,void 0,0,xe)}for(let Z=0;Z<G.r*2;Z++){const E=l()*6.28,ie=G.r*(.8+l()*.26),ue=G.x+ie*Math.cos(E),oe=G.z+ie*Math.sin(E);lr(e,ue,oe)>.25&&F(l()<.5?"rock":"shrub",ue,oe,.24+l()*.52)}}for(const G of e.bridges)F("bridge",0,G,1,0);for(let G=0;G<580*Math.sqrt(o);G++){const ae=l()<.5?-1:1;let R=ae*(s-.5+l()*.95),O=l()*r-a;if(G%2&&(R=l()*i-s,O=ae*(a-.45+l()*.84)),e.bridges.length&&G%3===0){if(ts(e,O,3.5))continue;R=ya(O)+ae*(2.95+l()*.68)}const Z=.19+l()*.53;F(G%4===0?"reeds":"rock",R,O,Z,void 0,-.29,16777215,Z*.82)}for(let G=0;G<4500*o;G++){const ae=l()*i-s,R=l()*r-a;if(lr(e,ae,R)<.4)continue;if(b(ae,R)<1.4){l()<.14&&F("rock",ae,R,.055+l()*.14,void 0,-.035,16772297,.07);continue}const O=l()<.106,Z=u.flowers[G%3];for(let E=0;E<4;E++){const ie=ae+l()*.5,ue=R+l()*.5,oe=.08+l()*.17;U.push([ie,.016,ue,oe,oe*1.35,oe,l()*6.28,h?9482171:d||_?10055725:G%2?6522932:8758840]),O&&V.push([ie,oe*.59,ue,.082,.07,.082,l()*4,Z])}}for(let G=0;G<2400;G++){const ae=(l()-.5)*(i+40),R=(l()-.5)*(r+26);lr(e,ae,R)>-.48||N.push([ae,-.295,R,.14+l()*1.2,1,.024+l()*.04,0,13303039])}const q=new xt,H=new Fe;function ne(G,ae,R=!0){const O=new Hh(G.geometry,G.material,ae.length);return ae.forEach(([Z,E,ie,ue,oe,re,Ce,xe],Ae)=>{q.position.set(Z,E,ie),q.rotation.y=Ce,q.scale.set(ue,oe,re),q.updateMatrix(),O.setMatrixAt(Ae,q.matrix),O.setColorAt(Ae,H.set(xe))}),O.castShadow=R,O.receiveShadow=R,n.add(O),O}function te(G,ae,R=!0){if((G.geometry.index?.count??G.geometry.attributes.position.count)/3*ae.length<11e3)return ne(G,ae,R);const Z=new Map;for(const E of ae){const ie=Math.floor((E[0]+s)/20)+16*Math.floor((E[2]+a)/17.34);Z.has(ie)||Z.set(ie,[]),Z.get(ie).push(E)}for(const E of Z.values())ne(G,E,R)}for(const[G,ae]of Object.entries(c)){let R=t.getObjectByName(G);if((G==="pine"||G==="oak")&&(h||d||p&&G==="oak"||_)){const O=R.geometry.clone(),Z=O.getAttribute("color");for(let E=0;E<Z.count;E++){const ie=Z.getX(E),ue=Z.getZ(E),oe=Z.getY(E);if(oe<ie*.88)continue;const re=.55+oe*.75;p?Z.setXYZ(E,re,re*.86,re*.95):h?Z.setXYZ(E,re*.65,re*.85,re):G==="oak"?Z.setXYZ(E,re,.58*re,.22*re):Z.setXYZ(E,ie*1.8,oe*.87,ue*.52)}R=new wt(O,R.material)}te(R,ae)}const le=new du;te(new wt(new nc(.36,1.35,3),le),U,!1),te(new wt(new rc(1,0),le),V,!1);const Ie=ne(new wt(new fi(1,1).rotateX(-Math.PI/2),new Cn({transparent:!0,opacity:.46,depthWrite:!1})),N,!1),Ge=document.createElement("canvas");Ge.width=Ge.height=64;const Me=Ge.getContext("2d"),J=Me.createRadialGradient(32,32,0,32,32,32);J.addColorStop(0,"#15211dc4"),J.addColorStop(1,"#15211d00"),Me.fillStyle=J,Me.fillRect(0,0,64,64);const W=new Cn({map:new hu(Ge),transparent:!0,depthWrite:!1}),j=new fi(2,2).rotateX(-Math.PI/2);return ne(new wt(j,W),L,!1),{atlas:v,scenery:I,shadowMat:W,plane:j,animate(G){w.value=G,Ie.position.x=.13*Math.sin(G*1.7),Ie.material.opacity=.37+Math.sin(G*1.9)*.1}}}function Yv(n,e,t,i){const r=new Map(n.children.map(P=>[P.name,P])),s=new Map;for(const P of r.values()){const y=P.geometry.attributes._slot;y&&(s.set(P.geometry,Uint8Array.from({length:y.count},(I,U)=>y.getX(U))),P.geometry.deleteAttribute("_slot"));const b=P.geometry.attributes._motion;b?.isInterleavedBufferAttribute&&P.geometry.setAttribute("_motion",hv(b))}const a=new Map,o=new Map,l=(P,y,b)=>y+(y!=="neutral"&&At(P)?"Roman":"")+b,c=(P,y,b,I)=>"Kit"+(At(P)?"Roman":"Vale")+y+b+I;function u(P,y,b){return l(P,y,b)+(Ze[b].speed?ns(P):"")}for(const P of["vale","rome"]){for(const y of["blue","red"])for(const b of[...t.troops,...t.structures]){const I=l({civ:P},y,b);if(!r.get(I)?.geometry.attributes.color)throw Error("Missing faction asset "+I)}for(const y of t.troops)for(const b of mi)for(const I of[1,2]){const U=c({civ:P},y,b,I),N=r.get(U)?.geometry;if(!N)throw Error("Missing equipment "+U);N.attributes._motion||N.setAttribute("_motion",new Ap(new Uint8Array(N.attributes.position.count),1))}}function h(P,y){const b=s.get(P);if(!b)return P;const I=[0,...mi.map(V=>gt(y,V))],U=P.index.array.filter(V=>!I[b[V]]),N=new qt;for(const[V,L]of Object.entries(P.attributes))N.setAttribute(V,L);return N.setIndex(new It(U,1)),N}function d(P,y,b){const I=u(P,y,b),U=r.get(l(P,y,b)).clone();if(!Ze[b].speed||ns(P)==="0000")return U;if(!a.has(I)){const N=[h(U.geometry,P)];for(const ne of mi){const te=gt(P,ne);te&&N.push(r.get(c(P,b,ne,te)).geometry)}const V=uv(N);if(!V)throw Error("Incompatible equipment on "+I);let L=0;const F=new Fe(y==="red"?14756403:1599195),q=new Fe(y==="red"?7543090:1257843),H=V.attributes.color;for(const ne of N){const te=s.get(ne);if(te){for(let le=0;le<te.length;le++)if(te[le]>=5){const Ie=te[le]===5?F:q;H.setXYZ(L+le,Ie.r,Ie.g,Ie.b)}}L+=ne.attributes.position.count}V.computeBoundingSphere(),a.set(I,V)}return U.geometry=a.get(I),U}function p(){for(const P of a.values())P.dispose();a.clear(),o.clear()}const _=new kh,v=new ys(-1,1,1,-1,.1,65),m=new Ma(16770501,2.24),f=new Ma(12970751,1.8);m.position.set(-4,7,5),f.position.set(2,4,-4),_.add(m,f,new Yh(15660543,15652526,1.75));const M=new Map;function g(P,y,b,I=0,U=!1){const N=P.width;if(!M.has(N)){const Me=new xi(N,N,{colorSpace:Pt,samples:4});M.set(N,{buffer:Me,bytes:new Uint8Array(N*N*4)})}const{buffer:V,bytes:L}=M.get(N),F=d(y,"blue",b);if(b==="Mill"&&!At(y)){const Me=r.get("rotor").clone();Me.position.set(0,2.13,1.16),Me.rotation.z=.45,F.add(Me)}const q=Ze[b].speed>0,H=b==="Knight";let ne=b==="Plot"?.22:i[b]*.42,te=b==="Plot"?2.5:i[b]*.56;if(q){const Me=gt(y,"Helm")||gt(y,"Drill");ne=U?H?1.58:1.14:H?1.41:1.04,te=U?(H?1.16:.93)+(Me?.19:0):H?1.75:1.4}F.rotation.y=I,_.add(F),v.position.set(0,ne+(q?2.35:5.5),10),v.lookAt(0,ne,0),Object.assign(v,{left:-te,right:te,top:te,bottom:-te}),v.updateProjectionMatrix();const le=e.getRenderTarget();e.setRenderTarget(V),e.render(_,v),e.readRenderTargetPixels(V,0,0,N,N,L),e.setRenderTarget(le),_.remove(F);const Ie=P.getContext("2d"),Ge=Ie.createImageData(N,N);for(let Me=0;Me<N;Me++)Ge.data.set(L.subarray(Me*N*4,(Me+1)*N*4),(N-1-Me)*N*4);Ie.putImageData(Ge,0,0)}function x(P,y){const b=u(P,"blue",y);if(!o.has(b)){const I=document.createElement("canvas");I.width=I.height=128,g(I,P,y,.32,!0),o.set(b,I.toDataURL("image/png"))}return o.get(b)}let T="",A={};function w(P){const y=u(P,"blue","Guard");return y!==T&&(A=Object.fromEntries([...t.troops,...t.structures].map(b=>[b,x(P,b)])),T=y),A}return{key:u,piece:d,clear:p,paint:g,portrait:x,portraits:w}}const oi={library:"./models.glb",troops:["Guard","Ranger","Knight","Cleric"],structures:["Keep","Tower","Fortress","Plot","Barracks","Mill","Bastion"],upgradable:["Keep","Mill","Barracks","Bastion"],scenery:["pine","oak","rock","rotor","cottage","cart","fence","ruin","crystal","shrub","stump","reeds","bridge"]},sd={Keep:7.35,Tower:5.15,Fortress:6.7,Plot:.6,Barracks:3.85,Mill:3.85,Bastion:4.85,Guard:1.9,Ranger:1.9,Knight:2.56,Cleric:2.1};function ad(n){return n.kind==="Barracks"&&n.rank?4.15:n.kind==="Bastion"&&n.rank===2?5.5:n.kind==="Mill"&&n.rank===2?4.15:sd[n.kind]}const Oi=.762,Pl=Math.sqrt(1-Oi*Oi),$v=Pl,Zv=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n));function ju(n,e){const t=n.material=n.material.clone(),i={walk:{value:0},strike:{value:0},wind:{value:0},hip:{value:e==="Knight"?.75:.4}};n.geometry.attributes._motion&&(t.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=`attribute float _motion; uniform float walk, strike, wind, hip;
`+r.vertexShader.replace("#include <begin_vertex>",`
    vec3 transformed=position;
    if(_motion>3.5){
      transformed.z+=.102*sin(wind*3.8+position.x*3.2)*clamp(position.x,0.,1.);
    }else if(_motion>.5){
      float theta=_motion<2.5?(_motion<1.5?walk:-walk):strike;
      vec2 pivot=_motion<2.5?vec2(hip,0.):vec2(.92,.02);
      float c=cos(theta),s=sin(theta);
      transformed.yz=mat2(c,s,-s,c)*(transformed.yz-pivot)+pivot;
    }`)},t.customProgramCacheKey=()=>"ironbound-rig-v1"),n.userData.pose=i}async function Jv(n){const e=new cv({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=gh;const t=new dv,i=document.getElementById("model-library"),s=(i?await t.parseAsync(Uint8Array.from(atob(i.textContent),J=>J.charCodeAt(0)).buffer,""):await t.loadAsync(oi.library)).scene,a=["neutralTower","neutralFortress",...["neutral","blue","red"].map(J=>J+"Beacon"),...["blue","red","blueRoman","redRoman"].flatMap(J=>oi.upgradable.flatMap(W=>[1,2].map(j=>J+W+"Rank"+j))),...oi.scenery,...["blue","red"].flatMap(J=>[...oi.troops,...oi.structures].map(W=>J+W))];for(const J of a)if(!s.getObjectByName(J)?.geometry.attributes.color)throw Error("Missing asset "+J);const o=Yv(s,e,oi,sd);e.setClearColor(0,0);const l=new kh,c=new ys(-1,1,1,-1,.1,215),u=new Ma(16772295,2.05),h=new Yh(15332351,12827297,1.63);u.position.set(-39,60,21),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-49,right:49,top:50,bottom:-50,near:.1,far:160}),u.shadow.mapSize.set(2048,2048),u.shadow.normalBias=.028,u.shadow.bias=-14e-5,u.shadow.radius=2,l.add(u,h);const d={x:-21,z:3,span:26},p=new Map,_=[];let v,m,f,M="high",g=0;const x=()=>Math.min(58,Math.max(innerHeight<=550?24:26.5,36*innerHeight/innerWidth)),T=()=>ft[f]??ft.vale;let A=innerWidth/innerHeight;function w(){const J=innerWidth/innerHeight,W=T(),j=W.keeps[0],G=W.width>80;Object.assign(d,{x:j.x+(G?2.6:J<.85?5.5:5.9),z:j.z-(G?1.65:J<.85?4:3.35),span:x()+(G?3:0)}),y()}function P(){const J=innerWidth/innerHeight,W=J<1!=A<1,j=T().keeps[0],G=d.x<j.x+13&&Math.abs(d.z-j.z+3.35)<6;W&&G?w():W&&(d.span=zt(d.span*A/J,21,x())),A=J,e.setPixelRatio(Math.min(devicePixelRatio,M==="high"?1.65:1)),e.setSize(innerWidth,innerHeight,!1),y()}function y(){const J=d.span/2,W=J*innerWidth/innerHeight,j=T(),G=Math.max(0,j.width/2+3-W),ae=Math.max(0,j.depth/2+5-J/Oi);d.x=zt(d.x,-G,G),d.z=zt(d.z,-ae,ae),Object.assign(c,{left:-W,right:W,top:J,bottom:-J}),c.position.set(d.x,100*Oi,d.z+100*Pl),c.lookAt(d.x,0,d.z),c.updateProjectionMatrix()}function b(J){M=J,e.shadowMap.enabled=J!=="low",P()}window.addEventListener("resize",P),P();function I(J,W,j=0){const G=innerHeight/d.span;return[innerWidth/2+(J-d.x)*G,innerHeight/2+((W-d.z)*Oi-j*Pl)*G]}function U(J,W){const j=innerHeight/d.span;return[d.x+(J-innerWidth/2)/j,d.z+(W-innerHeight/2)/j/Oi]}function N(J,W=innerWidth/2,j=innerHeight/2){const[G,ae]=U(W,j);d.span=zt(d.span*J,12,Math.max(45,T().depth*.86,Math.min(64,innerHeight/innerWidth*37)));const[R,O]=U(W,j);d.x+=G-R,d.z+=ae-O,y()}const V=new Set(s.children.map(J=>J.geometry)),L=new Set(s.children.map(J=>J.material));function F(J){const W=p.get(J);W&&(l.remove(W),W.children[0].material.dispose(),W.userData.wing?.material.dispose(),W.userData.beacon?.material.dispose(),p.delete(J))}function q(J,W){if(!Ze[J.kind].speed)return;const j=p.get(J.id);if(!j)return;p.delete(J.id);const[G,,ae]=j.children;ae.visible=!1,G.userData.pose.walk.value=0,G.userData.pose.strike.value=0,_.push({root:j,start:W,side:J.id%2?1:-1,y:j.position.y})}function H(J){for(let W=_.length-1;W>=0;W--){const{root:j,start:G,side:ae,y:R}=_[W],O=Math.min(1,(J-G)/.88),[Z,E]=j.children;if(O>=1){l.remove(j),Z.material.dispose(),_.splice(W,1);continue}const ie=Math.min(1,O*2.05);Z.rotation.z=ae*ie*ie*1.47,Z.position.y=.28*ie-Math.max(0,O-.54)*2,Z.position.z=-.28*ie,Z.material.emissive.setRGB(.22*(1-ie),.075*(1-ie),0),E.scale.setScalar(.85*(1-O)),j.position.y=R}}function ne(J){H(1/0);for(const G of p.keys())F(G);if(o.clear(),g=0,f===J)return;if(m){const G=new Set,ae=new Set;m.traverse(R=>{R.geometry&&!V.has(R.geometry)&&G.add(R.geometry),R.material&&!L.has(R.material)&&ae.add(R.material),R.isInstancedMesh&&R.dispose()});for(const R of G)R.dispose();for(const R of ae)R.map?.dispose(),R.dispose();l.remove(m)}f=J;const W=ft[J],j=W.width/80;u.position.set(-39,60,21).multiplyScalar(j),Object.assign(u.shadow.camera,{left:-49*j,right:49*j,top:50*j,bottom:-50*j,far:160*j}),u.shadow.camera.updateProjectionMatrix(),u.color.set(J==="frost"?16774109:J==="ford"?16768690:16772548),h.color.set(J==="frost"?14937087:15136255),h.intensity=J==="frost"?1.45:1.62,l.background=new Fe(4556947),m=new jn,l.add(m),v=jv(m,W,s)}const te=new sc(.91,1,56).rotateX(-Math.PI/2),le=new Cn({color:9892863,transparent:!0,opacity:.94,depthWrite:!1});function Ie(J,W,j){const G=new jn,ae=o.piece(j,J.team,J.kind);if(ae.castShadow=ae.receiveShadow=!0,ju(ae,J.kind),J.kind==="Mill"&&!At(j)){const O=s.getObjectByName("rotor").clone();O.position.set(0,2.13,1.16),O.castShadow=O.receiveShadow=!0,ae.add(O)}if(J.rank&&oi.upgradable.includes(J.kind)){const O=s.getObjectByName(W).clone();O.castShadow=O.receiveShadow=!0,ju(O,J.kind),G.userData.wing=O,ae.add(O)}if(J.kind==="Fortress"){const O=s.getObjectByName(J.team+"Beacon").clone();O.material=O.material.clone(),O.material.emissive.set(J.team==="blue"?2403583:J.team==="red"?16734513:6668230),O.position.set(0,4.42,-.163),G.userData.beacon=O,ae.add(O)}const R=new wt(v.plane,v.shadowMat);if(R.scale.setScalar(J.kind==="Keep"||J.kind==="Fortress"?4.6:Ze[J.kind].speed?J.kind==="Knight"?1.19:.85:2.25),G.add(ae,R),Ze[J.kind].speed){const O=new wt(te,le);O.scale.setScalar(J.kind==="Knight"?.86:.68),O.position.y=.024,G.add(O)}return G.name=W,G.userData.yaw=J.angle||0,p.set(J.id,G),l.add(G),G}function Ge(J,W,j=!1,G=[],ae=0){y();const R=J.time+ae,O=zt(R-g,0,.09);g=R,H(R);const Z=new Set;for(const E of[...J.sites,...J.units]){if(!ae&&!Mn(J,"blue",E))continue;const ie=Jn(J,E.team),ue=o.key(ie,E.team,E.kind)+(E.rank&&oi.upgradable.includes(E.kind)?"Rank"+E.rank:"");Z.add(E.id);let oe=p.get(E.id);if(oe?.name!==ue){const S=oe?.userData;F(E.id),oe=Ie(E,ue,ie),S&&Ze[E.kind].speed&&Object.assign(oe.userData,S)}const[re,Ce]=oe.children,xe=re.userData.pose,Ae=!!Ze[E.kind].speed,lt=Math.abs(E.x)<4.05&&ft[f].bridges.some(S=>Math.abs(S-E.z)<2.82);oe.position.set(E.x,lt?.061:0,E.z),Ce.position.y=.01;const We=oe.userData;if(xe.wind.value=j?0:R+E.id,Ae){oe.children[2].visible=G.includes(E.id);const S=E.kind==="Knight",Y=S?14:11,se=j?Number(E.moving):Rh.damp(We.stride??0,Number(E.moving),16,O);We.stride=se;const B=se*Math.sin(R*Y+E.id*1.43),$=!j&&!E.target&&!E.windup?(1-se)*Math.sin(R*1.78+E.id*2.73):0,me=E.windup?1-E.windup.left/E.windup.duration:0,he=zt(1-(Ze[E.kind].cooldown-E.cooldown)*5,0,1),ye=me?Math.sin(me*Math.PI*.93):0;We.yaw+=Zv(We.yaw,E.angle)*Math.min(1,O*18),oe.rotation.y=We.yaw+$*.046,xe.walk.value=B*.54,xe.strike.value=(ye*-.68+he*1.14)*(E.kind==="Guard"?1:.36)+$*.056,re.rotation.x=B*.039-ye*.13+he*.21,re.rotation.z=B*.046+$*.012,re.position.y=Math.abs(B)*.066+(j?0:.012*Math.sin(R*2.7+E.id)),re.position.z=he*.22-ye*.08}else if(oe.rotation.y=(E.team==="red"?-1:1)*(E.kind==="Keep"?.43:E.kind==="Plot"?0:.21),re.scale.y=E.left?.12+.88*(1-E.left/E.total):1,E.kind==="Mill"&&!At(ie)&&(re.children[0].rotation.z=j?.25:R*.73),We.beacon){const S=j?0:Math.sin(R*2.21+E.id);We.beacon.position.y=4.42+.093*S,We.beacon.rotation.y=j?.43:.71*R,We.beacon.material.emissiveIntensity=.67+S*.19}const D=Math.max(0,1-(R-(We.hitAt??-1))/.18);if(re.material.emissive.setRGB(.88*D,.22*D,.1*D),W===E.id&&re.material.emissive.addScalar(.075),We.wing&&(We.wing.userData.pose.wind.value=xe.wind.value,We.wing.material.emissive.copy(re.material.emissive)),E.kind==="Keep"&&!E.hp){const S=j?1:Math.min(1,ae/1.1);re.position.y=-4.5*S*S,re.rotation.z=.19*S,re.rotation.x=.08*S,re.position.x=Math.sin(ae*43)*.05}}for(const E of p.keys())Z.has(E)||F(E);j||v.animate(R),e.render(l,c)}function Me(J,W){const j=p.get(J);j&&(j.userData.hitAt=W)}return{cam:d,screen:I,ground:U,home:w,zoom:N,setup:ne,render:Ge,adjust:y,hit:Me,fall:q,setQuality:b,wardrobe:o,renderer:e,get terrain(){return v},get tilt(){return Oi}}}const qn=4,Qr=Math.max(...Object.values(ft).map(n=>n.width))+40,es=Math.max(...Object.values(ft).map(n=>n.depth))+44,od="rgba(5,16,36,.63)";let Pi,yo,Yu,bo=-1;function $u(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function Qv(n){if(!Pi){Pi=$u(Qr*qn,es*qn),yo=$u(160,160);const t=yo.getContext("2d"),i=t.createRadialGradient(80,80,0,80,80,80);i.addColorStop(0,"#000"),i.addColorStop(.83,"#000"),i.addColorStop(1,"#0000"),t.fillStyle=i,t.fillRect(0,0,160,160)}if(Yu===n&&n.time>=bo&&n.time-bo<.05)return Pi;const e=Pi.getContext("2d");e.globalCompositeOperation="copy",e.fillStyle=od,e.fillRect(0,0,Pi.width,Pi.height),e.globalCompositeOperation="destination-out";for(const t of[...n.sites,...n.units]){if(t.team!=="blue")continue;const i=dh(t)*qn*1.08;i&&e.drawImage(yo,(t.x+Qr/2)*qn-i,(t.z+es/2)*qn-i,2*i,2*i)}return Yu=n,bo=n.time,Pi}function ld(n,e,t){const i=Qv(e);if(!t){const l=ft[e.map];n.drawImage(i,(Qr-l.width)/2*qn,(es-l.depth)/2*qn,l.width*qn,l.depth*qn,0,0,n.canvas.width,n.canvas.height);return}const[r,s]=t(-Qr/2,-es/2),[a,o]=t(Qr/2,es/2);n.drawImage(i,r,s,a-r,o-s),n.fillStyle=od,r>0&&n.fillRect(0,0,r,innerHeight),a<innerWidth&&n.fillRect(a,0,innerWidth-a,innerHeight),s>0&&n.fillRect(r,0,a-r,s),o<innerHeight&&n.fillRect(r,o,a-r,innerHeight-o)}const fe=n=>document.querySelector(n),Ot=n=>[...document.querySelectorAll(n)],Yr=n=>[Math.floor(n/60),Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":"),Vn=n=>n.units.filter(e=>e.team==="blue"),gr={blue:"#70caff",red:"#ff6d56",neutral:"#ffdda0"},en={get(n,e){try{return JSON.parse(localStorage.getItem("ironbound.3."+n))??e}catch{return e}},put(n,e){try{return localStorage.setItem("ironbound.3."+n,JSON.stringify(e)),!0}catch{return!1}},remove(n){try{localStorage.removeItem("ironbound.3."+n)}catch{}}},eM={Guard:"Protects marksmen and healers within 3 metres, reducing each hit by 3.",Ranger:"Every third shot at the same troop deals 7 extra damage. Keep behind protectors.",Knight:"After riding 4 metres, the next hit on a troop deals 12 extra damage. Charge fades when idle.",Cleric:"Heals wounded allies within 6 metres and never attacks. Select healers and right-click an ally to follow.",Mill:"Adds 2 gold per second once built.",Barracks:"Unlocks knights and clerics. New recruits train 30% faster.",Bastion:"Automatically attacks enemies within 10 metres.",Plot:"Build a mill, barracks or bastion here.",Fortress:"Capture for 4 gold per second and a defensive garrison.",Tower:"Stand within the circle to capture. Each tower adds 2 gold per second.",Keep:"Defends the realm and produces 2 gold per second."},tM={Guard:"Within 3 metres, protects marksmen and healers for 3 per hit. Paired legionaries block 2 extra ranged damage.",Barracks:"Unlocks equites and augurs. New recruits train 30% faster.",Plot:"Build a granary, castrum or fort here.",Keep:"The Forum defends your city and produces 2 gold per second."},gs=(n,e)=>At(n)&&tM[e]||eM[e],sa=["Mill","Barracks","Bastion"],ki=["Guard","Ranger","Knight","Cleric"],So=["easy","normal","hard"],Zs=n=>n[0].toUpperCase()+n.slice(1);function mt(n,e=!1,t=3400){const i=document.createElement("div"),r=fe("#alerts");if(r.lastElementChild?.textContent!==n){for(e&&(i.className="warn"),i.textContent=n,r.append(i);r.childElementCount>3;)r.firstChild.remove();setTimeout(()=>i.remove(),t)}}const To=new Map;function nM(n){if(To.has(n))return To.get(n);const e=rd(n,6),t=e.getContext("2d"),i=Pa(n.seed);t.setTransform(6,0,0,6,e.width/2,e.height/2);for(const r of n.obstacles){t.fillStyle=hc[n.theme].pine+"ad";for(let s=0;s<r.r*r.r*3;s++){const a=i()*6.28,o=Math.sqrt(i())*r.r;t.beginPath(),t.arc(r.x+o*Math.cos(a),r.z+o*Math.sin(a),.36+i()*.63,0,6.29),t.fill()}}for(const r of n.bridges)t.fillStyle="#965f36",t.fillRect(-4,r-2.5,8,5),t.fillStyle="#d6a967",t.fillRect(-4,r-2.15,8,4.3);return t.fillStyle="#17202d40",t.fillRect(-n.width/2,-n.depth/2,n.width,n.depth),To.set(n,e),e}function Ll(n,e,t,i,r,s=null){const a=n.getContext("2d"),o=n.width/e.width,l=n.height/e.depth,c=f=>n.width/2+f*o,u=f=>n.height/2+f*l;a.drawImage(nM(e),0,0,n.width,n.height),t?.fog&&ld(a,t);const h=t?t.sites:[...e.keeps.map((f,M)=>({...f,kind:"Keep",team:M?"red":"blue"})),...e.towers.map(f=>({...f,kind:"Tower",team:"neutral"})),...e.fortresses.map(f=>({...f,kind:"Fortress",team:"neutral"}))];for(const f of h){if(f.kind==="Plot"||t&&!Mn(t,"blue",f))continue;const M=f.kind==="Keep",g=f.kind==="Tower",x=f.kind==="Fortress",T=M||x?15:g?11:7;if(a.save(),a.translate(c(f.x),u(f.z)),g&&a.rotate(Math.PI/4),a.fillStyle=gr[f.team],a.strokeStyle="#141c2a",a.lineWidth=3,a.fillRect(-T,-T,2*T,2*T),a.strokeRect(-T,-T,2*T,2*T),x){a.fillStyle="#182538",a.fillRect(-10,-9,20,6),a.fillRect(-8,-4,16,13);for(const A of[-6,2])a.fillRect(A,-9,4,3);a.fillStyle=gr[f.team],a.fillRect(-3,3,6,8);for(const A of[-6,2])a.fillRect(A,-9,4,3)}M&&(a.fillStyle="#172c40",a.beginPath(),a.moveTo(-10,-7),a.lineTo(-5,-2),a.lineTo(0,-9),a.lineTo(5,-2),a.lineTo(10,-7),a.lineTo(7,7),a.lineTo(-7,7),a.fill()),a.restore()}if(!t)return;const d=t.units.find(f=>r.includes(f.id)&&(f.orders?.length||f.captureId)),p=s?s.route??t.route:d?[d,...d.orders??[]]:t.route;if(p?.length){const f=s||d||t.sites[0];a.save(),a.lineWidth=4,a.strokeStyle=a.fillStyle=d?"#ffeba9":"#98f0ff",a.shadowColor="#081221",a.shadowBlur=4;let M=f;for(const g of p){const x=g.waypoint||g.goal||g;Number.isFinite(x.x+x.z)&&(a.beginPath(),a.moveTo(c(M.x),u(M.z)),a.lineTo(c(x.x),u(x.z)),a.stroke(),a.beginPath(),a.arc(c(x.x),u(x.z),6,0,Math.PI*2),a.fill(),M=x)}a.restore()}if(t.rally&&!s?.route){const f=c(t.rally.x),M=u(t.rally.z);a.fillStyle="#baf4ff",a.strokeStyle="#16365c",a.lineWidth=2,a.beginPath(),a.moveTo(f,M),a.lineTo(f,M-26),a.lineTo(f+19,M-19),a.lineTo(f,M-10),a.closePath(),a.fill(),a.stroke()}const _=t.sites[0];_.hp<_.maxHp&&t.units.some(f=>f.team==="red"&&Math.hypot(f.x-_.x,f.z-_.z)<11)&&(a.strokeStyle="#ffe3a0",a.lineWidth=4,a.beginPath(),a.arc(c(_.x),u(_.z),27+5*Math.sin(t.time*5),0,2*Math.PI),a.stroke());for(const f of t.units){if(!Mn(t,"blue",f))continue;const M=c(f.x),g=u(f.z);a.fillStyle=gr[f.team],a.lineWidth=1.8,a.strokeStyle=r.includes(f.id)?"#fffed9":"#10243b",a.beginPath(),a.arc(M,g,5,0,Math.PI*2),a.fill(),a.stroke()}const[v,m]=i.ground(0,0);a.lineWidth=3,a.strokeStyle="#fff8d9",a.strokeRect(c(v),u(m),(i.cam.x-v)*2*o,(i.cam.z-m)*2*l)}const cd={Drill:"blade",Shield:"hold",Armor:"armor",Helm:"helm",Repair:"home"},iM={route:"M7 19H17a4 4 0 0 0 0-8H8a3 3 0 0 1 0-6H19m-4-3 4 3-4 3M7 19a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0",staff:"M12 2a5 5 0 1 0 .01 10A5 5 0 0 0 12 2M12 5v4M10 7h4M12 12v10M9 15h6",blade:"M7 14 17 4l5-2-2 5-10 10M4 12l8 8M3 21l5-5M2 19l3 3M13 11l5-5",armor:"M3 5l5-3q1 6 8 0l5 3q-4 4-1 8l-2 8-6-2-6 2-2-8Q7 9 3 5ZM5 11l7 3 7-3M12 14v5",helm:"M4 13v-2a8 8 0 0 1 16 0v2l-3 8-3-2v-5l4-2M4 13l3 8 3-2v-5l-4-2M3 11h18M12 3v13",army:"M12 3a3 3 0 1 0 .01 6A3 3 0 0 0 12 3M5 21v-4a7 6 0 0 1 14 0v4ZM4 7a2 2 0 1 0 .01 4A2 2 0 0 0 4 7M5 14q-4 0-4 5h4M20 7a2 2 0 1 0 .01 4A2 2 0 0 0 20 7M19 14q4 0 4 5h-4",tower:"M5 3v5l2 3-1 9H4v2h16v-2h-2l-1-9 2-3V3h-3v3h-3V3h-2v3H8V3ZM12 14v3M7 10h10",move:"M3 12h17m-6-6 6 6-6 6M4 5l5 7-5 7",hold:"M12 2Q9 5 3 5v7q0 6 9 10 9-4 9-10V5q-6 0-9-3ZM12 6v12",heal:"M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z",flag:"M5 22V3c6-4 8 5 15 1v10c-6 4-9-5-15-1",pause:"M7 5h2v14H7ZM15 5h2v14h-2Z",home:"M2 11 12 3l10 8-3-1v11h-5v-7h-4v7H5V10Z",book:"M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15M5 9l4 1M15 10l4-1M5 13l4 1M15 14l4-1",cog:"M10 2h4l1 3 2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-4 2-2v-2L2 9l2-4 3 1 2-1ZM12 8a4 4 0 1 0 .01 8A4 4 0 0 0 12 8",close:"M5 5 19 19M19 5 5 19",lock:"M5 10h14v11H5ZM8 10V6a4 4 0 1 1 8 0v4M12 14v3",play:"M6 3 21 12 6 21Z",back:"M21 12H3L11 4M3 12l8 8",check:"M3 12l6 6L21 5"},_s=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+iM[n]+'"/></svg>';function rM(){document.querySelectorAll("[data-icon]").forEach(n=>n.innerHTML=_s(n.dataset.icon))}let ht,Rr,zi,Il,Eo=0,wo=0,_r;const Ao={};function dc(n){_r=n,ht&&(Rr.gain.setTargetAtTime(_r.effects/100,ht.currentTime,.04),zi.gain.setTargetAtTime(_r.music/100,ht.currentTime,.15))}function ud(){if(window.AudioContext){if(!ht){ht=new AudioContext,Rr=ht.createGain(),zi=ht.createGain();const n=ht.createDynamicsCompressor();n.connect(ht.destination),Rr.connect(n),zi.connect(n),dc(_r),Il=ht.createBuffer(1,Math.round(ht.sampleRate*.5),ht.sampleRate);const e=Il.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}ht.state==="suspended"&&ht.resume().catch(()=>{})}}function vt(n,e,t,i="triangle",r=0,s=0,a=Rr,o=.009){const l=ht.currentTime+r,c=ht.createOscillator(),u=ht.createGain();c.type=i,c.frequency.setValueAtTime(n,l),s&&c.frequency.exponentialRampToValueAtTime(s,l+t),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(e,l+o),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(u).connect(a),c.start(l),c.stop(l+t+.01)}function ar(n,e,t){const i=ht.currentTime,r=ht.createBufferSource(),s=ht.createBiquadFilter(),a=ht.createGain();r.buffer=Il,s.type="bandpass",s.frequency.value=n,s.Q.value=1.25,a.gain.setValueAtTime(t,i),a.gain.exponentialRampToValueAtTime(.001,i+e),r.connect(s).connect(a).connect(Rr),r.start(),r.stop(i+e)}function Et(n){if(!ht||!_r.effects||ht.state!=="running")return;const e=ht.currentTime;if(!(Ao[n]!=null&&e-Ao[n]<(n==="hit"?.075:.095)))switch(Ao[n]=e,n){case"select":vt(350,.055,.09),vt(525,.035,.11,"sine",.045);break;case"order":ar(840,.13,.16),vt(190,.14,.16,"triangle",0,105);break;case"error":vt(164,.1,.28,"triangle",0,92);break;case"forge":ar(2480,.12,.14),vt(214,.12,.13,"sine",0,89);for(const t of[659,1330,1977])vt(t,.052,.43,"sine");vt(988,.063,.52,"sine",.095);break;case"blessing":vt(622,.052,.32,"sine"),vt(932,.032,.36,"sine",.055);break;case"impact":ar(810,.2,.25),vt(134,.15,.17,"sine",0,46);break;case"buy":vt(784,.075,.23),vt(1175,.07,.3,"sine",.07);break;case"spawn":case"build":vt(293,.11,.42),vt(440,.12,.52,"triangle",.13);break;case"hit":ar(1750,.16,.25),vt(124,.14,.11,"sine",0,50),vt(1730,.024,.22,"sine");break;case"death":ar(330,.32,.32),vt(108,.17,.34,"triangle",0,39);break;case"shot":ar(3100,.21,.12),vt(758,.023,.21,"sine",0,302);break;case"raid":for(const t of[110,165,220])vt(t,.063,1.9,"triangle",0,t*.94,Rr,.09);break;case"cast":case"capture":case"victory":case"defeat":{({victory:[293,440,587,740,880,1175],defeat:[293,277,220,164,147],capture:[392,494,587],cast:[659,784,988,1175]})[n].forEach((i,r)=>vt(i,.095,1.4,"triangle",r*.143));break}}}function sM(n){if(!ht||ht.state!=="running"||!_r.music||document.hidden||wo>ht.currentTime+.06)return;const e=Eo%8,t=Math.floor(Eo/8)%8,i=[146.83,130.81,98,110,146.83,174.61,130.81,110][t],r=[0,3,4,7].includes(t),s=r?1.1892:1.2599,a=[1,1.498,2,s*2,1.498,2,2.996,2];if(!e)for(const o of[.5,1,1.498,s])vt(i*o,.073,5.9,"sine",0,0,zi,.82);(e%2===0||n)&&vt(i*a[e],.085,1.85,"triangle",0,0,zi,.026),[0,3,6].includes(e)&&t%2&&vt(i*[2.996,2*s,2][e/3],.069,2.3,"sine",0,0,zi,.21),n&&e%4===0&&vt(97,.093,.5,"sine",0,46,zi),wo=Math.max(ht.currentTime,wo)+(n?.42:.55),Eo++}const Ro=["Base","I","II"];function aM(n,e,t,i,r,s,a){const o=r?n.game:null,l=n.view.wardrobe,c={civ:o?.civ??s?.civ??i,upgrades:{...o?.upgrades??s?.upgrades}};let u=o?.units.find(M=>M.team==="blue"&&n.ids.includes(M.id))?.kind??"Guard",h=.38;const d=(M,g)=>'<button data-nation="'+M+'">'+g+"</button>";e("armory",`
    <div class="armoryHead"><h2 id="heading">Armory</h2>
    ${o?'<div class="purse">'+Ui[o.civ].name+' · <i class="coin"></i><span id="purse"></span></div>':'<div class="options">'+Object.entries(Ui).map(([M,g])=>d(M,g.name)).join("")+"</div>"}</div>
    <div class="unitTabs">${ki.map(M=>'<button data-role="'+M+'"></button>').join("")}</div>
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
        ${mi.map(M=>`<div class="item" id="item${M}">
          ${_s(cd[M])}
          <div><strong>${An[M].title}</strong> <em></em><small></small></div>
          <div class="rankChoice">${Ro.map((g,x)=>'<button aria-label="'+An[M].title+" "+g+'" data-piece="'+M+'" data-rank="'+x+'">'+g+"</button>").join("")}</div>
          ${o?'<button class="purchase" data-buy="'+M+'"></button>':""}
        </div>`).join("")}
      </div>
    </div>
    <div class="armoryNote"><span id="armoryHelp"></span>
    <div class="armoryActions">
    ${o?"":'<button id="trySquad" class="primary">Try squad</button>'}
    <button id="leaveArmory" class="${o?"primary":"action"}">${o?"Return to battle":"Done"}</button></div></div>`);const p=fe("#mannequin"),_=()=>l.paint(p,c,u,h),v=(M,g)=>{M.classList.toggle("active",g),M.setAttribute("aria-pressed",String(g))};function m(){_();const M=o&&ns(o)!==ns(c);fe("#gearStatus").textContent=!o||M?"Preview":"Equipped",fe("#armoryHelp").textContent=o?M?"Preview only. Buy the next rank to equip it on all troops this battle.":"Battle paused. Purchases equip your whole army. "+gs(c,u):gs(c,u),o&&(fe("#purse").textContent=Math.floor(o.gold)+" gold"),p.setAttribute("aria-label",bt(c,u)+" equipment preview");for(const T of Ot("[data-nation]"))v(T,T.dataset.nation===c.civ);for(const T of Ot("[data-role]")){const A=T.dataset.role;v(T,A===u),T.dataset.civ!==c.civ&&(T.dataset.civ=c.civ,T.innerHTML='<img alt="" src="'+l.portrait({civ:c.civ},A)+'"><span>'+bt(c,A)+"<small>"+hi[A]+"</small></span>")}for(const T of Ot("[data-piece]")){const A=T.dataset.piece,w=Number(T.dataset.rank);v(T,w===gt(c,A)),T.classList.toggle("owned",!!o&&w===gt(o,A))}const g=xr(c,u),x=xr(o??{civ:c.civ},u);fe(".attributes").innerHTML=[["hp","Health"],g.heal?["heal","Healing"]:["damage","Attack"],["armor","Armor"],["rangedBlock","Ranged block"]].map(([T,A])=>"<div>"+A+'<b class="'+(g[T]===x[T]?"":g[T]>x[T]?"gain":"loss")+'">'+g[T]+"</b></div>").join("");for(const T of mi){const A=fe("#item"+T),w=An[T],P=gt(c,T),y=Rd(c,u,T);A.querySelector("em").textContent=y[P-1]??"Standard";const b=u==="Cleric"&&T==="Drill";if(T==="Drill"){A.querySelector("svg").outerHTML=_s(b?"staff":"blade");for(const I of A.querySelectorAll("[data-rank]"))I.setAttribute("aria-label",(b?"Staves":w.title)+" "+Ro[I.dataset.rank])}if(A.querySelector("strong").textContent=b?"Staves":w.title,A.querySelector("small").textContent=(b?"+4 healing":w.effect)+" per rank",o){const I=A.querySelector(".purchase"),U=is(o,T);I.disabled=!U||o.gold<U,I.title=U?y[gt(o,T)]+" · "+w.description:"Fully upgraded",I.innerHTML=U?"<span>Buy "+Ro[gt(o,T)+1]+'</span><span><i class="coin"></i>'+U+"</span>":"Max"}}}for(const M of Ot("[data-nation]"))M.onclick=()=>{c.civ=M.dataset.nation,m()};for(const M of Ot("[data-role]"))M.onclick=()=>{u=M.dataset.role,m()};for(const M of Ot("[data-piece]"))M.onclick=()=>{c.upgrades[M.dataset.piece]=Number(M.dataset.rank),Et("select"),m()};for(const M of Ot("[data-buy]"))M.onclick=()=>{const g=M.dataset.buy;ca(o,g)||(c.upgrades={...o.upgrades},Et("forge"),n.redraw(),n.save(),m())};fe("#baseSet").onclick=()=>{c.upgrades={...o?.upgrades},m()},fe("#maxSet").onclick=()=>{c.upgrades=Object.fromEntries(mi.map(M=>[M,2])),m()},o||(fe("#trySquad").onclick=()=>a(c)),fe("#leaveArmory").onclick=t,fe("#turnLeft").onclick=()=>{h-=Math.PI/4,_()},fe("#turnRight").onclick=()=>{h+=Math.PI/4,_()};let f;p.onpointerdown=M=>{p.setPointerCapture(M.pointerId),f=M.clientX},p.onpointermove=M=>{p.hasPointerCapture(M.pointerId)&&(h+=(M.clientX-f)*.018,f=M.clientX,_())},m()}const oM={easy:"The opponent attacks less often, fields fewer troops and skips mass healing.",normal:"Balanced raids and scouting. Both commanders play by the same economy.",hard:"Earlier assaults and faster reactions. Expect aggressive tower contests."},Li=fe("#dialog"),Zu=fe("#content"),pn=(n,e)=>'<div class="eyebrow">'+n+'</div><h2 id="heading">'+e+"</h2>",Tt=(n,e,t=!1)=>'<button id="'+n+'" class="'+(t?"primary":"action")+'">'+e+"</button>",zn=(...n)=>'<div class="actions">'+n.join("")+"</div>",Ju=(n,e)=>'<div class="options">'+e.map(([t,i])=>"<button data-"+n+'="'+t+'">'+i+"</button>").join("")+"</div>";function Xr(n,e){Ot("[data-"+n+"]").forEach(t=>{const i=t.dataset[n]===e;t.classList.toggle("active",i),t.setAttribute("aria-pressed",i)})}function st(n,e){fe("#"+n).onclick=e}function lM(n){let e="",t="",i="vale",r=en.get("civilization","vale")==="rome"?"rome":"vale",s="vale",a=!1,o="normal",l="basics",c=null;const u=()=>{const L=en.get("battle",null);return L?.game?.units&&Object.hasOwn(ft,L.game.map)&&So.includes(L.game.difficulty)&&!L.game.result?L:null};function h(){const L=u();fe("#continue").hidden=!L,fe("#campaign").classList.toggle("primary",!L),L&&(fe("#continue small").textContent=(L.game.chapter?"Chapter "+L.game.chapter:ft[L.game.map].name)+"  ·  "+Ui[L.game.civ??"vale"].short+" · "+Zs(L.game.difficulty)+"  ·  "+Yr(L.game.time))}function d(){Li.open&&Li.close(),e=""}function p(){d(),n.phase="title",n.resetInput(),h(),fe("#title").hidden=!1,fe("#hud").hidden=!0,fe("#fx").hidden=!0}function _(){d(),n.phase="playing",n.resetInput(),n.resetClock()}function v(){if(!(e==="result"||e==="lost")){if(e==="pause"||e==="armory"&&t==="battle")return _();if(e==="replace")return c?P(c):y();if(e==="again"||t==="pause"&&e!=="setup")return U();d()}}function m(L,F,q=!1){e=L,Li.dataset.page=L,Zu.innerHTML=F,fe("#back").hidden=q,fe("#tip").hidden=!0,Li.open||Li.showModal(),Li.scrollTop=0,Zu.querySelector(".primary")?.focus({preventScroll:!0})}function f(L){d(),L&&(r=L.game.civ??"vale",s=L.game.ai.civ??"vale",a=!!L.game.fog),en.put("civilization",r),n.start(i,o,L,c,r,c?"vale":s,a)}function M(){if(!u())return f();m("replace",pn("New battle","Replace saved battle?")+"<p>You have a battle in progress. Starting a new one replaces that save. Completed chapters and medals are kept.</p>"+zn(Tt("replace","Start new battle",!0),Tt("cancel","Go back"))),st("replace",()=>f()),st("cancel",v)}function g(L){d(),n.start("vale","normal",null,null,L.civ,L.civ==="rome"?"vale":"rome",!1,L)}function x(L){p(),T({civ:L.civ,upgrades:L.upgrades})}function T(L=null){const F=n.phase==="playing";t=F?"battle":"title",F&&(n.phase="paused",n.resetInput(),n.save()),aM(n,m,v,r,F,L,g)}function A(){return'<div class="allegiance"><h3>Your army</h3>'+Object.entries(Ui).map(([L,F])=>'<button data-civ="'+L+'"><img alt="" src="'+n.view.wardrobe.portrait({civ:L},"Guard")+'"><span>'+F.name+"</span></button>").join("")+'<span id="specialty"></span></div>'}function w(L){const F=()=>{Xr("civ",r),fe("#specialty").textContent=Ui[r].specialty,L?.()};for(const q of Ot("[data-civ]"))q.onclick=()=>{r=q.dataset.civ,F(),Et("select")};F()}function P(L){t="title";const F=en.get("campaign",{}),q=Gn.find(te=>!F[te.id])?.id??3;c=L??q;const H=Gn.map(te=>{const le=F[te.id],Ie=le?.bonus?"★  Medal earned":le?"✓  Completed":te.id>q?"Locked":"Available";return'<button data-chapter="'+te.id+'" '+(te.id>q?"disabled":"")+'><canvas width="480" height="312"></canvas><b>'+te.name+"</b><small>"+Ie+"</small></button>"}).join("");m("campaign",pn("Campaign","War for the Vale")+'<div class="maps">'+H+'</div><div id="brief"></div>'+A()+Tt("begin","Begin chapter",!0));function ne(te){c=te;const le=Gn[te-1];Xr("chapter",String(te)),fe("#brief").innerHTML="<h3>Chapter "+te+" · "+le.name+"</h3><p>"+le.brief+"</p><strong>"+(r==="rome"?le.objective.replace("your keep","your Forum"):le.objective)+'</strong><p class="bonus">★ &nbsp; '+(r==="rome"?le.bonus.replace("keep","Forum"):le.bonus)+"</p>"}Ot("[data-chapter]").forEach(te=>{const le=Number(te.dataset.chapter);Ll(te.querySelector("canvas"),ft[Gn[le-1].map]),te.onclick=()=>{ne(le),Et("select")}}),w(()=>ne(c)),st("begin",M)}function y(){t="title",c=null;const L=en.get("victories",{}),F=vd.map(H=>{const ne=ft[H],te=So.filter(le=>L[H+"-"+le]).at(-1);return'<button data-map="'+H+'"><canvas width="480" height="312"></canvas><b>'+ne.name+"</b><small>"+(te?"Won on "+Zs(te):ne.fortresses.length?ne.width+" × "+ne.depth+" · "+ne.fortresses.length+" fort"+(ne.fortresses.length>1?"s":""):ne.towers.length+" towers")+"</small></button>"}).join("");m("setup",pn("New skirmish","Choose a battlefield")+'<div class="maps">'+F+'</div><p class="map-desc"></p>'+A()+'<div class="rival"><h3>Opponent</h3><select id="rival" aria-label="Opponent civilization"><option value="vale">The Vale</option><option value="rome">Rome</option></select>'+Ju("difficulty",So.map(H=>[H,Zs(H)]))+'</div><p id="difficultyText"></p><div class="deploy"><label for="fog"><input type="checkbox" id="fog">Fog of war</label>'+Tt("begin","Start battle",!0)+"</div>");const q=()=>{Xr("map",i),Xr("difficulty",o),fe(".map-desc").textContent=ft[i].description,fe("#difficultyText").textContent=a?"Both armies must scout to spot enemies. Flags and headquarters stay visible.":oM[o]};Ot("[data-map]").forEach(H=>{Ll(H.querySelector("canvas"),ft[H.dataset.map]),H.onclick=()=>{i=H.dataset.map,q(),Et("select")}}),Ot("[data-difficulty]").forEach(H=>H.onclick=()=>{o=H.dataset.difficulty,q(),Et("select")}),w(),fe("#fog").checked=a,fe("#fog").onchange=H=>{a=H.target.checked,q()},fe("#rival").value=s,fe("#rival").onchange=H=>{s=H.target.value},q(),st("begin",M)}function b(){const L=n.prefs;m("settings",pn("Ironbound","Settings")+'<hr><div class="settings">'+[["music","Music"],["effects","Sound effects"]].map(([F,q])=>"<label>"+q+'<input data-pref="'+F+'" type="range" min="0" max="100" value="'+L[F]+'"></label>').join("")+'<label>Graphics<select data-pref="quality"><option value="high">High</option><option value="standard">Standard</option><option value="low">Low · no shadows</option></select></label>'+[["hints","Battlefield tips"],["health","Always show health bars"],["reduce","Reduce motion"],["edges","Pan at screen edges"]].map(([F,q])=>"<label>"+q+'<input data-pref="'+F+'" type="checkbox" '+(L[F]?"checked":"")+"></label>").join("")+"</div>"+zn(Tt("done","Done",!0))),fe("[data-pref=quality]").value=L.quality,Ot("[data-pref]").forEach(F=>F.oninput=()=>{L[F.dataset.pref]=F.type==="checkbox"?F.checked:F.type==="range"?Number(F.value):F.value,en.put("preferences",L),dc(L),document.body.classList.toggle("reduce",L.reduce),F.dataset.pref==="quality"&&(n.view?.setQuality(L.quality),n.redraw()),F.dataset.pref==="effects"&&Et("select")}),st("done",v)}function I(){const L=t==="pause"?n.game:{civ:r};m("guide",pn("Field guide","Command the Vale")+Ju("part",[["basics","First steps"],["roster","Army & buildings"],["controls","Controls"]])+'<div class="guide"></div>'+zn(Tt("done","Back")));function F(){Xr("part",l),fe(".guide").innerHTML=l==="basics"?`
    <p><b>You lead the blue army.</b> Defend your keep. Complete your chapter objective or destroy the red keep in a skirmish. Advancing troops fight enemies along their route.</p>
    <p><b>1 &nbsp; Take a tower.</b> Your six starting troops are selected. Right-click a neutral tower, or tap it on a touchscreen. Stand nearby until the flag turns blue. Three soldiers capture as fast as a full army.</p>
    <p><b>2 &nbsp; Fund the army.</b> Select a marked building plot and build a mill. Every completed mill or held tower adds two gold per second. A barracks unlocks advanced troops. A bastion guards a route.</p>
    <p><b>3 &nbsp; Reinforce.</b> Recruit troops, then set a rally point for new arrivals. Use Heal on a wounded group. Send guards and knights ahead of rangers, then press F to regroup and attack the red keep.</p>
    <p><b>4 &nbsp; Upgrade.</b> The Forge improves every current and future troop for this battle. Weapons add attack or improve healing staves, shields block ranged hits, armor reduces all hits and helmets add health. Press I to inspect both ranks and buy equipment while paused.</p>
    <p><b>Fortresses.</b> On Crownwood Basin and Sunfire Delta you have five home plots. Hold the ring around a fortress to claim its garrison and four gold per second. Three troops can take a neutral fortress in five seconds. Both sides can recapture it.</p>
    <p><b>Building upgrades.</b> Select a finished building to buy two ranks. Upgrade your headquarters to raise the army limit to 32. Mills earn more, bastions guard a wider area and your best barracks speeds all training.</p>
    <p><b>Plan a march.</b> Select troops, then use Route to add ground stops or flags. Tap Done to finish. A capture order waits for ownership before the next stop. Hold clears orders.</p>
    <p><b>Recruit routes.</b> Select a keep or barracks, choose Set route, place stops, then Done. Recruit while it is selected to send troops from that building. Right-click replaces its route. Shift + right-click adds stops. Rally sets the default for buildings with no route.</p>
    <p><b>Try squad</b> in the main menu Armory to practice with all four roles against three waves. The training grounds leave your battle save unchanged.</p>
    <p><b>Healers never attack.</b> Select a cleric or augur, then right-click an ally to follow them. On touch, tap that ally. Use Hold to keep a healer in place. Move orders override healing.</p>
    <p><b>Rome</b> fields legionaries, archers, equites and augurs. Keep two legionaries within 3 metres for extra ranged protection. Your Forum is your keep. Build a granary for gold, a castrum for training or a fort for defense.</p>
    <p><b>Fog of war</b> is optional in skirmishes. Troops, completed buildings and captured towers reveal nearby ground. Cavalry sees the farthest. Both sides always see headquarters and tower ownership.</p>
    <p>One battle saves automatically in this browser. Pause to save and leave.</p>`:l==="roster"?[...ki,...sa].map(q=>'<div class="row"><img alt="" src="'+n.view.wardrobe.portrait(L,q)+'"><div><b>'+bt(L,q)+(hi[q]?" · "+hi[q]:"")+" · "+gn[q]+" gold · "+xr(L,q).seconds+"s</b>"+gs(L,q)+"</div></div>").join(""):[["Select / add","Click or drag / Shift"],["Select same type","Double-click a unit"],["Select army / home","F / Space"],["Advance or focus","Right-click"],["Healer follow","Right-click or tap an ally"],["Queue up to eight waypoints","Shift + right-click"],["Force move / hold / stop","M / H / X"],["Set rally / heal area","V / C"],["Assign / select group","Ctrl + 1–5 / 1–5"],["Recruit in card order","Q / E / R / T"],["Build / Forge / Armory","B / G / I"],["Forge purchases in order","Q / E / R / T / Y"],["Pan / zoom","WASD, middle drag / wheel"],["Cancel / pause","Esc"],["Touch orders","Tap unit, then target"],["Touch camera","Drag / pinch"],["Select same type on touch","Double-tap a unit"]].map(([q,H])=>"<label>"+q+"<b>"+H+"</b></label>").join("")}Ot("[data-part]").forEach(q=>q.onclick=()=>{l=q.dataset.part,F()}),F(),st("done",v)}function U(){if(!n.game||n.game.result||n.phase==="title")return;n.phase==="playing"&&n.save(),n.phase="paused",t="pause",n.resetInput();const L=n.game;m("pause",pn((L.practice?"Training grounds":ft[L.map].name)+" · "+Yr(L.time),"Battle paused")+"<p>"+Ui[L.civ].name+" vs "+Ui[L.ai.civ].name+" · "+Zs(L.difficulty)+(L.fog?" · Fog of war":"")+" · "+L.stats.kills+' enemies defeated</p><p class="notice">'+ph(L)+"</p>"+(L.chapter?"<p>"+Gn[L.chapter-1].objective+"<br>★ "+Gn[L.chapter-1].bonus+"</p>":"")+zn(Tt("resume","Resume",!0),Tt("fieldguide","Field guide"),Tt("options","Settings"),Tt("restart","Restart battle"),Tt("exit",L.practice?"End practice & return to Armory":"Save & return to title"))),st("resume",_),st("fieldguide",I),st("options",b),st("restart",()=>{if(L.practice)return g(L.practice);m("again",pn("Restart battle","Start over?")+"<p>This will replace your current progress on "+ft[L.map].name+".</p>"+zn(Tt("again","Restart",!0),Tt("cancel","Go back"))),st("again",()=>{i=L.map,o=L.difficulty,c=L.chapter,f()}),st("cancel",U)}),st("exit",()=>{if(L.practice)return x(L);n.save()?p():(m("again",pn("Storage unavailable","Leave without saving?")+"<p>This browser could not save the battle.</p>"+zn(Tt("leave","Leave battle"),Tt("cancel","Go back",!0))),st("leave",p),st("cancel",U))})}function N(){n.phase="finished",n.resetInput();const L=n.game,F=L.result==="victory";if(L.practice){const te=[["Troops lost",L.stats.lost],["Hits covered",L.stats.covered],["Precision shots",L.stats.precision],["Charges",L.stats.charges],["HP healed",L.stats.healing]];m("result",pn("Training grounds · "+Yr(L.time),F?"Practice complete":"Practice ended")+"<p>"+(F?"Your squad held the field.":"Your base fell. Keep your healers near the fighting line.")+' Your saved battle is unchanged.</p><hr><div class="results">'+te.map(([le,Ie])=>"<span><strong>"+(Ie??0)+"</strong>"+le+"</span>").join("")+"</div>"+zn(Tt("review","Back to Armory",!0),Tt("rematch","Repeat practice"),Tt("exit","Main menu")),!0),st("review",()=>x(L)),st("rematch",()=>g(L.practice)),st("exit",p);return}if(en.remove("battle"),F&&L.chapter){const te=en.get("campaign",{}),le=te[L.chapter];te[L.chapter]={time:Math.min(le?.time??1/0,L.time),bonus:bc(L)||le?.bonus||!1},en.put("campaign",te)}else if(F){const te=L.map+"-"+L.difficulty,le=en.get("victories",{});le[te]=Math.min(le[te]||1/0,L.time),en.put("victories",le)}const q=[["Defeated",L.stats.kills],["Lost",L.stats.lost],["Trained",L.stats.trained],["HP healed",L.stats.healing??0],["Captures",L.stats.captures],["Gold",Math.floor(L.stats.earned)]],H=F&&L.chapter&&L.chapter<3,ne=["","Your banners fly over the Vale. The crossing lies ahead.","You held the ford. The road to Frostfall is open.","The Winter Crown is yours. The campaign is complete."];m("result",pn(ft[L.map].name+" · "+Yr(L.time),F?"Victory":"Defeat")+"<p>"+(F?ne[L.chapter]||"The red "+bt(L.ai,"Keep")+" has fallen. The Vale is yours.":"The blue "+bt(L,"Keep")+" has fallen. Try holding a tower and setting a rally point near home.")+"</p>"+(F&&L.chapter?'<p class="bonus">'+(bc(L)?"★ Medal earned":"☆ Medal challenge")+" · "+Gn[L.chapter-1].bonus+"</p>":"")+'<hr><div class="results">'+q.map(([te,le])=>"<span><strong>"+le+"</strong>"+te+"</span>").join("")+"</div>"+zn(H?Tt("next","Next chapter",!0):"",Tt("rematch","Play again",!H),Tt("exit","Main menu")),!0),H&&st("next",()=>{p(),P(L.chapter+1)}),st("rematch",()=>{i=L.map,o=L.difficulty,c=L.chapter,f()}),st("exit",p)}function V(){n.phase==="playing"&&n.save(),n.phase="lost",n.resetInput(),m("lost",pn("Display interrupted","Restoring graphics")+"<p>WebGL was interrupted. The battle is suspended.</p>"+zn(Tt("reload","Reload game")),!0),st("reload",()=>location.reload())}return Li.oncancel=L=>{L.preventDefault(),v()},st("back",v),st("campaign",()=>P()),st("skirmish",y),st("continue",()=>{const L=u();L?f(L):h()}),st("pause",U),st("armory",()=>T()),st("inspect",()=>T()),Ot("[data-open]").forEach(L=>L.onclick=()=>{t="title",L.dataset.open==="guide"?I():b()}),fe("#skirmish").disabled=!1,fe("#campaign").disabled=!1,fe("#campaign").textContent="Campaign",h(),{pause:U,resume:_,finish:N,title:p,lost:V,close:d,setup:y,armory:T}}const Qu={move:"Choose a destination",heal:"Choose wounded allies",rally:"Choose a rally point",route:"Add waypoints",dispatch:"Route for new troops",build:"Choose a blue building plot"},qr=["KeyQ","KeyE","KeyR","KeyT","KeyY"],cM={Fortress:3.1,Keep:2.9,Plot:1.95,Mill:1.8,Barracks:1.8,Bastion:1.5,Tower:1.4,Knight:.89},Co=[.5,1,1.5,2];function uM(n){const{view:e}=n,{cam:t,ground:i,screen:r}=e,s=fe("#field"),a=fe("#mini"),o=fe("#tip"),l=new Set,c=new Map;let u=null,h=null,d="",p="",_="",v=0,m,f,M="",g=null;const x=()=>n.phase==="playing",T=()=>Vn(n.game).filter(R=>n.ids.includes(R.id)),A=()=>n.game.sites.find(R=>R.id===n.estate&&R.team==="blue"&&R.kind!=="Plot"),w=()=>Bi(A())?A():null,P=()=>n.game.sites.filter(R=>R.team==="blue"&&R.kind==="Plot"),y=()=>n.tab==="build"?sa:n.tab==="forge"?Object.keys(An):ki,b=()=>n.tab==="build";function I(R="recruit",O=null){R!=="recruit"&&(n.estate=null),n.tab=R,n.plot=O?.id??null,U(),b()&&!O&&(P().length?e.home():mt("All plots are in use")),ae()}function U(R=null){n.intent=R;const O=fe("#intent");if(O.hidden=!R,O.classList.toggle("route-editor",R==="dispatch"||R==="route"),R==="route"||R==="dispatch"){O.textContent=Qu[R]+" · Ground or flags · Done ✓",s.style.cursor="crosshair";return}R&&(O.textContent=(Qu[R]||"Choose a plot for the "+bt(n.game,R).toLowerCase())+"  ·  Cancel ×"),s.style.cursor=R?"crosshair":"default"}function N(R){Et("error"),mt(R,!0,2200)}function V(R){n.estate=null,n.ids=R,n.plot=null,U(),R.length?Et("select"):b()&&I(),ae()}function L(){V(Vn(n.game).map(R=>R.id)),n.ids.length||mt("Recruit troops at your "+bt(n.game,"Keep"))}function F(R){if(R==="route"&&!n.ids.length)return N("Select troops first");if(R==="hold"&&n.ids.length&&T().every(O=>O.mode==="hold")&&(R="stop"),R==="hold"||R==="stop"){if(!n.ids.length)return N("Select troops first");Mc(n.game,n.ids,0,0,null,R),Et("order"),U(),mt(R==="hold"?"Holding position":"Orders cleared",!1,1600)}else R==="move"&&!n.ids.length?N("Select troops first"):R==="heal"&&n.game.power>0?N("Healing ready in "+Math.ceil(n.game.power)+"s"):U(n.intent===R?null:R);ae()}function q(R,O){const Z=zl(n.game,O,R);if(Z)return N(Z);Et("buy"),mt("Building "+bt(n.game,R)+" · "+Ze[R].seconds+"s"),I(),ae()}function H(R){if(Object.hasOwn(An,R)){const O=ca(n.game,R);if(O)return N(O);Et(R==="Repair"?"build":"forge"),n.save(),ae();return}if(ki.includes(R)){const O=ch(n.game,R,"blue",w()?.id);if(O)return N(O);Et("buy"),ae()}else{if(gn[R]>n.game.gold)return N("More gold needed");const O=P();if(!O.length)return N("All building plots are occupied");if(n.plot)return q(R,n.plot);if(O.length===1)return q(R,O[0].id);e.home(),U(n.intent===R?null:R),ae()}}function ne(R,O,Z,E=!1,ie=!1){const ue=n.game,oe=n.intent;if(oe==="heal"){const D=hh(ue,R,O);if(D)return N(D);U();return}if(oe==="rally"||oe==="dispatch"||!oe&&w()){const D=w();if(oe==="dispatch"&&!D)return U();const S=Na(ue,D?.id,on(Z)?Z:{x:R,z:O},ie||oe==="dispatch");if(S)return N(S);oe!=="dispatch"&&U(),ae(),Et("order"),oe!=="dispatch"&&mt("Recruit route · "+as(ue,D).length+" stops · Shift + right-click to add"),n.save();return}if(sa.includes(oe))return Z?.kind!=="Plot"||Z.team!=="blue"?N("Choose a blue building plot"):q(oe,Z.id);if(!n.ids.length)return N("Select troops first · Use Select all");ie||=oe==="route";const re=E||oe==="move";Z&&!re&&(R=Z.x,O=Z.z);const{width:Ce,depth:xe}=ft[ue.map];R=zt(R,1-Ce/2,Ce/2-1),O=zt(O,1-xe/2,xe/2-1);const Ae=!re&&Z?.team==="red"&&!on(Z)&&Z.kind!=="Plot",lt=!re&&T().every(D=>D.kind==="Cleric"),We=lt&&Z?.team==="blue"&&Z.kind!=="Cleric"&&!!Ze[Z.kind].speed;if(Ae&&lt)return N("Healers cannot attack · Choose an ally to follow");if(ie&&T().some(D=>D.orders?.length>=8))return N("Eight waypoints already queued");if(Z?.warded&&!re)return N("Break the ward by holding three towers");Mc(ue,n.ids,R,O,Ae||We?Z.id:null,re?"move":"advance",ie),We?mt("Healers following "+bt(ue,Z.kind)+" · New orders end follow",!1,2200):ie&&oe!=="route"&&mt("Waypoint added · Shift + right-click to extend",!1,1450),n.effects.push({type:"go",x:R,z:O,t:ue.time,attack:Ae}),oe!=="route"&&U(),Et("order")}function te(R,O){const Z=innerHeight/t.span,E=n.markers?.find(oe=>Math.abs(oe.x-R)<=oe.width/2&&Math.abs(oe.y-O)<13);if(E)return E.site;let ie=1/0,ue=null;for(const oe of[...n.game.units,...n.game.sites]){if(!Mn(n.game,"blue",oe))continue;const re=ad(oe),Ce=(cM[oe.kind]||.6)*Z,[xe,Ae]=r(oe.x,oe.z),lt=Ae-re*$v*Z,We=O-zt(O,lt+Z*.17,Ae),D=Math.hypot((xe-R)/Math.max(Ce,12),We/Math.max(11,Ce*.76));if(oe.kind==="Plot"&&oe.team==="blue"&&Math.hypot(xe-R,Ae-O)<17)return oe;D<=1&&D<ie&&(ue=oe,ie=D)}return ue}function le(R,O,Z,E){const ie=te(R,O);if(n.intent)return ne(...i(R,O),ie,!1,E);if(ie?.team==="blue"&&ie.kind==="Plot"){I("build",ie),mt("Choose a building for this plot",!1,2300);return}if(ie&&ie.team==="blue"&&Ze[ie.kind].speed){if(Z&&ie.kind!=="Cleric"&&n.ids.length&&T().every(ue=>ue.kind==="Cleric"&&ue.escort!==ie.id))return ne(ie.x,ie.z,ie);if(Z&&g?.id===ie.id&&performance.now()-g.at<450){g=null,V(Vn(n.game).filter(ue=>ue.kind===ie.kind).map(ue=>ue.id)),mt(bt(n.game,ie.kind)+" group selected",!1,1250);return}g=Z?{id:ie.id,at:performance.now()}:null,V(E?n.ids.includes(ie.id)?n.ids.filter(ue=>ue!==ie.id):[...n.ids,ie.id]:[ie.id]);return}if(ie&&ie.team==="blue"&&(ie.kind==="Keep"||sa.includes(ie.kind))){n.estate=ie.id,n.ids=[],I(),Bi(ie)&&mt(Z?"Recruit here · Tap Set route to direct troops":"Recruit here · Right-click for rally · Shift to add stops",!1,2e3);return}if(Z&&w())return ne(...i(R,O),ie);if(Z||ie){if(n.ids.length)return ne(...i(R,O),ie,!1,E);if(ie)return mt(gs(Jn(n.game,ie.team),ie.kind))}V([])}function Ie(R){if(c.delete(R.pointerId),u){n.drag=null,c.size===0&&(u=null);return}if(!x()||!n.drag||n.drag.pid!==R.pointerId)return;const{x:O,y:Z,a:E,b:ie,pan:ue,touch:oe}=n.drag;if(n.drag=null,Math.hypot(E-O,ie-Z)<6)R.button===0&&le(E,ie,oe,R.shiftKey);else if(!ue){const re=Vn(n.game).filter(Ce=>{const[xe,Ae]=r(Ce.x,Ce.z,.85);return(O-xe)*(E-xe)<=0&&(Z-Ae)*(ie-Ae)<=0});V([...new Set([...R.shiftKey?n.ids:[],...re.map(Ce=>Ce.id)])])}}s.oncontextmenu=a.oncontextmenu=R=>R.preventDefault(),s.onpointerdown=R=>{if(!x())return;const{clientX:O,clientY:Z}=R,E=R.pointerType==="touch";if(R.button===2)return n.intent&&!["route","dispatch","rally"].includes(n.intent)?U():ne(...i(O,Z),te(O,Z),R.altKey,R.shiftKey);if(s.setPointerCapture(R.pointerId),c.set(R.pointerId,{x:O,y:Z}),c.size===2){const[ie,ue]=[...c.values()];u={d:Math.hypot(ie.x-ue.x,ie.y-ue.y)||1},n.drag=null;return}n.drag={x:O,y:Z,a:O,b:Z,cx:t.x,cz:t.z,pan:R.button===1||E,touch:E,pid:R.pointerId}},s.onpointermove=R=>{if(!x())return;const O=R.clientX,Z=R.clientY;if(h={x:O,y:Z,touch:R.pointerType==="touch"},c.has(R.pointerId)&&c.set(R.pointerId,{x:O,y:Z}),u&&c.size===2){const[ie,ue]=[...c.values()],oe=Math.max(1,Math.hypot(ie.x-ue.x,ie.y-ue.y));e.zoom(u.d/oe,(ie.x+ue.x)/2,(ie.y+ue.y)/2),u.d=oe;return}const E=n.drag;E&&(E.a=O,E.b=Z,E.pan&&(t.x=E.cx+(E.x-O)*t.span/innerHeight,t.z=E.cz+(E.y-Z)*t.span/innerHeight/e.tilt))},s.onpointerleave=()=>h=null,s.onpointercancel=()=>{n.drag=null,c.clear(),u=null},s.onpointerup=Ie,s.ondblclick=R=>{if(!x()||n.intent||R.pointerType==="touch")return;const O=te(R.clientX,R.clientY);O?.team==="blue"&&Ze[O.kind].speed&&V(Vn(n.game).filter(Z=>Z.kind===O.kind).map(Z=>Z.id))},s.onwheel=R=>{x()&&(R.preventDefault(),e.zoom(Math.exp(R.deltaY*.001),R.clientX,R.clientY))};function Ge(R){if(!x())return;const O=a.getBoundingClientRect(),Z=ft[n.game.map],E=((R.clientX-O.left)/O.width-.5)*Z.width,ie=((R.clientY-O.top)/O.height-.5)*Z.depth;if(R.button===2||n.intent&&R.type==="pointerdown"){const ue=n.game.sites.find(oe=>Mn(n.game,"blue",oe)&&Math.hypot(oe.x-E,oe.z-ie)<(on(oe)?Math.max(2.6,Z.width*5/O.width):2.6));ne(E,ie,ue,R.altKey,R.shiftKey)}else Object.assign(t,{x:E,z:ie});e.adjust()}a.onpointerdown=R=>{a.setPointerCapture(R.pointerId),Ge(R)},a.onpointermove=R=>{R.buttons===1&&!n.intent&&Ge(R)},fe("#all").onclick=L,fe("#estate-close").onclick=()=>V([]),fe("#improve").onclick=()=>{const R=A();if(!R)return;const O=oh(n.game,"blue",R.id);if(O)return N(O);mt(Do(n.game,R)+" · Upgrade complete"),Et("forge"),n.save(),ae()},fe("#plan-rally").onclick=()=>F("dispatch"),fe("#clear-rally").onclick=()=>{const R=w();R&&(!R.route&&n.game.rally?Na(n.game,null,null):Na(n.game,R.id,null),U(),n.save(),ae())},fe("#home").onclick=e.home,fe("#keepAlert").onclick=e.home,fe("#recruit").onclick=()=>I(),fe("#construct").onclick=()=>I("build"),fe("#forge").onclick=()=>I("forge"),fe("#intent").onclick=()=>U(),fe("#speed").onclick=()=>{n.speed=Co[(Co.indexOf(n.speed)+1)%Co.length],ae()},Ot("[data-action]").forEach(R=>R.onclick=()=>F(R.dataset.action));const Me={KeyF:L,Space:e.home,KeyB:()=>I(b()?"recruit":"build"),KeyX:()=>F("stop"),KeyI:()=>n.menu.armory(),KeyG:()=>I(n.tab==="forge"?"recruit":"forge"),KeyM:()=>F("move"),KeyH:()=>F("hold"),KeyV:()=>F("rally"),KeyC:()=>F("heal"),Escape:()=>n.intent?U():n.estate?V([]):n.menu.pause(),KeyP:()=>n.menu.pause(),Equal:()=>e.zoom(.82),Minus:()=>e.zoom(1.2)};function J(R){const O=Vn(n.game).filter(Z=>n.groups[R]?.includes(Z.id)).map(Z=>Z.id);if(!O.length)return mt("Select troops and press Ctrl + "+R+" to assign");if(V(O),m===R&&performance.now()-v<400){const Z=T();t.x=Z.reduce((E,ie)=>E+ie.x,0)/Z.length,t.z=Z.reduce((E,ie)=>E+ie.z,0)/Z.length}m=R,v=performance.now()}window.addEventListener("keydown",R=>{if(!x()||R.metaKey||R.altKey)return;const O=R.code;if(/^Digit[1-5]$/.test(O)){const Z=O.at(-1);if(R.preventDefault(),R.repeat)return;R.ctrlKey?(n.groups[Z]=[...n.ids],mt("Group "+Z+" · "+n.ids.length+" assigned",!1,1500)):J(Z);return}if(!R.ctrlKey&&((Me[O]||O.startsWith("Arrow")||qr.includes(O))&&R.preventDefault(),l.add(O),!R.repeat))if(ud(),qr.includes(O)){const Z=y()[qr.indexOf(O)];Z&&H(Z)}else Me[O]?.()}),window.addEventListener("keyup",R=>l.delete(R.code));function W(){l.clear(),n.drag=null,u=null,c.clear(),h=null,n.pointer=null,n.hover=null,o.hidden=!0,f=null,g=null,U()}window.addEventListener("blur",W);function j(R){const O=(ie,ue)=>Number(l.has(ie)||l.has(ue));let Z=O("KeyD","ArrowRight")-O("KeyA","ArrowLeft"),E=O("KeyS","ArrowDown")-O("KeyW","ArrowUp");n.prefs.edges&&h&&!h.touch&&!n.drag&&(h.x<9&&Z--,h.x>innerWidth-9&&Z++,h.y<9&&E--,h.y>innerHeight-9&&E++),t.x+=R*t.span*Z*.89,t.z+=R*t.span*E*.89,e.adjust(),n.pointer=h,n.hover=h&&!h.touch&&!n.drag?te(h.x,h.y):null,s.style.cursor=n.intent?"crosshair":n.hover?"pointer":n.drag?.pan?"grabbing":"default"}function G(R){if(R.pointerType==="touch")return;const O=R.target.closest("[data-tip]");if(O===f)return;if(f=O,!O||!x()){o.hidden=!0;return}o.textContent=O.dataset.tip,o.hidden=!1;const Z=O.getBoundingClientRect();o.style.left=zt(Z.x+Z.width/2-o.offsetWidth/2,10,innerWidth-o.offsetWidth-10)+"px",o.style.top=(Z.top<innerHeight*.5?Z.bottom+15:Z.top-o.offsetHeight-15)+"px"}document.addEventListener("pointerover",G);function ae(){const R=n.game,O=Vn(R),Z=e.wardrobe.portraits(R),E=R.civ+ns(R),ie=O.filter(B=>n.ids.includes(B.id));n.ids=ie.map(B=>B.id);const ue=lh(R),oe=!!ue,re=(B,$)=>{const me=fe(B);me.textContent!==String($)&&(me.textContent=$)};re("#gold",Math.floor(R.gold)),re("#rate","+"+ss(R)+"/s"),re("#pop",O.length+"/"+Fl(R));const Ce=A();if(n.estate&&!Ce&&(n.estate=null,U()),fe("#estate").hidden=!Ce,Ce){const B=ua(R,Ce);re("#estate-name",Do(R,Ce)+" · "+["I","II","III"][Ce.rank??0]),re("#estate-hp",Math.ceil(Ce.hp)+" / "+Ce.maxHp),re("#improve b",B?"Upgrade · "+B.name:Ce.left?"Building · "+Math.ceil(Ce.left)+"s":"Maximum rank"),re("#improve small",B?.effect??(Ce.left?"Available when built":Ce.kind==="Mill"?"+4 gold / s":Ce.kind==="Barracks"?"54% less training time":Ce.kind==="Keep"?"32 troops · 34 attack":"30 attack · 12 range")),re("#improve em",B?B.cost+" g":""),fe("#improve").disabled=!B,fe("#improve").classList.toggle("poor",B?.cost>R.gold),fe("#dispatch").hidden=!Bi(Ce);const $=as(R,Ce).length;re("#plan-rally span",n.intent==="dispatch"?"Done · "+$:$?"Extend route · "+$:"Set route"),re("#clear-rally",!Ce.route&&R.rally?"Clear default":"Clear"),fe("#clear-rally").disabled=!$}re("#level",R.practice?"Training grounds":R.chapter?Gn[R.chapter-1].name:ft[R.map].name),re("#goal",ph(R));const xe=R.sites[0];fe("#keepAlert").hidden=xe.hp>=xe.maxHp,re("#keepAlert span",bt(R,"Keep")+" · "+Math.ceil(100*xe.hp/xe.maxHp)+"%"),re("#towers",R.sites.filter(B=>on(B)&&B.team==="blue").length+"/"+R.sites.filter(on).length),re("time",Yr(R.time)),re("#pace",n.speed+"×"),re("#count",n.ids.length?n.ids.length+" selected":"Select all"),re("#openplots",P().length),fe("#recruit").classList.toggle("active",n.tab==="recruit"),fe("#forge").classList.toggle("active",n.tab==="forge"),fe("#construct").classList.toggle("active",b());const Ae=ki.map(B=>ie.filter($=>$.kind===B).length),lt=Object.keys(n.groups).map(B=>[B,O.filter($=>n.groups[B].includes($.id))]).filter(([,B])=>B.length),We=E+lt.map(([B,$])=>B+"-"+$.length+"-"+$[0].kind).join();if(M!==We){M=We,fe("#groups").replaceChildren();for(const[B,$]of lt){const me=document.createElement("button");me.innerHTML="<b>"+B+'</b><img src="'+Z[$[0].kind]+'" alt="">'+$.length,me.dataset.tip="Group "+B+" · Press twice to center",me.onclick=()=>J(B),fe("#groups").append(me)}}E+Ae.join()!==d&&(d=E+Ae.join(),fe("#squad").replaceChildren(),Ae.forEach((B,$)=>{if(!B)return;const me=ki[$],he=document.createElement("button");he.innerHTML='<img alt="" src="'+Z[me]+'">'+B,he.dataset.tip=bt(R,me)+" · Select this troop type",he.onclick=()=>V(T().filter(ye=>ye.kind===me).map(ye=>ye.id)),fe("#squad").append(he)}));const D=n.tab==="forge"&&ie.length>0&&ie.every(B=>B.kind==="Cleric"),S=n.tab+Uo(ue)+E+D;fe("#inspect").hidden=n.tab!=="forge",_!==S&&(_=S,fe("#cards").replaceChildren(),o.hidden=!0,f=null,y().forEach((B,$)=>{const me=document.createElement("button"),he=!oe&&["Cleric","Knight"].includes(B);if(me.id=B,n.tab==="forge"){const Pe=D&&B==="Drill",de=An[B],Se=is(R,B);me.className="tech",me.dataset.tip=(B==="Repair"&&At(R)?de.description.replace("keep","Forum"):de.description)+(B==="Repair"?"":`
`+(de.ranks[gt(R,B)]??"Fully upgraded")+" · Rank "+gt(R,B)+" of 2 · Lasts for this battle."),me.innerHTML=_s(Pe?"staff":cd[B])+(B==="Repair"?"":'<div class="pips" aria-label="Rank '+gt(R,B)+' of 2">'+[1,2].map(ke=>'<i class="'+(ke<=gt(R,B)?"full":"")+'"></i>').join("")+"</div>")+"<span>"+(Pe?"Staves":de.title)+"</span><em>"+(Pe?"+4 healing":de.effect)+"</em><small>"+(Se?'<i class="coin"></i>'+Se:"Max rank")+"</small><kbd>"+qr[$].at(-1)+"</kbd>",me.onclick=()=>H(B),fe("#cards").append(me);return}const ye=xr(R,B);me.dataset.tip=bt(R,B)+(hi[B]?" · "+hi[B]:"")+" · "+gn[B]+" gold · "+(ye.seconds*(b()?1:Uo(ue))).toFixed(1).replace(".0","")+`s
`+gs(R,B)+(ki.includes(B)?`
`+ye.hp+" HP · "+(ye.heal?ye.heal+" healing":ye.damage+" attack")+" · "+ye.armor+" armor":"")+(he?`
Requires a `+bt(R,"Barracks").toLowerCase()+".":""),he&&(me.className="locked"),me.innerHTML='<img alt="" src="'+Z[B]+'">'+(he?_s("lock"):"")+"<span>"+bt(R,B)+"</span>"+(hi[B]?'<em class="job">'+hi[B]+"</em>":"")+'<small><i class="coin"></i>'+gn[B]+"</small><kbd>"+qr[$].at(-1)+"</kbd>",me.onclick=()=>H(B),fe("#cards").append(me)}));for(const B of fe("#cards").children)B.classList.toggle("poor",(n.tab==="forge"?is(R,B.id):gn[B.id])>R.gold),B.classList.toggle("active",n.intent===B.id),B.id==="Repair"&&re("#Repair em",R.repairReady>R.time?"Ready in "+Math.ceil(R.repairReady-R.time)+"s":An.Repair.effect);const Y=E+R.queue.map(B=>B.kind+B.sourceId).join();if(Y!==p&&(p=Y,fe("#queue").replaceChildren(),R.queue.forEach((B,$)=>{const me=document.createElement("button"),he=R.sites.find(ye=>ye.id===B.sourceId&&ye.generation===B.generation&&Bi(ye))??R.sites[0];me.dataset.tip=bt(R,he.kind)+" · Cancel "+bt(R,B.kind)+" · Refund "+gn[B.kind]+" gold",me.setAttribute("aria-label",me.dataset.tip),me.innerHTML='<img alt="" src="'+Z[B.kind]+'"><span></span><b></b>',me.onclick=()=>{Dd(R,$),Et("buy"),o.hidden=!0,ae()},fe("#queue").append(me)})),R.queue.length){const B=R.queue[0];re("#queue span",Math.ceil(B.left)+"s"),fe("#queue b").style.width=100*(1-B.left/B.total)+"%"}const se=fe("[data-action=heal]");re("[data-action=heal] span",R.power?Math.ceil(R.power)+"s":"Heal"),se.classList.toggle("cooling",R.power>0),Ot("[data-action]").forEach(B=>B.classList.toggle("active",B.dataset.action===n.intent||B.dataset.action==="hold"&&!!n.ids.length&&ie.every($=>$.mode==="hold"))),Ll(a,ft[R.map],R,e,n.ids,w())}return{update:ae,reset:W,move:j,choose:V,pick:te,changeTab:I}}const or={blue:"#b2eeff",red:"#ff8771",neutral:"#ffe09b"},hM={Fortress:3.3,Keep:3.35,Tower:1.75,Plot:1.92,Barracks:2,Mill:1.68,Bastion:1.62,Knight:.83},dM=(n,e)=>[Math.round(n),Math.round(e)],Js=Pa(4327),eh=Array.from({length:180},()=>[Js(),Js(),Js(),Js()]);function fM(n){const{view:e}=n,{screen:t,ground:i,tilt:r}=e,s=fe("#fx"),a=s.getContext("2d");let o,l=0,c=-20;function u(){l=Math.min(window.devicePixelRatio,n.prefs.quality==="high"?2:1),s.width=Math.round(innerWidth*l),s.height=Math.round(innerHeight*l),a.setTransform(l,0,0,l,0,0)}window.addEventListener("resize",u);function h(g,x,T,A,w=2,P="",y=1){const[b,I]=t(g,x);a.beginPath(),a.ellipse(b,I,T*o,T*r*o,0,-Math.PI*.5,Math.PI*(2*y-.5)),P&&(a.fillStyle=P,a.fill()),a.lineWidth=w,a.strokeStyle=A,a.stroke()}function d(g,x,T,A,w,P){a.beginPath(),a.moveTo(g,x),a.lineTo(T,A),a.strokeStyle=w,a.lineWidth=P,a.stroke()}function p(g,x,T,A="#fff2d2",w=15,P=null){a.font="600 "+w+'px "Barlow Condensed", sans-serif',a.textAlign="center",a.textBaseline="middle";const y=Math.ceil(a.measureText(T).width)+15;P&&n.markers.push({x:g,y:x,width:y,site:P}),a.fillStyle="#0c1827e0",a.fillRect(g-y/2,x-w*.72,y,w*1.44),a.fillStyle=A,a.fillText(T,g,x+.5)}function _(g){const{x,z:T,team:A,kind:w}=g,P=Jn(n.game,A),y=A==="neutral"?w:Do(P,g),b=Ze[w].speed>0,I=w==="Keep",U=on(g),N=w==="Plot",V=n.hover?.id===g.id,L=n.plot===g.id||n.estate===g.id,[F,q]=t(x,T);if(F<-110||F>innerWidth+110||q<-40||q>innerHeight+240)return;const H=gr[A],ne=hM[w]||.63;if(b&&!n.ids.includes(g.id)&&(a.beginPath(),a.ellipse(F,q,ne*o,ne*o*r,0,.19*Math.PI,.81*Math.PI),a.strokeStyle="#111d2ca6",a.lineWidth=3.4,a.stroke(),a.strokeStyle=H,a.lineWidth=1.9,a.stroke()),b&&V){const Me={Cleric:Ze.Cleric.range,Guard:3,Ranger:Ze.Ranger.range}[w];if(Me){const J=w==="Cleric"?"#8dffb5":or[A];a.setLineDash([4,6]),h(x,T,Me,J+"be",1.5,J+"12"),a.setLineDash([])}if(w==="Guard")for(const J of n.game.units)J.team===A&&["Ranger","Cleric"].includes(J.kind)&&(J.x-x)**2+(J.z-T)**2<=9&&Mn(n.game,"blue",J)&&h(J.x,J.z,.72,"#ffe5a1",2)}if(b&&A==="blue"&&(V||n.ids.includes(g.id))&&o>=15){if(w==="Knight"&&g.ride>=Ol){const Me=Math.sin(g.angle),J=Math.cos(g.angle);for(const W of[-.32,.32])d(...t(x+J*W,T-Me*W,.2),...t(x+J*W-Me*1.5,T-Me*W-J*1.5,.2),"#ffdf82ce",2.4)}if(w==="Ranger"&&g.aim===2&&g.target===g.aimId&&h(x,T,.7,"#ffdf82",2.1),w==="Cleric"&&g.escort){const Me=n.game.units.find(J=>J.id===g.escort);Me&&(a.setLineDash([4,5]),d(F,q,...t(Me.x,Me.z),"#95ffdcb0",1.8),a.setLineDash([]))}}if(g.warded){const Me=n.prefs.reduce?0:Math.sin(n.game.time*2);h(x,T,3.7+.15*Me,"#d2baff",2.2,"#836bf82a"),h(x,T,4.1-.15*Me,"#bcf1ffac",1.35)}if(I&&g.hp<g.maxHp*.55&&!n.prefs.reduce){for(let Me=0;Me<8;Me++){const J=(n.game.time*.42+Me/8)%1,[W,j]=t(x+Math.sin(Me*17)+J*1.4,T+.72,3+J*5);a.globalAlpha=.58*(1-J),a.fillStyle=J<.29?"#ffb02f":"#333343",a.beginPath(),a.arc(W,j,o*(.15+J*.55),0,Math.PI*2),a.fill()}a.globalAlpha=1}if((U&&(V||Math.abs(g.capture)>0&&Math.abs(g.capture)<1)||(V||L)&&(w==="Bastion"||I))&&(a.setLineDash([6,5]),h(x,T,U?la(g):Bl(g),H+"ca",1.5,H+"14"),a.setLineDash([])),(V&&!b||L)&&(h(x,T,ne,"#0a273991",3.6),h(x,T,ne,L?"#fff1a5":or[A],V||L?2.6:1.7)),N){if(A==="blue"){const Me=L?16:n.tab==="build"?14:11;n.tab==="build"&&!L&&h(x,T,ne,"#fbe1a2",2,"#ffd87426"),a.fillStyle=L?"#f4c36f":"#133657",a.lineWidth=1.6,a.strokeStyle="#f5d288",a.beginPath(),a.arc(F,q,Me,0,6.29),a.fill(),a.stroke(),d(F-5,q,F+5,q,L?"#172d3c":"#fff0c5",2.2),d(F,q-5,F,q+5,L?"#172d3c":"#fff0c5",2.2),(V||L)&&p(F,q+29,L?"Building plot":"Build here")}return}let[te,le]=dM(...t(x,T,ad(g)+.35));if(!b&&le<(innerHeight<560?79:106)&&q>35&&(le=Math.round(q+ne*r*o+29)),!b&&(F<0||F>innerWidth||q<0))return;b||(te=zt(te,52,innerWidth-52));const Ie=g.hp<g.maxHp,Ge=(Me,J,W,j=4)=>{a.fillStyle="#0a1421ee",a.fillRect(te-W/2-1.5,le-1.5,W+3,j+3),a.fillStyle=J,a.fillRect(te-W/2,le,Math.max(0,W*Me),j)};if(U){const Me=Math.abs(g.capture),J=Me>0&&Me<.9999;J&&Ge(Me,g.capture>0?gr.blue:gr.red,48);const W=w==="Fortress",j=W?"+4 / s":"+2 / s",G=J?Math.round(Me*100)+"%":V||W?(A==="neutral"?"◆  ":A==="red"?"Red ":"")+y+" · "+j:A==="neutral"?"◆  Capture":A==="blue"?j:"Red "+y.toLowerCase();p(te,le-13,G,or[A],14,g)}else if(g.left)Ge(1-g.left/g.total,"#f8c56a",61,5),p(te,le-15,y+" · "+Math.ceil(g.left)+"s",or[A],14,g);else if((!b||n.prefs.health||Ie||V)&&Ge(g.hp/g.maxHp,H,I?79:b?zt(o*.85,14,35):51,I?5:b?3:4),I&&(o>18||Ie||g.warded)||V){const Me=g.warded?"Ward active":V?y+(b?" · "+(sh(n.game,g)?"Shield wall":ba(n.game,g)?"Protected":g.escort?"Following":hi[w])+"  ":"  ")+Math.ceil(g.hp)+" / "+g.maxHp:A==="blue"?"Blue "+(At(P)?y:y.toLowerCase()):"Red "+(At(P)?y:y.toLowerCase());p(te,le-15,Me,g.warded?"#e7cbff":or[A],15,b?null:g)}}function v(g,x,T){const A=zt((x-g.t)/g.life,0,1);if(a.globalAlpha=Math.min(1,(1-A)*2),g.type==="go"){const w=g.attack?"#ff7f68":"#feee95";h(g.x,g.z,.35+1.1*(1-A),w,2.7),h(g.x,g.z,.19,w,1.7,w+"7e")}else if(g.type==="shot"){const w=T.get(g.targetId),P=N=>{const V=g.kind==="Keep"||g.kind==="Fortress"?4.6:g.kind==="Bastion"?3.2:1.16,L=w?.kind==="Keep"?2.6:1;return t(g.x+((w?.x??g.tx)-g.x)*N,g.z+((w?.z??g.tz)-g.z)*N,V+(L-V)*N+5.5*N*(1-N))},[y,b]=P(A),[I,U]=P(Math.max(0,A-.2));d(I,U,y,b,"#24150d",3.2),d(I,U,y,b,g.bonus?"#ffe879":or[g.team],g.bonus?3.5:1.7),a.fillStyle="#fff0b3",a.beginPath(),a.arc(y,b,g.bonus?4:2.4,0,6.29),a.fill()}else if(g.type==="protect"){const[w,P]=t(g.tx,g.tz,1.42);A<.52&&d(...t(g.x,g.z,1.1),w,P,"#ffe499bd",2),a.beginPath(),a.moveTo(w-6,P-5),a.lineTo(w,P-8),a.lineTo(w+6,P-5),a.quadraticCurveTo(w+6,P+3,w,P+7),a.quadraticCurveTo(w-6,P+3,w-6,P-5),a.fillStyle="#214b76",a.fill(),a.strokeStyle="#ffe195",a.lineWidth=1.7,a.stroke()}else if(g.type==="charge"||g.type==="precision"){const[w,P]=t(g.tx,g.tz,1.85+A*1.05);h(g.tx,g.tz,.4+A*1.2,"#ffdb78",2.6),a.textAlign="center",a.font='600 15px "Barlow Condensed"';const y=(g.type==="charge"?"Charge +":"Precision +")+g.bonus;a.strokeStyle="#152233",a.lineWidth=3,a.strokeText(y,w,P),a.fillStyle="#ffebac",a.fillText(y,w,P)}else if(g.type==="equip")h(g.x,g.z,.45+.72*A,"#ffdb83",2);else if(g.type==="cast")h(g.x,g.z,oa*(.87+A*.13),"#76ffc0",3,"#56edb03a");else if(g.type==="heal"){const[w,P]=t(g.tx,g.tz,1.5+1.3*A);g.kind==="Cleric"&&(!n.prefs.reduce&&A<.63&&(d(...t(g.x,g.z,1.8),...t(g.tx,g.tz,1.1),"#63ffae80",4),d(...t(g.x,g.z,1.8),...t(g.tx,g.tz,1.1),"#d2ffce",1.5)),a.textAlign="left",a.font='600 15px "Barlow Condensed"',a.lineWidth=3,a.strokeStyle="#14283b",a.fillStyle="#abffc6",a.strokeText(Math.ceil(g.amount),w+8,P+4),a.fillText(Math.ceil(g.amount),w+8,P+4)),d(w-5,P,w+5,P,"#aaffba",3),d(w,P-5,w,P+5,"#aaffba",3)}else if(g.type==="spawn"||g.type==="build"||g.type==="capture")h(g.x,g.z,.7+2.7*A,"#ffe4a9",2);else{const w=g.type==="death",[P,y]=t(w?g.x:g.tx,w?g.z:g.tz,.9),b=o*(w?1.04:.54);for(let I=0;I<(w?12:6);I++){const U=I*2.399+g.t*3,N=Math.cos(U)*b,V=Math.sin(U)*b,L=w?A*A*o*.4:0;d(P+N*A,y+V*A+L,P+N*(A+.28),y+V*(A+.28)+L,w?"#ffc178":"#ffe5a1",w?4:2)}}a.globalAlpha=1}function m(g){if(n.prefs.reduce||n.prefs.quality==="low"||g.map==="vale")return;const x=g.map==="frost",T=x?150:21;for(let A=0;A<T;A++){const[w,P,y,b]=eh[A],I=g.time*(1+b),U=(w*innerWidth+Math.sin(I*.84+A)*13+I*9)%innerWidth,N=(P*innerHeight+I*18)%innerHeight;a.fillStyle=x?"#ffffffa1":"#ffc355b9",a.beginPath(),a.ellipse(U,N,(x?1.4:3)*(1+y),1+y,I,0,6.3),a.fill()}}function f(g=0){l!==Math.min(window.devicePixelRatio,n.prefs.quality==="high"?2:1)&&u(),a.clearRect(0,0,innerWidth,innerHeight);const x=n.game;n.markers=[],o=innerHeight/e.cam.span,x.fog&&!g&&ld(a,x,t);const T=[...x.sites,...x.units].filter(U=>Mn(x,"blue",U)),A=new Map(T.map(U=>[U.id,U])),w=x.units.filter(U=>n.ids.includes(U.id)&&U.goal),P=A.get(n.estate),y=as(x,P),b=x.units.find(U=>n.ids.includes(U.id)&&(U.orders?.length||U.captureId)),I=(U,N,V)=>{let L=U;for(const[F,q]of N.entries()){const H=A.get(q.captureId)||q.waypoint||q.goal||q;if(!Number.isFinite(H.x+H.z))continue;const[ne,te]=t(H.x,H.z);a.setLineDash([7,5]),d(...t(L.x,L.z),ne,te,V,1.9),a.setLineDash([]);const le=H.kind?la(H)*o*r:0;a.beginPath(),a.arc(ne,te+le,10,0,Math.PI*2),a.fillStyle="#0d2035",a.fill(),a.strokeStyle=V,a.stroke(),a.fillStyle=V,a.font='600 14px "Barlow Condensed"',a.textAlign="center",a.textBaseline="middle",a.fillText(F+1,ne,te+le+.5),L=H}};if(b&&I(b,[b,...b.orders||[]],"#ffe6a1"),(P&&["Keep","Barracks"].includes(P.kind)||n.intent==="rally"||n.intent==="dispatch")&&I(P||x.sites[0],y,"#9ce6ff"),w.length&&!n.prefs.reduce){a.setLineDash([4,7]);for(const U of w.slice(0,6)){if(U.target||U.focus)continue;const N=U.path?.[0]||U.goal;d(...t(U.x,U.z),...t(N.x,N.z),"#f9ffec74",1)}a.setLineDash([])}if(x.rally&&!P){const[U,N]=t(x.rally.x,x.rally.z);h(x.rally.x,x.rally.z,.6,"#b1e5ff",1.5),d(U,N,U,N-26,"#343746",3),a.fillStyle="#55c9ff",a.beginPath(),a.moveTo(U,N-26),a.lineTo(U+17,N-20),a.lineTo(U,N-15),a.fill()}if(!g)for(const U of T)_(U);if(n.effects=n.effects.filter(U=>(U.life||(U.life=U.duration||{go:.72,cast:1,heal:.55,hit:.23,death:.45}[U.type]||.54),x.time+g-U.t>=U.life?!1:(v(U,x.time+g,A),!0))),g){const U=x.sites.slice(0,2).find(V=>V.hp===0),N=U?[U]:x.sites.filter(V=>V.kind==="Tower"&&V.team==="blue");for(const V of N)if(U){for(let L=0;L<52;L++){const[F,q,H]=eh[L],ne=zt((g-.2*q)/1.45,0,1),te=V.x+(F-.5)*ne*10,le=V.z+(q-.5)*ne*7,[Ie,Ge]=t(te,le,(1-ne)*2+ne*(1-ne)*H*10);a.globalAlpha=(1-ne)*.86,a.fillStyle=L%4===0?"#ffbc4f":L%3===0?"#5a4540":"#b09776",a.beginPath(),a.arc(Ie,Ge,o*(.08+ne*H*.59),0,Math.PI*2),a.fill()}a.globalAlpha=1}else h(V.x,V.z,2+g*2,"#ffe789",2.8,"#ffea9924")}if(n.intent==="heal"&&n.pointer){const{x:U,y:N}=n.pointer;h(...i(U,N),oa,"#8dffd4",2,"#63e6aa44")}if(m(x),n.drag&&!n.drag.pan){const{x:U,y:N,a:V,b:L}=n.drag;a.fillStyle="#86eaff33",a.strokeStyle="#cbf8ff",a.lineWidth=1,a.fillRect(U,N,V-U,L-N),a.strokeRect(U,N,V-U,L-N)}}function M(g){const x=n.game,T=g.team==="blue";if(g.type==="windup"||x.fog&&!T&&g.type!=="capture"&&(g.type==="raid"||!fh(x,"blue",g.x,g.z))||["protect","charge","precision"].includes(g.type)&&n.prefs.reduce)return;if(g.type==="upgrade"){if(!n.prefs.reduce&&g.improvement!=="Repair")for(const y of x.units)y.team===g.team&&Mn(x,"blue",y)&&n.effects.push({type:"equip",x:y.x,z:y.z,t:x.time,life:.56});T&&mt(g.improvement==="Repair"?bt(x,"Keep")+" repaired":(g.improvement==="Drill"?"Weapons and staves":An[g.improvement].title)+" upgraded · All troops equipped");return}const[A,w]=t(g.x,g.z),P=A>-30&&A<innerWidth+30&&w>-30&&w<innerHeight+70;if(g.type==="hit"&&(e.hit(g.targetId,x.time),g.targetId===x.sites[0].id&&(x.time<c||x.time-c>12)&&(c=x.time,mt("Your "+bt(x,"Keep")+" is under attack! · Return home",!0),Et("raid"))),g.type==="death"&&!n.prefs.reduce&&e.fall(g,x.time),g.type==="raid"&&mt("Red army advancing · "+g.count+" troops",!0),g.type==="ward"){mt("Ward broken · Destroy the red keep",!1,5500),Et("capture");return}if(g.type==="capture"&&g.team!=="neutral"&&mt(T?bt(x,g.kind)+" secured · "+(g.kind==="Fortress"?"+4 gold / s · Garrison active":"+2 gold / s"):"Red has captured a "+bt(x.ai,g.kind).toLowerCase(),!T),g.type==="improve"){!n.prefs.reduce&&P&&n.effects.push({...g,type:"build",t:x.time});return}g.type==="build"&&T&&mt(bt(x,g.kind)+" complete"+(g.kind==="Barracks"?At(x)?" · Equites and augurs unlocked":" · Knights and clerics unlocked":"")),g.type==="spawn"&&T&&n.prefs.hints&&!x.rally&&!x.sites.some(y=>y.route?.length)&&x.stats.trained===1&&mt("Reinforcement ready · Use Rally to direct recruits"),(P||g.type==="raid"||g.type==="capture"||T&&["build","spawn","cast"].includes(g.type))&&Et(g.type==="heal"?"blessing":g.type==="hit"&&(g.kind==="Knight"||g.kind==="Bastion"||g.kind==="Keep")?"impact":g.type),g.type!=="raid"&&(P||g.type==="shot"||g.type==="heal")&&n.effects.push({...g,t:x.time})}return{draw:f,event:M}}const li={effects:53,music:25,hints:!0,quality:"high",health:!1,edges:!1,reduce:matchMedia("(prefers-reduced-motion:reduce)").matches,...en.get("preferences",{})};document.body.classList.toggle("reduce",li.reduce);rM();for(let n=0;n<38;n++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*96+"%;top:"+Math.random()*110+"%;animation-delay:-"+Math.random()*9+"s",fe("#motes").append(e)}dc(li);window.addEventListener("pointerdown",ud);let ze;async function pM(){const n=fe("#field"),e=await Jv(n);e.setQuality(li.quality);let t=0,i=0,r=0,s=0,a=null;const o=()=>{t=performance.now(),i=0,r=0};ze={view:e,prefs:li,phase:"title",game:null,resetClock:o,start:d,save:h,redraw:u};const l=uM(ze),c=fM(ze);ze.resetInput=l.reset,ze.menu=lM(ze);function u(){!ze.game||ze.phase==="title"||ze.phase==="lost"||(e.render(ze.game,ze.hover?.id,li.reduce,ze.ids),c.draw(),l.update())}function h(){return!ze.game||ze.game.result?!1:(s=ze.game.time,ze.game.practice?!0:en.put("battle",{game:ze.game,cam:e.cam,ids:ze.ids,groups:ze.groups,speed:ze.speed}))}function d(v,m,f,M,g,x,T,A){const w=f?.game??Yd(v,m,M,g,x,T);if(A&&Ud(w,A),w.civ??="vale",w.ai.civ??="vale",fe(".objective").classList.toggle("roman",At(w)),fe(".economy span").dataset.tip=At(w)?"Gold • Income comes from your Forum, granaries and outposts":"Gold • Income comes from your keep, mills and captured towers",ze.resetInput(),Object.assign(ze,{game:w,phase:"playing",ids:f?.ids??Vn(w).map(P=>P.id),tab:"recruit",plot:null,estate:null,groups:f?.groups??{},speed:f?.speed??1,effects:[]}),e.setup(w.map),f?Object.assign(e.cam,f.cam):(e.home(),A&&innerWidth>innerHeight&&Object.assign(e.cam,{span:22,x:-17.2,z:4.6})),fe("#title").hidden=!0,fe("#hud").inert=!1,fe("#hud").classList.remove("fading"),fe("#hud").hidden=fe("#fx").hidden=!1,fe("#alerts").replaceChildren(),f)mt("Battle resumed · "+Math.floor(w.gold)+" gold");else if(w.practice)mt("Hold for 90s or clear all three waves · Practice won’t replace your save",!1,5800);else if(li.hints){const P=matchMedia("(pointer:coarse)").matches,y=w.chapter===2?"Build a bastion on the eastern plot to defend your keep":w.chapter===1?P?"Double-tap a guard, then tap a tower. Send rangers to the next.":"Double-click a guard, then right-click a tower. Send rangers to the next.":P?"Tap a tower to capture it with your army":"Right-click a tower to capture it with your troops";mt(At(w)?y.replace("guard","legionary").replace("rangers","archers").replace("bastion","fort").replace("keep","Forum"):y,!1,6400)}u(),o(),Et("capture"),h()||mt("Browser storage unavailable · This battle will not save",!0)}function p(v){const m=ze.game;for(i+=v*ze.speed;i>=1/30&&!m.result;)sf(m,1/30),i-=1/30;for(const f of m.events)c.event(f);if(m.events.length=0,m.result)if(Et(m.result),li.reduce)u(),ze.menu.finish();else{ze.phase="ending",ze.resetInput();const f=m.sites.slice(0,2).find(g=>g.hp===0),M=m.sites.find(g=>g.team==="blue"&&g.kind==="Tower");a={elapsed:0,initial:{...e.cam},target:f??(m.practice?Vn(m)[0]:m.chapter===1?M:null)??m.sites[0]},fe("#hud").inert=!0,fe("#hud").classList.add("fading")}else m.time-s>8&&h()}function _(v){const m=Math.max(0,Math.min(.2,(v-t)/1e3));if(t=v,sM(ze.phase==="playing"),ze.phase==="playing"&&(l.move(m),p(m),ze.phase==="playing"&&(v>=r&&(l.update(),r=v+100),e.render(ze.game,ze.hover?.id,li.reduce,ze.ids),c.draw())),ze.phase==="ending"){const{target:f,initial:M}=a;a.elapsed+=m;const g=1-(1-Math.min(1,a.elapsed/.76))**3;e.cam.x=M.x+(f.x-M.x)*g,e.cam.z=M.z+(f.z-1.9-M.z)*g,e.cam.span=M.span+(16-M.span)*g,e.render(ze.game,null,!1,[],a.elapsed),c.draw(a.elapsed),a.elapsed>=1.65&&(ze.menu.finish(),a=null)}requestAnimationFrame(_)}document.addEventListener("visibilitychange",()=>{document.hidden&&ze.phase==="playing"&&ze.menu.pause(),document.hidden&&ze.phase==="ending"&&ze.menu.finish()}),window.addEventListener("pagehide",()=>{ze.phase==="playing"&&h()}),window.addEventListener("resize",()=>{!ze.game||ze.phase==="title"||u()}),n.addEventListener("webglcontextlost",v=>{v.preventDefault(),ze.menu.lost()}),n.addEventListener("webglcontextrestored",()=>{ze.game&&!ze.game.result?(ze.menu.pause(),u()):ze.menu.title()}),requestAnimationFrame(_)}pM().catch(n=>{console.error(n),fe("#campaign").textContent="Retry loading",fe("#campaign").disabled=!1,fe("#campaign").onclick=()=>location.reload(),fe("#loaderror").textContent="The battlefield could not load. Check that hardware acceleration and WebGL 2 are enabled, then retry."});
