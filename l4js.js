function validateName(){
  const name = document.getElementById("nameInput").value.trim();
  const msg = document.getElementById("message");

  if(name === ""){
    msg.className = "error";
    msg.textContent = "❌ Name cannot be empty!";
  } else {
    msg.className = "success";
    msg.textContent = "✅ Success! Welcome, " + name + "!";
  }
}