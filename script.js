const allColors = ["red", "green", "orange", "purple", "hsl(212, 20%, 16%)", "hsl(0, 0%, 34%)",
"#FF5733", "rgb(255, 206, 86)" ]
const form = document.getElementById("contactForm");
const button = document.getElementById("submit");

function changeColorAtRandom() {
  const randomIndex = Math.floor(Math.random() * allColors.length);
  return allColors[randomIndex];
}

button.addEventListener("click", function(event){

})

form.style.backgroundColor = changeColorAtRandom();