const atlases = {
  "professions": { cols: 5, rows: 1 },
  "opportunities-a": { cols: 5, rows: 3 },
  "opportunities-b": { cols: 5, rows: 3 },
  "temptations": { cols: 2, rows: 2 },
  "events-a": { cols: 5, rows: 5 },
  "events-b": { cols: 5, rows: 5 },
  "events-c": { cols: 5, rows: 5 },
  "events-d": { cols: 5, rows: 5 },
  "events-e": { cols: 2, rows: 2 },
};
const illustratedIds = {
  "professions": ["fnb","clerk","gig","engineer","doctor"],
  "opportunities-a": ["e1","e2","e3","e4","e5","e6","e7","e8","r6","b1","b2","b3","b4","b6","b7"],
  "opportunities-b": ["b8","b9","b10","c1","c2","c3","c4","c5","c6","r7","c7","new_etf_div","new_side_hustle","new_realestate","new_skill_upgrade"],
  "temptations": ["car","home","doodad","raise"],
};
const eventAtlases = ["events-a","events-b","events-c","events-d","events-e"];

function tile(atlas,index){
  const {cols,rows}=atlases[atlas];
  return {url:`${import.meta.env.BASE_URL}game-art/${atlas}.jpg`,cols,rows,col:index%cols,row:Math.floor(index/cols)};
}
function artById(atlas,id){
  const index=illustratedIds[atlas].indexOf(id);
  return index>=0 ? tile(atlas,index) : null;
}
export function professionArt(id){
  return artById("professions",id);
}
export function cardArt(card){
  if(card.evt){
    const atlas=eventAtlases[Math.floor(card.eventIndex/25)];
    return atlas ? tile(atlas,card.eventIndex%25) : null;
  }
  if(card.trap) return artById("temptations",card.id);
  return artById("opportunities-a",card.id)||artById("opportunities-b",card.id);
}
export function renderArt(art,className){
  if(!art) return "";
  const {url,cols,rows,col,row}=art;
  const x=cols>1 ? col*100/(cols-1) : 0;
  const y=rows>1 ? row*100/(rows-1) : 0;
  return `<span class="game-art ${className}" aria-hidden="true" style="background-image:url('${url}');background-size:${cols*100}% ${rows*100}%;background-position:${x}% ${y}%"></span>`;
}
