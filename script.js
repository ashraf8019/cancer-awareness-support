// Fetch inspirational quotes from the Quotable API
async function fetchQuote() {
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    
    try {
        // Show loading state
        quoteText.textContent = 'Loading inspiring quote...';
        quoteAuthor.textContent = '';
        
        // Fetch from Quotable API
        const response = await fetch('https://api.quotable.io/random?tags=inspirational');
        
        if (!response.ok) {
            throw new Error('Failed to fetch quote');
        }
        
        const data = await response.json();
        
        // Display the quote
        quoteText.textContent = `"${data.content}"`;
        quoteAuthor.textContent = data.author.split(',')[0]; // Remove extra author info if present
        
    } catch (error) {
        console.error('Error fetching quote:', error);
        quoteText.textContent = '"In the middle of difficulty lies opportunity." - Albert Einstein';
        quoteAuthor.textContent = 'Albert Einstein';
    }
}

// Load a quote when the page loads
document.addEventListener('DOMContentLoaded', function() {
    fetchQuote();
});

// Handle contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Get the message element
    const formMessage = document.getElementById('formMessage');
    
    // Basic validation
    if (!name || !email || !message) {
        formMessage.textContent = 'Please fill in all fields.';
        formMessage.classList.add('error');
        formMessage.classList.remove('success');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        formMessage.textContent = 'Please enter a valid email address.';
        formMessage.classList.add('error');
        formMessage.classList.remove('success');
        return;
    }
    
    // Simulate form submission (since there's no backend)
    console.log('Form Data:', { name, email, message });
    
    // Show success message
    formMessage.textContent = `Thank you, ${name}! Your message has been received. We'll get back to you soon.`;
    formMessage.classList.add('success');
    formMessage.classList.remove('error');
    
    // Reset the form
    this.reset();
    
    // Hide the message after 5 seconds
    setTimeout(() => {
        formMessage.classList.remove('success');
    }, 5000);
});
