let coins = 0;

const coinsDisplay = document.getElementById("coins");
const minusBtn = document.getElementById("minusBtn");
const plusBtn = document.getElementById("plusBtn");


function updateCoins(){
  coinsDisplay.textContent = coins;
}


plusBtn.addEventListener("click", function(){
  coins++;
  updateCoins();
});

minusBtn.addEventListener("click", function(){
  if(coins > 0){
    coins--;
    updateCoins();
  }
});