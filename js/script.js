// Visualizzare in pagina 5 numeri casuali. Da lì parte un timer di 30 secondi.
// Dopo 30 secondi i numeri scompaiono e appaiono invece 5 input in cui l'utente deve inserire
//  i numeri che ha visto precedentemente, nell'ordine che preferisce.

// Dopo che sono stati inseriti i 5 numeri, il software dice quanti e quali dei numeri 
// da indovinare sono stati individuati.

// prendo tutti gli elementi che mi servono

const numCountdown = document.getElementById("countdown")
let numList = document.getElementById("numbers-list")
const form = document.getElementById("answers-form")
const casualNumber = document.querySelector(".form-control")
const startButton = document.querySelector(".btn")


// countdown
let timer;





// funzione per creare un array di tot numeri univoci

/**
 * Game setup
 */

const numInRange = genRandomNumInRange(1, 50, 5)

function genRandomNumInRange(min, max, tot) {
    let arrNum = [] 
    while(arrNum.length < tot) {
      const minCeiled = Math.ceil(min);
      const maxFloored = Math.floor(max);
      const randNumber = Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
      
      if (!arrNum.includes(randNumber)) {
        arrNum.push(randNumber)
      }
    }

    return arrNum;
}; 




/**
 * Start game
 */
startButton.addEventListener("click", () => {

    
    startButton.disabled = true;
    
    // show numInRange 
    numList.innerHTML = numInRange
    
    
    // timer che parte da 10
    let seconds = 3;
    numCountdown.innerText = seconds;
    
    
    timer = setInterval(() => {
        seconds--;
        numCountdown.innerText = seconds;
        
        if (seconds === 0) {
            
            clearInterval(timer);
            form.classList.remove("d-none");
            numList.classList.toggle("d-none")

            // hide numInRange
            // show input form

        }
    }, 1000);

});








