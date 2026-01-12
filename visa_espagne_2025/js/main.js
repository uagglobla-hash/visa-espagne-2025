// ============================================
// MAIN JAVASCRIPT - Visa Espagne 2025
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('✓ Site chargé avec succès');
    
    // Smooth scroll for anchor links
    setupSmoothScroll();
    
    // Track button clicks for analytics
    setupButtonTracking();
    
    // Lazy load images
    setupLazyLoading();
});

// ============================================
// SMOOTH SCROLL
// ============================================

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// BUTTON TRACKING
// ============================================

function setupButtonTracking() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            console.log('📊 Bouton cliqué:', buttonText);
            
            // Track WhatsApp clicks
            if (buttonText.includes('WhatsApp') || buttonText.includes('Discuter')) {
                trackEvent('whatsapp_click');
            }
            
            // Track PDF downloads
            if (buttonText.includes('PDF') || buttonText.includes('Télécharger')) {
                trackEvent('pdf_download');
            }
        });
    });
}

// ============================================
// ANALYTICS TRACKING
// ============================================

function trackEvent(eventName) {
    // Send to analytics service (Google Analytics, Mixpanel, etc.)
    if (window.gtag) {
        gtag('event', eventName);
    }
    
    // Log to console for debugging
    console.log('📈 Événement suivi:', eventName);
}

// ============================================
// LAZY LOADING IMAGES
// ============================================

function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// ============================================
// FORM HANDLING (if needed)
// ============================================

function handleFormSubmit(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        
        // Send to server or service
        console.log('📨 Formulaire soumis');
        
        // Show success message
        showNotification('Merci! Nous te contacterons bientôt.', 'success');
        
        // Reset form
        form.reset();
    });
}

// ============================================
// NOTIFICATIONS
// ============================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ============================================
// MOBILE MENU (if needed)
// ============================================

function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');
    
    if (menuToggle && menu) {
        menuToggle.addEventListener('click', () => {
            menu.classList.toggle('active');
        });
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function setupScrollAnimations() {
    const elements = document.querySelectorAll('.section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => observer.observe(el));
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Check if device is mobile
function isMobile() {
    return window.innerWidth <= 768;
}

// Get URL parameters
function getUrlParameter(name) {
    const url = new URL(window.location);
    return url.searchParams.get(name);
}

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copié!', 'success');
    });
}

// ============================================
// PERFORMANCE MONITORING
// ============================================

window.addEventListener('load', function() {
    // Log page load time
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('⏱️ Temps de chargement:', pageLoadTime + 'ms');
});

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener('error', function(event) {
    console.error('❌ Erreur:', event.error);
});

// ============================================
// HANDLE PDF DOWNLOAD
// ============================================

function handleDownload(event) {
    event.preventDefault();
    
    const fullname = document.getElementById('fullname').value;
    const city = document.getElementById('city').value;
    const email = document.getElementById('email').value;
    
    // Validate inputs
    if (!fullname.trim() || !city.trim()) {
        showNotification('⚠️ Veuillez remplir tous les champs obligatoires', 'error');
        return;
    }
    
    // Log the data (in production, send to server)
    console.log('📝 Données soumises:', {
        fullname: fullname,
        city: city,
        email: email,
        timestamp: new Date().toISOString()
    });
    
    // Track event
    trackEvent('pdf_download_submitted');
    
    // Create a blob and download
    const pdfUrl = 'Guide_Complet_Visa_Espagne_2025.pdf';
    
    // Create a temporary link
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `Guide_Visa_Espagne_${fullname.replace(/\s+/g, '_')}.pdf`;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success message
    showNotification('✅ Téléchargement en cours... Merci!', 'success');
    
    // Close modal after 1 second
    setTimeout(() => {
        document.getElementById('download-modal').style.display = 'none';
        document.getElementById('download-form').reset();
    }, 1000);
}

// ============================================
// EXPORT FUNCTIONS FOR EXTERNAL USE
// ============================================

window.VisaEspagne = {
    trackEvent: trackEvent,
    showNotification: showNotification,
    copyToClipboard: copyToClipboard,
    isMobile: isMobile,
    getUrlParameter: getUrlParameter,
    handleDownload: handleDownload
};
