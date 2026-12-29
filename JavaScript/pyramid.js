//                 * 
//               * * * 
//             * * * * * 
//           * * * * * * * 
//         * * * * * * * * * 
//       * * * * * * * * * * * 
//     * * * * * * * * * * * * * 
//   * * * * * * * * * * * * * * * 
// * * * * * * * * * * * * * * * * * 

let row =  9;


for(let i = 1; i <= row ; i++){
    let student = "";

    for(let j = 1 ; j <= row - i ;j++){
        student += "  ";
    }
    for(let j = 1; j <= 2*i-1; j ++){
        student += "* ";
    }
    console.log(student);
}