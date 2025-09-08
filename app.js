const display =  document.getElementById("display");
const buttons = document.querySelectorAll("button");

      function appendValue(value){
        display.value += value;
      }
      function clearDisplay(){
        display.value = "";
      }
      function calculate(){
        try{
          display.value = eval(display.value);
        }catch{
          display.value = "Error";
        }
      }

document.addEventListener("keydown", e => {
  if ((e.key >= "0" && e.key <= "9") || ["+", "-", "*", "/"].includes(e.key)) {
    display.value += e.key;
  } else if (e.key === "Enter") {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "Error";
    }
  } else if (e.key === "Backspace") {
    display.value = display.value.slice(0, -1);
  } else if (e.key === "Escape") {
    display.value = "";
  }
});