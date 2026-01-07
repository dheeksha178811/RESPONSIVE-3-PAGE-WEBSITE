// Responsive Book Store JS

// Show book details modal (for shop.html)
function showBookDetails(title) {
    window.location.href = 'book.html';
    // Optionally, pass book info via localStorage/sessionStorage for dynamic details
    localStorage.setItem('selectedBook', title);
}

// Add to cart (for book.html)
function addToCart() {
    alert('Book added to cart!');
}

// Contact form validation (for contact.html)
document.addEventListener('DOMContentLoaded', function() {
    var form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            var name = document.getElementById('name').value.trim();
            var email = document.getElementById('email').value.trim();
            var message = document.getElementById('message').value.trim();
            var msgDiv = document.getElementById('form-message');
            if (name && email && message) {
                msgDiv.textContent = 'Thank you for contacting us!';
                msgDiv.style.color = 'green';
                form.reset();
            } else {
                msgDiv.textContent = 'Please fill in all fields.';
                msgDiv.style.color = 'red';
            }
        });
    }

    // Dynamic book details (for book.html)
    if (window.location.pathname.includes('book.html')) {
        var selectedBook = localStorage.getItem('selectedBook');
        if (selectedBook) {
            document.getElementById('book-title').textContent = selectedBook;
            document.getElementById('book-author').textContent = selectedBook + ' Author';
            document.getElementById('book-description').textContent = 'Description for ' + selectedBook + '.';
        }
    }
});