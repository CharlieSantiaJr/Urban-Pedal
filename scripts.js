// Toggle the mobile menu
function setupMenuToggle() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Form validation for contact page
function validateContactForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (!name || !email || !message) {
        alert("All fields are required!");
        return false;
    }

    if (!validateEmail(email)) {
        alert("Please enter a valid email address!");
        return false;
    }

    return true;
}

// Helper function to validate email using regex
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

// Dynamic content update for community events
const communityEvents = [
    {
        name: "City Night Ride",
        date: "October 10, 2024",
        description: "Explore the city streets in a fun group ride!"
    },
    {
        name: "Mountain Challenge",
        date: "November 5, 2024",
        description: "Take your bike out for a mountain trail adventure."
    },
    {
        name: "Biking Safety Workshop",
        date: "December 1, 2024",
        description: "Learn essential safety tips for urban biking."
    }
];

// Function to populate events on the community page
function populateEvents() {
    const eventList = document.querySelector('.events ul');
    communityEvents.forEach(event => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${event.name}:</strong> ${event.date} - ${event.description}`;
        eventList.appendChild(li);
    });
}

// Bike selection functionality
function setupBikeSelection() {
    const radioButtons = document.querySelectorAll('input[name="bike-type"]');
    const products = document.querySelectorAll('.product');

    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            const selectedType = this.value;
            filterProducts(selectedType, products);
        });
    });
}
// Function to show/hide products based on selected bike type
document.addEventListener('DOMContentLoaded', function() {
    const bikeSelection = document.querySelectorAll('input[name="bike-type"]');
    const products = document.querySelectorAll('.product');

    bikeSelection.forEach(bike => {
        bike.addEventListener('change', function() {
            const selectedBikeType = this.value;

            products.forEach(product => {
                if (product.getAttribute('data-type') === selectedBikeType) {
                    product.style.display = 'block'; // Show the product
                    setTimeout(() => {
                        product.classList.add('show'); // Add class to trigger animation
                    }, 10); // Small timeout to ensure the display is set before adding the class
                } else {
                    product.classList.remove('show'); // Remove class to hide animation
                    setTimeout(() => {
                        product.style.display = 'none'; // Hide product after transition
                    }, 500); // Wait for the transition to finish
                }
            });
        });
    });
});


// Function to filter products based on bike type
function filterProducts(selectedType, products) {
    products.forEach(product => {
        const productType = product.getAttribute('data-type');
        product.style.display = (productType === selectedType) ? 'block' : 'none';
    });
}

// Initialize functionalities when the DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupMenuToggle();
    setupBikeSelection();
    populateEvents();
});
