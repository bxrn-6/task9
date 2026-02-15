const correctDoor = 2;

  function checkDoor(doorNumber) {
    const resultBox = document.getElementById("result");

    if (doorNumber === correctDoor) {
      resultBox.className = "alert alert-success text-center";
      resultBox.innerHTML = "🎉 Correct! You picked the right door!";
    } else {
      resultBox.className = "alert alert-danger text-center";
      resultBox.innerHTML = "❌ Wrong door! Try again.";
    }
  }

  function restartGame() {
    const resultBox = document.getElementById("result");
    resultBox.className = "alert alert-secondary text-center";
    resultBox.innerHTML = "Choose a door to see the result.";
  }