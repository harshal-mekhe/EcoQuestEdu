// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navButtons = document.querySelector('.nav-buttons');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    navButtons.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        navButtons.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Quiz Functionality
class Quiz {
    constructor() {
        this.score = 0;
        this.currentQuestion = 0;
        this.questions = [
            {
                question: "Which of these is a renewable energy source?",
                options: ["Solar energy", "Coal power", "Natural gas", "Nuclear fission"],
                correct: 0
            },
            {
                question: "What is the primary cause of global warming?",
                options: ["Greenhouse gas emissions", "Volcanic eruptions", "Solar flares", "Ocean currents"],
                correct: 0
            },
            {
                question: "Which activity helps reduce carbon footprint?",
                options: ["Using public transportation", "Driving alone", "Flying frequently", "Using single-use plastics"],
                correct: 0
            },
            {
                question: "What percentage of Earth's water is freshwater?",
                options: ["3%", "10%", "25%", "50%"],
                correct: 0
            },
            {
                question: "Which of these is NOT a sustainable practice?",
                options: ["Recycling", "Composting", "Single-use plastics", "Solar energy"],
                correct: 2
            }
        ];
        
        this.init();
    }

    init() {
        this.updateScore();
        this.loadQuestion();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Quiz option clicks
        document.querySelectorAll('.quiz-option').forEach((option, index) => {
            option.addEventListener('click', () => this.selectOption(index));
        });

        // Next question button
        document.getElementById('next-question').addEventListener('click', () => {
            this.nextQuestion();
        });
    }

    loadQuestion() {
        if (this.currentQuestion >= this.questions.length) {
            this.showResults();
            return;
        }

        const question = this.questions[this.currentQuestion];
        document.querySelector('.quiz-header h3').textContent = question.question;
        
        const optionsContainer = document.querySelector('.quiz-options');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('button');
            optionElement.className = 'quiz-option';
            optionElement.innerHTML = `
                <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                <span class="option-text">${option}</span>
            `;
            optionElement.addEventListener('click', () => this.selectOption(index));
            optionsContainer.appendChild(optionElement);
        });

        // Reset feedback and next button
        document.getElementById('quiz-feedback').className = 'quiz-feedback';
        document.getElementById('quiz-feedback').style.display = 'none';
        document.getElementById('next-question').style.display = 'none';
    }

    selectOption(selectedIndex) {
        const question = this.questions[this.currentQuestion];
        const options = document.querySelectorAll('.quiz-option');
        const feedback = document.getElementById('quiz-feedback');
        const nextButton = document.getElementById('next-question');

        // Disable all options
        options.forEach(option => {
            option.style.pointerEvents = 'none';
        });

        // Check if answer is correct
        if (selectedIndex === question.correct) {
            options[selectedIndex].classList.add('correct');
            feedback.textContent = 'Correct! +10 points';
            feedback.className = 'quiz-feedback correct';
            this.score += 10;
        } else {
            options[selectedIndex].classList.add('incorrect');
            options[question.correct].classList.add('correct');
            feedback.textContent = `Incorrect! The correct answer is ${question.options[question.correct]}`;
            feedback.className = 'quiz-feedback incorrect';
        }

        feedback.style.display = 'block';
        nextButton.style.display = 'block';
        this.updateScore();
    }

    nextQuestion() {
        this.currentQuestion++;
        this.loadQuestion();
    }

    updateScore() {
        document.getElementById('score').textContent = this.score;
    }

    showResults() {
        const quizContainer = document.querySelector('.quiz-container');
        quizContainer.innerHTML = `
            <div class="quiz-card">
                <div class="quiz-header">
                    <h3>Quiz Complete!</h3>
                </div>
                <div style="text-align: center; padding: 2rem;">
                    <h2 style="color: var(--primary); margin-bottom: 1rem;">Final Score: ${this.score}</h2>
                    <p style="color: var(--text-secondary); margin-bottom: 2rem;">
                        You answered ${Math.round((this.score / (this.questions.length * 10)) * 100)}% correctly!
                    </p>
                    <button class="btn-primary" onclick="location.reload()">Try Again</button>
                </div>
            </div>
        `;
    }
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card, .quiz-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Button click effects
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline').forEach(button => {
    button.addEventListener('click', function(e) {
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
    });
});

// Add ripple effect CSS
const style = document.createElement('style');
style.textContent = `
    .btn-primary, .btn-secondary, .btn-outline {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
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
`;
document.head.appendChild(style);

// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', () => {
    new Quiz();
});

// Add scroll-triggered animations for features
window.addEventListener('scroll', () => {
    const features = document.querySelectorAll('.feature-card');
    features.forEach((feature, index) => {
        const rect = feature.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            setTimeout(() => {
                feature.style.opacity = '1';
                feature.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add hover effects to pricing cards
document.addEventListener('DOMContentLoaded', () => {
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            if (!card.classList.contains('featured')) {
                card.style.transform = 'translateY(-8px)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('featured')) {
                card.style.transform = 'translateY(0)';
            }
        });
    });
});

// Add testimonial card animations
document.addEventListener('DOMContentLoaded', () => {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});
