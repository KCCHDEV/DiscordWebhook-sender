// Template Manager
const TemplateManager = (() => {
    const TEMPLATES_KEY = 'discord_webhook_templates';
    let templates = {};

    const els = {
        templateList: null,
        templateNameInput: null,
        templateDrawer: null,
        drawerBackdrop: null
    };

    function init(elements) {
        els.templateList = elements.templateList;
        els.templateNameInput = elements.templateNameInput;
        els.templateDrawer = elements.templateDrawer;
        els.drawerBackdrop = elements.drawerBackdrop;
        
        load();
    }

    function load() {
        const saved = localStorage.getItem(TEMPLATES_KEY);
        if (saved) {
            try {
                templates = JSON.parse(saved);
            } catch (e) {
                console.error("Load templates error", e);
            }
        }
        render();
    }

    function save(name, state) {
        templates[name] = JSON.parse(JSON.stringify(state));
        localStorage.setItem(TEMPLATES_KEY, JSON.stringify(templates));
        render();
    }

    function remove(name) {
        delete templates[name];
        localStorage.setItem(TEMPLATES_KEY, JSON.stringify(templates));
        render();
    }

    function get(name) {
        return templates[name] ? JSON.parse(JSON.stringify(templates[name])) : null;
    }

    function render() {
        if (!els.templateList) return;
        
        els.templateList.innerHTML = '';
        const names = Object.keys(templates);
        
        if (names.length === 0) {
            els.templateList.innerHTML = `<div class="empty-state" style="padding:10px; color:#949ba4;">${I18N.t('noTemplates')}</div>`;
            return;
        }

        names.forEach(name => {
            const div = document.createElement('div');
            div.className = 'template-item';
            div.innerHTML = `
                <span class="template-name">${name}</span>
                <div class="box-actions">
                    <button class="btn icon-only small primary load-tpl" title="Load"><i class="fa-solid fa-upload"></i></button>
                    <button class="btn icon-only small danger del-tpl" title="Delete"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;

            div.querySelector('.load-tpl').addEventListener('click', async () => {
                const result = await Swal.fire({
                    title: I18N.t('loadTemplateTitle'),
                    text: `${I18N.getCurrentLanguage() === 'en' ? 'Load template' : 'โหลดเทมเพลต'} "${name}"? ${I18N.t('loadTemplateText')}`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#5865F2',
                    cancelButtonColor: '#4f545c',
                    confirmButtonText: I18N.t('confirmYes'),
                    cancelButtonText: I18N.t('cancel'),
                    background: '#2b2d31',
                    color: '#f2f3f5'
                });

                if (result.isConfirmed) {
                    const templateState = get(name);
                    if (templateState) {
                        StateManager.setState(templateState);
                        
                        // Update global inputs
                        const state = StateManager.getState();
                        document.getElementById('webhook-url').value = state.webhookUrl;
                        document.getElementById('content').value = state.content;
                        document.getElementById('username').value = state.username;
                        document.getElementById('avatar-url').value = state.avatarUrl;
                        
                        // Trigger re-render
                        if (window.EmbedEditor) window.EmbedEditor.render();
                        if (window.PreviewManager) window.PreviewManager.update();
                        
                        UI.showToast(I18N.t('templateLoaded'));
                        closeDrawer();
                    }
                }
            });

            div.querySelector('.del-tpl').addEventListener('click', async (e) => {
                e.stopPropagation();
                const result = await Swal.fire({
                    title: I18N.t('deleteTemplateTitle'),
                    text: `${I18N.getCurrentLanguage() === 'en' ? 'Delete template' : 'ลบเทมเพลต'} "${name}"? ${I18N.t('deleteTemplateText')}`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#fa4a4a',
                    cancelButtonColor: '#4f545c',
                    confirmButtonText: I18N.t('confirmDelete'),
                    cancelButtonText: I18N.t('cancel'),
                    background: '#2b2d31',
                    color: '#f2f3f5'
                });

                if (result.isConfirmed) {
                    remove(name);
                    UI.showToast(I18N.t('templateDeleted'), 'success');
                }
            });

            els.templateList.appendChild(div);
        });
    }

    function openDrawer() {
        if (els.templateDrawer) els.templateDrawer.classList.add('open');
        if (els.drawerBackdrop) els.drawerBackdrop.classList.add('active');
    }

    function closeDrawer() {
        if (els.templateDrawer) els.templateDrawer.classList.remove('open');
        if (els.drawerBackdrop) els.drawerBackdrop.classList.remove('active');
    }

    function toggleDrawer() {
        if (els.templateDrawer) els.templateDrawer.classList.toggle('open');
        if (els.drawerBackdrop) els.drawerBackdrop.classList.toggle('active');
    }

    return {
        init,
        load,
        save,
        remove,
        get,
        render,
        openDrawer,
        closeDrawer,
        toggleDrawer
    };
})();
