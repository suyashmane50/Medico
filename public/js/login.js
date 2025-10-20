// auth.js - Login functionality
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const loginForm = document.getElementById('loginForm');
    const dashboard = document.getElementById('dashboard');
    const loginFormElement = document.getElementById('loginFormElement');
    const logoutBtn = document.getElementById('logoutBtn');
    const passwordToggle = document.getElementById('passwordToggle');
    const userTypeBtns = document.querySelectorAll('.user-type-btn');
    const showSignupBtn = document.getElementById('showSignupBtn');

    // User type data
    const userTypes = {
        'pet-owner': {
            title: 'Pet Owner Dashboard',
            subtitle: 'Manage your pets and view their health records',
            icon: 'fas fa-users'
        },
        'doctor': {
            title: 'Veterinary Doctor Dashboard',
            subtitle: 'Manage pet checkups and health records in your assigned village',
            icon: 'fas fa-user-md'
        },
        'district-head': {
            title: 'District Animal Head Dashboard',
            subtitle: 'Oversee district-wide pet healthcare and doctor assignments',
            icon: 'fas fa-user-tie'
        },
        'collector': {
            title: 'District Collector Dashboard',
            subtitle: 'Administrative oversight and reporting for the pet care system',
            icon: 'fas fa-user-shield'
        }
    };

    let currentUserType = 'pet-owner';

    // Event Listeners
    if (showSignupBtn) {
        showSignupBtn.addEventListener('click', function() {
            window.location.href = 'signup.html';
        });
    }

    loginFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        loginUser();
    });

    logoutBtn.addEventListener('click', logoutUser);

    passwordToggle.addEventListener('click', function() {
        togglePasswordVisibility('password', passwordToggle);
    });

    userTypeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            userTypeBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update current user type
            currentUserType = this.getAttribute('data-user-type');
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

    function loginUser() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // In a real application, this would validate against a backend
        // For demo purposes, we'll just show the dashboard
        if (username && password) {
            loginForm.classList.add('hidden');
            dashboard.classList.remove('hidden');
            
            // Update dashboard with user info
            document.getElementById('dashboardTitle').textContent = userTypes[currentUserType].title;
            document.getElementById('dashboardSubtitle').textContent = userTypes[currentUserType].subtitle;
            document.getElementById('dashboardUserType').textContent = 
                document.querySelector(`[data-user-type="${currentUserType}"] .user-type-name`).textContent;
            document.getElementById('dashboardUsername').textContent = username;
            
            // Update login time
            const now = new Date();
            document.getElementById('loginTime').textContent = now.toLocaleString();
            
            // Update dashboard icon
            const dashboardIcon = document.querySelector('.dashboard-icon i');
            dashboardIcon.className = userTypes[currentUserType].icon;
        } else {
            alert('Please enter both username and password');
        }
    }

    function logoutUser() {
        dashboard.classList.add('hidden');
        loginForm.classList.remove('hidden');
        loginForm.classList.add('fade-in');
        
        // Clear form fields
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
    }
});