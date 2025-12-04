let body = document.querySelector('body'),
DarkBtn = document.querySelector('.nav-btn2'),
LightBtn = document.querySelector('.nav-btn1'),
logo = document.querySelector('.logo'),
a = document.querySelector('.a'),
a2 = document.querySelector('.a2'),
a3 = document.querySelector('.a3'),
h1 = document.querySelector('.h1'),
p = document.querySelector('p')

DarkBtn.addEventListener("click", () => {
    body.style.backgroundColor = "black"
    logo.style.color = 'white'
    a.style.color = 'white'
    a2.style.color = 'white'
    a3.style.color = 'white'
    h1.style.color = 'white'
    p.style.color = 'white'
})

LightBtn.addEventListener("click", () => {
    body.style.backgroundColor = "#C4B5A5"
    logo.style.color = 'black'
    a.style.color = 'black'
    a2.style.color = 'black'
    a3.style.color = 'black'
    h1.style.color = 'black'
    p.style.color = 'black'
})