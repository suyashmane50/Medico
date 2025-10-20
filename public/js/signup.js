// signup.js - Signup functionality
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const signupFormElement = document.getElementById('signupFormElement');
    const signupPasswordToggle = document.getElementById('signupPasswordToggle');
    const userTypeBtns = document.querySelectorAll('.user-type-btn');

    // User type data
    const userTypes = {
        'pet-owner': {
            showVillage: true
        },
        'doctor': {
            showVillage: true
        },
        'district-head': {
            showVillage: false
        },
        'collector': {
            showVillage: false
        }
    };

    let currentUserType = 'pet-owner';

    // Event Listeners
    signupFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        signupUser();
    });

    signupPasswordToggle.addEventListener('click', function() {
        togglePasswordVisibility('signupPassword', signupPasswordToggle);
    });

    userTypeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            userTypeBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update current user type
            currentUserType = this.getAttribute('data-user-type');
            
            // Show/hide village field based on user type
            const villageContainer = document.getElementById('villageField');
            if (userTypes[currentUserType].showVillage) {
                villageContainer.classList.remove('hidden');
            } else {
                villageContainer.classList.add('hidden');
            }
        });
    });

    // Functions
    function togglePasswordVisibility(passwordFieldId, toggleButton) {
        const passwordField = document.getElementById(passwordFieldId);
        const icon = toggleButton.querySelector('i');
        
        if (passwordField.type === 'password') {
            passwordField.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            passwordField.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }

    function signupUser() {
        const username = document.getElementById('signupUsername').value;
        const mobileNo = document.getElementById('mobileNo').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const fullName = document.getElementById('fullName').value;
        const taluka = document.getElementById('taluka').value;
        const village = document.getElementById('village').value;
        
        // Basic validation
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        
        if (!document.getElementById('agreeTerms').checked) {
            alert('Please agree to the Terms of Service and Privacy Policy');
            return;
        }
        
        if (userTypes[currentUserType].showVillage && (!taluka || !village)) {
            alert('Please select both Taluka and Village');
            return;
        }
        
        // In a real application, this would send data to a backend
        // For demo purposes, we'll just show a success message and redirect to login
        alert('Account created successfully! You can now log in with your credentials.');
        window.location.href = 'login.html';
    }
});