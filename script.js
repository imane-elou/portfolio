// Page navigation system
let currentPage = 'dashboard';

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page, #dashboard').forEach(page => {
        page.style.display = 'none';
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.style.display = 'block';
        currentPage = pageId;
        
        // Reset screenshot index when switching pages
        currentScreenshot = 0;
        
        // Update navigation - map page IDs to section names
        let activeSection = pageId;
        if (pageId === 'dashboard') {
            activeSection = 'dashboard';
        } else if (pageId.endsWith('-page')) {
            activeSection = pageId.replace('-page', '');
        }
        updateNavigation(activeSection);
        
        // Scroll to top of the page
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Add page transition effect
        targetPage.style.opacity = '0';
        targetPage.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            targetPage.style.transition = 'all 0.5s ease';
            targetPage.style.opacity = '1';
            targetPage.style.transform = 'translateY(0)';
        }, 50);
    }
}

function updateNavigation(activePage) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === activePage) {
            link.classList.add('active');
        }
    });
}

// Navigation event listeners
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetSection = this.getAttribute('data-section');
        showPage(targetSection === 'dashboard' ? 'dashboard' : targetSection + '-page');
    });
});

// Dashboard card navigation
document.querySelectorAll('.nav-card').forEach(card => {
    card.addEventListener('click', function() {
        const targetSection = this.getAttribute('data-section');
        if (targetSection) {
            showPage(targetSection + '-page');
        }
    });
});

// Back button functionality
document.querySelectorAll('.back-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const targetSection = this.getAttribute('data-section');
        showPage(targetSection === 'dashboard' ? 'dashboard' : targetSection + '-page');
    });
});

// Animate skill bars on scroll
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.stat-fill');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Add typing effect to profile name
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Add interactive effects
function addInteractiveEffects() {
    // Add hover sound effects (visual feedback)
    document.querySelectorAll('.nav-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.animation = 'cardHover 0.3s ease forwards';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.animation = 'cardLeave 0.3s ease forwards';
        });
    });
    
    // Add click ripple effect
    document.querySelectorAll('.nav-card, .cyber-button').forEach(element => {
        element.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: radial-gradient(circle, rgba(0, 255, 255, 0.3) 0%, transparent 70%);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
                z-index: 1000;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add CSS animations
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes cardHover {
            from { transform: translateY(0) scale(1); }
            to { transform: translateY(-10px) scale(1.05); }
        }
        
        @keyframes cardLeave {
            from { transform: translateY(-10px) scale(1.05); }
            to { transform: translateY(0) scale(1); }
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .nav-link.active {
            color: #ffffff !important;
            text-shadow: 0 0 15px #00ffff !important;
        }
        
        .nav-link.active::after {
            width: 100% !important;
        }
        
        .page {
            opacity: 1;
            transform: translateY(0);
            transition: all 0.5s ease;
        }
    `;
    document.head.appendChild(style);
}

// Video and Screenshot Controls
// Video now autoplays, so no toggle function needed

// Screenshot navigation for different showcases
let currentScreenshot = 0;

function nextScreenshot() {
    // Find the currently visible page
    const visiblePage = document.querySelector('.page[style*="block"], #dashboard[style*="block"]');
    if (!visiblePage) return;
    
    const activeGallery = visiblePage.querySelector('.screenshot-gallery');
    if (!activeGallery) return;
    
    const items = activeGallery.querySelectorAll('.screenshot-item');
    const totalScreenshots = items.length;
    
    items[currentScreenshot].classList.remove('active');
    currentScreenshot = (currentScreenshot + 1) % totalScreenshots;
    items[currentScreenshot].classList.add('active');
}

function previousScreenshot() {
    // Find the currently visible page
    const visiblePage = document.querySelector('.page[style*="block"], #dashboard[style*="block"]');
    if (!visiblePage) return;
    
    const activeGallery = visiblePage.querySelector('.screenshot-gallery');
    if (!activeGallery) return;
    
    const items = activeGallery.querySelectorAll('.screenshot-item');
    const totalScreenshots = items.length;
    
    items[currentScreenshot].classList.remove('active');
    currentScreenshot = (currentScreenshot - 1 + totalScreenshots) % totalScreenshots;
    items[currentScreenshot].classList.add('active');
}

// Switch between video and screenshots
function toggleViewMode() {
    const videoContainer = document.querySelector('.video-container');
    const screenshotGallery = document.querySelector('.screenshot-gallery');
    
    if (videoContainer.style.display === 'none') {
        videoContainer.style.display = 'block';
        screenshotGallery.style.display = 'none';
    } else {
        videoContainer.style.display = 'none';
        screenshotGallery.style.display = 'block';
    }
}

    // Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Add dynamic styles
    addDynamicStyles();
    
    // Add interactive effects
    addInteractiveEffects();
    
    // Initialize navigation
    updateNavigation('dashboard');
    
    // Animate skill bars
    animateSkillBars();
    
    // Add typing effect to welcome title
    const welcomeTitle = document.querySelector('.welcome-title');
    if (welcomeTitle) {
        const originalText = welcomeTitle.textContent;
        typeWriter(welcomeTitle, originalText, 100);
    }
    
    // Add hover effects to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effect to cyber button
    const cyberButton = document.querySelector('.cyber-button');
    if (cyberButton) {
        cyberButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Show success message
            showNotification('Message transmitted successfully!', 'success');
        });
    }
    
    // Add form validation
    const form = document.querySelector('.cyber-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = this.querySelectorAll('input, textarea');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ff0000';
                    input.style.boxShadow = '0 0 10px rgba(255, 0, 0, 0.5)';
                } else {
                    input.style.borderColor = '#00ffff';
                    input.style.boxShadow = 'none';
                }
            });
            
            if (isValid) {
                showNotification('Form submitted successfully!', 'success');
                this.reset();
            } else {
                showNotification('Please fill in all fields', 'error');
            }
        });
    }
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(0, 255, 0, 0.9)' : 'rgba(255, 0, 0, 0.9)'};
        color: #000000;
        padding: 1rem 2rem;
        border-radius: 5px;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        border: 2px solid ${type === 'success' ? '#00ff00' : '#ff0000'};
        box-shadow: 0 0 20px ${type === 'success' ? 'rgba(0, 255, 0, 0.5)' : 'rgba(255, 0, 0, 0.5)'};
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add parallax effect to grid overlay
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const gridOverlay = document.querySelector('.grid-overlay');
    if (gridOverlay) {
        gridOverlay.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});

// Add glow effect to navigation on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrolled = window.pageYOffset;
    
    if (scrolled > 100) {
        header.style.boxShadow = '0 0 30px rgba(0, 255, 255, 0.5)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .cyber-button {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);
