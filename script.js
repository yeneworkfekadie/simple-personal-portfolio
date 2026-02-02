// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 180;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Home icon smooth scrolling
    const homeIcon = document.querySelector('.home-icon a');
    if (homeIcon) {
        homeIcon.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = document.getElementById('about');
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 180;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Recommendation form handling
    const recommendationForm = document.getElementById('recommendation-form');
    const popup = document.getElementById('popup');
    const closePopup = document.querySelector('.close-popup');
    const recommendationsContainer = document.querySelector('.recommendations-container');

    if (recommendationForm) {
        recommendationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const recommendationText = document.getElementById('recommendation-text').value.trim();
            const recommendationAuthor = document.getElementById('recommendation-author').value.trim();
            
            // Validate form
            if (!recommendationText || !recommendationAuthor) {
                alert('Please fill in all fields');
                return;
            }
            
            // Create new recommendation card
            const newRecommendation = document.createElement('div');
            newRecommendation.className = 'recommendation-card';
            newRecommendation.innerHTML = `
                <p class="recommendation-text">"${recommendationText}"</p>
                <p class="recommendation-author">- ${recommendationAuthor}</p>
            `;
            
            // Add to recommendations container
            recommendationsContainer.appendChild(newRecommendation);
            
            // Show popup
            showPopup();
            
            // Reset form
            recommendationForm.reset();
            
            // Scroll to new recommendation
            setTimeout(() => {
                newRecommendation.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
            }, 500);
        });
    }

    // Popup functions
    function showPopup() {
        if (popup) {
            popup.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    function hidePopup() {
        if (popup) {
            popup.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    // Close popup when clicking close button
    if (closePopup) {
        closePopup.addEventListener('click', hidePopup);
    }

    // Close popup when clicking outside
    if (popup) {
        popup.addEventListener('click', function(e) {
            if (e.target === popup) {
                hidePopup();
            }
        });
    }

    // Close popup with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && popup && popup.style.display === 'flex') {
            hidePopup();
        }
    });

    // Add animation to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    const sections = document.querySelectorAll('.section');
    const cards = document.querySelectorAll('.project-card, .recommendation-card, .skill-item');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Add active state to navigation based on scroll position
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('.section');
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Add hover effect for skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effect to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Form validation feedback
    const formInputs = document.querySelectorAll('#recommendation-form input, #recommendation-form textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.style.borderColor = '#ff6b6b';
            } else {
                this.style.borderColor = '#4ecdc4';
            }
        });

        input.addEventListener('focus', function() {
            this.style.borderColor = '#667eea';
        });
    });

    // Character counter for recommendation text
    const recommendationTextarea = document.getElementById('recommendation-text');
    if (recommendationTextarea) {
        const maxLength = 500;
        
        // Create character counter element
        const counter = document.createElement('div');
        counter.style.textAlign = 'right';
        counter.style.fontSize = '0.9rem';
        counter.style.color = '#999';
        counter.style.marginTop = '5px';
        counter.textContent = `0 / ${maxLength} characters`;
        
        recommendationTextarea.parentNode.insertBefore(counter, recommendationTextarea.nextSibling);
        
        recommendationTextarea.addEventListener('input', function() {
            const currentLength = this.value.length;
            counter.textContent = `${currentLength} / ${maxLength} characters`;
            
            if (currentLength > maxLength) {
                counter.style.color = '#ff6b6b';
                this.value = this.value.substring(0, maxLength);
                counter.textContent = `${maxLength} / ${maxLength} characters`;
            } else if (currentLength > maxLength * 0.8) {
                counter.style.color = '#ffa500';
            } else {
                counter.style.color = '#999';
            }
        });
    }

    console.log('Portfolio website loaded successfully!');
});
