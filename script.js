/* ==========================================
   FITLIFE - SCRIPT.JS
   College UID Project Client-side Logic
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Theme Toggle (Dark & Light Mode)
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check local storage for preference, default to dark
    const currentTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        let newTheme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'light') {
            themeIcon.className = 'fas fa-moon';
        } else {
            themeIcon.className = 'fas fa-sun';
        }
    }

    // ==========================================
    // 2. Mobile Responsive Hamburger Menu
    // ==========================================
    const burgerMenu = document.getElementById('burger-menu');
    const navLinksList = document.getElementById('nav-links');

    burgerMenu.addEventListener('click', () => {
        burgerMenu.classList.toggle('open');
        navLinksList.classList.toggle('open');
    });

    // Close menu when clicking navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burgerMenu.classList.remove('open');
            navLinksList.classList.remove('open');
        });
    });

    // Close menu when clicking outside of navigation container
    document.addEventListener('click', (e) => {
        if (!burgerMenu.contains(e.target) && !navLinksList.contains(e.target)) {
            burgerMenu.classList.remove('open');
            navLinksList.classList.remove('open');
        }
    });

    // ==========================================
    // 3. Sticky Navigation Header
    // ==========================================
    const headerNav = document.getElementById('header-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            headerNav.classList.add('scrolled');
        } else {
            headerNav.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 4. Scroll To Top Widget
    // ==========================================
    const scrollTopBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================
    // 5. Scroll Animations (Intersection Observer)
    // ==========================================
    const fadeElements = document.querySelectorAll('.fade-in-element');
    const scrollObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appeared');
                observer.unobserve(entry.target);
            }
        });
    }, scrollObserverOptions);

    fadeElements.forEach(el => scrollObserver.observe(el));

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section[id]');
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.35, rootMargin: '-20% 0px -40% 0px' });

    sections.forEach(section => navObserver.observe(section));

    // ==========================================
    // 6. Statistics Counter Animation
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsSection = document.getElementById('stats-bar');

    let counterStarted = false;
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterStarted) {
                counterStarted = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'), 10);
                    const suffix = stat.getAttribute('data-suffix') || '';
                    let count = 0;
                    const duration = 2000; // ms
                    const increment = target / (duration / 16); // ~60fps
                    
                    const updateCount = () => {
                        count += increment;
                        if (count < target) {
                            stat.innerText = Math.floor(count) + suffix;
                            requestAnimationFrame(updateCount);
                        } else {
                            stat.innerText = target + suffix;
                        }
                    };
                    updateCount();
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ==========================================
    // 7. Trainers Filtering System
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const trainerCards = document.querySelectorAll('.trainer-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active style from all filter buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            trainerCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Fade effect during toggle
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // ==========================================
    // 8. Membership Period Pricing Toggle
    // ==========================================
    const pricingSwitch = document.getElementById('pricing-switch');
    const billCycleLabel = document.getElementById('billing-cycle-text');
    
    // Select elements to change
    const basicPrice = document.getElementById('basic-price');
    const premiumPrice = document.getElementById('premium-price');
    const vipPrice = document.getElementById('vip-price');
    
    const pricePeriods = document.querySelectorAll('.price-tag .period');

    pricingSwitch.addEventListener('change', () => {
        const isAnnual = pricingSwitch.checked;
        
        if (isAnnual) {
            billCycleLabel.innerText = 'Billed Annually (Save 20%)';
            billCycleLabel.classList.add('text-gradient');
            
            // Calculate annual rates (e.g. Monthly rate * 12 * 0.8)
            animatePriceUpdate(basicPrice, 19);
            animatePriceUpdate(premiumPrice, 39);
            animatePriceUpdate(vipPrice, 79);
            
            pricePeriods.forEach(p => p.innerText = '/yr');
        } else {
            billCycleLabel.innerText = 'Billed Monthly';
            billCycleLabel.classList.remove('text-gradient');
            
            animatePriceUpdate(basicPrice, 29);
            animatePriceUpdate(premiumPrice, 59);
            animatePriceUpdate(vipPrice, 119);
            
            pricePeriods.forEach(p => p.innerText = '/mo');
        }
    });

    function animatePriceUpdate(element, finalVal) {
        let currentVal = parseInt(element.innerText, 10);
        let start = null;
        const duration = 400; // ms

        function step(timestamp) {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            element.innerText = Math.floor(progress * (finalVal - currentVal) + currentVal);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.innerText = finalVal;
            }
        }
        window.requestAnimationFrame(step);
    }

    // ==========================================
    // 9. Membership Form/Checkout Modal
    // ==========================================
    const joinButtons = document.querySelectorAll('.btn-plan-select');
    const modalOverlay = document.getElementById('checkout-modal');
    const modalClose = document.getElementById('modal-close');
    const modalPlanName = document.getElementById('modal-plan-name');
    const modalPlanPrice = document.getElementById('modal-plan-price');
    const checkoutForm = document.getElementById('checkout-form');
    const checkoutFeedback = document.getElementById('checkout-feedback');

    joinButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const planCard = btn.closest('.price-card');
            const planTitle = planCard.querySelector('h3').innerText;
            const planPriceAmt = planCard.querySelector('.amount').innerText;
            const planPricePeriod = planCard.querySelector('.period').innerText;

            modalPlanName.innerText = planTitle + ' Plan';
            modalPlanPrice.innerText = '$' + planPriceAmt + planPricePeriod;

            // Open Modal
            modalOverlay.style.display = 'flex';
            setTimeout(() => {
                modalOverlay.classList.add('active');
            }, 10);
        });
    });

    function closeModal() {
        modalOverlay.classList.remove('active');
        setTimeout(() => {
            modalOverlay.style.display = 'none';
            checkoutForm.reset();
            checkoutFeedback.style.display = 'none';
            checkoutFeedback.className = 'form-feedback';
        }, 300);
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // Checkout Form Validation
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('checkout-name').value.trim();
        const email = document.getElementById('checkout-email').value.trim();
        const card = document.getElementById('checkout-card').value.trim();
        
        if (!name || !email || !card) {
            showFeedback(checkoutFeedback, 'Please fill in all required fields.', 'error');
            return;
        }

        if (!validateEmail(email)) {
            showFeedback(checkoutFeedback, 'Please enter a valid email address.', 'error');
            return;
        }

        if (card.length < 16) {
            showFeedback(checkoutFeedback, 'Please enter a valid card number.', 'error');
            return;
        }

        // Show Success
        showFeedback(checkoutFeedback, 'Registration successful! Welcome to FitLife.', 'success');
        setTimeout(() => {
            closeModal();
        }, 2000);
    });

    // ==========================================
    // 10. BMI Calculator
    // ==========================================
    const bmiHeightInput = document.getElementById('bmi-height');
    const bmiWeightInput = document.getElementById('bmi-weight');
    const bmiHeightSlider = document.getElementById('bmi-height-slider');
    const bmiWeightSlider = document.getElementById('bmi-weight-slider');
    const bmiCalcBtn = document.getElementById('bmi-calc-btn');
    const bmiResultCard = document.getElementById('bmi-result');
    const bmiValDisplay = document.getElementById('bmi-val');
    const bmiCategoryDisplay = document.getElementById('bmi-category');
    const bmiAdviceDisplay = document.getElementById('bmi-advice');

    // Link sliders and number inputs
    linkInputAndSlider(bmiHeightInput, bmiHeightSlider);
    linkInputAndSlider(bmiWeightInput, bmiWeightSlider);

    function linkInputAndSlider(inputElement, sliderElement) {
        inputElement.addEventListener('input', () => {
            sliderElement.value = inputElement.value;
        });
        sliderElement.addEventListener('input', () => {
            inputElement.value = sliderElement.value;
        });
    }

    bmiCalcBtn.addEventListener('click', () => {
        const height = parseFloat(bmiHeightInput.value);
        const weight = parseFloat(bmiWeightInput.value);

        if (!height || !weight || height <= 0 || weight <= 0) {
            alert('Please enter valid height and weight values');
            return;
        }

        // BMI Formula: weight (kg) / (height (m) ^ 2)
        const heightInMeters = height / 100;
        const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

        bmiValDisplay.innerText = bmi;
        bmiResultCard.classList.add('active');

        // Reset Category Class
        bmiCategoryDisplay.className = 'bmi-category';

        let category = '';
        let advice = '';

        if (bmi < 18.5) {
            category = 'Underweight';
            bmiCategoryDisplay.classList.add('underweight');
            advice = 'Consider consulting a healthcare provider or nutritionist. Focus on nutrient-rich foods and a strength training program to build muscle healthily.';
        } else if (bmi >= 18.5 && bmi < 24.9) {
            category = 'Normal Weight';
            bmiCategoryDisplay.classList.add('normal');
            advice = 'Great job! Maintain your balanced weight by combining regular cardiovascular activity, weight training, and a whole-food diet.';
        } else if (bmi >= 24.9 && bmi < 29.9) {
            category = 'Overweight';
            bmiCategoryDisplay.classList.add('overweight');
            advice = 'A combination of dietary adjustments and increased physical activity is recommended. Aim for 150 minutes of cardio and 2 strength workouts per week.';
        } else {
            category = 'Obese';
            bmiCategoryDisplay.classList.add('obese');
            advice = 'We recommend speaking with a health professional to create a safe plan. Focus on gentle, sustainable workouts and mindful portion control.';
        }

        bmiCategoryDisplay.innerText = category;
        bmiAdviceDisplay.innerText = advice;

        // Smooth scroll to view results if mobile
        if (window.innerWidth < 768) {
            bmiResultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });

    // ==========================================
    // 11. Workout Planner Tab & Checklists
    // ==========================================
    const plannerTabs = document.querySelectorAll('.planner-tabs .tab-btn');
    const plannerContents = document.querySelectorAll('.planner-content');

    plannerTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            plannerTabs.forEach(t => t.classList.remove('active'));
            plannerContents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const targetId = tab.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Save and load checkbox states to/from LocalStorage
    const checkboxes = document.querySelectorAll('.exercise-item input[type="checkbox"]');
    
    // Load states
    checkboxes.forEach(cb => {
        const checkboxId = cb.getAttribute('id');
        const savedState = localStorage.getItem(`workout-cb-${checkboxId}`);
        if (savedState === 'true') {
            cb.checked = true;
        }
    });

    // Save states on change
    checkboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            const checkboxId = cb.getAttribute('id');
            localStorage.setItem(`workout-cb-${checkboxId}`, cb.checked);
        });
    });

    // Clear progress button
    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn btn-outline btn-small';
    clearBtn.style.marginTop = '20px';
    clearBtn.style.alignSelf = 'center';
    clearBtn.innerHTML = '<i class="fas fa-undo"></i> Reset Checklist';
    
    const workoutPlannerWidget = document.getElementById('workout-planner');
    if (workoutPlannerWidget) {
        workoutPlannerWidget.appendChild(clearBtn);
    }

    clearBtn.addEventListener('click', () => {
        checkboxes.forEach(cb => {
            cb.checked = false;
            const checkboxId = cb.getAttribute('id');
            localStorage.removeItem(`workout-cb-${checkboxId}`);
        });
    });

    // ==========================================
    // 12. Diet & Nutrition Calorie/TDEE Calculator
    // ==========================================
    const calCalcBtn = document.getElementById('cal-calc-btn');
    const calResultCard = document.getElementById('cal-result');

    if (calCalcBtn) {
        calCalcBtn.addEventListener('click', () => {
            const age = parseInt(document.getElementById('cal-age').value);
            const gender = document.getElementById('cal-gender').value;
            const weight = parseFloat(document.getElementById('cal-weight').value);
            const height = parseFloat(document.getElementById('cal-height').value);
            const activity = parseFloat(document.getElementById('cal-activity').value);

            if (!age || !weight || !height) {
                alert('Please enter valid age, weight, and height');
                return;
            }

            // BMR Formula (Mifflin-St Jeor Equation)
            let bmr = 0;
            if (gender === 'male') {
                bmr = 10 * weight + 6.25 * height - 5 * age + 5;
            } else {
                bmr = 10 * weight + 6.25 * height - 5 * age - 161;
            }

            // TDEE (Total Daily Energy Expenditure)
            const tdee = Math.round(bmr * activity);

            document.getElementById('cal-tdee-val').innerText = tdee;
            document.getElementById('cal-shred').innerText = Math.round(tdee - 500);
            document.getElementById('cal-maintain').innerText = tdee;
            document.getElementById('cal-bulk').innerText = Math.round(tdee + 400);

            calResultCard.classList.add('active');

            if (window.innerWidth < 768) {
                calResultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    }

    // ==========================================
    // 13. Testimonials Auto-scroll Slider
    // ==========================================
    const track = document.getElementById('testimonial-track');
    const slides = Array.from(track.querySelectorAll('.testimonial-slide'));
    const nextBtn = document.getElementById('slide-next');
    const prevBtn = document.getElementById('slide-prev');
    
    let slideIndex = 0;
    let autoSlideInterval;

    function updateSliderPosition() {
        track.style.transform = `translateX(-${slideIndex * 100}%)`;
    }

    function showNextSlide() {
        slideIndex = (slideIndex + 1) % slides.length;
        updateSliderPosition();
    }

    function showPrevSlide() {
        slideIndex = (slideIndex - 1 + slides.length) % slides.length;
        updateSliderPosition();
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            showNextSlide();
            resetAutoPlay();
        });

        prevBtn.addEventListener('click', () => {
            showPrevSlide();
            resetAutoPlay();
        });
    }

    // Auto play Slider
    function startAutoPlay() {
        autoSlideInterval = setInterval(showNextSlide, 6000);
    }

    function resetAutoPlay() {
        clearInterval(autoSlideInterval);
        startAutoPlay();
    }

    // Pause on Hover
    track.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
    track.addEventListener('mouseleave', startAutoPlay);

    startAutoPlay();

    // ==========================================
    // 14. Interactive Before-After Compare Slider
    // ==========================================
    const comparisonContainer = document.getElementById('comparison-container');
    const comparisonAfterImg = comparisonContainer.querySelector('.comparison-after');
    const comparisonAfterRawImg = comparisonAfterImg.querySelector('img');
    const comparisonDragbar = comparisonContainer.querySelector('.comparison-dragbar');
    
    let isDragging = false;

    // Synchronize the width of the after image with container size dynamically
    function resizeAfterImg() {
        const containerWidth = comparisonContainer.offsetWidth;
        comparisonAfterRawImg.style.width = containerWidth + 'px';
    }
    
    // Initial size fix and resize listener
    resizeAfterImg();
    window.addEventListener('resize', resizeAfterImg);

    function startSliderDrag(e) {
        isDragging = true;
        e.preventDefault();
    }

    function stopSliderDrag() {
        isDragging = false;
    }

    function dragMove(e) {
        if (!isDragging) return;

        // Get coordinates relative to container
        const rect = comparisonContainer.getBoundingClientRect();
        let clientX = e.clientX;

        // Handle Touch Events
        if (e.touches && e.touches[0]) {
            clientX = e.touches[0].clientX;
        }

        let posX = clientX - rect.left;

        // Contain slider limits between 0 and container width
        if (posX < 0) posX = 0;
        if (posX > rect.width) posX = rect.width;

        const percent = (posX / rect.width) * 100;
        
        comparisonAfterImg.style.width = percent + '%';
        comparisonDragbar.style.left = percent + '%';
    }

    // Event listeners for dragging
    comparisonDragbar.addEventListener('mousedown', startSliderDrag);
    window.addEventListener('mouseup', stopSliderDrag);
    window.addEventListener('mousemove', dragMove);

    // Mobile touch controls
    comparisonDragbar.addEventListener('touchstart', startSliderDrag);
    window.addEventListener('touchend', stopSliderDrag);
    window.addEventListener('touchmove', dragMove);

    // ==========================================
    // 15. FAQ Accordion
    // ==========================================
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(q => {
        q.addEventListener('click', () => {
            const faqItem = q.closest('.faq-item');
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');

            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isActive) {
                faqItem.classList.add('active');
                // Calculate answer target height
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            }
        });
    });

    // ==========================================
    // 16. Contact Form Validation
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const contactFeedback = document.getElementById('contact-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const phone = document.getElementById('contact-phone').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            if (!name || !email || !message) {
                showFeedback(contactFeedback, 'Please fill in Name, Email, and Message.', 'error');
                return;
            }

            if (!validateEmail(email)) {
                showFeedback(contactFeedback, 'Please enter a valid email address.', 'error');
                return;
            }

            if (phone && !validatePhone(phone)) {
                showFeedback(contactFeedback, 'Please enter a valid phone number.', 'error');
                return;
            }

            // Success feedback
            showFeedback(contactFeedback, 'Thank you! Your message has been sent successfully. We will get back to you soon.', 'success');
            contactForm.reset();
        });
    }

    // Helper: Show Feedback Message
    function showFeedback(element, message, type) {
        element.innerText = message;
        element.style.display = 'block';
        element.className = 'form-feedback'; // reset
        
        if (type === 'success') {
            element.classList.add('success');
        } else {
            element.classList.add('error');
        }
    }

    // Helper: Email validation Regex
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Helper: Phone validation Regex (e.g. basic numbers checker)
    function validatePhone(phone) {
        const re = /^[+]?[(]?[0-9]{3}[)]?[-s.]?[0-9]{3}[-s.]?[0-9]{4,6}$/;
        return re.test(phone.replace(/\s/g, ''));
    }
});