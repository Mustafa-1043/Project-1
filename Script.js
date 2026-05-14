// This single script file handles logic for both pages.

// Execution block for Page 1: Form Handling
const admissionForm = document.getElementById('admissionForm');
if (admissionForm) {
    admissionForm.addEventListener('submit', function (event) {
        event.preventDefault(); // Stop standard browser page reload

        // Collect all form values into a organized data object
        const applicantData = {
            name: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            dob: document.getElementById('dob').value,
            gender: document.getElementById('gender').value,
            course: document.getElementById('course').value,
            address: document.getElementById('address').value
        };

        // Convert data object to a JSON string and store it
        localStorage.setItem('currentApplicant', JSON.stringify(applicantData));

        // Shift view window to the second page
        window.location.href = 'receipt.html';
    });
}

// Execution block for Page 2: Display Handling
// Checks if the output elements are present on the current screen layout
if (document.getElementById('viewName')) {
    window.addEventListener('DOMContentLoaded', () => {
        // Fetch raw data string matching the key name from LocalStorage
        const rawData = localStorage.getItem('currentApplicant');

        if (rawData) {
            // Convert data text back into clean JavaScript object properties
            const data = JSON.parse(rawData);

            document.getElementById('viewName').textContent = data.name;
            document.getElementById('viewEmail').textContent = data.email;
            document.getElementById('viewPhone').textContent = data.phone;
            document.getElementById('viewDob').textContent = data.dob;
            document.getElementById('viewGender').textContent = data.gender;
            document.getElementById('viewCourse').textContent = data.course;
            document.getElementById('viewAddress').textContent = data.address;
        }
    });
}

// Global utility action for the go-back route
function clearAndGoBack() {
    localStorage.removeItem('currentApplicant'); // Remove old file data
    window.location.href = 'index.html'; // Direct back to page one
}
