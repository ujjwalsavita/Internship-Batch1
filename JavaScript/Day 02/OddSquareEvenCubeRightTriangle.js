let row = 8;


for(let i = 1; i <= row ;i++){
    let student = "";

    for(let j = 1; j <= i; j++){
        // student += j + " ";
        if((i & 1) == 0){
            student += `${i**3} `;
        }
        else{
            student += `${i**2} `;
        }
    }
    console.log(student);
}