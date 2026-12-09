// runtime errors like division by 0'
// console.log("Start")
// let result=x+10 
// console.log("End")

// function divide(a,b)
// {
//     if(b==0)
//     {
//         throw new Error("Division by Zero");
//     }
//     return a/b;
// }
// try{
//     console.log(divide(10,0));
// }catch(error){
//     console.log(error.message);
//     console.log(error.name);
// }

// login validation
// function validation(username,password)
// {
//     if(username==" ")
//     {
//         throw new Error("Username cannot be blank");
//     }
//     if(password.length<3)
//     {
//         throw new Error("Invalid Password")
//     }
//     return true;
// }
// try{
//     validation(" ",12)
// }catch(e){
//     console.log(e.message);
// }

// try{
//     validation("Vaibhav",1234)
// }catch(e){
//     console.log(e.message);
// }

// try{
//     try{
//         throw new Error("Inner Error");
//     }
//     catch(e){
//         console.log("Inner Catch");
//         throw e;
//     }
// }catch(err){
//     console.log("Outer Catch");

// }


let balance=10000;
// function validateTransaction(amount)
// {
//     if(amount>balance)
//     {
//         throw new Error("Insufficient balance");
//     }
//     console.log("Transaction Successful");
// }
// try{
//     validateTransaction(500000);
// }
// catch(e){
//     console.log(e.message);
// }

class insufficientBalance extends Error{
    constructor(m){
        super(m);
        this.name="Balance Error";
    }
}
function validateTransaction(amount)
{
    if(amount>balance)
    {
        throw new insufficientBalance("Amount Exceed Balance");
    }
    console.log("Transaction Successful");
}
try{
    validateTransaction(500000);
}
catch(e){
    console.log(e.message);
    console.log(e.name)
}

