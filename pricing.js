document.addEventListener('DOMContentLoaded', function() {
    // FAQ toggle functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            this.classList.toggle('active');
            const answer = this.nextElementSibling;
            answer.classList.toggle('active');
        });
    });
    
    // Plan selection functionality
    const planButtons = document.querySelectorAll('#select-free-plan, #select-standard-plan, #select-premium-plan');
    
    planButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            let planName = '';
            let planPrice = 0;
            
            if (this.id === 'select-free-plan') {
                planName = 'Free';
                planPrice = 0;
            } else if (this.id === 'select-standard-plan') {
                planName = 'Standard';
                planPrice = 5;
            } else if (this.id === 'select-premium-plan') {
                planName = 'Premium';
                planPrice = 50;
            }
            
            // Store selected plan in localStorage
            localStorage.setItem('selectedPlan', planName);
            localStorage.setItem('selectedPlanPrice', planPrice);
            
            // Show confirmation message
            const confirmationMessage = `You have selected the ${planName} plan for $${planPrice}/month.`;
            
            // Create modal for plan selection confirmation
            const modalHTML = `
                <div class="modal fade" id="planConfirmationModal" tabindex="-1" aria-hidden="true">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title">Plan Selected</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                <p>${confirmationMessage}</p>
                                <p>In a real implementation, this would take you to a checkout page.</p>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                <button type="button" class="btn btn-primary" id="proceedToCheckout">Proceed to Checkout</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            // Add modal to the page if it doesn't exist
            if (!document.getElementById('planConfirmationModal')) {
                document.body.insertAdjacentHTML('beforeend', modalHTML);
            } else {
                // Update existing modal content
                document.querySelector('#planConfirmationModal .modal-body').innerHTML = `
                    <p>${confirmationMessage}</p>
                    <p>In a real implementation, this would take you to a checkout page.</p>
                `;
            }
            
            // Initialize and show the modal
            const modal = new bootstrap.Modal(document.getElementById('planConfirmationModal'));
            modal.show();
            
            // Add event listener to the proceed button
            document.getElementById('proceedToCheckout').addEventListener('click', function() {
                // In a real implementation, this would redirect to a checkout page
                alert('Redirecting to checkout... (This is a demo)');
                modal.hide();
            });
        });
    });
    
    // Check if user has already selected a plan
    const selectedPlan = localStorage.getItem('selectedPlan');
    if (selectedPlan) {
        const planNotice = document.createElement('div');
        planNotice.className = 'alert alert-info mt-3';
        planNotice.innerHTML = `You have previously selected the <strong>${selectedPlan}</strong> plan. <button class="btn btn-sm btn-outline-primary ms-3" id="changePlan">Change Plan</button>`;
        
        // Insert the notice at the top of the pricing container
        const pricingContainer = document.querySelector('.pricing-container');
        pricingContainer.insertBefore(planNotice, pricingContainer.firstChild);
        
        // Add event listener to change plan button
        document.getElementById('changePlan').addEventListener('click', function() {
            localStorage.removeItem('selectedPlan');
            localStorage.removeItem('selectedPlanPrice');
            planNotice.remove();
        });
    }
});