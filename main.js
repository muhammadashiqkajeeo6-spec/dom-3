
// ======================================
// MOBIWASH ONLINE BOOKING SYSTEM
// JavaScript - Login Module
// ======================================


// LOGIN FORM ELEMENTS

const loginForm = document.getElementById("login-form");

const usernameInput = document.getElementById("uname");

const passwordInput = document.getElementById("pwd");

const errorModal = document.querySelector(".modal");


// DEMO LOGIN DETAILS

const correctUsername = "admin";
const correctPassword = "password123";


// TASK 1: LOGIN FORM VALIDATION

function validateLogin(event) {

    // Prevent the form from submitting normally
    if (event) {
        event.preventDefault();
    }

    // Get the username and password
    const username = usernameInput.value.trim();

    const password = passwordInput.value;

    // Check if the details are correct
    if (username === correctUsername && password === correctPassword) {

        // Redirect to the main application
        window.location.href = "index.html";

    } else {

        // Show the error modal
        showModal();

    }

}


// Listen for form submission
if (loginForm) {

    // Remove the old inline click handler to avoid double validation
    const submitButton = loginForm.querySelector('input[type="submit"]');

    if (submitButton) {
        submitButton.removeAttribute("onclick");
    }

    loginForm.addEventListener("submit", validateLogin);

}


// TASK 2: MODAL MANAGEMENT


// Hide the modal when the page loads
function hideModal() {

    if (errorModal) {
        errorModal.style.display = "none";
    }

}


// Show the error modal
function showModal() {

    if (errorModal) {
        errorModal.style.display = "block";
    }

}


// Close the error modal
function dismissModal() {

    hideModal();

}


// Hide modal by default
hideModal();


// TASK 3: NAVIGATION TOGGLE


function toggleNav() {

    // Get the sidebar and toggle button
    const sidebar = document.querySelector(".nav-sidebar");

    const toggleButton = document.querySelector(".btn-toggle-nav");

    const sidebarLinks = document.querySelector(".nav-sidebar ul");

    // Check if the sidebar is currently closed
    if (sidebar.style.width === "272px") {

        // Close the sidebar
        sidebar.style.width = "50px";

        // Hide the navigation links
        sidebarLinks.style.visibility = "hidden";

        sidebarLinks.style.opacity = "0";

        // Rotate the toggle button back
        toggleButton.style.transform = "rotate(0deg)";

    } else {

        // Open the sidebar
        sidebar.style.width = "272px";

        // Show the navigation links
        sidebarLinks.style.visibility = "visible";

        sidebarLinks.style.opacity = "1";

        // Rotate the toggle button 90 degrees
        toggleButton.style.transform = "rotate(90deg)";

    }

}
