(function () {
    var platformGuides = {
        windows: {
            description: 'Download the Windows installer (.exe) for your device and run setup. Follow the on-screen prompts to complete installation.',
            requirements: 'Windows 10/11 (64-bit), 4 GB RAM, internet connection for initial VSDC sync.',
            action: 'Go to Downloads',
            href: '/#downloads'
        },
        macos: {
            description: 'Download the macOS disk image (.dmg) and drag Kora Smart into Applications. Open it from Launchpad to begin setup.',
            requirements: 'macOS 12.0+ (Apple Silicon or Intel), 4 GB RAM, internet connection for initial VSDC sync.',
            action: 'Go to Downloads',
            href: '/#downloads'
        },
        android: {
            description: 'Install Kora Smart on your Android phone, tablet, or POS terminal from the installer package. Allow installation from your file manager if prompted.',
            requirements: 'Android 8.0+, 2 GB RAM, internet connection for initial VSDC sync.',
            action: 'Go to Downloads',
            href: '/#downloads'
        },
        ios: {
            description: 'Download Kora Smart from the App Store on your iPhone or iPad. Sign in with your Apple ID to complete installation.',
            requirements: 'iOS 15.0 / iPadOS 15.0+, internet connection for initial VSDC sync.',
            action: 'Go to Downloads',
            href: '/#downloads'
        },
        web: {
            description: 'Open Kora Smart Web directly in Chrome, Edge, or Safari — no installation needed. Sign in with your TIN and user ID.',
            requirements: 'Modern browser (Chrome, Edge, or Safari), internet connection, active Culuza account.',
            action: 'Open Web App',
            href: '/login'
        }
    };

    function toast(message) {
        if (typeof window.showSiteToast === 'function') {
            window.showSiteToast(message);
        }
    }

    function initPlatforms() {
        var description = document.getElementById('download-description');
        var requirements = document.getElementById('system-requirements');
        var link = document.getElementById('download-link');
        var tabs = document.querySelectorAll('.platform-tab');

        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                var key = tab.getAttribute('data-platform');
                var guide = platformGuides[key];

                tabs.forEach(function (other) {
                    var active = other === tab;
                    other.classList.toggle('is-active', active);
                    other.setAttribute('aria-selected', String(active));
                });

                if (!guide) {
                    return;
                }
                if (description) {
                    description.textContent = guide.description;
                }
                if (requirements) {
                    requirements.textContent = guide.requirements;
                }
                if (link) {
                    link.setAttribute('href', guide.href);
                    link.textContent = guide.action + ' ';
                    var arrow = document.createElement('span');
                    arrow.setAttribute('aria-hidden', 'true');
                    arrow.textContent = '→';
                    link.appendChild(arrow);
                }
            });
        });
    }

    function initInitializeForm() {
        var form = document.getElementById('initialize-form');
        if (!form) {
            return;
        }
        var inputs = Array.prototype.slice.call(form.querySelectorAll('input'));

        inputs.forEach(function (input) {
            input.addEventListener('input', function () {
                input.classList.remove('is-invalid');
            });
        });

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            var missing = inputs.filter(function (input) {
                return !input.value.trim();
            });

            if (missing.length > 0) {
                missing.forEach(function (input) {
                    input.classList.add('is-invalid');
                });
                missing[0].focus();
                toast('Please complete all TIN, branch, and SDC credentials.');
                return;
            }

            var tin = (document.getElementById('tin-number') || {}).value || '';
            var branch = (document.getElementById('branch-id') || {}).value || '';
            toast('Device initialized for TIN ' + tin.trim() + ' · ' + branch.trim() + '.');
        });
    }

    function initPrinters() {
        var options = document.querySelectorAll('.printer-option');
        var printButton = document.getElementById('print-test');

        options.forEach(function (option) {
            option.addEventListener('click', function () {
                options.forEach(function (other) {
                    var active = other === option;
                    other.classList.toggle('is-selected', active);
                    other.setAttribute('aria-pressed', String(active));
                });
            });
        });

        if (printButton) {
            printButton.addEventListener('click', function () {
                var selected = document.querySelector('.printer-option.is-selected');
                var name = selected ? selected.getAttribute('data-printer') : 'default printer';
                toast('Sending a test receipt to ' + name + '…');
            });
        }
    }

    function initTocHighlight() {
        var links = Array.prototype.slice.call(document.querySelectorAll('.setup-toc a[href^="#"]'));
        if (links.length === 0) {
            return;
        }
        var sections = links.map(function (link) {
            return document.getElementById(link.getAttribute('href').slice(1));
        }).filter(function (section) {
            return Boolean(section);
        });
        if (sections.length === 0) {
            return;
        }

        var ticking = false;

        function update() {
            ticking = false;
            var offset = 150;
            var activeId = sections[0].id;

            sections.forEach(function (section) {
                if (section.getBoundingClientRect().top - offset <= 0) {
                    activeId = section.id;
                }
            });

            links.forEach(function (link) {
                link.classList.toggle('is-active', link.getAttribute('href') === '#' + activeId);
            });
        }

        window.addEventListener('scroll', function () {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        }, { passive: true });
        update();
    }

    function init() {
        initPlatforms();
        initInitializeForm();
        initPrinters();
        initTocHighlight();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
