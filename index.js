// 1st attempt

/* let numero = Math.floor(Math.random()*101)
let coins = 5
console.log(numero)

let tentativa = window.prompt("Guess a number from 1 to 100")
let tentnum = Number(tentativa)

while(coins != 0){
    while(tentnum != numero)
        if(isNaN(tentnum)){
            window.alert(`${tentativa} is not a number!`)
            tentativa = window.prompt("Guess a number from 1 to 100")
            tentnum = Number(tentativa)
        }
        else{
            if(tentnum > 100 || tentnum < 1){
                tentativa = window.prompt("Please, try a valid number")
                tentnum = Number(tentativa)
                
            }
            else{
                coins --
                console.log(coins)
                tentativa = window.prompt("WRONG! Try again")
                tentnum = Number(tentativa)
                if(coins == 0){
                    window.alert(`Sorry, you lost! The number was ${numero}`)
                    break
                }
            }
        }
    break
}

if(tentnum == numero){
    window.alert(`Congratulations! You guessed the number ${numero}!`)
} */

// 2nd attempt

/*let numero = Math.floor(Math.random()*101)
coins = 5
console.log(numero)

for(coins; coins >= 0;){
    let tentativa = window.prompt("Guess a number between 1 and 100")
    tentnum = Number(tentativa)

    if(isNaN(tentnum)){
        window.alert(`${tentativa} is not a number.`)
    }
    else if(tentnum > 100 || tentnum < 0){
        window.alert(`${tentnum} is not a valid number.`)
    }
    else if(coins == 0){
        window.alert(`Sorry, your coins are now empty. The number was ${numero}`)
        break
    }
    else if(tentnum != numero){
        coins --
        window.alert(`Wrong number! You have ${coins+1} coins`)
    }
    else if(tentnum == numero){
        window.alert(`Congratulations! You guessed the number ${numero}! :D`)
        break
    }
}*/

//3rd attempt

let numero = Math.floor(Math.random() * 101);
let coins = 5;

for (let i = coins; i >= 0; i--) {
    let tentativa = window.prompt(`Guess a number (0-100). Left attempts: ${i + 1}`);
    let tentnum = Number(tentativa);

    if (isNaN(tentnum)) {
        window.alert("Not a number! Try again.");
        i++;
    } 
    else if (tentnum < 0 || tentnum > 100) {
        window.alert("Invalid range!");
        i++;
    } 
    else if (tentnum === numero) {
        window.alert(`Congratulations! You won!`);
        break;
    } 
    else if (i === 0) {
        window.alert(`Game Over! The number was ${numero}`);
    } 
    else {
        if(tentnum > numero){
            window.alert(`Too high, try again! You  have ${i} attempts left`)
        }
        else{
            window.alert(`Too low, try again! You have ${i} attempts left.`);
        }
    }
}