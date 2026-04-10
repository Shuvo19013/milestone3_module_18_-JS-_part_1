let a=5;
let b=7;
//let c;
console.log(a,b);

// c=a;
// a=b;
// b=c;

const temp=a;
a=b;
b=temp;
console.log(a,b);

console.log('//------------------//')

///// OR////

let x=5;
let y=7;

console.log(x,y);

[x,y]=[y,x];
console.log(x,y);