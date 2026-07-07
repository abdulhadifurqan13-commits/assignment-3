const Prompt = prompt("Write any odd or even number:");
console.log(Prompt);



function marks() {
    let marks = Number(prompt("Enter your marks: "));
    if (marks >= 50) {
        alert("You have passed the exam!");
    } else {
        alert("You have failed the exam!");
    }
}

marks();



var login = prompt("Enter your username: ");
var email = prompt("Enter your email: ");
var password = prompt("Enter your password: ");
prompt("Confirm your password: ");
alert("login successful");