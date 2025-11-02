// CHAI & CODE ======> LECTURE 4 ---------------- Var, LET & CONST

// const accountID = 12345; 
// let accountEmail = "kalpesh.gmail.com"
// var accountPassword = "47695"
// accountCity = "Bharuch"

// console.log(accountID)

// DON'T USE VAR ALWAIS USE LET & CONST

// *************************LECTURE 5 ---------------- DATATYPES & ECMA*************************

// "use strict"; // treat all js code as a newer version 

// let a = 3;

// console.log(typeof(a), typeof null)

// *************************LECTURE 6 ---------------- Datatype Conversion Confusion*************************
// NaN - Not a number

// *************************LECTURE 7 ---------------- String convert to number*************************


// +++++++++++++++++++++++ LECTURE 12 ===> NUMBERS & MATHS **********************************        

// +++++++++++++++++++++++ LECTURE 13 ===> DATE & TIME ****************************************


// *********************************** ARRAYS *******************************************

// const myArr = [1,2,3,4,5]
// // console.log(myArr[0]); index properties

// console.log(typeof myArr)
// // myArr.push(8,9) ================> add new in last of Arrays
// // myArr.pop() ========> remove last Array Element

// // myArr.shift()========> remove first Array Element


// const newArr = myArr.join()
// console.log(myArr)
// console.log(newArr)

// const myObj = {
//     name : "kalpesh",
//     age : 23,
//     job : "Quality"
// }

// myObj.greetings = function(){
//     console.log("i am ")
//     return     ;
// }
// console.log(myObj.greetings())

// +++++++++++++++++++++++++++++ CONTROL FLOW +++++++++++++++++++++++++++ 

const box = document.querySelectorAll(".box");
const body = document.querySelector("body");

box.forEach(function (box){
    box.addEventListener("click", function(e) {
        if(e.target === "grey"){
            body.style.backgroundColor=e.target
        }
        
    })
}); 