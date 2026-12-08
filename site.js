/* Fast&Smart Services - funzioni comuni a tutte le pagine */
(function () {
    // comparsa elementi allo scroll
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    // pulsante "Indietro": torna alla pagina precedente del sito, altrimenti alla home
    var cameFromSite = false;
    try { cameFromSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
    var isHome = /(^|\/)(index\.html)?$/.test(location.pathname);
    document.querySelectorAll('.js-back').forEach(function (a) {
        if (isHome && !cameFromSite) { a.hidden = true; if (a.parentElement && a.parentElement.tagName === 'LI') a.parentElement.hidden = true; return; }
        a.addEventListener('click', function (e) {
            e.preventDefault();
            if (cameFromSite && history.length > 1) history.back(); else location.href = 'index.html';
        });
    });
})();

// Ottimizzazioni: barra di avanzamento, menu mobile, pulsante fisso, effetto inclinazione sulle card
        (function () {
            const bar = document.getElementById('progress');
            const fab = document.querySelector('.fab');
            const contatti = document.getElementById('contatti');
            const hero = document.getElementById('home');
            function onScroll() {
                const h = document.documentElement.scrollHeight - window.innerHeight;
                bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
                if (fab) {
                    const past = window.scrollY > (hero ? hero.offsetHeight * 0.6 : 400);
                    const r = contatti ? contatti.getBoundingClientRect() : null;
                    const atForm = r && r.top < window.innerHeight * 0.7;
                    fab.classList.toggle('show', past && !atForm);
                }
            }
            window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
            const mb = document.querySelector('.menu-btn'), nav = document.getElementById('nav-links');
            if (mb && nav) {
                document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !nav.contains(e.target) && !mb.contains(e.target)) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });
                mb.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
                nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); }));
            }
            if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                document.querySelectorAll('.service-card, .step').forEach((c) => {
                    c.addEventListener('mousemove', (e) => {
                        const r = c.getBoundingClientRect();
                        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
                        c.style.transform = 'perspective(800px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg) translateY(-8px)';
                    });
                    c.addEventListener('mouseleave', () => { c.style.transform = ''; });
                });
            }
        })();
