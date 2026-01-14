//conditions check

let num1=29;

let num2=98;

if(num1==num2){
    console.log("Similar values numbers ...")
}else{
    console.log("Not similar values numbers....")
}

if(num2 % 2 == 0){
    console.log("Even Number")
}

//student informations 

let name="Om"
let roll_no=3
let age = 21

console.log("-------Student Information--------- ","\n name :"+name , "\n roll_no : "+roll_no , "\n age :"+age)
//console.log("\n name :"+name , "\n roll_no : "+roll_no , "\n age :"+age)

//print all nos form 1 t0 30 

for (let i=1 ; i<=30 ; i++){
    console.log(i)
}


//pass or fail

let marks_of_student1=94;
let marks_of_student2=39;

if(marks_of_student1 > 35 && marks_of_student2 > 35){

    console.log("All studets are passed the exam... ")
}else{
    console.log("Not all students are passed...")
}

//change the value 


let a=30;
let b=a;

a=40;
// b=a;

console.log("a : "+a,", b : " +b)
document.writeln("a : "+a,", b : " +b)

