//  const name1 = function() {
//         console.log("kalpesh")
//     }

//  setTimeout(name1, 2000);

// const h1 = document.querySelector('h1');
// const btn = document.querySelector('#btn');
// const btn2 = document.querySelector('#btn2');


// btn.addEventListener('click', function () {
//        const blink= setInterval(function () {


//         if (h1.innerHTML === 'kalpesh') {

//             h1.innerHTML = 'Dimpal'
//         }
//         else if (h1.innerHTML === 'Dimpal') {
//             h1.innerHTML = 'kalpesh'
//         }
//     }, 1000);
//     btn2.addEventListener('click', function () {
//         clearInterval(blink)
//     })

// })

// const body = document.querySelector("body")
// let change=null;
// btn.addEventListener('click', function () {

//     change = setInterval(function () {

//         rand1 = Math.floor((Math.random() * 255) + 1);
//         rand2 = Math.floor((Math.random() * 255) + 1);
//         rand3 = Math.floor((Math.random() * 255) + 1);

//         body.style.backgroundColor = `rgb(${rand1},${rand2},${rand3})`
//         body.style.color = `rgb(${rand2},${rand1},${rand3})`
//     }, 1000);
    
// })
// btn2.addEventListener('click', function () {
//         clearInterval(change)
//         change=null;
//     })

// rand1 = Math.floor((Math.random() * 255) + 1)
// rand2 = Math.floor((Math.random() * 255) + 1)
// rand3 = Math.floor((Math.random() * 255) + 1)






const body = document.querySelector("body");
const btn = document.querySelector("#btn");
const btn2 = document.querySelector("#btn2");

let change = null; // interval ID store karega

btn.addEventListener('click', function () {
    // agar interval already chal raha hai to naya mat banao
    if (change !== null) return;

    change = setInterval(function () {
        const rand1 = Math.floor(Math.random() * 255);
        const rand2 = Math.floor(Math.random() * 255);
        const rand3 = Math.floor(Math.random() * 255);

        body.style.backgroundColor = `rgb(${rand1}, ${rand2}, ${rand3})`;
        body.style.color = `rgb(${rand2}, ${rand1}, ${rand3})`;
    }, 1000);
});

btn2.addEventListener('click', function () {
    clearInterval(change);
    change = null; // reset karo taaki dobara start ho sake
});

















// let a = 60;

// for (let i = 1; i <= a; i++) {

//     const loop = setTimeout(function () {
//         h1.innerHTML = `${i}`
//     }, 1000 * i)


//     btn.addEventListener('click', function () {
//         clearTimeout(loop);
//     })
// }

// btn2.addEventListener('click', function () {
//     for (let i = 1; i <= a; i++) {

//         const loop = setTimeout(function () {
//             h1.innerHTML = `${i}`
//         }, 500 * i)


//         btn.addEventListener('click', function () {
//             clearTimeout(loop);
//         })
//     }

// })



// setTimeout(function(){
//     h1.innerHTML = "2"
// },1000)
// setTimeout(function(){
//     h1.innerHTML = "3"
// },2000)
// setTimeout(function(){
//     h1.innerHTML = "4"
// },3000)
// setTimeout(function(){
//     h1.innerHTML = "5"
// },4000)
// setTimeout(function(){
//     h1.innerHTML = "6"
// },5000)
// setTimeout(function(){
//     h1.innerHTML = "7"
// },6000)
// setTimeout(function(){
//     h1.innerHTML = "8"
// },7000)
// setTimeout(function(){
//     h1.innerHTML = "9"
// },8000)
// setTimeout(function(){
//     h1.innerHTML = "10"
// },9000)