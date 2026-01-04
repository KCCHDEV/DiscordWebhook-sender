// Main Application
document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const els = {
        // Global Inputs
        webhookUrl: document.getElementById('webhook-url'),
        content: document.getElementById('content'),
        username: document.getElementById('username'),
        avatarUrl: document.getElementById('avatar-url'),
        
        // Embeds
        embedsContainer: document.getElementById('embeds-container'),
        addEmbedBtn: document.getElementById('add-embed-btn'),
        embedTemplate: document.getElementById('embed-form-template'),

        // Preview
        previewAvatar: document.getElementById('preview-avatar'),
        previewUsername: document.getElementById('preview-username'),
        previewContent: document.getElementById('preview-content'),
        previewEmbedsContainer: document.getElementById('preview-embeds-container'),

        // Actions
        sendBtn: document.getElementById('send-btn'),
        resetBtn: document.getElementById('reset-btn'),
        languageToggle: document.getElementById('language-toggle'),

        // Templates
        templateDrawer: document.getElementById('template-drawer'),
        openTemplatesBtn: document.getElementById('open-templates-btn'),
        closeDrawerBtn: document.getElementById('close-drawer-btn'),
        templateNameInput: document.getElementById('template-name-input'),
        saveTemplateBtn: document.getElementById('save-template-btn'),
        templateList: document.getElementById('template-list'),
        drawerBackdrop: document.getElementById('drawer-backdrop'),
        
        // Mobile
        menuToggle: document.getElementById('menu-toggle')
    };

    // Initialize Modules
    function init() {
        // Load state
        const state = StateManager.load();
        
        // Populate inputs from loaded state
        els.webhookUrl.value = state.webhookUrl;
        els.content.value = state.content;
        els.username.value = state.username;
        els.avatarUrl.value = state.avatarUrl;

        // Initialize components
        PreviewManager.init({
            previewAvatar: els.previewAvatar,
            previewUsername: els.previewUsername,
            previewContent: els.previewContent,
            previewEmbedsContainer: els.previewEmbedsContainer
        });

        EmbedEditor.init(els.embedsContainer, els.embedTemplate);

        TemplateManager.init({
            templateList: els.templateList,
            templateNameInput: els.templateNameInput,
            templateDrawer: els.templateDrawer,
            drawerBackdrop: els.drawerBackdrop
        });

        // Setup listeners
        setupGlobalListeners();
        
        // Apply language and render
        I18N.updateUI();
        EmbedEditor.render();
        PreviewManager.update();
    }

    // Global Input Listeners
    function setupGlobalListeners() {
        // Global form inputs
        [els.webhookUrl, els.content, els.username, els.avatarUrl].forEach(el => {
            el.addEventListener('input', (e) => {
                const state = StateManager.getState();
                const key = e.target.id.replace(/-([a-z])/g, g => g[1].toUpperCase());
                state[key] = e.target.value;
                StateManager.save();
                PreviewManager.update();
            });
        });

        // Add Embed Button
        els.addEmbedBtn.addEventListener('click', () => {
            EmbedEditor.addEmbed();
        });

        // Language Toggle
        els.languageToggle.addEventListener('click', () => {
            I18N.toggleLanguage();
            I18N.updateUI();
            TemplateManager.render();
            EmbedEditor.render();
        });

        // Template Drawer Controls
        els.openTemplatesBtn.addEventListener('click', () => {
            TemplateManager.openDrawer();
        });

        els.closeDrawerBtn.addEventListener('click', () => {
            TemplateManager.closeDrawer();
        });

        if (els.menuToggle) {
            els.menuToggle.addEventListener('click', () => {
                TemplateManager.toggleDrawer();
            });
        }

        els.drawerBackdrop.addEventListener('click', () => {
            TemplateManager.closeDrawer();
        });

        // Save Template
        els.saveTemplateBtn.addEventListener('click', () => {
            const name = els.templateNameInput.value.trim();
            if (!name) {
                Swal.fire({
                    icon: 'error',
                    title: I18N.t('missingName'),
                    text: I18N.t('missingNameText'),
                    background: '#2b2d31',
                    color: '#f2f3f5',
                    confirmButtonColor: '#5865F2'
                });
                return;
            }

            const state = StateManager.getState();
            TemplateManager.save(name, state);
            UI.showToast(I18N.t('templateSaved'), 'success');
            els.templateNameInput.value = '';
        });

        // Reset Button
        els.resetBtn.addEventListener('click', async () => {
            const result = await Swal.fire({
                title: I18N.t('resetTitle'),
                text: I18N.t('resetText'),
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#fa4a4a',
                cancelButtonColor: '#4f545c',
                confirmButtonText: I18N.t('confirmReset'),
                cancelButtonText: I18N.t('cancel'),
                background: '#2b2d31',
                color: '#f2f3f5'
            });

            if (result.isConfirmed) {
                StateManager.reset();
                location.reload();
            }
        });

        // Send Button
        els.sendBtn.addEventListener('click', () => {
            WebhookService.sendWebhook(els.sendBtn);
        });
    }

    // Initialize the application
    init();
});
