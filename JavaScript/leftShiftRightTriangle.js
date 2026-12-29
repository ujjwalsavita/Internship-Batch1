//             * 
//           * * 
//         * * * 
//       * * * * 
//     * * * * * 
//   * * * * * * 
// * * * * * * * 

let row = 7;


for(let i = 1; i <= row ; i++){
    let student = "";

    for(let j = 1 ; j <= row - i ;j++){
        student += "  ";
    }
    for(let j = 1; j <= i; j ++){
        student += "* ";
    }
    console.log(student);
}