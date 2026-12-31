str = "CoDing Seekhoing";

console.log(str)

console.log(typeof str)

console.log(str.length)


// case method
str1 = str.toUpperCase();
console.log(str1)
console.log(str)

str2 = str.toLowerCase();
console.log(str2)
console.log(str)


str3 = "  hello ji, kaise hai ";
console.log(str3.trim().length)
console.log(str3.trimStart().length)
console.log(str3.trimEnd().length)
console.log(str3);

arr = str3.trim().split("");
console.log(typeof arr);
console.log(arr);

arr1 = Array.from(str);
console.log(arr1);


console.log(str.indexOf("ing"))
console.log(str.lastIndexOf("ing"))

console.log(str.includes("ing")) // true
console.log(str.includes("ingg")) // false

console.log(str.startsWith("ing")) // false
console.log(str.endsWith("ing")) // true

str4 = ""

if(str4 === ''){
    console.log("yes");
}else{
    console.log("No");
}


arr2 = [];
if(arr2 == []){
    console.log("yes");
}else{
    console.log("No++");
}


brr2 = arr2;
if(arr2 == brr2){
    console.log("yes**");
}else{
    console.log("No");
}



str5 = str.replace("Seekho", "SeeKho")
console.log(str5)


console.log(str.substring(3,8)) // start and end (end is not included)
console.log(str.substr(3,9)) // st to the count of character

console.log(str.slice(2,8))