const btn1 = document.getElementById("mybtn");
const btn2 = document.getElementById("mybtn2");
const gradientBox = document.querySelector(".copycode");

let rgb1 = "#051937";
let rgb2 = "#008793";
gradientBox.innerHTML = `background: linear-gradient(to right, ${rgb1}, ${rgb2});`

const hexvalue = () =>{
    let myhexvalues ='0123456789abcdef';
    let colors = "#";
    for(let i=0; i<6; i++){
        colors = colors + myhexvalues[Math.floor(Math.random() * 16)];
    }
    return colors;
}

const setGradient = () => {
    gradientBox.textContent = `background: linear-gradient(to right, ${rgb1}, ${rgb2});`;
    document.body.style.background = `linear-gradient(to right, ${rgb1}, ${rgb2})`;
    btn1.textContent = rgb1;
    btn2.textContent = rgb2;
}

gradientBox.addEventListener('click', () => {
  navigator.clipboard.writeText(gradientBox.innerText)
  .then(() => {
    alert("Code copied successfully");
  })
  
})

btn1.addEventListener("click", () => {
  rgb1 = hexvalue();
  setGradient();
});

btn2.addEventListener("click", () => {
  rgb2 = hexvalue();
  setGradient();
});

