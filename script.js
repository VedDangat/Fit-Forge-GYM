// Initialize loading screen
window.addEventListener('load', function() {
    const loadingProgress = document.getElementById('loadingProgress');
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                document.getElementById('loadingScreen').style.opacity = '0';
                setTimeout(() => {
                    document.getElementById('loadingScreen').style.display = 'none';
                }, 500);
            }, 300);
        }
        loadingProgress.style.width = progress + '%';
    }, 100);
});

// Initialize particles.js
document.addEventListener('DOMContentLoaded', function() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: ["#00FF88", "#00D9FF", "#9D4EDD", "#FF2E93", "#FF6B35"] },
                shape: { type: "circle" },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#00FF88",
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" }
                }
            }
        });
    }

    // Initialize custom cursor
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (cursor && cursorFollower) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 100);
        });

        // Add click effect
        document.addEventListener('click', () => {
            cursor.style.transform = 'scale(0.5)';
            cursorFollower.style.transform = 'scale(1.5)';
            setTimeout(() => {
                cursor.style.transform = 'scale(1)';
                cursorFollower.style.transform = 'scale(1)';
            }, 100);
        });
    }

    // Initialize typing animation
    const typingText = document.getElementById('typingText');
    if (typingText) {
        const phrases = [
            "REDEFINE YOUR POTENTIAL",
            "TRAIN WITH AI TECHNOLOGY",
            "EXPERIENCE VR FITNESS",
            "TRANSFORM YOUR BODY",
            "JOIN THE REVOLUTION"
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typingText.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingText.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                setTimeout(type, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(type, 500);
            } else {
                setTimeout(type, isDeleting ? 50 : 100);
            }
        }
        type();
    }

    // Animate stats counter
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current);
        }, 16);
    });

    // Initialize BMI calculator
    const heightSlider = document.getElementById('heightSlider');
    const weightSlider = document.getElementById('weightSlider');
    const heightValue = document.getElementById('heightValue');
    const weightValue = document.getElementById('weightValue');
    const bmiResult = document.getElementById('bmiResult');
    const bmiCategory = document.getElementById('bmiCategory');

    function updateBMI() {
        const height = heightSlider.value / 100;
        const weight = weightSlider.value;
        const bmi = (weight / (height * height)).toFixed(1);
        
        bmiResult.textContent = bmi;
        
        if (bmi < 18.5) {
            bmiCategory.textContent = "Underweight";
            bmiCategory.style.color = "var(--neon-blue)";
        } else if (bmi < 25) {
            bmiCategory.textContent = "Healthy Weight";
            bmiCategory.style.color = "var(--primary-green)";
        } else if (bmi < 30) {
            bmiCategory.textContent = "Overweight";
            bmiCategory.style.color = "var(--sunset-orange)";
        } else {
            bmiCategory.textContent = "Obese";
            bmiCategory.style.color = "var(--hot-pink)";
        }
    }

    if (heightSlider && weightSlider) {
        heightSlider.addEventListener('input', () => {
            heightValue.textContent = `${heightSlider.value} cm`;
            updateBMI();
        });

        weightSlider.addEventListener('input', () => {
            weightValue.textContent = `${weightSlider.value} kg`;
            updateBMI();
        });
        updateBMI();
    }

    // Initialize navigation
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (nav) {
            if (window.scrollY > 50) {
                nav.style.background = 'rgba(10, 10, 10, 0.95)';
                nav.style.backdropFilter = 'blur(20px)';
            } else {
                nav.style.background = 'var(--glass-bg)';
                nav.style.backdropFilter = 'blur(20px)';
            }
        }

        // Scroll progress bar
        const scrollTop = window.scrollY;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        const scrollProgress = document.querySelector('.scroll-progress');
        if (scrollProgress) {
            scrollProgress.style.width = scrollPercent + '%';
        }
    });

    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            if (document.body.classList.contains('light-theme')) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                themeToggle.style.color = 'var(--sunset-orange)';
            } else {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                themeToggle.style.color = 'var(--gold)';
            }
        });
    }

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Create confetti effect
            for (let i = 0; i < 100; i++) {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.background = ['#00FF88', '#00D9FF', '#9D4EDD', '#FF2E93', '#FF6B35'][Math.floor(Math.random() * 5)];
                confetti.style.borderRadius = '50%';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-20px';
                confetti.style.zIndex = '9999';
                confetti.style.pointerEvents = 'none';
                document.body.appendChild(confetti);
                
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: confetti,
                        translateY: window.innerHeight + 100,
                        translateX: Math.random() * 200 - 100,
                        rotate: Math.random() * 360,
                        duration: 2000 + Math.random() * 3000,
                        easing: 'easeOutQuad',
                        complete: () => confetti.remove()
                    });
                } else {
                    // Fallback animation
                    confetti.animate([
                        { transform: 'translateY(0)', opacity: 1 },
                        { transform: `translateY(${window.innerHeight + 100}px) translateX(${Math.random() * 200 - 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
                    ], {
                        duration: 2000 + Math.random() * 3000,
                        easing: 'ease-out'
                    }).onfinish = () => confetti.remove();
                }
            }
            
            alert('🎉 Welcome to the Fitness Revolution! Your journey begins now. Our team will contact you within 24 hours.');
            this.reset();
        });
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.feature-card, .stat-item, .badge').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
});

// Timer functionality
let timerInterval;
let seconds = 0;
let isRunning = false;

function startTimer() {
    if (!isRunning) {
        isRunning = true;
        timerInterval = setInterval(() => {
            seconds++;
            updateTimerDisplay();
        }, 1000);
    }
}

function resetTimer() {
    clearInterval(timerInterval);
    seconds = 0;
    isRunning = false;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    const timerDisplay = document.getElementById('timerDisplay');
    if (timerDisplay) {
        timerDisplay.textContent = 
            `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
}

function toggleTimer() {
    const timer = document.getElementById('workoutTimer');
    if (timer) {
        timer.classList.toggle('hidden');
    }
}

// Feature pages data
const featurePages = {
    equipment: {
        title: "Advanced Equipment",
        icon: "fas fa-dumbbell",
        heroText: "World-class equipment from leading fitness brands",
        intro: "Experience the pinnacle of fitness technology with our state-of-the-art equipment selection.",
        cards: [
            {
                icon: "fas fa-treadmill",
                title: "Cardio Zone",
                content: "Technogym Skillrun treadmills with AI coaching, Concept2 rowing machines, Assault AirBikes, StairMaster Gauntlet climbers, Arc Trainers"
            },
            {
                icon: "fas fa-weight-hanging",
                title: "Strength Training",
                content: "Hammer Strength plate-loaded machines, Rogue free weights, Eleiko Olympic platforms, Hammer Strength racks, Functional training areas"
            }
        ]
    },
    trainers: {
        title: "Expert Trainers",
        icon: "fas fa-users",
        heroText: "Certified professionals dedicated to your success",
        intro: "Our team of 20+ certified trainers brings decades of experience and specialized knowledge.",
        cards: [
            {
                icon: "fas fa-certificate",
                title: "Certifications",
                content: "NSCA-CPT, ACE, NASM, ISSA, CrossFit Level 2, Precision Nutrition Level 1, Functional Movement Screen certified"
            },
            {
                icon: "fas fa-chalkboard-teacher",
                title: "Specializations",
                content: "Strength & Conditioning, Weight Loss, Bodybuilding, Olympic Weightlifting, Mobility & Flexibility, Sports Performance"
            }
        ]
    }
};

function showFeaturePage(featureId) {
    const feature = featurePages[featureId];
    if (!feature) return;
    
    const mainContent = document.getElementById('mainContent');
    const featureDetail = document.getElementById('featureDetail');
    const featureContent = document.getElementById('featureContent');
    
    if (!mainContent || !featureDetail || !featureContent) return;
    
    let html = `
        <div class="container">
            <a href="#" class="back-button" onclick="showMainPage()" style="display: inline-block; margin: 2rem 0; padding: 1rem 2rem; background: var(--medium-grey); color: var(--white); text-decoration: none; border-radius: 10px; transition: all 0.3s ease;">
                <i class="fas fa-arrow-left"></i> Back to Features
            </a>
            <div style="text-align: center; margin: 4rem 0;">
                <i class="${feature.icon}" style="font-size: 5rem; color: var(--primary-green); margin-bottom: 2rem; display: block;"></i>
                <h1 style="font-size: 4rem; color: var(--white); margin-bottom: 1rem;">${feature.title}</h1>
                <p style="font-size: 1.5rem; color: var(--text-grey);">${feature.heroText}</p>
            </div>
            <div style="max-width: 1000px; margin: 0 auto;">
                <p style="text-align: center; font-size: 1.2rem; color: var(--text-grey); margin-bottom: 3rem; line-height: 1.8;">${feature.intro}</p>
                <div class="features-grid">
    `;

    feature.cards.forEach(card => {
        html += `
            <div class="feature-card">
                <i class="${card.icon}" style="font-size: 3rem; color: var(--primary-green); margin-bottom: 1.5rem; display: block;"></i>
                <h3 style="color: var(--white); margin-bottom: 1rem; font-size: 1.5rem;">${card.title}</h3>
                <p style="color: var(--text-grey); line-height: 1.6;">${card.content}</p>
            </div>
        `;
    });

    html += `
                </div>
            </div>
        </div>
    `;

    featureContent.innerHTML = html;
    mainContent.style.display = 'none';
    featureDetail.style.display = 'block';
    window.scrollTo(0, 0);
}

function showMainPage() {
    const mainContent = document.getElementById('mainContent');
    const featureDetail = document.getElementById('featureDetail');
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    
    if (mainContent) mainContent.style.display = 'block';
    if (featureDetail) featureDetail.style.display = 'none';
    if (navLinks) navLinks.classList.remove('active');
    if (hamburger) hamburger.classList.remove('active');
    window.scrollTo(0, 0);
}

// Plan selection
function selectPlan(plan) {
    const plans = {
        basic: { name: 'NOVA', price: 49 },
        pro: { name: 'TITAN', price: 99 },
        elite: { name: 'OMEGA', price: 199 }
    };
    
    const selected = plans[plan];
    if (selected) {
        alert(`🚀 Excellent choice! You've selected the ${selected.name} plan at $${selected.price}/month. Get ready to transform!`);
    }
}

// BMI Calculator
function calculateBMI() {
    const heightSlider = document.getElementById('heightSlider');
    const weightSlider = document.getElementById('weightSlider');
    
    if (!heightSlider || !weightSlider) return;
    
    const height = heightSlider.value / 100;
    const weight = weightSlider.value;
    const bmi = (weight / (height * height)).toFixed(1);
    
    alert(`Your BMI: ${bmi}\n${getBMICategory(bmi)}`);
}

function getBMICategory(bmi) {
    if (bmi < 18.5) return "Underweight - Time to build some muscle! 💪";
    if (bmi < 25) return "Healthy Weight - Keep up the great work! ✅";
    if (bmi < 30) return "Overweight - Let's work on that together! 🔥";
    return "Obese - We'll help you reach your goals! 🎯";
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}