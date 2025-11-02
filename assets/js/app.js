console.log("js loaded!!");

// var
// let
// const

// var a;
// let b;
// const c = 3.14;

// console.log("var " + a);
// console.log("let " + b);
// console.log("const " + c);

// a = 10;
// b = "Kamal";
// c = 2;

// console.log("var " + a);
// console.log("let " + b);
// console.log("const " + c);

// function checkValues() {
//   var d = "Saman";
//   let e = 200;
//   const f = 2;
// }
// {
//   var d = "Saman";
//   let e = 200;
//   const f = 2;
// }

// console.log("var " + d);
// console.log("let " + e);
// console.log("const " + f);

// checkValues();

// let a = 10;
// let b = "Kamal";
// let c = true;
// let d = null
// let e;
// let f = {"name":"Amarapala","age":10}

// console.log("a = 10; " + typeof a);
// console.log("b = Kamal; " + typeof b);
// console.log("c = true " + typeof c);
// console.log("d = null " + typeof d);
// console.log("let e; " + typeof e);
// console.log( typeof f);

// let a =10;
// let b ="10";

// console.log(typeof a)
// console.log(typeof b)


// console.log(a==b);

// console.log(a===b);

// function greet(){
//     console.log("hello");
// }

// geert();

// let greet = function (){
//     console.log("hello");
// }

// console.log(typeof geert);

// greet()

// let greet =  () => {
//     console.log("hello");
// }









let heading = document.getElementById("greet_message");

let userName = document.getElementById("txt_userName");

function setUserName(){
    console.log("Saman");
    heading.innerText += "  " +userName.value;
}

