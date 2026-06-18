const par1 = document.querySelector(`#p1`);
const par2 = document.querySelector(`#p2`);
const par3 = document.querySelector(`#p3`);
const allPar = document.querySelectorAll(`p`);

const button1 = document.querySelector(`.colorChange`);
const button2 = document.querySelector(`.toggleBold`);
const button3 = document.querySelector(`.toggleP`);

function randomColor() {
    const r = Math.floor(Math.random() * 255 + 1);
    const g = Math.floor(Math.random() * 255 + 1);
    const b = Math.floor(Math.random() * 255 + 1);
    
    return `rgb(${r}, ${g}, ${b})`;
}

button1.addEventListener(`click`, function(){
    par1.style.color = randomColor();
    par2.style.color = randomColor();
    par3.style.color = randomColor();
});

button2.addEventListener(`click`, function(){
    allPar.forEach(p => p.classList.toggle(`boldText`));
});

button3.addEventListener(`click`, function(){
    allPar.forEach(p => p.classList.toggle(`toggleText`));
});



