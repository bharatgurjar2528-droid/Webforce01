document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.kite-container');
    if (!container) return;

    // Purani static patangein hatayein (agar koi bachi ho)
    container.innerHTML = '';

    // Baadal (Clouds) add karein
    createClouds(container);
    createStars(container);
    createMoon(container);
    createChakri(container);

    // Screen width ke hisaab se patango ki ginti set karein
    const width = window.innerWidth;
    let kiteCount;

    if (width > 1024) {
        kiteCount = 25; // Laptop/Desktop par ab 25 patangein
    } else if (width > 600) {
        kiteCount = 15;  // Tablet par 15
    } else {
        kiteCount = 8;  // Mobile par 8
    }

    const colors = ['#ff5722', '#ffeb3b', '#e91e63', '#4caf50', '#2196f3', '#9c27b0', '#ff9800', '#00bcd4'];

    for (let i = 0; i < kiteCount; i++) {
        createKite(container, colors);
    }

    // Night Mode Toggle Logic
    const toggleBtn = document.getElementById('theme-toggle');
    
    // Check saved theme on load (Page load hone par purana mood check karein)
    if (localStorage.getItem('theme') === 'night') {
        document.body.classList.add('night-mode');
        if (toggleBtn) {
            const icon = toggleBtn.querySelector('.icon');
            const text = toggleBtn.querySelector('.text');
            if(icon) icon.textContent = '☀️';
            if(text) text.textContent = ' Day Mode';
        }
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('night-mode');
            const icon = toggleBtn.querySelector('.icon');
            const text = toggleBtn.querySelector('.text');
            
            if (document.body.classList.contains('night-mode')) {
                if(icon) icon.textContent = '☀️';
                if(text) text.textContent = ' Day Mode';
                localStorage.setItem('theme', 'night'); // Save karein
            } else {
                if(icon) icon.textContent = '🌙';
                if(text) text.textContent = ' Night Mode';
                localStorage.setItem('theme', 'day'); // Save karein
            }
        });
    }

    // Hamburger Menu Logic
    const hamburger = document.getElementById('hamburger');
    const navUl = document.querySelector('nav ul');
    if (hamburger && navUl) {
        hamburger.addEventListener('click', () => {
            navUl.classList.toggle('active');
        });
    }

    // Active Page Highlight Logic (Pata karein ki kaunsa page khula hai)
    const currentPage = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach(link => {
        const linkHref = link.getAttribute("href");
        if (linkHref === currentPage || (currentPage === "" && linkHref === "index.html")) {
            link.classList.add("active");
        }
    });

    // Shooting Star Logic (Toota hua taara)
    setInterval(() => {
        // Sirf Night Mode me shooting star dikhayein
        if (document.body.classList.contains('night-mode')) {
            createShootingStar(container);
        }
    }, 4000); // Har 4 second me check karein

    // Gallery Modal Logic
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("img01");
    const galleryImages = document.querySelectorAll(".gallery-img");
    const closeBtn = document.getElementsByClassName("close")[0];
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");
    let currentIndex = 0;

    if (modal && modalImg && galleryImages.length > 0) {
        galleryImages.forEach((img, index) => {
            img.addEventListener('click', function(e){
                // Agar image link ke andar hai to modal mat kholo
                if (this.parentElement.tagName === 'A') return;

                modal.style.display = "flex";
                modalImg.src = this.src;
                currentIndex = index; // Current index save karein
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = "none";
            });
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });

        // Next/Previous Logic
        const showImage = (index) => {
            if (index >= galleryImages.length) currentIndex = 0;
            else if (index < 0) currentIndex = galleryImages.length - 1;
            else currentIndex = index;
            
            modalImg.src = galleryImages[currentIndex].src;
        };

        if (prevBtn) prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex - 1);
        });

        if (nextBtn) nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex + 1);
        });
    }
});

function createClouds(container) {
    const cloudCount = 6;
    for (let i = 0; i < cloudCount; i++) {
        const cloud = document.createElement('div');
        cloud.classList.add('cloud');
        
        const top = Math.random() * 60; // Sirf upar ke hisse mein
        const duration = 20 + Math.random() * 40; // 20s se 60s speed
        const size = 0.5 + Math.random() * 1; // Size chota bada

        cloud.style.top = `${top}%`;
        cloud.style.width = `${100 + Math.random() * 100}px`;
        cloud.style.height = `${40 + Math.random() * 40}px`;
        cloud.style.animationDuration = `${duration}s`;
        cloud.style.transform = `scale(${size})`;
        
        container.appendChild(cloud);
    }
}

function createStars(container) {
    const starCount = 150;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        const x = Math.random() * 100;
        const y = Math.random() * 60; 
        const size = 1 + Math.random() * 2;
        const delay = Math.random() * 2;

        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDelay = `${delay}s`;
        
        container.appendChild(star);
    }
}

function createMoon(container) {
    const moon = document.createElement('div');
    moon.classList.add('moon');
    container.appendChild(moon);
}

function createChakri(container) {
    const chakriCount = 4; // 4 Chakri add karenge
    for (let i = 0; i < chakriCount; i++) {
        const chakri = document.createElement('div');
        chakri.classList.add('chakri');
        
        const left = Math.random() * 90;
        const top = Math.random() * 80;
        const duration = 8 + Math.random() * 5;
        
        chakri.style.left = `${left}%`;
        chakri.style.top = `${top}%`;
        chakri.style.animationDuration = `${duration}s`;
        
        chakri.innerHTML = `
            <svg viewBox="0 0 100 100">
                <rect x="15" y="10" width="10" height="80" rx="2" fill="#5d4037" />
                <rect x="75" y="10" width="10" height="80" rx="2" fill="#5d4037" />
                <rect x="25" y="20" width="50" height="60" fill="#ff4081" />
                <line x1="25" y1="30" x2="75" y2="30" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
                <line x1="25" y1="45" x2="75" y2="45" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
                <line x1="25" y1="60" x2="75" y2="60" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
            </svg>
        `;

        chakri.addEventListener('click', function() {
            const thread = document.createElement('div');
            thread.classList.add('thread');
            const angle = Math.random() * 60 - 30; // Random angle
            thread.style.transform = `rotate(${angle}deg)`;
            
            // Add small kite at the end
            const smallKite = document.createElement('div');
            smallKite.classList.add('small-kite');
            const kColors = ['#ffeb3b', '#ff5722', '#4caf50', '#e91e63'];
            const kColor = kColors[Math.floor(Math.random() * kColors.length)];
            smallKite.innerHTML = `<svg viewBox="0 0 100 100"><polygon points="50,0 100,50 50,100 0,50" fill="${kColor}"/></svg>`;
            thread.appendChild(smallKite);

            this.appendChild(thread);

            // Collision Detection (Takkar check karein)
            const checkCollision = setInterval(() => {
                if (!document.body.contains(smallKite)) {
                    clearInterval(checkCollision);
                    return;
                }

                const smallRect = smallKite.getBoundingClientRect();
                const bigKites = document.querySelectorAll('.kite');

                bigKites.forEach(bigKite => {
                    const bigRect = bigKite.getBoundingClientRect();
                    
                    // Agar patangein takra rahi hain
                    if (smallRect.left < bigRect.right &&
                        smallRect.right > bigRect.left &&
                        smallRect.top < bigRect.bottom &&
                        smallRect.bottom > bigRect.top) {
                        
                        clearInterval(checkCollision);
                        
                        // Cut Effect: Clone banakar girayein
                        const fallingKite = smallKite.cloneNode(true);
                        fallingKite.style.position = 'fixed';
                        fallingKite.style.left = smallRect.left + 'px';
                        fallingKite.style.top = smallRect.top + 'px';
                        fallingKite.style.zIndex = '2000';
                        fallingKite.classList.add('cut');
                        document.body.appendChild(fallingKite);
                        
                        smallKite.style.opacity = '0'; // Asli patang chupayein
                        
                        setTimeout(() => fallingKite.remove(), 1500);
                    }
                });
            }, 50); // Har 50ms me check karein

            setTimeout(() => {
                if (thread.parentNode) thread.remove();
                clearInterval(checkCollision);
            }, 1000);
        });
        
        container.appendChild(chakri);
    }
}

function createShootingStar(container) {
    const star = document.createElement('div');
    star.classList.add('shooting-star');
    
    // Random position (Right side se aayega)
    const top = Math.random() * 50; 
    const left = 50 + Math.random() * 50; 
    
    star.style.top = `${top}%`;
    star.style.left = `${left}%`;
    
    container.appendChild(star);
    
    // Animation khatam hone par remove karein
    setTimeout(() => { star.remove(); }, 2000);
}

function createKite(container, colors) {
    const kite = document.createElement('div');
    kite.classList.add('kite');

    // Random Color, Position aur Animation
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 90; // 0% se 90% screen width tak
    const top = Math.random() * 80;  // 0% se 80% screen height tak
    const scale = 0.6 + Math.random() * 0.8; // Size: 0.6x se 1.4x (Real depth feel)
    
    // Kuch patangein tez (Fast) aur kuch dheere (Slow)
    const isFast = Math.random() > 0.5; 
    const duration = isFast ? 3 + Math.random() * 2 : 5 + Math.random() * 5; 

    const delay = Math.random() * 5;        // Delay: 0s se 5s
    
    // Random Animation Name (Hawa ka effect)
    const animNames = ['sway1', 'sway2', 'sway3'];
    kite.style.animationName = animNames[Math.floor(Math.random() * animNames.length)];

    kite.style.left = `${left}%`;
    kite.style.top = `${top}%`;
    kite.style.animationDuration = `${duration}s`;
    kite.style.animationDelay = `${delay}s`;
    // Scale set karein taaki kuch patangein dur aur kuch paas lagein
    kite.style.setProperty('--scale', scale);

    // SVG (Patang ka design)
    kite.innerHTML = `
        <svg viewBox="0 0 100 120" style="overflow: visible;">
            <!-- Patang ki Body -->
            <polygon points="50,0 100,50 50,100 0,50" fill="${color}" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
            
            <!-- Seedhi Lakdi (Spine) -->
            <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(0,0,0,0.4)" stroke-width="2" />
            
            <!-- Mudi hui Lakdi (Bow) -->
            <path d="M0,50 Q50,10 100,50" fill="none" stroke="rgba(0,0,0,0.4)" stroke-width="2" />
            
            <!-- Poonch (Tail) -->
            <polygon points="50,100 40,115 60,115" fill="${color}" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
        </svg>
    `;

    container.appendChild(kite);
}