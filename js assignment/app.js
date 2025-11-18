// Q,no ;1 - Alert 
alert("WELCOME TO MY FIRST JAVASCRIPT ASSIGNMENT")
//Explaination ; alert is used to show pop up message to  the user. It can be a message, warning, or recommendation about upcoming events


// Q,no ;2 - Variable for string
var myName =  "Muhammad Hussain"
console.log(myName)
//Explaination ; variable for string is used to assign name to a specfic informmation, name, or something which is gonna be used in some places of your bolck of code


// Q,no ;3 - Variable for Numbers
var num1 = 21
var num2 = 38
console.log(num1)
console.log(num2)
console.log(num1+num2)
//Explaination ; variable for nimber is used to assign name to a specfic number that can be password, date of birth,or maybe contact number etc which is gonna be used in some places of your bolck of code


// Q,no ;4 - Variable Names : Legal And Illegal
// 5 legal;
var myName = "Muhammad Hussain"
var adderss50 = "Number can come after the letters "
var $abc = "dollor sign can be used to assign variable"
var my_car = "under score is also permitted to use in variables"
var isAdmin = true

//Explaination; Legal variables are those forms of variables which are allowed  by the language

// 5 Illegal;
// var var = "Explaination; it is  prohibited because var is used to declear variables "
// var 56happy = "Explaination; numbers are not permitted to be used at the starting of the variable"
// var My-name = " Explaination; special characters are not alllowed except dollor and under score"
// var !important = "Explaination; contain sppecial character"
// var hello world = "Explaination; In variables we can not give space "

//Explaination; Illegal variables are those having prohibited character or those which does not follow the rules of assigning variables


// Q,no ;5 - Math Expression ; familiar  operators
var num_A = 23
var num_B = 45
console.log(num_A+num_B)// Explaination ; this arithematic operator is used to add two numbers
console.log(num_A-num_B)// Explaination ; this arithematic operator is used to substract two numbers
console.log(num_A*num_B)// Explaination ; this arithematic operator is used to multiply two numbers
console.log(num_A/num_B)// Explaination ; this arithematic operator is used to divide two numbers


// Q,no ;5 - Math Expression ; unfamiliar  operators
// part(a); Module operator
var num_type = 56
if(num_type%2==0){
    console.log("Congrates your given number is  even")
}
else{
    console.log('given number is odd')
}

// part(b) ; pre/post increment/decrement
var num_variation = 12
console.log(++num_variation)// Explaination ;pre increment is used to add a number in the given variable but the updated number would be shown in the same call 
console.log(num_variation++)// Explaination ;post increment is used to add a number in the given variable but the updated number would be shown in the next call
console.log(num_variation)
console.log(--num_variation)// Explaination ;pre decrement is used to substract a number in the given variable but the updated number would be shown in the same call
console.log(num_variation--)// Explaination ;post decrement is used to substract a number in the given variable but the updated number would be shown in the next call
console.log(num_variation)


// Q,no ;7 - concatenating


var first_name = "Muhammad"
var last_name = "Hussain"
console.log(first_name+''+last_name)
// Explaination ; concatenating is the  process of combining two variables in one function call by using + in simply words we add string


// Q,no ;8 - prompt
var user_favourite_color = prompt("Enter your favourite color")
console.log(user_favourite_color," Is my favourite color also.")
// Explaination ;prompt is used to take user input


// Q,no ;9 - if statement
var user_input = 10
if(user_input===10){
    console.log('you guessed it right')
}
// Explaination ;It applies condition in your statement


// Q,no ;10 - Comparasion operators
var number1=5
var number2="5"
if(number1==number2){// Explaination ;(==) is used to compare two numbers or strings  but it does not compare the class of variable.
    console.log('number are same')
}
if(number1===number2){// Explaination ;(===) is used to compare two numbers or strings  and it compare the class of variable. which gives accurate results
        console.log('number are same')

}
else{
            console.log('number are not same')

}


// Q,no ;11 - If , else and else if statement
var user_marks = prompt("Enter your obtained marks")
var total_marks = prompt("Enter your total marks")
var grade = (user_marks/total_marks)*100
if(grade >= 80){
                console.log('You got A grade')
}
elseif(  grade >= 60 );{
         console.log('you got B grade')

}
elseif(  grade >= 40);{
                console.log('you got C grade')

}
elseif(grade<=40);{
    console.log("try again")
}

// Explaination ;  if is used for condition and then if we want to add more conditions then we will use else if and at the end  we use else



