let row = 8;


for(let i = row ; i >= 1; i--){
    let student = "";
    for(let j = 1 ; j <= i ; j++){
        student += "* ";
    }
    console.log(student);
}