 document.addEventListener('DOMContentLoaded', () => {   
     const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navlinks a');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
             if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                currentSectionId = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active-nav');
            if (link.getAttribute('href').includes(currentSectionId)) {
                link.classList.add('active-nav');
            }
        });
    });
    const allButtons = document.querySelectorAll('.btn, .proj-btn');   
    allButtons.forEach(button => {
        button.addEventListener('click', function() {
             this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px)';
            }, 150);
        });
    });
});