// Contact form submission using EmailJS
// Emails are sent directly from the frontend without a backend server

(function() {
    // EmailJS Configuration
    const EMAILJS_PUBLIC_KEY = 'a2qUr4eZoi3ue6gCT';
    const EMAILJS_SERVICE_ID = 'service_pxg8i3t';
    const EMAILJS_TEMPLATE_ID = 'template_w0ocbdc';

    // Recipient email is configured in EmailJS template settings

    // Initialize EmailJS
    emailjs.init(EMAILJS_PUBLIC_KEY);

    // Get form elements
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.querySelector('.contact-submit-btn');

    // Handle form submission
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Get form values
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        // Validate fields
        if (!name || !email || !message) {
            showStatus('Please fill in all fields.', 'error');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showStatus('Please enter a valid email address.', 'error');
            return;
        }

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span><i class="fa fa-spinner fa-spin"></i>';

        // Prepare template parameters
        const templateParams = {
            from_name: name,
            from_email: email,
            message: message
        };

        // Send email using EmailJS
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
            .then(function(response) {
                console.log('Email sent successfully!', response.status, response.text);
                showStatus('Thank you! Your message has been sent.', 'success');
                contactForm.reset();
            })
            .catch(function(error) {
                console.error('Failed to send email:', error);
                showStatus('Oops! Something went wrong. Please try again.', 'error');
            })
            .finally(function() {
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Submit</span><i class="fa fa-paper-plane"></i>';
            });
    });

    // Function to display status messages
    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = 'form-status ' + type;
        formStatus.style.display = 'block';

        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(function() {
                formStatus.style.display = 'none';
            }, 5000);
        }
    }
})();
