;(function() {
    'use strict';

    const en = {
        badge: 'IT Support Specialist | Open for work',
        sub1: 'IT Support Specialist',
        sub2: 'PC Maintenance · Help Desk · Troubleshooting',
        location: 'Yanbu, Saudi Arabia',
        cta1: 'Get in touch →',
        cta2: 'See my work',
        cta3: 'Download CV ↓',
        aboutLabel: 'About',
        aboutTitle: 'IT Support · App Developer · Problem Solver',
        whoTitle: 'Who I Am',
        whoText: 'IT Support Specialist with a Diploma in Programming from TVTC and hands-on training at Marafiq. Experienced in PC maintenance, troubleshooting, and help desk operations. Built a complete IT Service Desk Dashboard (C#, WPF, SQL Server) as a personal project to understand enterprise ticketing systems. Combining technical support skills with development knowledge.',
        coreSkills: 'Core skills',
        tag1: 'Technical Support', tag2: 'Microsoft 365', tag3: 'Active Directory',
        tag4: 'Network Support', tag5: 'Flutter', tag6: 'C# / WPF', tag7: 'React',
        offerTitle: 'What I bring',
        off1: 'Microsoft 365 & AD — account management, access control, password resets',
        off2: 'Network support — IP, DNS, DHCP, connectivity troubleshooting',
        off3: 'Hardware & software — PC maintenance, printer setup, Windows installation',
        off4: 'Help desk — ticket tracking, user support, escalation management',
        off5: 'App development — Flutter, C# WPF, React for internal tools & dashboards',
        eduTitle: 'Education',
        eduSchool: 'TVTC — Technical & Vocational Training Corporation',
        eduDegree: 'Diploma in Programming & Web Development Technology · GPA 3.59',
        expLabel: 'Experience',
        expTitle: "Where I've worked",
        exp1Year: 'Jun 2025 – Aug 2025',
        exp1Title: 'Trainee Technician',
        exp1Sub: 'Marafiq · Internship · Yanbu',
        exp1Desc: 'Assisted senior technicians in troubleshooting hardware and software issues for internal users. Participated in preventive maintenance on company devices and workstations. Collaborated with the IT team on daily operations and system updates. Shadowed experienced engineers to learn corporate IT support workflows.',
        skillsLabel: 'Skills',
        skillsTitle: 'Tools & expertise',
        s1: 'Technical Support & Help Desk',
        s2: 'Microsoft 365 & Active Directory',
        s3: 'Network Support (IP, DNS, DHCP)',
        s4: 'Flutter & Dart — App Development',
        s5: 'C# / WPF — Desktop Development',
        s6: 'React & JavaScript — Web Development',
        projLabel: 'Projects',
        projTitle: "Things I've built",
        pp1: 'IT Service Desk Dashboard',
        pj1Title: 'IT Service Desk Dashboard',
        pj1Desc: 'Full-featured dashboard for managing support tickets and company devices. Includes role-based login (Admin, Technician, User), device tracking, real-time stats, Arabic/English bilingual UI, and Dark/Light themes.',
        pj1Date: 'Dec 2025',
        pp2: 'FND — Yanbu Guide',
        pj2Title: 'FND App — Yanbu Guide',
        pj2Desc: 'Mobile application offering an interactive guide to Yanbu city. Features include Google Maps integration, user profiles, real-time data sync, and a smart search system for local businesses and landmarks.',
        pj2Date: 'Dec 2025 – Present',
        certLabel: 'Certifications',
        certTitle: 'Credentials',
        c1Title: 'IT Customer Support Basics',
        c1Org: 'Cisco', c1Date: 'May 2026',
        c1t1: 'Support', c1t2: 'Customer Service',
        c2Title: 'Advanced Excel',
        c2Org: 'Edraak', c2Date: 'May 2026',
        c2t1: 'Excel', c2t2: 'Data Analysis',
        c3Title: 'Cybersecurity',
        c3Org: 'Doroob', c3Date: 'Dec 2024',
        c3t1: 'Security', c3t2: 'Networks',
        contactLabel: 'Contact',
        contactTitle: "Let's talk",
        contactInfoTitle: 'Reach out',
        contactInfoText: "Looking for IT support or need an app built? Send a message and I'll get back to you within 24 hours.",
        emailLabel: 'Email',
        locLabel: 'Location',
        locValue: 'Yanbu, Saudi Arabia',
        formTitle: 'Send a message',
        fName: 'Your name',
        fEmail: 'Email',
        fSubject: 'Subject',
        fMessage: '',
        fSubmit: 'Send message',
        formSuccess: 'Thanks for reaching out! I will get back to you soon.',
        formError: 'Please fill in all required fields.',
        formEmailError: 'Please enter a valid email address.'
    };

    const ar = {
        badge: 'أخصائي دعم فني | متاح للعمل',
        sub1: 'أخصائي دعم فني',
        sub2: 'صيانة أجهزة · Help Desk · استكشاف أعطال',
        location: 'ينبع، المملكة العربية السعودية',
        cta1: 'تواصل معي ←',
        cta2: 'أعمالي',
        cta3: 'تحميل السيرة ↓',
        aboutLabel: 'عنّي',
        aboutTitle: 'دعم فني · مطور تطبيقات · محلول مشاكل',
        whoTitle: 'من أنا',
        whoText: 'أخصائي دعم فني حاصل على دبلوم في البرمجة من TVTC وتدريب ميداني في Marafiq. لدي خبرة في صيانة أجهزة PC، استكشاف الأعطال، وعمليات help desk. قمت ببناء لوحة تحكم كاملة لخدمة الدعم (C#, WPF, SQL Server) كمشروع شخصي لفهم أنظمة التذاكر المؤسسية. أمزج بين مهارات الدعم الفني ومعرفة التطوير.',
        coreSkills: 'المهارات الأساسية',
        tag1: 'الدعم الفني', tag2: 'Microsoft 365', tag3: 'Active Directory',
        tag4: 'دعم الشبكات', tag5: 'Flutter', tag6: 'C# / WPF', tag7: 'React',
        offerTitle: 'ماذا أقدم',
        off1: 'Microsoft 365 و AD — إدارة الحسابات، صلاحيات الوصول، إعادة تعيين كلمات المرور',
        off2: 'دعم الشبكات — IP, DNS, DHCP, استكشاف مشاكل الاتصال',
        off3: 'الأجهزة والبرامج — صيانة أجهزة PC، إعداد الطابعات، تثبيت Windows',
        off4: 'Help Desk — تتبع التذاكر، دعم المستخدمين، إدارة التصعيد',
        off5: 'تطوير التطبيقات — Flutter و C# WPF و React للأدوات ولوحات التحكم الداخلية',
        eduTitle: 'التعليم',
        eduSchool: 'المؤسسة العامة للتدريب التقني والمهني',
        eduDegree: 'دبلوم في البرمجة وتطوير الويب · المعدل 3.59',
        expLabel: 'الخبرات',
        expTitle: 'أين عملت',
        exp1Year: 'يونيو 2025 – أغسطس 2025',
        exp1Title: 'فني متدرب',
        exp1Sub: 'Marafiq · تدريب · ينبع',
        exp1Desc: 'مساعدة كبار الفنيين في استكشاف مشاكل الأجهزة والبرامج للمستخدمين الداخليين. المشاركة في الصيانة الوقائية لأجهزة الشركة ومحطات العمل. التعاون مع فريق IT في العمليات اليومية وتحديثات الأنظمة. مرافقة مهندسين ذوي خبرة لتعلم سير عمل الدعم الفني المؤسسي.',
        skillsLabel: 'المهارات',
        skillsTitle: 'الأدوات والخبرات',
        s1: 'الدعم الفني و Help Desk',
        s2: 'Microsoft 365 و Active Directory',
        s3: 'دعم الشبكات (IP, DNS, DHCP)',
        s4: 'Flutter و Dart — تطوير تطبيقات',
        s5: 'C# / WPF — تطوير برامج سطح المكتب',
        s6: 'React و JavaScript — تطوير الويب',
        projLabel: 'المشاريع',
        projTitle: 'ما بنيته',
        pp1: 'لوحة تحكم الدعم الفني',
        pj1Title: 'لوحة تحكم الدعم الفني',
        pj1Desc: 'لوحة تحكم متكاملة لإدارة تذاكر الدعم الفني وأجهزة الشركة. تشمل تسجيل دخول بصلاحيات (مدير، فني، مستخدم)، تتبع الأجهزة، إحصائيات فورية، واجهة عربية/إنجليزية، ووضع Dark/Light.',
        pj1Date: 'ديسمبر 2025',
        pp2: 'فند — دليل ينبع',
        pj2Title: 'تطبيق فند — دليل ينبع',
        pj2Desc: 'تطبيق جوال يوفّر دليلاً تفاعلياً لمدينة ينبع. يشمل خرائط Google، ملفات مستخدمين، مزامنة بيانات فورية، ونظام بحث ذكي للمحلات التجارية والمعالم.',
        pj2Date: 'ديسمبر 2025 – حتى الآن',
        certLabel: 'الشهادات',
        certTitle: 'المؤهلات',
        c1Title: 'أساسيات دعم العملاء التقني',
        c1Org: 'Cisco', c1Date: 'مايو 2026',
        c1t1: 'دعم فني', c1t2: 'خدمة عملاء',
        c2Title: 'Excel متقدم',
        c2Org: 'Edraak', c2Date: 'مايو 2026',
        c2t1: 'Excel', c2t2: 'تحليل بيانات',
        c3Title: 'الأمن السيبراني',
        c3Org: 'Doroob', c3Date: 'ديسمبر 2024',
        c3t1: 'أمن', c3t2: 'شبكات',
        contactLabel: 'اتصل بي',
        contactTitle: 'لنتحدث',
        contactInfoTitle: 'تواصل معي',
        contactInfoText: 'تبحث عن دعم فني أو تحتاج بناء تطبيق؟ أرسل رسالة وسأرد عليك خلال 24 ساعة.',
        emailLabel: 'البريد الإلكتروني',
        locLabel: 'الموقع',
        locValue: 'ينبع، المملكة العربية السعودية',
        formTitle: 'أرسل رسالة',
        fName: 'الاسم',
        fEmail: 'البريد الإلكتروني',
        fSubject: 'الموضوع',
        fMessage: '',
        fSubmit: 'أرسل الرسالة',
        formSuccess: 'شكراً لتواصلك! سأرد عليك في أقرب وقت.',
        formError: 'يرجى تعبئة جميع الحقول المطلوبة.',
        formEmailError: 'يرجى إدخال بريد إلكتروني صالح.'
    };

    let currentLang = localStorage.getItem('ammar-lang') || 'en';

    function applyLang(lang) {
        const dict = lang === 'ar' ? ar : en;
        const isAr = lang === 'ar';

        document.documentElement.lang = isAr ? 'ar' : 'en';
        document.documentElement.dir = isAr ? 'rtl' : 'ltr';

        const label = document.getElementById('langLabel');
        const icon = document.getElementById('langIcon');
        if (label) label.textContent = isAr ? 'English' : 'العربية';
        if (icon) icon.textContent = isAr ? 'E' : 'ع';

        const mobileToggle = document.getElementById('mobileLangToggle');
        if (mobileToggle) mobileToggle.textContent = isAr ? '🌐 English' : '🌐 العربية';

        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (dict[key] !== undefined) el.textContent = dict[key];
        });

        document.querySelectorAll('input[data-key], textarea[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
        });

        document.querySelectorAll('[data-date]').forEach(el => {
            const key = el.getAttribute('data-date');
            if (dict[key] !== undefined) el.textContent = dict[key];
        });

        localStorage.setItem('ammar-lang', lang);
    }

    document.getElementById('langBtn')?.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        applyLang(currentLang);
    });
    document.getElementById('mobileLangToggle')?.addEventListener('click', (e) => {
        e.preventDefault();
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        applyLang(currentLang);
        closeDrawer();
    });

    applyLang(currentLang);

    // ===== TYPING =====
    const target = document.getElementById('typingTarget');
    if (target) {
        const text = 'Ammar Aljohani';
        target.textContent = '';
        let i = 0;
        function type() {
            if (i < text.length) {
                target.textContent += text.charAt(i);
                i++;
                setTimeout(type, 70 + Math.random() * 50);
            }
        }
        setTimeout(type, 500);
    }

    // ===== CARDS FADE =====
    const cards = document.querySelectorAll('.card:not(#contactForm .card)');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('show');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
    cards.forEach(c => obs.observe(c));

    // ===== SKILL BARS =====
    const fills = document.querySelectorAll('.skill-fill');
    let barsDone = false;

    function animateBars() {
        if (barsDone) return;
        barsDone = true;
        fills.forEach(f => {
            const w = parseFloat(f.getAttribute('data-w')) || 0;
            f.style.width = w + '%';
        });
    }

    const skillsObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) { animateBars(); skillsObs.unobserve(e.target); }
        });
    }, { threshold: 0.2 });
    const skillsSec = document.getElementById('skills');
    if (skillsSec) skillsObs.observe(skillsSec);

    // ===== MOBILE DRAWER =====
    const drawer = document.getElementById('mobileDrawer');
    function openDrawer() { drawer.classList.add('open'); }
    function closeDrawer() { drawer.classList.remove('open'); }

    document.getElementById('mobileOpen')?.addEventListener('click', openDrawer);
    drawer?.addEventListener('click', (e) => {
        if (e.target === drawer) closeDrawer();
    });
    document.querySelectorAll('.m-link').forEach(a => {
        a.addEventListener('click', closeDrawer);
    });

    // ===== IMAGE GALLERY =====
    const galleries = document.querySelectorAll('.gallery');
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lbImg');
    const lbCounter = document.getElementById('lbCounter');
    const lbClose = document.getElementById('lbClose');
    const lbPrev = document.getElementById('lbPrev');
    const lbNext = document.getElementById('lbNext');

    let activeGallery = null;
    let lbIdx = 0;

    function openLightbox(gallery, idx) {
        const imgs = gallery.querySelectorAll('img');
        lbIdx = idx;
        activeGallery = gallery;
        lbImg.src = imgs[lbIdx].src;
        lbCounter.textContent = (lbIdx + 1) + ' / ' + imgs.length;
        lb.classList.add('open');
        lbImg.classList.remove('zoomed');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lb.classList.remove('open');
        document.body.style.overflow = '';
        activeGallery = null;
    }

    function navLightbox(dir) {
        if (!activeGallery) return;
        const imgs = activeGallery.querySelectorAll('img');
        lbIdx = (lbIdx + dir + imgs.length) % imgs.length;
        lbImg.src = imgs[lbIdx].src;
        lbImg.classList.remove('zoomed');
        lbCounter.textContent = (lbIdx + 1) + ' / ' + imgs.length;
    }

    lbClose?.addEventListener('click', closeLightbox);
    lbPrev?.addEventListener('click', () => navLightbox(-1));
    lbNext?.addEventListener('click', () => navLightbox(1));

    document.addEventListener('keydown', (e) => {
        if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navLightbox(-1);
        if (e.key === 'ArrowRight') navLightbox(1);
    });

    lb?.addEventListener('click', (e) => {
        if (e.target === lb) closeLightbox();
    });

    lbImg?.addEventListener('click', () => {
        lbImg.classList.toggle('zoomed');
    });

    // gallery navigation & click-to-lightbox
    galleries.forEach(g => {
        const imgs = g.querySelectorAll('img');
        const prev = g.querySelector('.gallery-prev');
        const next = g.querySelector('.gallery-next');
        const dots = g.querySelectorAll('.gallery-dot');
        let idx = 0;

        function show(i) {
            idx = (i + imgs.length) % imgs.length;
            imgs.forEach((img, j) => img.classList.toggle('active', j === idx));
            dots.forEach((d, j) => d.classList.toggle('active', j === idx));
        }

        prev?.addEventListener('click', (e) => { e.stopPropagation(); show(idx - 1); });
        next?.addEventListener('click', (e) => { e.stopPropagation(); show(idx + 1); });
        dots.forEach((d, i) => d.addEventListener('click', (e) => { e.stopPropagation(); show(i); }));

        // lightbox on image click
        imgs.forEach(img => {
            img.addEventListener('click', (e) => {
                if (e.target.closest('.gallery-btn') || e.target.closest('.gallery-dot')) return;
                const gallery = img.closest('.gallery');
                const allImgs = gallery.querySelectorAll('img');
                allImgs.forEach((m, mi) => {
                    if (m === img) openLightbox(gallery, mi);
                });
            });
        });

        show(0);

        let interval = setInterval(() => show(idx + 1), 4000);
        g.addEventListener('mouseenter', () => clearInterval(interval));
        g.addEventListener('mouseleave', () => { interval = setInterval(() => show(idx + 1), 4000); });
    });

    // ===== BACK TO TOP =====
    const btt = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        btt.classList.toggle('show', window.scrollY > 400);
    });
    btt?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e) {
            const t = document.querySelector(this.getAttribute('href'));
            if (t) {
                e.preventDefault();
                const top = t.getBoundingClientRect().top + window.scrollY - 70;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ===== FORM =====
    const form = document.getElementById('contactForm');
    const fm = document.getElementById('formMessage');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const last = localStorage.getItem('ammar-last-submit');
            if (last && Date.now() - parseInt(last) < 60000) {
                const wait = currentLang === 'ar' ? 'الرجاء الانتظار دقيقة بين الرسائل.' : 'Please wait one minute between messages.';
                showMsg(wait, '#f87171');
                return;
            }

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            const btn = document.getElementById('submitBtn');
            const dict = currentLang === 'ar' ? ar : en;
            const sending = currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...';
            const success = currentLang === 'ar' ? 'تم الإرسال! سأرد عليك قريباً.' : 'Sent! I will get back to you soon.';
            const error = currentLang === 'ar' ? 'فشل الإرسال. حاول مرة أخرى.' : 'Failed to send. Please try again.';

            if (!name || !email || !message) {
                showMsg(dict.formError, '#f87171');
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showMsg(dict.formEmailError, '#f87171');
                return;
            }

            btn.disabled = true;
            btn.textContent = sending;
            showMsg('...', '#60a5fa');

            const data = { name, _replyto: email, _subject: subject || 'Portfolio Contact', message };

            fetch(form.action, {
                method: 'POST',
                body: JSON.stringify(data),
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }
            }).then(r => {
                if (r.ok) {
                    localStorage.setItem('ammar-last-submit', Date.now());
                    showMsg(success, '#22c55e');
                    form.reset();
                } else {
                    showMsg(error, '#f87171');
                }
            }).catch(() => {
                showMsg(error, '#f87171');
            }).finally(() => {
                btn.disabled = false;
                btn.textContent = dict.fSubmit;
                setTimeout(() => fm.classList.add('hidden'), 5000);
            });
        });

        function showMsg(text, color) {
            fm.textContent = text;
            fm.style.color = color;
            fm.classList.remove('hidden');
        }
    }

})();
