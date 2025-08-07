function loadQuote() {
  fetch('/quote')
    .then(res => res.text())
    .then(quote => {
      document.getElementById('quote').innerText = quote;
    })
    .catch(err => {
      document.getElementById('quote').innerText = 'Failed to load quote.';
    });
}