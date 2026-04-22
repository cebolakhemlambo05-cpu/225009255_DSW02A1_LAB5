function blendNow() {
  const output = document.getElementById("output");
  output.innerHTML = ""; 

  const surname = document.getElementById("surname").value;
  const font = document.getElementById("font").value;


  let position = "seq";
  document.getElementsByName("pos").forEach(radio => {
    if (radio.checked) {
      position = radio.value;
    }
  });

  let letters = surname.split("");


  if (position === "rev") {
    letters = letters.reverse();
  }

  letters.forEach((char, index) => {
    const span = document.createElement("span");
    span.className = "letter";
    span.textContent = char;

    span.style.fontFamily = font;

    if (position === "rand") {
      span.style.left = Math.random() * 300 + "px";
      span.style.top = Math.random() * 100 + "px";
    } else {
      span.style.left = (index + 1) * 15 + "px";
      span.style.top = (index + 1) * 15 + "px";
    }

    output.appendChild(span);
  });
}
