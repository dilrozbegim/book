document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.side-nav li');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Avvalgi aktiv elementni o'chirish
            document.querySelector('.side-nav li.active').classList.remove('active');
            // Tanlangan elementni aktiv qilish
            this.classList.add('active');
            
            // Bu yerda sahifalar bo'ylab harakatlanish logikasini qo'shish mumkin
            console.log(`${this.innerText} bo'limiga o'tildi.`);
        });
    });

    // Kursorni harakatlantirganda rasm biroz ergashishi (Parallax effekti)
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        
        const img = document.querySelector('.floating-img');
        const blob = document.querySelector('.circle-blob');
        
        img.style.transform = `translate(${moveX}px, ${moveY}px)`;
        blob.style.transform = `translate(${-moveX * 2}px, ${-moveY * 2}px)`;
    });
});