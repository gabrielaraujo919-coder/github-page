/*!
 * Portfólio Profissional — Gabriel Araujo Guimarães
 * Scripts de interação, navegação e animações
 */
window.addEventListener('DOMContentLoaded', () => {
    // 1. Atualiza o ano no rodapé dinamicamente
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    // 2. Comportamento da barra de navegação fixa ao rolar a página
    const mainNav = document.getElementById('mainNav');
    const updateNavbarState = () => {
        if (!mainNav) return;
        mainNav.classList.toggle('navbar-scrolled', window.scrollY > 40);
    };
    updateNavbarState();
    window.addEventListener('scroll', updateNavbarState, { passive: true });

    // Fecha o menu mobile do Bootstrap após clicar em um link
    const navbarCollapse = document.getElementById('navbarResponsive');
    if (navbarCollapse && window.bootstrap) {
        const navLinks = navbarCollapse.querySelectorAll('.nav-link, .btn');
        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
                    bsCollapse.hide();
                }
            });
        });
    }

    // 3. Compatibilidade com o menu lateral legado (caso usado em index (1).html)
    const sidebarWrapper = document.getElementById('sidebar-wrapper');
    const menuToggle = document.body.querySelector('.menu-toggle');
    if (sidebarWrapper && menuToggle) {
        const toggleMenuIcon = () => {
            const bars = menuToggle.querySelector('.fa-bars');
            const times = menuToggle.querySelector('.fa-xmark');
            if (bars) {
                bars.classList.replace('fa-bars', 'fa-xmark');
            } else if (times) {
                times.classList.replace('fa-xmark', 'fa-bars');
            }
        };

        menuToggle.addEventListener('click', (event) => {
            event.preventDefault();
            sidebarWrapper.classList.toggle('active');
            menuToggle.classList.toggle('active');
            toggleMenuIcon();
        });

        sidebarWrapper.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                sidebarWrapper.classList.remove('active');
                menuToggle.classList.remove('active');
                toggleMenuIcon();
            });
        });
    }

    // 4. Botão "Voltar ao topo"
    const scrollToTop = document.querySelector('.scroll-to-top');
    let scrollToTopVisible = false;
    const handleScrollTopVisibility = () => {
        if (!scrollToTop) return;
        const shouldShow = window.scrollY > 240;
        if (shouldShow && !scrollToTopVisible) {
            fadeIn(scrollToTop);
            scrollToTopVisible = true;
        } else if (!shouldShow && scrollToTopVisible) {
            fadeOut(scrollToTop);
            scrollToTopVisible = false;
        }
    };
    window.addEventListener('scroll', handleScrollTopVisibility, { passive: true });

    // 5. Destaque do item ativo na navbar conforme a seção visível
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('#mainNav .nav-link[href^="#"]');
    if ('IntersectionObserver' in window && sections.length && navAnchors.length) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute('id');
                    navAnchors.forEach((anchor) => {
                        anchor.classList.toggle('active', anchor.getAttribute('href') === `#${id}`);
                    });
                });
            },
            { rootMargin: '-35% 0px -55% 0px' }
        );
        sections.forEach((section) => sectionObserver.observe(section));
    }

    // 6. Animação suave de entrada dos blocos ao rolar
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    if ('IntersectionObserver' in window && revealEls.length) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // 7. Botão de copiar e-mail com feedback visual
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.dataset.email || 'gabrielaraujo919@gmail.com';
            const labelEl = copyEmailBtn.querySelector('span');
            const originalLabel = labelEl ? labelEl.textContent : 'Copiar';

            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(email);
                } else {
                    const tempInput = document.createElement('input');
                    tempInput.value = email;
                    document.body.appendChild(tempInput);
                    tempInput.select();
                    document.execCommand('copy');
                    document.body.removeChild(tempInput);
                }
                if (labelEl) labelEl.textContent = 'Copiado!';
                copyEmailBtn.classList.replace('btn-outline-secondary', 'btn-success');
                setTimeout(() => {
                    if (labelEl) labelEl.textContent = originalLabel;
                    copyEmailBtn.classList.replace('btn-success', 'btn-outline-secondary');
                }, 2200);
            } catch {
                if (labelEl) labelEl.textContent = 'Use o link';
            }
        });
    }
});

function fadeOut(el) {
    let opacity = 1;
    el.style.opacity = String(opacity);
    (function fade() {
        opacity -= 0.12;
        if (opacity <= 0) {
            el.style.opacity = '0';
            el.style.display = 'none';
        } else {
            el.style.opacity = String(opacity);
            requestAnimationFrame(fade);
        }
    })();
}

function fadeIn(el, display) {
    let opacity = 0;
    el.style.opacity = '0';
    el.style.display = display || 'block';
    (function fade() {
        opacity += 0.12;
        if (opacity >= 1) {
            el.style.opacity = '1';
        } else {
            el.style.opacity = String(opacity);
            requestAnimationFrame(fade);
        }
    })();
}
