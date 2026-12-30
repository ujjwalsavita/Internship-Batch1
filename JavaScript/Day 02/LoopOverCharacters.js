let n1 = 'a'.charCodeAt(0);
console.log(n1);
console.log(typeof n1);
let n2 = 'z'.charCodeAt(0);
console.log(typeof n2);
console.log(n2);

let row = 8;

// a 
// b b 
// c c c 
// d d d d 
// e e e e e 
// f f f f f f 
// g g g g g g g 
// h h h h h h h h 
for(let i = 1; i <= row ;i++){
    let student = ""
    for(let j = 1; j <= i ;j++){

        student += String.fromCharCode(n1) + " ";
        // console.log(typeof st);
        // console.log(String.fromCharCode(st));
    }

    n1++;
    console.log(student);
}



// let row = 8;


// for(let i = 1; i <= row ;i++){
//     let student = "";

//     for(let j = 1; j <= i; j++){
//         // student += j + " ";
//         if((i & 1) == 0){
//             student += `${i**3} `;
//         }
//         else{
//             student += `${i**2} `;
//         }
//     }
//     console.log(student);
// }

