// 1 
// 1 2 1 
// 1 2 3 2 1 
// 1 2 3 4 3 2 1 
// 1 2 3 4 5 4 3 2 1 
// 1 2 3 4 5 6 5 4 3 2 1 
// 1 2 3 4 5 6 7 6 5 4 3 2 1 
// 1 2 3 4 5 6 7 8 7 6 5 4 3 2 1 


let row = 8;

for(let i = 1; i <= row ; i++){
    let student ="";

    //increasing
    for(let j = 1; j <= i ;j++){
        student += `${j} `;
    }

    //Decreasing
    for(let j = i - 1; j > 0 ;j--){
        student += `${j} `;
    }
    console.log(student);
}



console.log();
console.log("pyramind type vale bhiya niche side hai")
//               1 
//             1 2 1 
//           1 2 3 2 1 
//         1 2 3 4 3 2 1 
//       1 2 3 4 5 4 3 2 1 
//     1 2 3 4 5 6 5 4 3 2 1 
//   1 2 3 4 5 6 7 6 5 4 3 2 1 
// 1 2 3 4 5 6 7 8 7 6 5 4 3 2 1 

for(let i = 1; i <= row ; i++){
    let student ="";
    // space
    student = "  ".repeat(row - i);

    //increasing
    for(let j = 1; j <= i ;j++){
        student += `${j} `;
    }

    //Decreasing
    for(let j = i - 1; j > 0 ;j--){
        student += `${j} `;
    }
    console.log(student);
}


