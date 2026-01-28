
document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate (Updated for new HTML structure)
    const animateElements = document.querySelectorAll('.bento-card, .section-header, .hero-text, .hero-dashboard-preview, .feature-text, .feature-visual');

    animateElements.forEach((el, index) => {
        el.classList.add('fade-in-section');
        // Add a slight stagger delay for grid items
        if (el.classList.contains('bento-card')) {
            el.style.transitionDelay = `${(index % 4) * 0.1}s`;
        }
        observer.observe(el);
    });

    // Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.style.background = 'rgba(15, 10, 30, 0.95)';
            header.style.padding = '0.8rem 0';
        } else {
            header.style.background = 'rgba(15, 10, 30, 0.85)';
            header.style.padding = '1.2rem 0';
        }
    });

    // Parallax Effect for Hero Dashboard
    const heroDash = document.querySelector('.hero-dashboard-preview');
    if (heroDash) {
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 40;
            const y = (window.innerHeight / 2 - e.pageY) / 40;

            // Limit the rotation
            const rotateX = Math.max(-10, Math.min(10, -y));
            const rotateY = Math.max(-10, Math.min(10, x));

            heroDash.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
        });
    }

    // Modal Interaction Logic
    const modal = document.getElementById('feature-modal');
    const modalClose = document.querySelector('.modal-close');
    const modalTitle = document.querySelector('.modal-title');
    const modalDesc = document.querySelector('.modal-description');
    const modalIcon = document.querySelector('.modal-icon');
    const bentoCards = document.querySelectorAll('.bento-card');

    // Descriptions map for richer content than just what's on the card
    const featureDetails = {
        'Unified Command Center': 'Our centralized dashboard aggregates reports from Instagram, Twitter/X, YouTube, and TikTok. You can view the status of every report, manage evidence, and communicate with support staff from a single interface.',
        'SHE-guard Protocol': 'An industry-first safety layer designed for high-risk female creators. Features include "Lockdown Mode" to stop raids, advanced gendered slur filtering, and direct escalation paths to women cyber safety units.',
        'Forensic Evidence Vault': 'Digital evidence is fragile. Our vault automatically captures full-page screenshots, screen recordings, network logs, and timestamps. It hashes this data to creating a tamper-proof chain of custody admissible in court.',
        'Real-Time AI': 'Our NLP models run locally in your browser to detect toxicity before it even loads. It identifies sarcasm, hate speech, and harassment patterns that traditional keyword filters miss.',
        'Trauma Shield': 'AI-driven content moderation that blurs abusive images and hides textual threats. You can choose to "Reveal" content when you are ready, or have a trusted flagger review it for you.',
        'Legal Guardian': 'We\'ve digitized the legal process. Generate cease-and-desist letters, formal police complaints (FIRs), and platform takedown requests in seconds using our legally-verified templates.',
        'Adaptive Risk': 'Your safety shouldn\'t be static. Our system monitors threat levels (e.g., if you are trending on Twitter) and automatically tightens privacy settings and filtering thresholds.',
        'Offender Database': 'A shared intelligence database that tracks repeat offenders across platforms. If a user banned on one site tries to harass you on another, we flag them instantly.',
        'Mental Wellbeing': 'Recovery is part of safety. Access free counseling sessions, anonymous survivor support groups, and mental health resources directly within the app.'
    };

    bentoCards.forEach(card => {
        card.addEventListener('click', () => {
            const cardId = card.id;

            // Direct Navigation Logic
            const navigationMap = {
                'dashboard': 'dashboard.html?view=dashboard',
                'report': 'dashboard.html?view=file-report',
                'she-guard': 'dashboard.html?view=she-guard',
                'chat': 'dashboard.html?view=sakhi',
                'vault': 'dashboard.html?view=vault',
                'legal': 'dashboard.html?view=legal',
                'mental-health': 'dashboard.html?view=wellness'
            };

            if (navigationMap[cardId]) {
                window.location.href = navigationMap[cardId];
                return;
            }

            // For other cards (not in map), show the detail modal
            // Extract data from the card
            const titleEl = card.querySelector('h3, h4');
            const iconEl = card.querySelector('.icon-lg, .icon-md, .icon-sm, .icon-side');

            if (titleEl && iconEl) {
                const title = titleEl.innerText;
                const icon = iconEl.innerText;

                // Populate Modal
                modalTitle.innerText = title;
                modalIcon.innerText = icon;

                // Use detailed description if available, otherwise fallback to card text
                modalDesc.innerText = featureDetails[title] || card.querySelector('p').innerText;

                // Show Modal
                modal.classList.add('active');
            }
        });
    });

    // Close Modal Logic
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });



    // Toast Notification System
    function showToast(message) {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerText = message;
        document.body.appendChild(toast);

        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 10);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Global Button Interactions (Mock interactions for demo)

    // Select buttons by their href or class
    const loginBtns = document.querySelectorAll('a[href="#"], .btn-ghost');
    // Note: In a real app we would use specific IDs or classes. 
    // Here we target specific text content to be safe or add IDs in HTML first.
    // Let's rely on adding IDs in the HTML in the next step, 
    // OR just target them by text content for now to avoid two-step edits if possible.
    // Actually, let's use a smarter selector strategy.

    const allButtons = document.querySelectorAll('.btn');



    allButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // If it's a modal button, ignore (handled above)
            if (btn.closest('.modal-content')) return;

            // Check if it's a link to the dashboard or internal anchor
            const href = btn.getAttribute('href');

            // SPECIAL CASE: User pasted YouTube link in the button
            if (href && (href.includes('youtube.com') || href.includes('youtu.be'))) {
                // Allow default behavior (Open in new tab if target=_blank)
                return;
            }

            if (href && (href.includes('dashboard.html') || href.startsWith('#'))) {
                // Allow default behavior for dashboard links
                return;
            }

            e.preventDefault();
            const text = btn.innerText.trim();

            if (text === 'Login') {
                showToast('🔒 Opening Secure Login Portal...');
            } else if (text === 'Report Incident' || text === 'File Complaint') {
                // Navigate to the new Reports Dashboard
                window.location.href = 'dashboard.html?view=file-report';
            }
        });
    });
});

// Add CSS for fade-in animations dynamically
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    .fade-in-section {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        will-change: opacity, transform;
    }
    .fade-in-section.visible {
        opacity: 1;
        transform: none;
    }
`;
document.head.appendChild(styleSheet);
