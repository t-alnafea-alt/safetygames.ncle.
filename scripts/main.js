// Main JavaScript for Safety Games Website

document.addEventListener('DOMContentLoaded', function() {
    // Language switcher functionality
    const arBtn = document.getElementById('ar-btn');
    const enBtn = document.getElementById('en-btn');
    const body = document.body;

    // Set default language based on HTML lang attribute
    const defaultLang = document.documentElement.lang;
    if (defaultLang === 'en') {
        setEnglish();
    } else {
        setArabic();
    }

    // Language switcher event listeners
    arBtn.addEventListener('click', setArabic);
    enBtn.addEventListener('click', setEnglish);

    function setArabic() {
        body.classList.remove('english');
        document.documentElement.lang = 'ar';
        document.documentElement.dir = 'rtl';
        arBtn.classList.add('active');
        enBtn.classList.remove('active');
        localStorage.setItem('language', 'ar');
    }

    function setEnglish() {
        body.classList.add('english');
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
        enBtn.classList.add('active');
        arBtn.classList.remove('active');
        localStorage.setItem('language', 'en');
    }

    // Check for saved language preference
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage === 'en') {
        setEnglish();
    } else if (savedLanguage === 'ar') {
        setArabic();
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for header height
                    behavior: 'smooth'
                });
            }
        });
    });
});