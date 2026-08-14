//fuction is a reusable block of code that perform specific function
//function declaration or function
function name(){
    console.log('Example of  a fuction')
}
//calling a function / invocation
name()

//can pass parameters(placeholder for the value to be passed when the function is called) and arguments(the actual values)

function school(primary, secondary, university){
    console.log("I attended the folloing schools: "+ university +"," + primary +" and" + secondary)
}
school(' gakeu', ' njoguini', "Dedan kimathi")

//function return
function product(){
    return 10 * 2
}
let result =product()
console.log(result)
//function invocation calling a fuction MUST use the () signs 

function age(){
    return 21
}
console.log(age())

//function expreesion
//function stored in a variable
//should end with semicolon
const county = function(){
    return 'Laikipia is my home county'
};
console.log(county());
county()