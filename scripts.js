const name = "Dotel";


console.log("Your name is Dr " + name)

if (true) {
    var standardGreeting = "Hello!";
}
console.log(standardGreeting); // Logs: "Hello!"

if (true) {
    let secureGreeting = "Hi there!";
    const secretCode = 1234;
}
//console.log(secureGreeting); // ❌ Error! secureGreeting is not defined
//console.log(secretCode); // ❌ Error! secretCode is not defined



let name1 = `Ben Matiko`
console.log(name1)

let isLoggedIn = true

if(!isLoggedIn){
    const name3 = `Dotel`
    console.log(`Welcome, ${name3}`)
}else{
    console.log(`Please log in to proceed!`)
}