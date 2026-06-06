let countEl = document.getElementById("count-el")
let countElg = document.getElementById("count-elg")

let countg =0
// 1. Start the counter at 0
let count = 0;

// Grab the HTML elements so we can change them
const countElQ = document.getElementById("countElQ");
const quarterBtn = document.getElementById("quarterBtn");

function handleQuarterClick() {
    // 2. Increment the count by 1
    count++;
    
    // 3. Update the text on the screen
    countElQ.textContent = count;
    
    // 4. Check if we've reached 4
    if (count >= 4) {
        // Hide the button completely
        quarterBtn.style.display = "none"; 
    }
}


function resetGame() {
    // Reset the internal counter variable
    count = 1;
    
    // Update the screen text back to 0
    countElQ.textContent = count;
    
    // Bring the "Click Me" button back to life!
    quarterBtn.style.display = "inline-block"; 
    countElg.textContent=0
    countEl.textContent=0
    resetTimer();

}


let timerId = null;
const START_TIME = 900000; // 15 minutes in milliseconds (15 * 60 * 1000)
let timeLeft = START_TIME;

// Helper function to turn raw milliseconds into MM:SS:MS text format
function formatTime(ms) {
    if (ms <= 0) return "00:00:00";

    let minutes = Math.floor(ms / 60000);
    let seconds = Math.floor((ms % 60000) / 1000);
    let milliseconds = Math.floor((ms % 1000) / 10); // Get top 2 digits of MS

    // Pad with leading zeros so it looks like a digital clock (e.g., 09:05:02)
    let mm = minutes.toString().padStart(2, '0');
    let ss = seconds.toString().padStart(2, '0');
    let msDisplay = milliseconds.toString().padStart(2, '0');

    return `${mm}:${ss}:${msDisplay}`;
}

// 1. Triggered by id="timerstart"
function startTimer() {
    const timerEl = document.getElementById("timerEl");

    // Only start a new interval if one isn't already actively running
    if (timerId === null && timeLeft > 0) {
        timerId = setInterval(function() {
            timeLeft -= 10; // Subtract 10ms every tick

            if (timerEl) {
                timerEl.textContent = formatTime(timeLeft);
            }

            // If the countdown hits zero, stop everything
            if (timeLeft <= 0) {
                clearInterval(timerId);
                timerId = null;
                alert("Time is up!");
            }
        }, 10); // Run every 10 milliseconds for smooth MS tracking
    }
}

// 2. Triggered by id="timerstop"
function stopTimer() {
    clearInterval(timerId);
    timerId = null; // Clear the ID so startTimer knows it can resume
}

// 3. Triggered by id="resettimer"
function resetTimer() {
    // First, pause the timer if it's running
    clearInterval(timerId);
    timerId = null;

    // Reset the time variable back to 15 minutes
    timeLeft = START_TIME;

    // Update the display back to the starting view
    const timerEl = document.getElementById("timerEl");
    if (timerEl) {
        timerEl.textContent = formatTime(START_TIME);
    }
}

function sub() {
	count  = count - 1
	countEl.textContent = count
}

function increment1() {
	count  = count + 1
	countEl.textContent = count
}

function increment2() {
	count  = count + 2
	countEl.textContent = count
}

function increment3() {
	count  = count + 3
	countEl.textContent = count
}


function subg() {
	countg  = countg - 1
	countElg.textContent = countg
}

function incrementg1() {
	countg  = countg + 1
	countElg.textContent = countg
}

function incrementg2() {
	countg  = countg + 2
	countElg.textContent = countg
}

function incrementg3() {
	countg  = countg + 3
	countElg.textContent = countg
}


console.log("Let's count your baskets")