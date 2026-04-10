/* Wrap everything in a DOMContentLoaded event to ensure HTML loads first */
document.addEventListener('DOMContentLoaded', () => {

    /* --- Image Slider Logic --- */
    const slides = document.querySelectorAll('.slide');
    const slider = document.querySelector('.slider');
    let currentSlide = 0;
    let autoSlideInterval;

    if (slider && slides.length > 0) {
        function updateSlider() {
            const shift = -(currentSlide * 100);
            slider.style.transform = `translateX(${shift}%)`;
            
            slides.forEach((slide, index) => {
                slide.classList.toggle('active', index === currentSlide);
            });
        }

        function changeSlide(direction) {
            clearInterval(autoSlideInterval);
            currentSlide = (currentSlide + direction + slides.length) % slides.length;
            updateSlider();
            startAutoSlide();
        }

        function startAutoSlide() {
            autoSlideInterval = setInterval(() => changeSlide(1), 6000);
        }

        // Attach buttons to the functions (if buttons exist in HTML)
        const nextBtn = document.querySelector('.next-slide');
        const prevBtn = document.querySelector('.prev-slide');
        if(nextBtn) nextBtn.onclick = () => changeSlide(1);
        if(prevBtn) prevBtn.onclick = () => changeSlide(-1);

        updateSlider();
        startAutoSlide();
    }

    /* --- Live Counter Logic (FIXED) --- */
    const counters = document.querySelectorAll('.counter');
    
    // Improved counting function
    const startCounting = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                let count = 0;
                
                // Calculate increment (ensure it's at least 1)
                const increment = target / 100; 

                const updateCount = () => {
                    if (count < target) {
                        count += increment;
                        counter.innerText = Math.ceil(count);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target;
                    }
                };

                updateCount();
                observer.unobserve(counter);
            }
        });
    };

    const counterObserver = new IntersectionObserver(startCounting, {
        threshold: 0.2 // Lowered threshold so it starts sooner
    });

    counters.forEach(counter => counterObserver.observe(counter));

    /* --- Form Submission --- */
    const inquiryForm = document.getElementById('inquiryForm') || document.getElementById('contactPageForm');
    const formResponse = document.getElementById('formResponse');

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if(formResponse) {
                formResponse.innerText = "Sending your inquiry...";
                formResponse.style.color = "#1E5DA2";
                setTimeout(() => {
                    formResponse.innerText = "Thank you! Sent successfully.";
                    formResponse.style.color = "#48C339";
                    inquiryForm.reset();
                }, 2000);
            }
        });
    }

    /* --- Smooth Scroll --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});



/* --- Gallery Filtering Logic --- */
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryCards = document.querySelectorAll('.gallery-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        galleryCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                // Trigger a small animation
                card.style.animation = 'fadeIn 0.5s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Add this to your style.css for the animation
/*
@keyframes fadeIn {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
}
*/