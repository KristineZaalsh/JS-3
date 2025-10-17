let numb1 =5;
let square1;
if (numb1 === 5) {
    square1= numb1 * numb1;
    console.log(25);
    
   } else{
    console.log("error");
    
   }; 


let numb2 =8;
let square2;
if (numb2 === 5) {
    square2= numb2 * numb2;
    console.log(25);
} else{
    console.log("error");
    
};



let c = 1;
let f = (c*(9/5))+32;
console.log("Value of the temperature in Fahrenheit is " + f);


function sayHello() {
    console.log("Hello world");
    
    
};
sayHello();


function user(number, first, last){
    if(number ===undefined){
        console.log("You're missing a required parameter");
    }else if(number >=18,first===undefined,last===undefined){
        console.log(`Thank you! Your request has been accepted`);
        
    }else{ 
        console.log(`Error`);
        
    }

        
}
user();


function leapYear(year) {
    if((year / 4 === 0 && year / 100 !==0)){
       console.log("input year:",year, "Is a Leap Year");
       
        
    } else {
        console.log("input year:",year,"is not a Leap year");
        
    }
    
};
leapYear();
























