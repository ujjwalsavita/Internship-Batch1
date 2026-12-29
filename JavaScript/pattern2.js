// * *     * * 
// * * * * * * 
// * * * * * * 
// * *     * * 
// * *     * * 
// * *     * * 
// * * * * * * 
// * *     * * 


let row = 8;
let col = 6;

for(let i = 1; i <= row; i++){
    let student = "";

    for(let j = 1; j <= col ; j++){
        if(i == 2 || i == 3 || i == row - 1 || 
            j == 1 || j == 2 || j == col -1 || j == col){
                student += "* "
            }
            else{
                student += "  "
            }
    }

    console.log(student);
}