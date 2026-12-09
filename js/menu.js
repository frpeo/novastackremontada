(() => {
    const header = document.querySelector('.navegacion-principal');
    const button = header?.querySelector('.menu-boton');
    if (!button) return;

    const mobile = window.matchMedia('(max-width: 767.98px)');
    const categories = [...header.querySelectorAll('.navegacion-categoria details')];
    const icon = button.querySelector('span[aria-hidden="true"]');
    const setOpen = (open) => {
        header.classList.toggle('menu-abierto', open);
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Cerrar menú principal' : 'Abrir menú principal');
        if (icon) icon.textContent = open ? '×' : '☰';
    };
    const closeCategories = () => categories.forEach((category) => {
        category.open = false;
    });

    categories.forEach((category) => {
        category.querySelector('summary').addEventListener('click', () => {
            if (!category.open) {
                categories.forEach((otherCategory) => {
                    if (otherCategory !== category) otherCategory.open = false;
                });
            }
        });
    });

    setOpen(false);
    button.hidden = false;
    header.classList.add('menu-listo');

    button.addEventListener('click', () => {
        closeCategories();
        setOpen(button.getAttribute('aria-expanded') !== 'true');
    });

    header.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            const openCategory = categories.find((category) => category.open);
            if (openCategory) {
                openCategory.open = false;
                openCategory.querySelector('summary').focus();
            }

            if (mobile.matches && button.getAttribute('aria-expanded') === 'true') {
                setOpen(false);
                button.focus();
            }
        }
    });

    header.querySelector('nav').addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            closeCategories();
            if (mobile.matches) {
                setOpen(false);
                button.focus();
            }
        }
    });

    mobile.addEventListener('change', () => {
        closeCategories();
        setOpen(false);
    });
})();
