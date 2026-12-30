// 8 7 6 5 4 3 2 1 
// 7 6 5 4 3 2 1 
// 6 5 4 3 2 1 
// 5 4 3 2 1 
// 4 3 2 1 
// 3 2 1 
// 2 1 
// 1 


let row = 8;
// str = `CoDing Seekho ${row}`
// console.log(str)

for(let i = row; i >= 1; i--){
    let student = "";

    for(let j = i; j > 0; j--){
        student += `${j} `;
    }

    console.log(student);
}