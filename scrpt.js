        // Hamburger menu
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobile-menu');
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            mobileMenu.classList.toggle('open');
        });
        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                mobileMenu.classList.remove('open');
            });
        });

        // Scroll reveal
        const reveals = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
        }, { threshold: 0.12 });
        reveals.forEach(r => observer.observe(r));

        // Work carousel
        const track = document.getElementById('work-track');
        const prevBtn = document.getElementById('work-prev');
        const nextBtn = document.getElementById('work-next');
        function scrollAmount() {
            const card = track.querySelector('.work-card');
            return card ? card.getBoundingClientRect().width + 20 : 300;
        }
        nextBtn.addEventListener('click', () => track.scrollBy({ left: scrollAmount(), behavior: 'smooth' }));
        prevBtn.addEventListener('click', () => track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }));

        // Booking submit
        function handleBooking() {
            const btn = document.querySelector('.submit-btn');
            btn.textContent = 'Request Sent ✓';
            btn.classList.remove('bg-gold', 'text-ink');
            btn.classList.add('bg-[#2a2a2a]', 'text-gold');
            btn.disabled = true;
            setTimeout(() => {
                btn.textContent = 'Send Booking Request';
                btn.classList.remove('bg-[#2a2a2a]', 'text-gold');
                btn.classList.add('bg-gold', 'text-ink');
                btn.disabled = false;
            }, 3000);
        }