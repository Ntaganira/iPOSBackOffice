(function () {
    function init() {
        var toggle = document.querySelector('.nav-toggle');
        var nav = document.getElementById('primary-nav');
        var toast = document.getElementById('landing-toast');

        function setNav(open) {
            if (!toggle || !nav) {
                return;
            }
            toggle.setAttribute('aria-expanded', String(open));
            nav.classList.toggle('is-open', open);
        }

        if (toggle && nav) {
            toggle.addEventListener('click', function () {
                setNav(toggle.getAttribute('aria-expanded') !== 'true');
            });
            nav.querySelectorAll('a').forEach(function (link) {
                link.addEventListener('click', function () {
                    setNav(false);
                });
            });
            document.addEventListener('keydown', function (event) {
                if (event.key === 'Escape') {
                    setNav(false);
                }
            });
            window.addEventListener('resize', function () {
                if (window.innerWidth > 820) {
                    setNav(false);
                }
            });
        }

        var toastTimer;
        var showToast = function (message) {
            if (!toast) {
                return;
            }
            window.clearTimeout(toastTimer);
            toast.textContent = message;
            toast.classList.add('is-visible');
            toastTimer = window.setTimeout(function () {
                toast.classList.remove('is-visible');
            }, 4200);
        };
        window.showSiteToast = showToast;

        document.querySelectorAll('[data-download]').forEach(function (trigger) {
            trigger.addEventListener('click', function (event) {
                event.preventDefault();
                var target = trigger.getAttribute('data-download') || 'The';
                showToast(target + ' installer is coming soon. Use the web app to start invoicing today.');
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
