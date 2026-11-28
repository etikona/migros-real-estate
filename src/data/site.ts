// DEMO DATA — swap for CMS/DB. Unsplash photo IDs; every <Img> falls back to a styled plate if one fails.
export const PHONES=['+383 45 474 404','+383 44 170 165'];
export const WA='https://wa.me/38345474404';
export const HERO='photo-1600607687939-ce8a6c25118c';
export const POOL=['photo-1600607687920-4e2a09cf159d','photo-1600596542815-ffad4c1539a9','photo-1600585154340-be6161a56a0c','photo-1600566753190-17f0baa2a6c3','photo-1613490493576-7fde63acd811','photo-1512917774080-9991f1c4c750','photo-1564013799919-ab600027ffc6','photo-1560448204-e02f11c3d0e2','photo-1502672260266-1c1ef2d93688','photo-1545324418-cc1a3fa10c00'];
export type L={id:string;mode:'buy'|'rent';type:'apt'|'house'|'land';loc:string;price:number;beds:number;baths:number;m2:number;imgs:string[]};
const P=POOL;
export const listings:L[]=[
{id:'d1',mode:'buy',type:'apt',loc:'Dardania',price:145000,beds:2,baths:1,m2:78,imgs:[P[8],P[7],P[9]]},
{id:'d2',mode:'buy',type:'house',loc:'Fushë Kosovë',price:260000,beds:4,baths:3,m2:190,imgs:[P[0],P[1],P[7]]},
{id:'d3',mode:'rent',type:'apt',loc:'Qendra',price:650,beds:1,baths:1,m2:52,imgs:[P[7],P[8],P[9]]},
{id:'d4',mode:'rent',type:'house',loc:'Veternik',price:900,beds:3,baths:2,m2:140,imgs:[P[2],P[3],P[7]]},
{id:'d5',mode:'buy',type:'apt',loc:'Arbëria',price:189000,beds:3,baths:2,m2:96,imgs:[P[9],P[8],P[7]]},
{id:'d6',mode:'buy',type:'house',loc:'Podujevë',price:320000,beds:5,baths:4,m2:260,imgs:[P[4],P[5],P[6]]}];
export const locations=['Dardania','Arbëria','Veternik','Qendra','Fushë Kosovë','Podujevë'];
export const locImg:Record<string,string>={Dardania:P[9],Arbëria:P[8],Veternik:P[3],Qendra:P[7],'Fushë Kosovë':P[1],Podujevë:P[6]};
