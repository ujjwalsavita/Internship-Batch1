// 1 
// 1 2 
// 1 2 3 
// 1 2 3 4 
// 1 2 3 4 5 
// 1 2 3 4 5 6 
// 1 2 3 4 5 6 7 
// 1 2 3 4 5 6 7 8 


let row = 8;


for(let i = 0; i < row ;i++){
    let student = "";

    for(let j = 0; j <= i; j++){
        // student += j + " ";
        student += `${j+1} `;
    }
    console.log(student);
}



// for(let i = 1; i <= row ;i++){
//     let student = "";

//     for(let j = 1; j <= i; j++){
//         // student += j + " ";
//         student += `${j} `;
//     }
//     console.log(student);
// }