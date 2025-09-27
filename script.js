let display = document.getElementById("display");


function openCalculator() {
  document.getElementById("launcher").style.display = "none";
  document.getElementById("calculator").classList.remove("hidden");
}


function appendValue(value) {
  if (display.innerText === "0") {
    display.innerText = value;
      } else {
        display.innerText += value;
    }
}

    function clearDisplay() {
  display.innerText = "0";
  }

  function deleteLast() {
    let current = display.innerText;
    display.innerText = current.length === 1 ? "0" : current.slice(0, -1);
  }
