const KEY='dimension-x-save-v1';
const defaults={nickname:'旅人',quality:'中',volume:0.5,sensitivity:0.002,unlocked:1,records:[],items:[],level:0,seed:'',position:null};
export function loadSave(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...defaults}}}
export function savePatch(patch){const s={...loadSave(),...patch};localStorage.setItem(KEY,JSON.stringify(s));return s}
export function saveGame(game){savePatch({level:game.levelIndex,seed:game.seed,position:game.player?.position?.toArray(),health:game.health,stamina:game.stamina,flashlight:game.flashlightEnergy,items:game.inventory?.items||[]})}
