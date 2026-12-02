let seconds = 0; //seconds
let interval = null; // tracks timer
let isRunning = false; //if timer going
let currentTimer = "stopwatch"; //default stopwatch can switch to countdown
let inputTime = 0; //time inputted from html
let totalInput = 0; //input added together (to seconds)

//html elements from tracker.html
const timerDisplay = document.getElementById("timer-display");
const toggleBtn = document.getElementById("toggle-btn");
const resetBtn = document.getElementById("reset-timer");
const expectBtn = document.getElementById("expect-input")

const hourExpect = document.getElementById("hour-input");
const minuteExpect = document.getElementById("minute-input");
const secondExpect = document.getElementById("second-input");

//formats time
function formatTime(seconds) {

  //gets time as hours, mins, secs
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  //returns time formatted (padStart adds 0 if time variable is single digit)
  return (
    String(hours).padStart(2, "0") +
    ":" +
    String(minutes).padStart(2, "0") +
    ":" +
    String(remainingSeconds).padStart(2, "0")
  ); //end of return
} //end of formatTiem()

// Updates timer display
const updateDisplay = () => {
  timerDisplay.textContent = formatTime(seconds); //sets html to current time
};

// Updates every second (1000)
const startTimer = () => {
  //setInterval repeatedly executes every 1 sec until stopped
  interval = setInterval(() => {
    //if currentTimer is stopwatch add 1 to seconds
    if (currentTimer == "stopwatch") {
      seconds++; //adds 1 to seconds
    } else {
      //currentTimer is countdown - if seconds greater than 0 minus one from seconds
      if (seconds > 0) {
        seconds--; //minus 1 from seconds
      } else {
        clearInterval(interval); //ends setInterval()
        interval = null; //sets interval to null
        isRunning = false; //sets isRunning to false
        toggleBtn.innerHTML = '<i class="bi bi-play display-1"></i>'; //pauses timer on html
      } //end of else
    } //end of else
    updateDisplay(); //updates html display
  }, 1000); //end of interval
}; //end of startTimer

// Toggle button (on click)
toggleBtn.addEventListener("click", () => {
  //if isRunning is true
  if (isRunning) {
    // Pause
    clearInterval(interval); //ends interval (pauses)
    interval = null; //sets interval to null
    toggleBtn.innerHTML = '<i class="bi bi-play display-1"></i>'; //pauses timer on html
    isRunning = false; //sets isRunning to false
  } else {
    // Play
    startTimer(); //starts timer
    toggleBtn.innerHTML = '<i class="bi bi-pause display-1"></i>'; //plays timer on html
    isRunning = true; //sets isRunning to true
  } //end of else
}); //end of toggleBtn

//resets timer (on click)
resetBtn.addEventListener("click", () => {
  saveHistory(); //saves current time to html
  clearInterval(interval); //ends interval (pauses)
  interval = null; //sets interval to null

  //if currentTimer is stopwatch
  if (currentTimer == "stopwatch") {
    seconds = 0; //set seconds to 0
  } else {
    seconds = inputTime; //set timer to user input
  } //end of else
  updateDisplay(); //updates html display

  toggleBtn.innerHTML = '<i class="bi bi-play display-1"></i>'; //pauses timer on html
  isRunning = false; //sets isRunning to false
}); //end of resetBtn

//switch between countdown/stopwatch (forEach runs for every option)
document.querySelectorAll('input[name="options"]').forEach((radio) => {
  //waits for click on radio (stopwatch/countdown on html)
  radio.addEventListener("change", () => {
    saveHistory(); //displays current time on history
    clearInterval(interval); //ends interval
    interval = null; //sets interval to null

    seconds = 0; //sets seconds to 0
    updateDisplay(); //updates display

    toggleBtn.innerHTML = '<i class="bi bi-play display-1"></i>'; //pauses timer on html
    isRunning = false; //sets isRunning to false

    //if radio is stopwatch
    if (radio.id === "stopwatch-btn") {
      currentTimer = "stopwatch"; //set currentTimer to stopwatch
      document.getElementById("expect-switch").innerText = "Set goal time:"; //set expected on html
    } else if (radio.id === "countdown-btn") {
      currentTimer = "countdown"; //set currenttimer to countdown
      document.getElementById("expect-switch").innerText = "Set countdown start time:"; //set expected on html
      inputTime = totalInput; //sets inputTime to totalInput
      seconds = inputTime; //sets seconds to inputTime
      updateDisplay(); //updates display
    } //end of else if
  }); //end of radio
}); //end of for each radio

//saves history to html
function saveHistory() {
  //gets html elements
  const template = document.getElementById("history-timer");
  const container = document.getElementById("history-container");

  const newHistory = template.content.cloneNode(true); //clones template from html

  //variables for newHistory template
  const type = newHistory.querySelector("#type-time");
  const expected = newHistory.querySelector("#expected-time");
  const actual = newHistory.querySelector("#actual-time");

  //if currentTimer is stopwatch
  if (currentTimer == "stopwatch") {
    //sets html elements
    type.textContent = "Stopwatch"; 
    expected.textContent = formatTime(totalInput);
    actual.textContent = formatTime(seconds);
  } else {
    //sets html elements
    type.textContent = "Countdown";
    expected.textContent = formatTime(inputTime);
    actual.textContent = formatTime(inputTime - seconds);
  } //end of else
  //if currentTimer is stopwatch and no time for timer past, don't save
  if (currentTimer == "stopwatch" && seconds == 0) {
    return; //ends function
  } //end of if
  //if currenttimer is countdown and no time for timer past, don't save
  if (currentTimer == "countdown" && inputTime - seconds == 0) {
    return; //ends function
  } //end of if
  container.appendChild(newHistory); //adds newHistory template to html
} //end of saveHistory()

//on input update display
expectBtn.addEventListener("input", () => {
  //html elements
  const currentHour = Number(hourExpect.value) || 0;
  const currentMinute = Number(minuteExpect.value) || 0;
  const currentSecond = Number(secondExpect.value) || 0;

  totalInput = (currentHour * 3600) + (currentMinute * 60) + currentSecond; //gets input to seconds

  //if currentTimer is countdown update timer
  if(currentTimer == "countdown"){
    //updates timer in html
    inputTime = totalInput;
    seconds = inputTime;
    updateDisplay();
  } //end of if
}) //end of expectBtn