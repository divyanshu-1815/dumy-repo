const quotes = [
    "Believe you can and you're halfway there.",
    "Every moment is a fresh beginning.",
    "Turn your wounds into wisdom.",
    "Stay foolish to stay sane.",
    "Whatever you do, do it well."
];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quoteBox").innerText = quotes[randomIndex];
}
