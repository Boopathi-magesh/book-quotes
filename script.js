const quotes = [
  {
    text: "It is our choices that show what we truly are, far more than our abilities.",
    author: "J.K. Rowling",
    book: "Harry Potter and the Chamber of Secrets"
  },
  {
    text: "Not all those who wander are lost.",
    author: "J.R.R. Tolkien",
    book: "The Fellowship of the Ring"
  },
  {
    text: "So it goes.",
    author: "Kurt Vonnegut",
    book: "Slaughterhouse-Five"
  }
];

let currentIndex = 0;
const quoteText = document.getElementById('quoteText');
const quoteMeta = document.getElementById('quoteMeta');

function showQuote(index) {
  const quote = quotes[index];
  quoteText.style.opacity = 0;
  quoteMeta.style.opacity = 0;

  setTimeout(() => {
    quoteText.textContent = `"${quote.text}"`;
    quoteMeta.textContent = `— ${quote.author}, ${quote.book}`;
    quoteText.style.opacity = 1;
    quoteMeta.style.opacity = 1;
  }, 300);
}

document.getElementById('nextBtn').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % quotes.length;
  showQuote(currentIndex);
});

document.getElementById('prevBtn').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + quotes.length) % quotes.length;
  showQuote(currentIndex);
});

document.getElementById('likeBtn').addEventListener('click', () => {
  alert('You liked this quote!');
});

document.getElementById('shareBtn').addEventListener('click', () => {
  alert('Share feature coming soon!');
});

showQuote(currentIndex);