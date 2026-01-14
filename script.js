// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initializeApp();
    
    // Set up event listeners
    setupEventListeners();
    
    // Populate date dropdowns
    populateDateDropdowns();
});

// Initialize the application
function initializeApp() {
    // Set default active profile
    const profileItems = document.querySelectorAll('.profile-item');
    profileItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            profileItems.forEach(p => p.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
        });
    });
}

// Set up event listeners
function setupEventListeners() {
    // Navigation buttons
    setupNavigation();
    
    // Search functionality
    const searchBtn = document.querySelector('.search-btn');
    const entityIdInput = document.getElementById('entityId');
    
    searchBtn.addEventListener('click', function() {
        const entityId = entityIdInput.value.trim();
        if (entityId) {
            searchEntity(entityId);
        } else {
            showNotification('Please enter an Entity ID', 'error');
        }
    });
    
    // Enter key for search
    entityIdInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
    
    // Add New Profile button
    const addProfileBtn = document.querySelector('.add-profile-btn');
    addProfileBtn.addEventListener('click', function() {
        clearForm();
        showNotification('New profile form ready', 'success');
    });
    
    // Form submission
    const profileForm = document.getElementById('profileForm');
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showConfirmationModal();
    });
    
    // Modal functionality
    setupModal();
    
    // Add buttons functionality
    setupAddButtons();
    
    // Cancel button
    const cancelBtn = document.querySelector('.cancel-btn');
    cancelBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
            clearForm();
        }
    });
}

// Setup navigation
function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            handleNavigation(page);
        });
    });
}

// Handle navigation
function handleNavigation(page) {
    // Remove active class from all buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    const activeButton = document.querySelector(`[data-page="${page}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
    
    // Handle different pages
    switch(page) {
        case 'home':
            showHomePage();
            break;
        case 'search':
            showSearchPage();
            break;
        case 'history':
            showHistoryPage();
            break;
        case 'logout':
            handleLogout();
            break;
    }
}

// Show home page
function showHomePage() {
    const profileResults = document.getElementById('profileResults');
    profileResults.style.display = 'none';
    showNotification('Welcome to Home page', 'info');
}

// Show search page
function showSearchPage() {
    const profileResults = document.getElementById('profileResults');
    if (profileResults.style.display === 'none' || profileResults.style.display === '') {
        // If no results are showing, just focus on search
        document.getElementById('entityId').focus();
        showNotification('Search page - Enter an Entity ID to search', 'info');
    } else {
        // If results are showing, keep them visible
        showNotification('Search page - Results are already visible', 'info');
    }
}

// Show history page
function showHistoryPage() {
    const profileResults = document.getElementById('profileResults');
    profileResults.style.display = 'none';
    showNotification('History page - Feature coming soon', 'info');
}

// Handle logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        showNotification('Logging out...', 'info');
        // In a real application, this would clear session and redirect
        setTimeout(() => {
            showNotification('Logged out successfully', 'success');
            // Reset to home page
            handleNavigation('home');
        }, 1000);
    }
}

// Populate date dropdowns
function populateDateDropdowns() {
    const daySelect = document.getElementById('birthDay');
    const yearSelect = document.getElementById('birthYear');
    
    // Populate days (1-31)
    for (let i = 1; i <= 31; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        daySelect.appendChild(option);
    }
    
    // Populate years (1900 to current year)
    const currentYear = new Date().getFullYear();
    for (let i = currentYear; i >= 1900; i--) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        yearSelect.appendChild(option);
    }
}

// Toggle section visibility
function toggleSection(sectionId) {
    const section = document.getElementById(sectionId);
    const icon = document.getElementById(sectionId + 'Icon');
    const header = section.parentElement.querySelector('.card-header');
    
    if (section.classList.contains('collapsed')) {
        // Expand section
        section.classList.remove('collapsed');
        header.classList.remove('collapsed');
        icon.style.transform = 'rotate(0deg)';
    } else {
        // Collapse section
        section.classList.add('collapsed');
        header.classList.add('collapsed');
        icon.style.transform = 'rotate(-90deg)';
    }
}

// Search entity functionality
function searchEntity(entityId) {
    // Simulate search functionality
    showNotification(`Searching for Entity ID: ${entityId}`, 'info');
    
    // In a real application, this would make an API call
    setTimeout(() => {
        // Show profile results section
        const profileResults = document.getElementById('profileResults');
        profileResults.style.display = 'block';
        
        // Scroll to results
        profileResults.scrollIntoView({ behavior: 'smooth' });
        
        // Simulate finding a profile
        const profileItems = document.querySelectorAll('.profile-item');
        profileItems.forEach(item => item.classList.remove('active'));
        
        // Find matching profile or create new one
        const matchingProfile = Array.from(profileItems).find(item => 
            item.querySelector('p').textContent.includes(entityId)
        );
        
        if (matchingProfile) {
            matchingProfile.classList.add('active');
            loadProfileData(entityId);
            showNotification(`Profile found for Entity ID: ${entityId}`, 'success');
        } else {
            // Create a new profile item for the searched entity
            createNewProfileItem(entityId);
            showNotification(`No existing profile found for Entity ID: ${entityId}. Creating new profile.`, 'warning');
        }
    }, 1000);
}

// Create new profile item
function createNewProfileItem(entityId) {
    const profileList = document.querySelector('.profile-list');
    const newProfileItem = document.createElement('div');
    newProfileItem.className = 'profile-item active';
    newProfileItem.innerHTML = `
        <div class="profile-avatar">
            <i class="fas fa-user"></i>
        </div>
        <div class="profile-info">
            <h4>New Profile</h4>
            <p>ID: ${entityId}</p>
        </div>
    `;
    
    // Remove active class from existing items
    const existingItems = profileList.querySelectorAll('.profile-item');
    existingItems.forEach(item => item.classList.remove('active'));
    
    // Add new item at the beginning
    profileList.insertBefore(newProfileItem, profileList.firstChild);
    
    // Add click event to new item
    newProfileItem.addEventListener('click', function() {
        existingItems.forEach(item => item.classList.remove('active'));
        this.classList.add('active');
    });
}

// Load profile data
function loadProfileData(entityId) {
    // Simulate loading profile data
    // In a real application, this would fetch data from an API
    const sampleData = {
        firstName: 'John',
        lastName: 'Doe',
        alias: 'JD',
        phoneNumber: '+1-555-0123',
        fullAddress: '123 Main Street, City, State 12345'
    };
    
    // Populate form fields
    document.getElementById('firstName').value = sampleData.firstName;
    document.getElementById('lastName').value = sampleData.lastName;
    document.getElementById('alias').value = sampleData.alias;
    document.getElementById('phoneNumber').value = sampleData.phoneNumber;
    document.getElementById('fullAddress').value = sampleData.fullAddress;
}

// Clear form
function clearForm() {
    const form = document.getElementById('profileForm');
    form.reset();
    showNotification('Form cleared', 'info');
}

// Setup modal functionality
function setupModal() {
    const modal = document.getElementById('confirmationModal');
    const closeBtn = document.querySelector('.close');
    const cancelSubmitBtn = document.getElementById('cancelSubmit');
    const confirmSubmitBtn = document.getElementById('confirmSubmit');
    
    // Close modal when clicking on X
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Cancel submit
    cancelSubmitBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Confirm submit
    confirmSubmitBtn.addEventListener('click', function() {
        submitForm();
        modal.style.display = 'none';
    });
}

// Show confirmation modal
function showConfirmationModal() {
    const modal = document.getElementById('confirmationModal');
    modal.style.display = 'block';
}

// Submit form
function submitForm() {
    // Collect form data
    const formData = new FormData(document.getElementById('profileForm'));
    const data = Object.fromEntries(formData);
    
    // Validate required fields
    if (!data.firstName || !data.lastName) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Submitting form...', 'info');
    
    setTimeout(() => {
        showNotification('Profile submitted successfully!', 'success');
        clearForm();
    }, 1500);
}

// Setup add buttons functionality
function setupAddButtons() {
    // Add Relationship button
    const addRelationshipBtn = document.querySelector('.add-relationship-btn');
    addRelationshipBtn.addEventListener('click', function() {
        const entityId = document.getElementById('relatedEntityId').value;
        const relationType = document.getElementById('relationType').value;
        
        if (entityId && relationType) {
            addRelationship(entityId, relationType);
        } else {
            showNotification('Please select both Entity ID and Relation Type', 'error');
        }
    });
    
    // Add DOB button
    const addDobBtn = document.querySelector('.add-dob-btn');
    addDobBtn.addEventListener('click', function() {
        const day = document.getElementById('birthDay').value;
        const month = document.getElementById('birthMonth').value;
        const year = document.getElementById('birthYear').value;
        
        if (day && month && year) {
            addDateOfBirth(day, month, year);
        } else {
            showNotification('Please select Day, Month, and Year', 'error');
        }
    });
    
    // Add Country button
    const addCountryBtn = document.querySelector('.add-country-btn');
    addCountryBtn.addEventListener('click', function() {
        const country = document.getElementById('country').value;
        const associationType = document.getElementById('associationType').value;
        
        if (country && associationType) {
            addCountryAssociation(country, associationType);
        } else {
            showNotification('Please select both Country and Association Type', 'error');
        }
    });
    
    // Add Source button
    const addSourceBtn = document.querySelector('.add-source-btn');
    addSourceBtn.addEventListener('click', function() {
        const sourceUrl = document.getElementById('sourceUrl').value;
        
        if (sourceUrl) {
            addSourceItem(sourceUrl);
        } else {
            showNotification('Please enter a URL', 'error');
        }
    });
}

// Add relationship
function addRelationship(entityId, relationType) {
    showNotification(`Relationship added: ${relationType} - ${entityId}`, 'success');
    // Clear the fields
    document.getElementById('relatedEntityId').value = '';
    document.getElementById('relationType').value = '';
}

// Add date of birth
function addDateOfBirth(day, month, year) {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const monthName = monthNames[parseInt(month) - 1];
    showNotification(`Date of Birth added: ${monthName} ${day}, ${year}`, 'success');
    
    // Clear the fields
    document.getElementById('birthDay').value = '';
    document.getElementById('birthMonth').value = '';
    document.getElementById('birthYear').value = '';
}

// Add country association
function addCountryAssociation(country, associationType) {
    showNotification(`Country Association added: ${associationType} of ${country}`, 'success');
    
    // Clear the fields
    document.getElementById('country').value = '';
    document.getElementById('associationType').value = '';
}

// Add source item
function addSourceItem(sourceUrl) {
    showNotification(`Source added: ${sourceUrl}`, 'success');
    
    // Clear the field
    document.getElementById('sourceUrl').value = '';
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        backdrop-filter: blur(10px);
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Get notification icon
function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

// Get notification color
function getNotificationColor(type) {
    switch (type) {
        case 'success': return 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        case 'error': return 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
        case 'warning': return 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
        default: return 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)';
    }
}

// Make toggleSection function globally available
window.toggleSection = toggleSection; 