
function updateResponsiveImage() {
    const heroImg = document.getElementById('responsive-hero-img');
    if (!heroImg) return;

    const width = window.innerWidth;

    const desktopImg = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80';
    const tabletImg = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80';
    const mobileImg = 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=600&q=80';

    const changeSrc = (newSrc) => {
        if (heroImg.src !== newSrc) {
            heroImg.style.opacity = '0';
            setTimeout(() => {
                heroImg.src = newSrc;
                heroImg.style.opacity = '1';
            }, 350);
        }
    };

    if (width <= 600) {
        changeSrc(mobileImg);
    } else if (width <= 992) {
        changeSrc(tabletImg);
    } else {
        changeSrc(desktopImg);
    }
}

window.addEventListener('resize', () => {
    clearTimeout(window.resizeTimer);
    window.resizeTimer = setTimeout(updateResponsiveImage, 200);
});
window.addEventListener('DOMContentLoaded', updateResponsiveImage);

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const heroBlocks = document.querySelectorAll('.hero-content, .hero-image-wrapper');
    heroBlocks.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(28px)';
        el.style.transition = `opacity 0.7s ease-out ${index * 0.12}s, transform 0.7s ease-out ${index * 0.12}s`;
        observer.observe(el);
    });

    const animateElements = document.querySelectorAll('.reveal');

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(32px)';
        el.style.transition = `opacity 0.65s ease-out ${(index % 8) * 0.06}s, transform 0.65s ease-out ${(index % 8) * 0.06}s`;
        observer.observe(el);
    });
});
