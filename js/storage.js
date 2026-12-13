const StorageManager={key:'velocityx.v1',d:null,
def(){return{settings:{master:.8,music:.35,sfx:.8,quality:'high',difficulty:'1',sens:1,fps:false,shake:true,nick:'Player'},stats:{total:0,races:0,wins:0,hi:0,sel:0,colors:{},ach:{},bestPos:0,bestLap:0},players:{}}},
load(){const d=this.def();try{const s=JSON.parse(localStorage.getItem(this.key)||'{}');Object.assign(d.settings,s.settings);Object.assign(d.stats,s.stats);d.players=s.players||{}}catch(e){}this.d=d;return d},
save(){try{localStorage.setItem(this.key,JSON.stringify(this.d))}catch(e){}}};
