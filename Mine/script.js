document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('proposalForm');
    const notification = document.getElementById('notification');
    const abstractInput = document.getElementById('abstract');
    const wordCountSpan = document.getElementById('wordCount');
    const fileInput = document.getElementById('document');
    const statusSelect = document.getElementById('status');
    const modifyBtn = document.getElementById('modifyBtn');
    const withdrawBtn = document.getElementById('withdrawBtn');
    const deadlineDate = document.getElementById('deadlineDate');

    // Set Deadline (Example: 30 days from today)
    const deadline = new Date();
    deadline.setDate(deadline.getDate() + 30);
    deadlineDate.textContent = deadline.toLocaleDateString();
    
    // Initial status
    let currentStatus = "pending";
    statusSelect.value = currentStatus;
    updateButtons();

    // --------------------------
    //  Word Counter
    // --------------------------
    abstractInput.addEventListener('input', () => {
        const text = abstractInput.value.trim();
        const words = text ? text.split(/\s+/).length : 0;
        wordCountSpan.textContent = words;
        
        if(words > 300){
            const truncatedText = text.split(' ').slice(0, 300).join(' ');
            abstractInput.value = truncatedText;
            wordCountSpan.textContent = 300;
            showNotification("Abstract cannot exceed 300 words!", "error");
        }
    });

    // --------------------------
    //  File Size Validation
    // --------------------------
    fileInput.addEventListener('change', () => {
        const file = fileInput.files[0];
        const maxSize = 10 * 1024 * 1024; //10MB
        
        if(file && file.size > maxSize){
            showNotification("File size exceeds 10MB. Please choose a smaller file.", "error");
            fileInput.value = ""; // Clear input
        }
    });

    // --------------------------
    //  Form Submission
    // --------------------------
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if(validateForm()){
            currentStatus = "under-review";
            statusSelect.value = currentStatus;
            updateButtons();
            showNotification("Proposal submitted successfully! Status: Under Review", "success");
            form.reset();
            wordCountSpan.textContent = "0";
        } else {
            showNotification("Please correct the errors in the form.", "error");
        }
    });

    // --------------------------
    // Status Actions
    // --------------------------

    /**
     * Enable/Disable buttons based on status
     */
    function updateButtons(){
        if(currentStatus === "pending"){
            modifyBtn.disabled = false;
            withdrawBtn.disabled = false;
        } else {
            modifyBtn.disabled = true;
            withdrawBtn.disabled = true;
        }
    }

    // Modify Button
    modifyBtn.addEventListener('click', () => {
        if(currentStatus === "pending"){
            showNotification("You can now edit your proposal.", "success");
            // Enable form fields for editing
            enableForm(true); 
        }
    });

    // Withdraw Button
    withdrawBtn.addEventListener('click', () => {
        if(currentStatus === "pending"){ 
            if(confirm("Are you sure you want to withdraw this proposal?")){
                currentStatus = "withdrawn";
                statusSelect.value = currentStatus;
                updateButtons();
                showNotification("Proposal has been withdrawn.", "success");
                enableForm(false);
            }
        }
    });

    /**
     * Enable/Disable form
     * @param {boolean} enable 
     */
    function enableForm(enable){
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.disabled = !enable;
        });
        form.querySelector('.btn-submit').disabled = !enable;
    }

    // --------------------------
    //  Form Validation
    // --------------------------
    function validateForm(){
        let isValid = true;
        const inputs = form.querySelectorAll('input, select, textarea');

        // Reset error messages
        document.querySelectorAll('.error').forEach(el => {
            el.style.display = 'none';
        });

        inputs.forEach(input => {
            // Required fields
            if(input.required && !input.value.trim()){
                showError(input.id + "-error", "This field is required");
                isValid = false;
            }

            // Email Validation
            if(input.type === "email" && input.value){
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if(!emailRegex.test(input.value)){
                    showError(input.id + "-error", "Invalid email address");
                    isValid = false
                }
            }

            // Budget Validation (positive number)
            if(input.type === "number" && input.value){
                if(parseInt(input.value) <= 0){
                    showError(input.id + "-error", "Budget must be a positive number");
                    isValid = false
                }
            }
            
             // Authors Validation
            if(input.id === "authors" && input.value.split(',').length < 2){
                showError("authors-error", "At least 2 authors are required");
                isValid = false;
            }
        });

        // Terms checkbox
        const termsCheckbox = document.getElementById('terms');
        if(!termsCheckbox.checked){
            showError("terms-error", "You must accept the terms & conditions");
            isValid = false;
        }

        return isValid;
    }



    function showError(elementId, message){
        const errorEl = document.getElementById(elementId);
        errorEl.textContent = message;
        errorEl.style.display = 'block';
    }

    form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if(validateForm()){
       

        currentStatus = "under-review";
        statusSelect.value = currentStatus;
        updateButtons();
        
        // Redirect to the success page
        window.location.href = "success.html"; 
    } else {
        showNotification("Please correct the errors in the form.", "error");
    }
});
});
// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navbarLinks = document.querySelector('.navbar-links');

mobileMenuBtn.addEventListener('click', () => {
    navbarLinks.classList.toggle('active');
});