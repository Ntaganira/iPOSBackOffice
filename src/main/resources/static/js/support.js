(function () {
    function toast(message) {
        if (typeof window.showSiteToast === 'function') {
            window.showSiteToast(message);
        }
    }

    function normalize(value) {
        return (value || '').toLowerCase().replace(/\s+/g, ' ').trim();
    }

    function initSearch() {
        var input = document.getElementById('support-search-input');
        var cards = Array.prototype.slice.call(document.querySelectorAll('.topic-card'));
        var empty = document.getElementById('topics-empty');
        var pills = Array.prototype.slice.call(document.querySelectorAll('.popular-pill'));

        if (!input || cards.length === 0) {
            return;
        }

        function applyFilter() {
            var query = normalize(input.value);
            var terms = query ? query.split(' ') : [];
            var visible = 0;

            cards.forEach(function (card) {
                var haystack = normalize(
                    (card.getAttribute('data-search') || '') + ' ' + card.textContent
                );
                var matches = terms.length === 0 || terms.every(function (term) {
                    return haystack.indexOf(term) !== -1;
                });
                card.hidden = !matches;
                if (matches) {
                    visible += 1;
                }
            });

            if (empty) {
                empty.hidden = visible !== 0;
            }

            pills.forEach(function (pill) {
                var pillQuery = normalize(pill.getAttribute('data-query'));
                pill.classList.toggle('is-active', query !== '' && query === pillQuery);
            });
        }

        input.addEventListener('input', applyFilter);

        pills.forEach(function (pill) {
            pill.addEventListener('click', function () {
                var query = pill.getAttribute('data-query') || '';
                if (normalize(input.value) === normalize(query)) {
                    input.value = '';
                } else {
                    input.value = query;
                }
                applyFilter();
                input.focus();
            });
        });
    }

    function initCategoryLinks() {
        var select = document.getElementById('ticket-category');
        if (!select) {
            return;
        }

        document.querySelectorAll('.topic-card[data-category]').forEach(function (card) {
            card.addEventListener('click', function () {
                var category = card.getAttribute('data-category') || '';
                var exists = Array.prototype.some.call(select.options, function (option) {
                    return option.value === category;
                });
                if (exists) {
                    select.value = category;
                    select.classList.remove('is-invalid');
                }
            });
        });
    }

    function initTicketForm() {
        var form = document.getElementById('support-ticket-form');
        if (!form) {
            return;
        }

        var fields = Array.prototype.slice.call(
            form.querySelectorAll('input[required], select[required], textarea[required]')
        );
        var attachment = document.getElementById('ticket-attachment');
        var attachmentName = document.getElementById('ticket-attachment-name');

        fields.forEach(function (field) {
            field.addEventListener('input', function () {
                field.classList.remove('is-invalid');
            });
            field.addEventListener('change', function () {
                field.classList.remove('is-invalid');
            });
        });

        if (attachment) {
            attachment.addEventListener('change', function () {
                var file = attachment.files && attachment.files[0];
                if (!file) {
                    if (attachmentName) {
                        attachmentName.textContent = 'Attach Screenshot (PNG, JPG, PDF)';
                    }
                    return;
                }
                if (file.size > 5 * 1024 * 1024) {
                    attachment.value = '';
                    if (attachmentName) {
                        attachmentName.textContent = 'Attach Screenshot (PNG, JPG, PDF)';
                    }
                    toast('Attachment must be 5 MB or smaller.');
                    return;
                }
                if (attachmentName) {
                    attachmentName.textContent = file.name;
                }
            });
        }

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            var missing = fields.filter(function (field) {
                return !field.value.trim();
            });

            if (missing.length > 0) {
                missing.forEach(function (field) {
                    field.classList.add('is-invalid');
                });
                missing[0].focus();
                toast('Please complete the required fields before submitting.');
                return;
            }

            var nameField = document.getElementById('ticket-name');
            var firstName = nameField ? nameField.value.trim().split(' ')[0] : 'there';
            toast('Thanks, ' + firstName + '. Your support ticket has been submitted.');
            form.reset();
            if (attachmentName) {
                attachmentName.textContent = 'Attach Screenshot (PNG, JPG, PDF)';
            }
        });
    }

    function init() {
        initSearch();
        initCategoryLinks();
        initTicketForm();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
