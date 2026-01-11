function showMessage() {
  var text = document.getElementById("input").value;

  if (text == "") {
    alert("Please type something!");
  } else {
    document.getElementById("output").innerHTML = text;
  }
}