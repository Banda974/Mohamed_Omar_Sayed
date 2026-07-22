document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Loader (Loading Screen)
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 800); // Wait a bit to show the cool loading animation
    });

    // 2. Dark/Light Mode Toggle with localStorage
    const themeToggle = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    const themeIcon = themeToggle.querySelector('i');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlEl.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } else {
        // Default to dark as requested
        htmlEl.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        updateThemeIcon('dark');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
        }
    }

    // 3. Navbar Scroll Effect & Scroll Progress Bar
    const navbar = document.getElementById('navbar');
    const progressBar = document.getElementById('scroll-progress-bar');
    
    window.addEventListener('scroll', () => {
        // Navbar Blur
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Scroll Progress Bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // 4. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileIcon = mobileToggle.querySelector('i');

    mobileToggle.addEventListener('click', () => {
        const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
        mobileToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
        
        if (navMenu.classList.contains('active')) {
            mobileIcon.className = 'fa-solid fa-xmark';
        } else {
            mobileIcon.className = 'fa-solid fa-bars';
        }
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileIcon.className = 'fa-solid fa-bars';
            mobileToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // 5. Typing Effect
    const typewriterElement = document.getElementById('typewriter');
    const words = ['Software Engineer', 'Flutter Developer', 'Mobile App Creator'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before typing new word
        }

        setTimeout(typeEffect, typingSpeed);
    }
    
    if (typewriterElement) {
        // Start typing effect after a short delay
        setTimeout(typeEffect, 1000);
    }

    // --- Dynamic Education Data Rendering ---
    // You can easily update this JSON array to add/remove education items and certificate links.
    const educationData = [
        {
            title: "Faculty of Computers and Artificial Intelligence",
            institution: "Beni-Suef National University",
            date: "Oct 2022 - Present",
            description: "Bachelor of Science in Computer Science. Major: Mobile Application Development. Grade: Very Good (B).",
            certificateUrl: "" 
        },
        {
            title: "Rowad Misr Digital Program",
            institution: "",
            date: "Dec 2025 - Jul 2026",
            description: "Advanced Data Entry and Digital Skills Training.",
            certificateUrl: "assets/certificates/rowad_misr_certificate.pdf"
        },
        {
            title: "NTI (National Telecommunication Institute)",
            institution: "",
            date: "Jun 2024 - Aug 2024",
            description: "Summer Training in Software & Data Processing.",
            certificateUrl: "assets/certificates/nti_certificate.pdf"
        },
        {
            title: "Route Academy",
            institution: "",
            date: "06/2025 - 11/2025",
            description: "Completed a 4-month specialized course in modern software development practices.",
            certificateUrl: "assets/certificates/route_academy_certificate.pdf"
        }
    ];

    const educationTimeline = document.getElementById('education-timeline');
    if (educationTimeline) {
        educationData.forEach(item => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item reveal';
            
            let institutionHtml = item.institution ? `<h4 class="company">${item.institution}</h4>` : '';
            let btnHtml = item.certificateUrl 
                ? `<a href="${item.certificateUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm mt-3"><i class="fa-solid fa-certificate"></i> View Certificate</a>` 
                : '';

            timelineItem.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-content glass-card hover-shadow">
                    <h3>${item.title}</h3>
                    ${institutionHtml}
                    <span class="timeline-date">${item.date}</span>
                    <p>${item.description}</p>
                    ${btnHtml}
                </div>
            `;
            educationTimeline.appendChild(timelineItem);
        });
    }

    // 6. Scroll Reveal (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('active');
            // Unobserve after revealing for better performance
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 7. Active Navigation Highlight
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Adjust offset to trigger earlier
            if (scrollY >= (sectionTop - 250)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 8. Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    // Smooth Scroll is handled by CSS, but this is an explicit fallback just in case
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});
