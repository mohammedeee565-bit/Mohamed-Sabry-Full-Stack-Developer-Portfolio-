/* ================================================================
   MOHAMMED SABRY PORTFOLIO — PREMIUM ENGINE v2.0
   ================================================================
   Features: Particle BG, Scroll Animations, Settings Panel,
   Language Switch, Color Themes, XSS Protection, Lazy Loading
   ================================================================ */

(function() {
    'use strict';

    /* ================================================================
       SECURITY: Content Sanitization & XSS Prevention
       ================================================================ */
    function sanitize(str) {
        if (typeof str !== 'string') return '';
        var div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }

    function sanitizeURL(url) {
        if (typeof url !== 'string') return '#';
        var trimmed = url.trim();
        if (/^(https?:\/\/|tel:|mailto:)/i.test(trimmed)) return trimmed;
        return '#';
    }

    /* ================================================================
       DATA: Projects & Certificates (UNCHANGED CONTENT)
       ================================================================ */

    var englishCertificates = [{
        name: "Web Design Using JavaScript",
        number: "6ba672ef",
        date: "2026-03-18",
        image: "https://i.postimg.cc/3J7bCGmW/6ba672ef.jpg"
    }, {
        name: "Chat GPT For Beginners",
        number: "85e4bdfc",
        date: "2026-03-18",
        image: "https://i.postimg.cc/GhrSJDGx/85e4bdfc.jpg"
    }, {
        name: "Backend Development",
        number: "074d75b2",
        date: "2026-03-18",
        image: "https://i.postimg.cc/FsmngS3d/074d75b2.jpg"
    }, {
        name: "User Interface User Experience",
        number: "4eb2d1fb",
        date: "2026-03-17",
        image: "https://i.postimg.cc/gkdBqh8J/4eb2d1fb.jpg"
    }, {
        name: "Python Object Oriented",
        number: "7e1c3b64",
        date: "2026-03-18",
        image: "https://i.postimg.cc/HsHP4MXV/7e1c3b64.jpg"
    }, {
        name: "Learn English from scratch",
        number: "395d2c0e",
        date: "2026-03-18",
        image: "https://i.postimg.cc/nckSdLG7/395d2c0e.jpg"
    }, {
        name: "Chinese Grammar Series",
        number: "5505c594",
        date: "2026-03-18",
        image: "https://i.postimg.cc/jdX38j4h/5505c594.jpg"
    }, {
        name: "German language",
        number: "462a212b",
        date: "2026-03-18",
        image: "https://i.postimg.cc/Nf4CN0kR/462a212b.jpg"
    }, {
        name: "Windows Forms Learn C Sharp Programming",
        number: "31918fc1",
        date: "2026-03-18",
        image: "https://i.postimg.cc/jdX38j4M/31918fc1.jpg"
    }, {
        name: "Machine Learning",
        number: "47225052",
        date: "2026-03-18",
        image: "https://i.postimg.cc/yYPpfNyb/47225052.jpg"
    }, {
        name: "HTML CSS tutorial Arabic",
        number: "e318a1da",
        date: "2026-03-17",
        image: "https://i.postimg.cc/BQg7hvBd/e318a1da.jpg"
    }, {
        name: "Web Design Using HTML",
        number: "2b0cc816",
        date: "2026-03-18",
        image: "https://i.postimg.cc/gkDtM0K9/Whats-App-Image-2026-03-18-at-3-03-54-AM.jpg"
    }];

    var arabicCertificates = [{
        name: "دورة البرمجيات بلغة البايثون",
        number: "4b5526c1",
        date: "2026-03-18",
        image: "https://i.postimg.cc/SKt42rPx/4b5526c1.jpg"
    }, {
        name: "تعلم برمجة سي شارب من الصفر",
        number: "8d46a59e",
        date: "2026-03-18",
        image: "https://i.postimg.cc/hG3nzrYX/8d46a59e.jpg"
    }, {
        name: "User Interface User Experience",
        number: "6c59b17a",
        date: "2026-03-17",
        image: "https://i.postimg.cc/PqFHp47q/6c59b17a.jpg"
    }, {
        name: "اسرار الذكاء الاصطناعي Chat GPT",
        number: "8efdb568",
        date: "2026-03-18",
        image: "https://i.postimg.cc/GpSR8QfB/8efdb568.jpg"
    }, {
        name: "تعلم HTML CSS من البداية للاحتراف",
        number: "5cb5fe69",
        date: "2026-03-17",
        image: "https://i.postimg.cc/mr64zwnx/1.jpg"
    }, {
        name: "تصميم المواقع باستخدام الجافا اسكريبت",
        number: "605c77a5",
        date: "2026-03-18",
        image: "https://i.postimg.cc/9MRhG93M/605c77a5.jpg"
    }, {
        name: "الألمانية للمبتدئين",
        number: "05736811",
        date: "2026-03-18",
        image: "https://i.postimg.cc/RF6BctrJ/05736811.jpg"
    }, {
        name: "قواعد اللغة الصينية",
        number: "a2c02d6e",
        date: "2026-03-18",
        image: "https://i.postimg.cc/632XdZsd/a2c02d6e.jpg"
    }, {
        name: "تعلم لغة الالة Machine Learning",
        number: "909c6048",
        date: "2026-03-18",
        image: "https://i.postimg.cc/pThHDjNp/909c6048.jpg"
    }, {
        name: "اللغة الانجليزية من الصفر للمبتدئين",
        number: "ad9f52fc",
        date: "2026-03-18",
        image: "https://i.postimg.cc/Ss2hW90f/ad9f52fc.jpg"
    }, {
        name: "تطوير الواجهات الخلفية",
        number: "af295a3e",
        date: "2026-03-18",
        image: "https://i.postimg.cc/wvyphNKF/af295a3e.jpg"
    }, {
        name: "لغة الترميز HTML في تصميم المواقع",
        number: "3e18187e",
        date: "2026-03-18",
        image: "https://i.postimg.cc/k40dw59K/Whats-App-Image-2026-03-18-at-3-03-56-AM.jpg"
    }];

    var defaultLinks = [{
        name: "Project 01",
        url: "https://mohammedsabrt91-dev.github.io/-1/"
    }, {
        name: "Project 02",
        url: "https://mohammedeee565-bit.github.io/ERP-System1/"
    }, {
        name: "Project 03",
        url: "https://mohammedeee565-bit.github.io/Cashier/"
    }, {
        name: "Project 04",
        url: "https://mohammedeee565-bit.github.io/ERP-System-/"
    }, {
        name: "Project 05",
        url: "https://mohammedeee565-bit.github.io/py/"
    }, {
        name: "Project 06",
        url: "https://mohammedeee565-bit.github.io/-1/"
    }, {
        name: "Project 07",
        url: "https://mohammedeee565-bit.github.io/-1323/"
    }, {
        name: "Project 08",
        url: "https://mohammedeee565-bit.github.io/Store-Expense-Management-System-/"
    }, {
        name: "Project 09",
        url: "https://mohammedeee565-bit.github.io/lkfsdfce/"
    }, {
        name: "Project 10",
        url: "https://mohammedeee565-bit.github.io/-3354/"
    }, {
        name: "Project 11",
        url: "https://mohammedeee565-bit.github.io/Dragon-/"
    }, {
        name: "Project 12",
        url: "https://mohammedeee565-bit.github.io/Microsoft-Access-Database/"
    }, {
        name: "Project 13",
        url: "https://mohammedeee565-bit.github.io/466745/"
    }, {
        name: "Project 14",
        url: "https://mohammedeee565-bit.github.io/ERP-System-111/"
    }, {
        name: "Project 15",
        url: "https://mohammedeee565-bit.github.io/Mr.-Crispy-Crepe-/"
    }, {
        name: "Project 16",
        url: "https://mohammedeee565-bit.github.io/2025-2026-MO/"
    }, {
        name: "Project 17",
        url: "https://mohammedeee565-bit.github.io/-Information-Systems-and-Databases-/"
    }, {
        name: "Project 18",
        url: "https://mohammedeee565-bit.github.io/-11/"
    }, {
        name: "Project 19",
        url: "https://s1bgb46hcnn0-d.space-z.ai"
    }, {
        name: "Project 20",
        url: "https://mohammedeee565-bit.github.io/423/"




    }];

    /* ================================================================
       STATE
       ================================================================ */
    var currentLang = localStorage.getItem('lang') || 'ar';
    var currentTheme = localStorage.getItem('theme') || 'dark';
    var currentColor = localStorage.getItem('colorTheme') || 'cyber';
    var currentSpeed = localStorage.getItem('animSpeed') || 'normal';

    /* ================================================================
       PARTICLE BACKGROUND SYSTEM
       ================================================================ */
    var particles = [];
    var bgCanvas, bgCtx;
    var loaderCanvas, loaderCtx;

    function initParticles(canvas, ctx, count) {
        var arr = [];
        for (var i = 0; i < count; i++) {
            var colorType = Math.random();
            var color = 'primary'; // default
            if (colorType > 0.7) color = 'secondary';
            else if (colorType > 0.5) color = 'accent';

            arr.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 1.2,
                vy: (Math.random() - 0.5) * 1.2,
                radius: Math.random() * 2.5 + 1,
                alpha: Math.random() * 0.6 + 0.25,
                colorRole: color,
                pulseSpeed: Math.random() * 0.02 + 0.005,
                pulsePhase: Math.random() * Math.PI * 2
            });
        }
        return arr;
    }

    var particleColors = { primary: null, secondary: null, accent: null };

    function updateParticleColors() {
        var root = getComputedStyle(document.documentElement);

        function hexToRgba(hex) {
            hex = hex.trim();
            if (!hex || hex.charAt(0) !== '#') return 'rgba(0,240,255,ALPHA)';
            var r = parseInt(hex.slice(1, 3), 16);
            var g = parseInt(hex.slice(3, 5), 16);
            var b = parseInt(hex.slice(5, 7), 16);
            return 'rgba(' + r + ',' + g + ',' + b + ',ALPHA)';
        }
        particleColors.primary = hexToRgba(root.getPropertyValue('--c-primary-medium'));
        particleColors.secondary = hexToRgba(root.getPropertyValue('--c-secondary-medium'));
        particleColors.accent = hexToRgba(root.getPropertyValue('--c-accent-medium'));
    }

    function drawParticles(ctx, canvas, arr, color) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Use multi-color if available
        if (!particleColors.primary) updateParticleColors();

        var time = Date.now() * 0.001;

        for (var i = 0; i < arr.length; i++) {
            var p = arr[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            // Pulsing alpha for alive effect
            var pulseAlpha = p.alpha + Math.sin(time * 2 + p.pulsePhase) * 0.15;
            if (pulseAlpha < 0.1) pulseAlpha = 0.1;
            if (pulseAlpha > 0.85) pulseAlpha = 0.85;

            // Choose color based on role
            var pColor = particleColors[p.colorRole] || color;

            // Draw glow
            var glowRadius = p.radius * 3;
            ctx.beginPath();
            ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
            ctx.fillStyle = pColor.replace('ALPHA', (pulseAlpha * 0.2).toString());
            ctx.fill();

            // Draw core particle
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = pColor.replace('ALPHA', pulseAlpha.toString());
            ctx.fill();
        }

        // Draw connections with more range and visibility
        var connectDist = 180;
        for (var i = 0; i < arr.length; i++) {
            for (var j = i + 1; j < arr.length; j++) {
                var dx = arr[i].x - arr[j].x;
                var dy = arr[i].y - arr[j].y;
                var dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < connectDist) {
                    ctx.beginPath();
                    ctx.moveTo(arr[i].x, arr[i].y);
                    ctx.lineTo(arr[j].x, arr[j].y);
                    var lineAlpha = (1 - dist / connectDist) * 0.25;
                    var lineColor = particleColors[arr[i].colorRole] || color;
                    ctx.strokeStyle = lineColor.replace('ALPHA', lineAlpha.toString());
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
    }

    var animFrameId = null;

    function animateBg() {
        if (bgCanvas && bgCtx) {
            drawParticles(bgCtx, bgCanvas, particles, 'rgba(0,240,255,ALPHA)');
        }
        animFrameId = requestAnimationFrame(animateBg);
    }

    function initBgParticles() {
        bgCanvas = document.getElementById('bg-particles');
        if (!bgCanvas) return;
        bgCtx = bgCanvas.getContext('2d');

        function resizeCanvas() {
            bgCanvas.width = window.innerWidth;
            bgCanvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        var count = window.innerWidth < 768 ? 50 : 100;
        particles = initParticles(bgCanvas, bgCtx, count);
        updateParticleColors();
        animateBg();
    }

    /* ================================================================
       LOADER PARTICLES
       ================================================================ */
    function initLoaderParticles() {
        loaderCanvas = document.getElementById('loader-particles');
        if (!loaderCanvas) return;
        loaderCtx = loaderCanvas.getContext('2d');
        loaderCanvas.width = window.innerWidth;
        loaderCanvas.height = window.innerHeight;

        var lParticles = initParticles(loaderCanvas, loaderCtx, 60);

        function animLoader() {
            if (!loaderCanvas.parentNode) return;
            drawParticles(loaderCtx, loaderCanvas, lParticles, 'rgba(0,240,255,ALPHA)');
            requestAnimationFrame(animLoader);
        }
        animLoader();
    }

    /* ================================================================
       LOADER DISMISS
       ================================================================ */
    function dismissLoader() {
        var loader = document.getElementById('loader-wrapper');
        if (!loader) return;
        setTimeout(function() {
            loader.style.opacity = '0';
            setTimeout(function() {
                loader.style.display = 'none';
                if (loaderCanvas) {
                    loaderCanvas = null;
                    loaderCtx = null;
                }
            }, 600);
        }, 1800);
    }

    /* ================================================================
       RENDER: PROJECTS
       ================================================================ */
    function renderLinks() {
        var container = document.getElementById('links-container');
        if (!container) return;

        try {
            var userLinks = JSON.parse(localStorage.getItem('user_links')) || [];
        } catch (e) {
            var userLinks = [];
        }
        var allLinks = defaultLinks.concat(userLinks);

        var html = '';
        for (var i = 0; i < allLinks.length; i++) {
            var link = allLinks[i];
            var safeName = sanitize(link.name);
            var safeUrl = sanitizeURL(link.url);
            var visitText = currentLang === 'ar' ? 'زيارة الموقع' : 'Visit Site';
            var num = (i + 1).toString().padStart(2, '0');

            html += '<div class="card reveal">' +
                '<div class="card-header">' +
                '<i class="fas fa-globe"></i>' +
                '<span class="card-number">#' + num + '</span>' +
                '</div>' +
                '<div class="card-body">' +
                '<h3>' + safeName + '</h3>' +
                '<a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" class="btn-visit">' +
                '<i class="fas fa-external-link-alt"></i>' +
                '<span>' + visitText + '</span>' +
                '</a>' +
                '</div>' +
                '</div>';
        }
        container.innerHTML = html;
        initScrollReveal();
    }

    /* ================================================================
       RENDER: CERTIFICATES
       ================================================================ */
    function renderCertificates() {
        var englishGrid = document.getElementById('english-grid');
        var arabicGrid = document.getElementById('arabic-grid');
        if (!englishGrid || !arabicGrid) return;

        var viewText = currentLang === 'ar' ? 'عرض' : 'View';

        var eHtml = '';
        for (var i = 0; i < englishCertificates.length; i++) {
            var cert = englishCertificates[i];
            eHtml += '<div class="cert-card reveal" onclick="window._openCertificate(\'english\',' + i + ')">' +
                '<div class="view-hint"><i class="fas fa-eye"></i> ' + viewText + '</div>' +
                '<div class="cert-icon"><i class="fas fa-certificate"></i></div>' +
                '<div class="cert-body">' +
                '<h3>' + sanitize(cert.name) + '</h3>' +
                '<p><i class="fas fa-calendar"></i> ' + sanitize(cert.date) + '</p>' +
                '<p><i class="fas fa-hashtag"></i> ' + sanitize(cert.number) + '</p>' +
                '<span class="cert-number">' + sanitize(cert.number) + '</span>' +
                '</div></div>';
        }
        englishGrid.innerHTML = eHtml;

        var aHtml = '';
        for (var i = 0; i < arabicCertificates.length; i++) {
            var cert = arabicCertificates[i];
            aHtml += '<div class="cert-card reveal" onclick="window._openCertificate(\'arabic\',' + i + ')">' +
                '<div class="view-hint"><i class="fas fa-eye"></i> ' + viewText + '</div>' +
                '<div class="cert-icon"><i class="fas fa-certificate"></i></div>' +
                '<div class="cert-body">' +
                '<h3>' + sanitize(cert.name) + '</h3>' +
                '<p><i class="fas fa-calendar"></i> ' + sanitize(cert.date) + '</p>' +
                '<p><i class="fas fa-hashtag"></i> ' + sanitize(cert.number) + '</p>' +
                '<span class="cert-number">' + sanitize(cert.number) + '</span>' +
                '</div></div>';
        }
        arabicGrid.innerHTML = aHtml;
        initScrollReveal();
    }

    /* ================================================================
       NAVIGATION
       ================================================================ */
    window.showSection = function(sectionId) {
        var sections = document.querySelectorAll('section');
        for (var i = 0; i < sections.length; i++) {
            sections[i].classList.remove('active');
        }
        var target = document.getElementById(sectionId);
        if (target) target.classList.add('active');

        var navLinks = document.querySelectorAll('.nav-link');
        for (var i = 0; i < navLinks.length; i++) {
            navLinks[i].classList.remove('active');
        }
        var navId = 'nav-' + sectionId;
        var navEl = document.getElementById(navId);
        if (navEl) navEl.classList.add('active');

        var mainNav = document.getElementById('main-nav');
        if (mainNav) mainNav.classList.remove('active');

        var menuBtn = document.querySelector('.menu-btn');
        if (menuBtn) menuBtn.classList.remove('active');

        window.scrollTo({ top: 0, behavior: 'smooth' });
        initScrollReveal();
    };

    window.toggleMobileMenu = function() {
        var nav = document.getElementById('main-nav');
        var btn = document.querySelector('.menu-btn');
        if (nav) nav.classList.toggle('active');
        if (btn) btn.classList.toggle('active');
    };

    /* ================================================================
       CERTIFICATE TOGGLE & TABS
       ================================================================ */
    window.toggleCertificates = function() {
        var certSection = document.getElementById('cert-section');
        var btn = document.querySelector('.show-certs-btn');
        if (!certSection || !btn) return;

        var isNowActive = certSection.classList.toggle('active');

        if (isNowActive) {
            var hideText = currentLang === 'ar' ? 'إخفاء الشهادات' : 'Hide Certificates';
            btn.innerHTML = '<span class="btn-glow"></span>' +
                '<i class="fas fa-eye-slash"></i>' +
                '<span>' + hideText + '</span>' +
                '<i class="fas fa-chevron-up btn-chevron"></i>';
            btn.classList.add('active');
            certSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            var showText = currentLang === 'ar' ? 'عرض شهاداتي (24 شهادة)' : 'Show Certificates (24)';
            btn.innerHTML = '<span class="btn-glow"></span>' +
                '<i class="fas fa-certificate"></i>' +
                '<span>' + showText + '</span>' +
                '<i class="fas fa-chevron-down btn-chevron"></i>';
            btn.classList.remove('active');
        }
    };

    window.switchTab = function(lang) {
        var englishTab = document.getElementById('english-certs');
        var arabicTab = document.getElementById('arabic-certs');
        var buttons = document.querySelectorAll('.tab-btn');

        for (var i = 0; i < buttons.length; i++) buttons[i].classList.remove('active');
        if (englishTab) englishTab.classList.remove('active');
        if (arabicTab) arabicTab.classList.remove('active');

        if (lang === 'english') {
            if (buttons[0]) buttons[0].classList.add('active');
            if (englishTab) englishTab.classList.add('active');
        } else {
            if (buttons[1]) buttons[1].classList.add('active');
            if (arabicTab) arabicTab.classList.add('active');
        }
    };

    /* ================================================================
       MODAL
       ================================================================ */
    window._openCertificate = function(type, index) {
        var certs = type === 'english' ? englishCertificates : arabicCertificates;
        var cert = certs[index];
        if (!cert) return;
        var modalImg = document.getElementById('modal-img');
        var modal = document.getElementById('cert-modal');
        if (!modalImg || !modal) return;

        modalImg.style.opacity = '0';
        modalImg.src = sanitizeURL(cert.image);
        modalImg.onload = function() {
            modalImg.style.opacity = '1';
        };
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeModal = function(event) {
        var modal = document.getElementById('cert-modal');
        if (!modal) return;
        if (!event || event.target === modal || event.target.closest('.modal-close')) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    };

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            window.closeModal();
        }
    });

    /* ================================================================
       SETTINGS PANEL
       ================================================================ */
    window.toggleSettingsPanel = function() {
        var panel = document.getElementById('settings-panel');
        var overlay = document.getElementById('settings-overlay');
        if (!panel || !overlay) return;
        panel.classList.toggle('active');
        overlay.classList.toggle('active');
    };

    /* ================================================================
       THEME (DARK / LIGHT)
       ================================================================ */
    window.setTheme = function(theme) {
        currentTheme = theme;
        if (theme === 'light') {
            document.body.setAttribute('data-theme', 'light');
        } else {
            document.body.removeAttribute('data-theme');
        }
        localStorage.setItem('theme', theme);

        // Update buttons
        var btns = document.querySelectorAll('.theme-opt');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.toggle('active', btns[i].getAttribute('data-theme-val') === theme);
        }
    };

    function loadTheme() {
        var saved = localStorage.getItem('theme') || 'dark';
        setTheme(saved);
    }

    /* ================================================================
       LANGUAGE SWITCH (AR / EN)
       ================================================================ */
    window.setLanguage = function(lang) {
        currentLang = lang;
        var html = document.documentElement;

        if (lang === 'en') {
            html.setAttribute('lang', 'en');
            html.setAttribute('dir', 'ltr');
        } else {
            html.setAttribute('lang', 'ar');
            html.setAttribute('dir', 'rtl');
        }
        localStorage.setItem('lang', lang);

        // Update all translatable elements
        var elements = document.querySelectorAll('[data-ar][data-en]');
        for (var i = 0; i < elements.length; i++) {
            var el = elements[i];
            el.textContent = el.getAttribute('data-' + lang);
        }

        // Update lang buttons
        var btns = document.querySelectorAll('.lang-opt');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.toggle('active', btns[i].getAttribute('data-lang') === lang);
        }

        // Re-render dynamic content with new language
        renderLinks();
        renderCertificates();

        // Update certificate button text
        var certBtn = document.querySelector('.show-certs-btn');
        var certSection = document.getElementById('cert-section');
        if (certBtn && certSection) {
            if (certSection.classList.contains('active')) {
                var hideText = lang === 'ar' ? 'إخفاء الشهادات' : 'Hide Certificates';
                certBtn.innerHTML = '<span class="btn-glow"></span>' +
                    '<i class="fas fa-eye-slash"></i>' +
                    '<span>' + hideText + '</span>' +
                    '<i class="fas fa-chevron-up btn-chevron"></i>';
            } else {
                var showText = lang === 'ar' ? 'عرض شهاداتي (24 شهادة)' : 'Show Certificates (24)';
                certBtn.innerHTML = '<span class="btn-glow"></span>' +
                    '<i class="fas fa-certificate"></i>' +
                    '<span>' + showText + '</span>' +
                    '<i class="fas fa-chevron-down btn-chevron"></i>';
            }
        }
    };

    function loadLanguage() {
        var saved = localStorage.getItem('lang') || 'ar';
        setLanguage(saved);
    }

    /* ================================================================
       COLOR THEME SWITCHER
       ================================================================ */
    window.setColorTheme = function(color) {
        currentColor = color;
        document.body.setAttribute('data-color-theme', color);
        localStorage.setItem('colorTheme', color);

        // Refresh particle colors for new theme
        updateParticleColors();

        var btns = document.querySelectorAll('.color-opt');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.toggle('active', btns[i].getAttribute('data-color') === color);
        }
    };

    function loadColorTheme() {
        var saved = localStorage.getItem('colorTheme') || 'cyber';
        setColorTheme(saved);
    }

    /* ================================================================
       ANIMATION SPEED
       ================================================================ */
    window.setAnimSpeed = function(speed) {
        currentSpeed = speed;
        document.body.setAttribute('data-anim-speed', speed);
        localStorage.setItem('animSpeed', speed);

        var btns = document.querySelectorAll('.speed-opt');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.toggle('active', btns[i].getAttribute('data-speed') === speed);
        }
    };

    function loadAnimSpeed() {
        var saved = localStorage.getItem('animSpeed') || 'normal';
        setAnimSpeed(saved);
    }

    /* ================================================================
       SCROLL REVEAL (Intersection Observer)
       ================================================================ */
    function initScrollReveal() {
        var reveals = document.querySelectorAll('.reveal');
        if (!('IntersectionObserver' in window)) {
            for (var i = 0; i < reveals.length; i++) {
                reveals[i].classList.add('visible');
            }
            return;
        }

        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        for (var i = 0; i < reveals.length; i++) {
            if (!reveals[i].classList.contains('visible')) {
                observer.observe(reveals[i]);
            }
        }
    }

    /* ================================================================
       SCROLL TO TOP
       ================================================================ */
    window.scrollToTop = function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    function handleScroll() {
        var scrollTop = document.getElementById('scroll-top');
        var header = document.getElementById('main-header');

        if (scrollTop) {
            if (window.scrollY > 400) {
                scrollTop.classList.add('visible');
            } else {
                scrollTop.classList.remove('visible');
            }
        }

        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }

    /* ================================================================
       INITIALIZATION
       ================================================================ */
    function init() {
        // Load saved preferences
        loadTheme();
        loadColorTheme();
        loadAnimSpeed();

        // Init loader particles
        initLoaderParticles();

        // Dismiss loader
        dismissLoader();

        // Init background particles
        initBgParticles();

        // Render content
        renderLinks();
        renderCertificates();

        // Load language (this also re-renders content)
        loadLanguage();

        // Init scroll reveal
        initScrollReveal();

        // Scroll handler
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();