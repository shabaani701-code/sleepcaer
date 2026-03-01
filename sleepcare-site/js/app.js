/**
 * SleepCare Libya - Main JavaScript
 * Handles language toggle, RTL/LTR switching, theme toggle, tabs, accordion, and contact form
 */

(function() {
    'use strict';

    // ===========================
    // Configuration
    // ===========================
    const DEFAULT_LANGUAGE = 'ar';
    const STORAGE_KEYS = {
        LANGUAGE: 'sleepcare_language',
        THEME: 'sleepcare_theme',
        SUBMISSIONS: 'sleepcare_submissions'
    };

    // ===========================
    // DOM Elements
    // ===========================
    let langToggle;
    let themeToggle;
    let mobileMenuBtn;
    let navLinks;
    let contactForm;
    let successMessage;

    // ===========================
    // Initialization
    // ===========================
    document.addEventListener('DOMContentLoaded', function() {
        initElements();
        initLanguage();
        initTheme();
        initMobileMenu();
        initTabs();
        initAccordion();
        initContactForm();
    });

    function initElements() {
        langToggle = document.getElementById('langToggle');
        themeToggle = document.getElementById('themeToggle');
        mobileMenuBtn = document.getElementById('mobileMenuBtn');
        navLinks = document.getElementById('navLinks');
        contactForm = document.getElementById('contactForm');
        successMessage = document.getElementById('successMessage');
    }

    // ===========================
    // Language & RTL Handling
    // ===========================
    function initLanguage() {
        // Get saved language or use default
        let savedLang = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
        if (!savedLang) {
            savedLang = DEFAULT_LANGUAGE;
            localStorage.setItem(STORAGE_KEYS.LANGUAGE, savedLang);
        }
        
        applyLanguage(savedLang);
        
        // Add event listener
        if (langToggle) {
            langToggle.addEventListener('click', toggleLanguage);
        }
    }

    function toggleLanguage() {
        const currentLang = document.documentElement.getAttribute('lang') || DEFAULT_LANGUAGE;
        const newLang = currentLang === 'ar' ? 'en' : 'ar';
        
        localStorage.setItem(STORAGE_KEYS.LANGUAGE, newLang);
        applyLanguage(newLang);
    }

    function applyLanguage(lang) {
        const html = document.documentElement;
        
        // Set lang and dir attributes
        html.setAttribute('lang', lang);
        html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        
        // Update all translatable elements
        document.querySelectorAll('[data-en][data-ar]').forEach(function(el) {
            const text = el.getAttribute('data-' + lang);
            if (text) {
                el.textContent = text;
            }
        });
        
        // Update placeholders
        document.querySelectorAll('[data-en-placeholder][data-ar-placeholder]').forEach(function(el) {
            const placeholder = el.getAttribute('data-' + lang + '-placeholder');
            if (placeholder) {
                el.setAttribute('placeholder', placeholder);
            }
        });
        
        // Update language toggle button
        updateLangToggleUI(lang);
    }

    function updateLangToggleUI(lang) {
        if (!langToggle) return;
        
        const enBtn = langToggle.querySelector('.lang-en');
        const arBtn = langToggle.querySelector('.lang-ar');
        
        if (lang === 'ar') {
            arBtn.style.backgroundColor = '';
            arBtn.style.color = '';
            enBtn.style.backgroundColor = 'transparent';
            enBtn.style.color = '';
        } else {
            enBtn.style.backgroundColor = '';
            enBtn.style.color = '';
            arBtn.style.backgroundColor = 'transparent';
            arBtn.style.color = '';
        }
    }

    // ===========================
    // Theme Toggle (Dark/Light)
    // ===========================
    function initTheme() {
        // Get saved theme or check system preference
        let savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
        
        if (!savedTheme) {
            // Check system preference
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                savedTheme = 'dark';
            } else {
                savedTheme = 'light';
            }
            localStorage.setItem(STORAGE_KEYS.THEME, savedTheme);
        }
        
        applyTheme(savedTheme);
        
        // Add event listener
        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }
    }

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
        applyTheme(newTheme);
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }

    // ===========================
    // Mobile Menu
    // ===========================
    function initMobileMenu() {
        if (mobileMenuBtn && navLinks) {
            mobileMenuBtn.addEventListener('click', function() {
                navLinks.classList.toggle('active');
                
                // Animate hamburger
                const spans = mobileMenuBtn.querySelectorAll('span');
                if (navLinks.classList.contains('active')) {
                    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                    spans[1].style.opacity = '0';
                    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
                } else {
                    spans[0].style.transform = '';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = '';
                }
            });
            
            // Close menu when clicking a link
            navLinks.querySelectorAll('a').forEach(function(link) {
                link.addEventListener('click', function() {
                    navLinks.classList.remove('active');
                    const spans = mobileMenuBtn.querySelectorAll('span');
                    spans[0].style.transform = '';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = '';
                });
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                    navLinks.classList.remove('active');
                    const spans = mobileMenuBtn.querySelectorAll('span');
                    spans[0].style.transform = '';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = '';
                }
            });
        }
    }

    // ===========================
    // Tabs (Benefits Section)
    // ===========================
    function initTabs() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabPanes = document.querySelectorAll('.tab-pane');
        
        tabBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const targetTab = this.getAttribute('data-tab');
                
                // Remove active class from all buttons and panes
                tabBtns.forEach(function(b) { b.classList.remove('active'); });
                tabPanes.forEach(function(p) { p.classList.remove('active'); });
                
                // Add active class to clicked button and target pane
                this.classList.add('active');
                document.getElementById(targetTab).classList.add('active');
            });
        });
    }

    // ===========================
    // Accordion (FAQ Section)
    // ===========================
    function initAccordion() {
        const accordionItems = document.querySelectorAll('.accordion-item');
        
        accordionItems.forEach(function(item) {
            const header = item.querySelector('.accordion-header');
            
            if (header) {
                header.addEventListener('click', function() {
                    const isActive = item.classList.contains('active');
                    
                    // Close all other items (optional - remove this block for multiple open)
                    accordionItems.forEach(function(otherItem) {
                        if (otherItem !== item) {
                            otherItem.classList.remove('active');
                        }
                    });
                    
                    // Toggle current item
                    item.classList.toggle('active', !isActive);
                });
            }
        });
    }

    // ===========================
    // Contact Form
    // ===========================
    function initContactForm() {
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const submission = {
                id: Date.now(),
                name: formData.get('name'),
                phone: formData.get('phone'),
                city: formData.get('city'),
                type: formData.get('type'),
                message: formData.get('message'),
                date: new Date().toISOString()
            };
            
            // Save to localStorage
            saveSubmission(submission);
            
            // Show success message
            contactForm.style.display = 'none';
            if (successMessage) {
                successMessage.style.display = 'block';
            }
            
            // Show recent submissions
            displayRecentSubmissions();
            
            // Reset form after delay
            setTimeout(function() {
                contactForm.reset();
                contactForm.style.display = 'block';
                successMessage.style.display = 'none';
            }, 5000);
        });
        
        // Display recent submissions on page load
        displayRecentSubmissions();
    }

    function saveSubmission(submission) {
        let submissions = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBMISSIONS) || '[]');
        
        // Add new submission at the beginning
        submissions.unshift(submission);
        
        // Keep only last 5 submissions
        submissions = submissions.slice(0, 5);
        
        localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(submissions));
    }

    function displayRecentSubmissions() {
        const submissionsSection = document.getElementById('recentSubmissions');
        const submissionsList = document.getElementById('submissionsList');
        
        if (!submissionsSection || !submissionsList) return;
        
        const submissions = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBMISSIONS) || '[]');
        
        if (submissions.length === 0) {
            submissionsSection.style.display = 'none';
            return;
        }
        
        submissionsSection.style.display = 'block';
        
        const lang = document.documentElement.getAttribute('lang') || 'ar';
        
        submissionsList.innerHTML = submissions.map(function(sub) {
            const date = new Date(sub.date);
            const formattedDate = date.toLocaleDateString(lang === 'ar' ? 'ar-LY' : 'en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            const cityLabel = sub.city ? (lang === 'ar' ? getCityNameArabic(sub.city) : getCityNameEnglish(sub.city)) : '';
            
            return `
                <div class="submission-item">
                    <div class="submission-name">${escapeHtml(sub.name)}</div>
                    <div class="submission-city">${cityLabel}</div>
                    <div class="submission-date">${formattedDate}</div>
                </div>
            `;
        }).join('');
    }

    function getCityNameArabic(city) {
        const cities = {
            'tripoli': 'طرابلس',
            'benghazi': 'بنغازي',
            'misrata': 'مصراتة',
            'other': 'أخرى'
        };
        return cities[city] || city;
    }

    function getCityNameEnglish(city) {
        const cities = {
            'tripoli': 'Tripoli',
            'benghazi': 'Benghazi',
            'misrata': 'Misrata',
            'other': 'Other'
        };
        return cities[city] || city;
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ===========================
    // Utility Functions
    // ===========================
    function smoothScrollTo(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Export for potential external use
    window.SleepCare = {
        toggleLanguage: toggleLanguage,
        toggleTheme: toggleTheme,
        smoothScrollTo: smoothScrollTo,
        getLanguage: function() { return document.documentElement.getAttribute('lang') || DEFAULT_LANGUAGE; },
        getTheme: function() { return document.documentElement.getAttribute('data-theme') || 'light'; }
    };

})();
