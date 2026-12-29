const RANDOM_QUOTE_API_URL = "https://api.quotable.io/random";
// Built-in quotes keep the game playable when the quote API is unreachable
// (for example offline or when the third-party service is down).
const LOCAL_QUOTES = [
  "The quick brown fox jumps over the lazy dog.",
  "Practice makes progress, not perfection.",
  "Small steps every day lead to big changes.",
  "A good plan today is better than a perfect plan tomorrow.",
  "The only way to do great work is to love what you do.",
  "Learning never exhausts the mind; it only sharpens it.",
  "Every expert was once a beginner who kept going.",
  "Success is the sum of small efforts repeated day after day.",
  "Curiosity is the engine of achievement and discovery.",
  "Great things are done by a series of small things brought together.",
  "The best time to start was yesterday; the next best time is now.",
  "Your future is created by what you do today, not tomorrow.",
  "The more that you read, the more things you will know.",
  "Kind words can be short and easy to speak, but their echoes are endless.",
  "It always seems impossible until it is done.",
  "A journey of a thousand miles begins with a single step."
];
let lastLocalQuote = "";
const quoteDisplayElement = document.querySelector("#quoteDisplay");
const quoteInputElement = document.querySelector("#quoteInput");
const timerElement = document.querySelector("#timer");
const wordsPerMinuteElement = document.querySelector("#wpm");
const divider = document.querySelector("hr");

quoteInputElement.addEventListener("input", () => {
  const quoteArray = quoteDisplayElement.querySelectorAll("span");
  const valueArray = quoteInputElement.value.split("");
  let right = true;
  let count = 0;

  quoteArray.forEach((characterSpan, i) => {
    const character = valueArray[i];

    if (character == null) {
      characterSpan.classList.remove("right");
      characterSpan.classList.remove("wrong");
      right = false;
    } else if (character === characterSpan.textContent) {
      characterSpan.classList.add("right");
      characterSpan.classList.remove("wrong");
      divider.classList.remove("halp");
      count++;
    } else {
      characterSpan.classList.remove("right");
      characterSpan.classList.add("wrong");
      divider.classList.add("halp");
      right = false;
    }
  });

  let randomNumber = Math.round(count * 60  / (getTimerTime() * 5) * 10) / 10;

  if (isNaN(randomNumber)) {
    wordsPerMinuteElement.textContent = "0";
  } else {
    wordsPerMinuteElement.textContent = randomNumber;
  }

  if (right) getNextQuote();
});

function pickLocalQuote() {
const pool = LOCAL_QUOTES.filter(quote => quote !== lastLocalQuote);
lastLocalQuote = pool[Math.floor(Math.random() * pool.length)];
return lastLocalQuote;
}

async function getRandomQuote() {
try {
const response = await fetch(RANDOM_QUOTE_API_URL);
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const data = await response.json();
if (!data.content) throw new Error("Empty quote");
return data.content;
} catch (error) {
console.warn("Quote API unavailable, using a built-in quote.", error);
return pickLocalQuote();
}
}

async function getNextQuote() {
  const quote = await getRandomQuote();
  quoteDisplayElement.innerHTML = "";
  quote.split("").forEach((character) => {
    const characterSpan = document.createElement("span");
    characterSpan.textContent = character;
    quoteDisplayElement.appendChild(characterSpan);
  });
  quoteInputElement.value = null;
  startTimer();
}

let startTime;
let timerInterval = null;
function startTimer() {
clearInterval(timerInterval);
timerElement.textContent = 0;
startTime = new Date();
timerInterval = setInterval(() => {
timerElement.textContent = getTimerTime();
}, 1000)
}

function getTimerTime() {
  return Math.floor((new Date() - startTime) / 1000);
}

getNextQuote();
