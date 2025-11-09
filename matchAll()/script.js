let regexp = /t(e)(st(\d?))/g;
let str = "test1test2";
let array = [...str.matchAll(regexp)];
console.log(array[0]);