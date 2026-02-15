let level = 1;
const maxLevel = 6;

function levelUp(){
  if(level < maxLevel){
    level++;
    document.getElementById("levelBadge").textContent = "Level " + level;
    document.getElementById("maxMsg").textContent = "";
  } else {
    document.getElementById("maxMsg").textContent = "";
  }
}
