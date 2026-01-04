document.addEventListener('DOMContentLoaded', () => {
    // --- Internationalization (i18n) ---
    const LANGUAGE_KEY = 'discord_webhook_language';
    let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || 'en';

    const translations = {
        en: {
            // Header
            templates: 'Templates',
            reset: 'Reset',
            send: 'Send Webhook',
            
            // Template Drawer
            templateName: 'Template Name',
            saveCurrentState: 'Save Current State',
            savedTemplates: 'Saved Templates',
            noTemplates: 'No templates saved.',
            
            // Configuration
            configuration: 'Configuration',
            webhookUrl: 'Webhook URL',
            webhookUrlPlaceholder: 'https://discord.com/api/webhooks/...',
            
            // Message Content
            messageContent: 'Message Content',
            content: 'Content',
            contentPlaceholder: 'Message content (up to 2000 characters)',
            usernameOverride: 'Username Override',
            usernamePlaceholder: 'Bot Name',
            avatarUrl: 'Avatar URL',
            avatarUrlPlaceholder: 'https://...',
            
            // Embed
            addEmbed: 'Add Embed',
            embed: 'Embed',
            color: 'Color',
            author: 'Author',
            authorName: 'Author Name',
            authorUrl: 'Author URL',
            authorIcon: 'Author Icon URL',
            title: 'Title',
            titleUrl: 'Title URL',
            description: 'Description',
            embedDescription: 'Embed Description',
            fields: 'Fields',
            addField: 'Add Field',
            fieldName: 'Name',
            fieldValue: 'Value',
            inline: 'Inline',
            images: 'Images',
            thumbnail: 'Thumbnail URL',
            thumbnailDesc: 'Top Right Thumbnail',
            image: 'Image URL',
            imageDesc: 'Bottom Big Image',
            footer: 'Footer',
            footerText: 'Footer Text',
            footerIcon: 'Footer Icon URL',
            setToNow: 'Set to Now',
            
            // Preview
            livePreview: 'Live Preview',
            
            // SweetAlert Messages
            loadTemplateTitle: 'Load Template?',
            loadTemplateText: 'Unsaved changes will be lost.',
            deleteTemplateTitle: 'Delete Template?',
            deleteTemplateText: 'This action cannot be undone.',
            resetTitle: 'Reset All Fields?',
            resetText: 'This will clear all your current data and reset to default.',
            confirmYes: 'Yes, load it!',
            confirmDelete: 'Yes, delete it!',
            confirmReset: 'Yes, reset it!',
            cancel: 'Cancel',
            
            // Toast Messages
            templateLoaded: 'Template loaded successfully!',
            templateSaved: 'Template saved!',
            templateDeleted: 'Template deleted',
            
            // Errors
            missingWebhookUrl: 'Missing Webhook URL',
            missingWebhookUrlText: 'Please enter a Discord webhook URL',
            emptyMessage: 'Empty Message',
            emptyMessageText: 'Cannot send empty message. Please add content or embeds.',
            missingName: 'Missing Name',
            missingNameText: 'Please enter a template name',
            limitReached: 'Limit Reached',
            embedLimitText: 'Maximum of 10 embeds allowed per message',
            fieldLimitReached: 'Field Limit Reached',
            fieldLimitText: 'Maximum of 25 fields allowed per embed',
            
            // Success
            messageSent: 'Message Sent!',
            messageSentText: 'Your webhook message was sent successfully.',
            
            // Network Errors
            networkError: 'Network Error',
            errorText: 'Failed to send webhook',
            sending: 'Sending...'
        },
        th: {
            // Header
            templates: 'เทมเพลต',
            reset: 'รีเซ็ต',
            send: 'ส่งข้อความ',
            
            // Template Drawer
            templateName: 'ชื่อเทมเพลต',
            saveCurrentState: 'บันทึกสถานะปัจจุบัน',
            savedTemplates: 'เทมเพลตที่บันทึกไว้',
            noTemplates: 'ไม่มีเทมเพลตที่บันทึก',
            
            // Configuration
            configuration: 'การตั้งค่า',
            webhookUrl: 'URL Webhook',
            webhookUrlPlaceholder: 'https://discord.com/api/webhooks/...',
            
            // Message Content
            messageContent: 'เนื้อหาข้อความ',
            content: 'เนื้อหา',
            contentPlaceholder: 'เนื้อหาข้อความ (สูงสุด 2000 ตัวอักษร)',
            usernameOverride: 'เปลี่ยนชื่อผู้ใช้',
            usernamePlaceholder: 'ชื่อบอท',
            avatarUrl: 'URL รูปโปรไฟล์',
            avatarUrlPlaceholder: 'https://...',
            
            // Embed
            addEmbed: 'เพิ่ม Embed',
            embed: 'Embed',
            color: 'สี',
            author: 'ผู้เขียน',
            authorName: 'ชื่อผู้เขียน',
            authorUrl: 'URL ผู้เขียน',
            authorIcon: 'URL ไอคอนผู้เขียน',
            title: 'หัวข้อ',
            titleUrl: 'URL หัวข้อ',
            description: 'คำอธิบาย',
            embedDescription: 'คำอธิบาย Embed',
            fields: 'ฟิลด์',
            addField: 'เพิ่มฟิลด์',
            fieldName: 'ชื่อ',
            fieldValue: 'ค่า',
            inline: 'แนวนอน',
            images: 'รูปภาพ',
            thumbnail: 'URL รูปย่อ',
            thumbnailDesc: 'รูปย่อมุมบนขวา',
            image: 'URL รูปภาพ',
            imageDesc: 'รูปภาพใหญ่ด้านล่าง',
            footer: 'ส่วนท้าย',
            footerText: 'ข้อความส่วนท้าย',
            footerIcon: 'URL ไอคอนส่วนท้าย',
            setToNow: 'ตั้งเป็นเวลาปัจจุบัน',
            
            // Preview
            livePreview: 'ตัวอย่างสด',
            
            // SweetAlert Messages
            loadTemplateTitle: 'โหลดเทมเพลต?',
            loadTemplateText: 'การเปลี่ยนแปลงที่ยังไม่บันทึกจะหายไป',
            deleteTemplateTitle: 'ลบเทมเพลต?',
            deleteTemplateText: 'การกระทำนี้ไม่สามารถย้อนกลับได้',
            resetTitle: 'รีเซ็ตทั้งหมด?',
            resetText: 'สิ่งนี้จะลบข้อมูลปัจจุบันทั้งหมดและรีเซ็ตเป็นค่าเริ่มต้น',
            confirmYes: 'ใช่ โหลดเลย!',
            confirmDelete: 'ใช่ ลบเลย!',
            confirmReset: 'ใช่ รีเซ็ตเลย!',
            cancel: 'ยกเลิก',
            
            // Toast Messages
            templateLoaded: 'โหลดเทมเพลตสำเร็จ!',
            templateSaved: 'บันทึกเทมเพลตแล้ว!',
            templateDeleted: 'ลบเทมเพลตแล้ว',
            
            // Errors
            missingWebhookUrl: 'ไม่มี URL Webhook',
            missingWebhookUrlText: 'กรุณาใส่ URL webhook ของ Discord',
            emptyMessage: 'ข้อความว่างเปล่า',
            emptyMessageText: 'ไม่สามารถส่งข้อความว่างได้ กรุณาเพิ่มเนื้อหาหรือ embed',
            missingName: 'ไม่มีชื่อ',
            missingNameText: 'กรุณาใส่ชื่อเทมเพลต',
            limitReached: 'ถึงขั้นจำกัด',
            embedLimitText: 'สามารถมี embed ได้สูงสุด 10 รายการต่อข้อความ',
            fieldLimitReached: 'ถึงขั้นจำกัดฟิลด์',
            fieldLimitText: 'สามารถมีฟิลด์ได้สูงสุด 25 รายการต่อ embed',
            
            // Success
            messageSent: 'ส่งข้อความแล้ว!',
            messageSentText: 'ส่งข้อความ webhook สำเร็จแล้ว',
            
            // Network Errors
            networkError: 'ข้อผิดพลาดเครือข่าย',
            errorText: 'ส่ง webhook ไม่สำเร็จ',
            sending: 'กำลังส่ง...'
        }
    };

    function t(key) {
        return translations[currentLanguage][key] || key;
    }

    function updateLanguage() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = t(key);
            } else {
                el.textContent = t(key);
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            el.placeholder = t(key);
        });

        // Update language toggle text
        document.getElementById('lang-text').textContent = currentLanguage === 'en' ? 'TH' : 'EN';
        
        // Update mobile button texts
        const buttons = document.querySelectorAll('.header-actions .btn');
        if (buttons.length >= 4) {
            buttons[0].setAttribute('data-lang-text', currentLanguage === 'en' ? 'TH' : 'EN');
            buttons[1].setAttribute('data-i18n-mobile', t('templates'));
            buttons[2].setAttribute('data-i18n-mobile', t('reset'));
            buttons[3].setAttribute('data-i18n-mobile', t('send'));
        }
        
        // Save to localStorage
        localStorage.setItem(LANGUAGE_KEY, currentLanguage);
        
        // Re-render to update labels
        renderTemplateList();
        
        // Re-render embeds to update their labels
        if (state && state.embeds) {
            renderEmbeds();
        }
    }

    // --- State ---
    const STORAGE_KEY = 'discord_webhook_data_v2';
    const TEMPLATES_KEY = 'discord_webhook_templates';

    // Core State
    let state = {
        webhookUrl: '',
        content: '',
        username: '',
        avatarUrl: '',
        embeds: [] // Array of embed objects
    };

    let templates = {}; // { "Name": { ...state } }

    // --- Dom Elements ---
    const els = {
        webhookUrl: document.getElementById('webhook-url'),
        content: document.getElementById('content'),
        username: document.getElementById('username'),
        avatarUrl: document.getElementById('avatar-url'),
        embedsContainer: document.getElementById('embeds-container'),
        addEmbedBtn: document.getElementById('add-embed-btn'),

        // Preview
        previewAvatar: document.getElementById('preview-avatar'),
        previewUsername: document.getElementById('preview-username'),
        previewContent: document.getElementById('preview-content'),
        previewEmbedsContainer: document.getElementById('preview-embeds-container'),

        // Actions
        sendBtn: document.getElementById('send-btn'),
        resetBtn: document.getElementById('reset-btn'),

        // Templates
        templateDrawer: document.getElementById('template-drawer'),
        openTemplatesBtn: document.getElementById('open-templates-btn'),
        closeDrawerBtn: document.getElementById('close-drawer-btn'),
        templateNameInput: document.getElementById('template-name-input'),
        saveTemplateBtn: document.getElementById('save-template-btn'),
        templateList: document.getElementById('template-list'),
        
        // Backdrop
        drawerBackdrop: document.getElementById('drawer-backdrop')
    };

    const embedTemplate = document.getElementById('embed-form-template');

    // --- Initialization ---
    function init() {
        loadTemplates();
        loadState();
        setupGlobalListeners();
        updateLanguage(); // Apply language first
        renderEmbeds(); // Renders inputs from state
        updatePreview();
    }

    // --- Core Data Management ---
    function createEmptyEmbed() {
        return {
            id: Date.now().toString(),
            color: '#5865F2',
            authorName: '', authorUrl: '', authorIcon: '',
            title: '', url: '', description: '',
            fields: [], // { name, value, inline }
            image: '', thumbnail: '',
            footerText: '', footerIcon: '', timestamp: ''
        };
    }

    function saveState() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function loadState() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Migration check or simply merge
                state = { ...state, ...parsed };

                // Ensure legacy support or fix structure if needed
                if (!state.embeds) state.embeds = [];

                // Populate Global Inputs directly
                els.webhookUrl.value = state.webhookUrl;
                els.content.value = state.content;
                els.username.value = state.username;
                els.avatarUrl.value = state.avatarUrl;

            } catch (e) { console.error("Load state error", e); }
        } else {
            // Default start with 1 embed for convenience
            state.embeds.push(createEmptyEmbed());
        }
    }

    // --- Rendering Inputs (The Form) ---
    function renderEmbeds() {
        els.embedsContainer.innerHTML = '';
        state.embeds.forEach((embed, index) => {
            const clone = embedTemplate.content.cloneNode(true);
            const card = clone.querySelector('.embed-card');
            card.dataset.id = embed.id;
            card.style.borderLeftColor = embed.color;

            // Bind Labels
            clone.querySelector('h3').textContent = `${t('embed')} ${index + 1}`;

            // Bind values to inputs
            const setVal = (cls, val) => {
                const el = card.querySelector(cls);
                if (el) el.value = val || '';
            }

            setVal('.embed-title', embed.title);
            setVal('.embed-url', embed.url);
            setVal('.embed-description', embed.description);
            setVal('.embed-color-input', embed.color);
            setVal('.embed-color-picker', embed.color);
            setVal('.embed-author-name', embed.authorName);
            setVal('.embed-author-url', embed.authorUrl);
            setVal('.embed-author-icon', embed.authorIcon);
            setVal('.embed-image', embed.image);
            setVal('.embed-thumbnail', embed.thumbnail);
            setVal('.embed-footer-text', embed.footerText);
            setVal('.embed-footer-icon', embed.footerIcon);
            setVal('.embed-timestamp', embed.timestamp);

            // Render Fields
            const fieldsContainer = card.querySelector('.fields-container');
            embed.fields.forEach((field, fIndex) => {
                const fRow = document.createElement('div');
                fRow.className = 'field-row';
                fRow.innerHTML = `
                    <input type="text" class="field-name" placeholder="Name" value="${field.name || ''}">
                    <input type="text" class="field-value" placeholder="Value" value="${field.value || ''}">
                    <div class="field-inline-wrapper">
                        <input type="checkbox" class="field-inline" ${field.inline ? 'checked' : ''}> Inline
                    </div>
                    <button class="btn icon-only danger delete-field-btn"><i class="fa-solid fa-times"></i></button>
                `;

                // Field Listeners
                fRow.querySelectorAll('input').forEach(input => {
                    input.addEventListener('input', () => {
                        const newName = fRow.querySelector('.field-name').value;
                        const newValue = fRow.querySelector('.field-value').value;
                        const newInline = fRow.querySelector('.field-inline').checked;
                        updateFieldIndex(embed.id, fIndex, { name: newName, value: newValue, inline: newInline });
                    });
                });

                fRow.querySelector('.delete-field-btn').addEventListener('click', () => {
                    removeField(embed.id, fIndex);
                });

                fieldsContainer.appendChild(fRow);
            });

            // Listeners for Card Inputs
            const bindInput = (cls, prop) => {
                const input = card.querySelector(cls);
                input.addEventListener('input', (e) => {
                    updateEmbedState(embed.id, prop, e.target.value);
                });
            }

            bindInput('.embed-title', 'title');
            bindInput('.embed-url', 'url');
            bindInput('.embed-description', 'description');
            bindInput('.embed-author-name', 'authorName');
            bindInput('.embed-author-url', 'authorUrl');
            bindInput('.embed-author-icon', 'authorIcon');
            bindInput('.embed-image', 'image');
            bindInput('.embed-thumbnail', 'thumbnail');
            bindInput('.embed-footer-text', 'footerText');
            bindInput('.embed-footer-icon', 'footerIcon');
            bindInput('.embed-timestamp', 'timestamp');

            // Color specific
            const colorInput = card.querySelector('.embed-color-input');
            const colorPicker = card.querySelector('.embed-color-picker');

            colorInput.addEventListener('input', (e) => {
                colorPicker.value = e.target.value;
                updateEmbedState(embed.id, 'color', e.target.value);
                card.style.borderLeftColor = e.target.value;
            });
            colorPicker.addEventListener('input', (e) => {
                colorInput.value = e.target.value;
                updateEmbedState(embed.id, 'color', e.target.value);
                card.style.borderLeftColor = e.target.value;
            });

            // Swatches
            card.querySelectorAll('.color-swatch').forEach(swatch => {
                swatch.addEventListener('click', () => {
                    const c = swatch.dataset.color;
                    colorInput.value = c;
                    colorPicker.value = c;
                    updateEmbedState(embed.id, 'color', c);
                    card.style.borderLeftColor = c;
                });
            });

            // Timestamp Now
            card.querySelector('.embed-timestamp-now').addEventListener('change', (e) => {
                if (e.target.checked) {
                    // Local format for input type=datetime-local
                    const now = new Date();
                    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
                    const str = now.toISOString().slice(0, 16);
                    card.querySelector('.embed-timestamp').value = str;
                    updateEmbedState(embed.id, 'timestamp', str);
                    e.target.checked = false; // Reset toggle
                }
            });

            // Card Actions
            card.querySelector('.delete-embed-btn').addEventListener('click', (e) => {
                e.stopPropagation(); // prevent toggle
                removeEmbed(embed.id);
            });

            card.querySelector('.add-field-btn').addEventListener('click', () => {
                addField(embed.id);
            });

            els.embedsContainer.appendChild(clone);
        });
    }

    // --- State Updaters ---

    function updateEmbedState(id, prop, value) {
        const embed = state.embeds.find(e => e.id === id);
        if (embed) {
            embed[prop] = value;
            saveState();
            updatePreview();
        }
    }

    function addEmbed() {
        if (state.embeds.length >= 10) {
            Swal.fire({
                icon: 'warning',
                title: t('limitReached'),
                text: t('embedLimitText'),
                background: '#2b2d31',
                color: '#f2f3f5',
                confirmButtonColor: '#5865F2'
            });
            return;
        }
        state.embeds.push(createEmptyEmbed());
        saveState();
        renderEmbeds(); // Full re-render needed for easy order management
        updatePreview();
    }

    function removeEmbed(id) {
        state.embeds = state.embeds.filter(e => e.id !== id);
        saveState();
        renderEmbeds();
        updatePreview();
    }

    function addField(embedId) {
        const embed = state.embeds.find(e => e.id === embedId);
        if (embed.fields.length >= 25) {
            Swal.fire({
                icon: 'warning',
                title: t('fieldLimitReached'),
                text: t('fieldLimitText'),
                background: '#2b2d31',
                color: '#f2f3f5',
                confirmButtonColor: '#5865F2'
            });
            return;
        }
        embed.fields.push({ name: '', value: '', inline: false });
        saveState();
        renderEmbeds(); // Inefficient but safe for keeping UI in sync
        updatePreview();
    }

    function removeField(embedId, fieldIndex) {
        const embed = state.embeds.find(e => e.id === embedId);
        embed.fields.splice(fieldIndex, 1);
        saveState();
        renderEmbeds();
        updatePreview();
    }

    function updateFieldIndex(embedId, fieldIndex, data) {
        const embed = state.embeds.find(e => e.id === embedId);
        embed.fields[fieldIndex] = data;
        saveState();
        updatePreview();
    }

    // --- Preview Rendering ---
    function updatePreview() {
        // Global
        els.previewUsername.textContent = state.username || 'Spidey Bot';
        els.previewAvatar.src = state.avatarUrl || 'https://cdn.discordapp.com/embed/avatars/0.png';

        if (state.content) {
            els.previewContent.textContent = state.content;
            els.previewContent.style.display = 'block';
        } else {
            els.previewContent.style.display = 'none';
        }

        // Embeds
        els.previewEmbedsContainer.innerHTML = '';
        state.embeds.forEach(embed => {
            // Only render if it has content
            const hasContent = embed.title || embed.description || embed.fields.length > 0 || embed.image || embed.thumbnail || embed.footerText || embed.authorName;
            if (!hasContent && state.embeds.length > 1) return; // Skip empty ones if multiple exist, else show empty box?

            const el = document.createElement('div');
            el.className = 'discord-embed';
            el.style.borderLeftColor = embed.color;

            let html = `<div class="discord-embed-inner">`;

            // Author
            if (embed.authorName) {
                html += `
                <div class="embed-author">
                    ${embed.authorIcon ? `<img class="embed-author-icon" src="${embed.authorIcon}" alt="">` : ''}
                    <span class="embed-author-name">${embed.authorName}</span>
                </div>`;
            }

            // Grid for Main Content + Thumbnail alignment
            html += `<div class="embed-grid">`;
            html += `<div class="embed-content">`;

            // Title
            if (embed.title) {
                if (embed.url) {
                    html += `<a href="${embed.url}" class="embed-title" target="_blank">${embed.title}</a>`;
                } else {
                    html += `<span class="embed-title">${embed.title}</span>`;
                }
            }

            // Description
            if (embed.description) {
                // Formatting markdown logic could go here (bold, italics etc), for now simple text
                html += `<div class="embed-description">${embed.description}</div>`;
            }

            // Fields
            if (embed.fields && embed.fields.length > 0) {
                html += `<div class="embed-fields">`;
                embed.fields.forEach(f => {
                    html += `
                    <div class="embed-field ${f.inline ? 'inline' : ''}">
                        <div class="embed-field-name">${f.name || '\u200b'}</div>
                        <div class="embed-field-value">${f.value || '\u200b'}</div>
                    </div>`;
                });
                html += `</div>`;
            }

            html += `</div>`; // End embed-content

            // Thumbnail
            if (embed.thumbnail) {
                html += `<img class="embed-thumbnail" src="${embed.thumbnail}" alt="">`;
            } else {
                html += `<div></div>`; // Empty grid cell
            }

            html += `</div>`; // End embed-grid

            // Big Image
            if (embed.image) {
                html += `<img class="embed-image" src="${embed.image}" alt="">`;
            }

            // Footer
            if (embed.footerText || embed.timestamp) {
                html += `<div class="embed-footer">`;
                if (embed.footerIcon) {
                    html += `<img class="embed-footer-icon" src="${embed.footerIcon}" alt="">`;
                }
                if (embed.footerText) html += `<span>${embed.footerText}</span>`;

                if (embed.footerText && embed.timestamp) html += `<span style="font-weight:900">•</span>`;

                if (embed.timestamp) {
                    const d = new Date(embed.timestamp);
                    if (!isNaN(d.getTime())) {
                        // Simplified format
                        const dateStr = d.toLocaleDateString() + ' at ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                        html += `<span>${dateStr}</span>`;
                    }
                }
                html += `</div>`;
            }

            html += `</div>`; // End inner
            el.innerHTML = html;
            els.previewEmbedsContainer.appendChild(el);
        });
    }

    // --- Templates ---
    function loadTemplates() {
        const saved = localStorage.getItem(TEMPLATES_KEY);
        if (saved) templates = JSON.parse(saved);
        renderTemplateList();
    }

    function renderTemplateList() {
        els.templateList.innerHTML = '';
        const names = Object.keys(templates);
        if (names.length === 0) {
            els.templateList.innerHTML = `<div class="empty-state" style="padding:10px; color:#949ba4;">${t('noTemplates')}</div>`;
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
                    title: t('loadTemplateTitle'),
                    text: `${currentLanguage === 'en' ? 'Load template' : 'โหลดเทมเพลต'} "${name}"? ${t('loadTemplateText')}`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#5865F2',
                    cancelButtonColor: '#4f545c',
                    confirmButtonText: t('confirmYes'),
                    cancelButtonText: t('cancel'),
                    background: '#2b2d31',
                    color: '#f2f3f5'
                });

                if (result.isConfirmed) {
                    state = JSON.parse(JSON.stringify(templates[name])); // Deep copy
                    saveState();
                    renderEmbeds();
                    // Update global inputs
                    els.webhookUrl.value = state.webhookUrl;
                    els.content.value = state.content;
                    els.username.value = state.username;
                    els.avatarUrl.value = state.avatarUrl;
                    updatePreview();
                    showToast(t('templateLoaded'));
                    els.templateDrawer.classList.remove('open');
                    els.drawerBackdrop.classList.remove('active');
                }
            });

            div.querySelector('.del-tpl').addEventListener('click', async (e) => {
                e.stopPropagation();
                const result = await Swal.fire({
                    title: t('deleteTemplateTitle'),
                    text: `${currentLanguage === 'en' ? 'Delete template' : 'ลบเทมเพลต'} "${name}"? ${t('deleteTemplateText')}`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#fa4a4a',
                    cancelButtonColor: '#4f545c',
                    confirmButtonText: t('confirmDelete'),
                    cancelButtonText: t('cancel'),
                    background: '#2b2d31',
                    color: '#f2f3f5'
                });

                if (result.isConfirmed) {
                    delete templates[name];
                    localStorage.setItem(TEMPLATES_KEY, JSON.stringify(templates));
                    renderTemplateList();
                    showToast(t('templateDeleted'), 'success');
                }
            });

            els.templateList.appendChild(div);
        });
    }

    // --- Listeners ---
    function setupGlobalListeners() {
        // Inputs
        [els.webhookUrl, els.content, els.username, els.avatarUrl].forEach(el => {
            el.addEventListener('input', (e) => {
                state[e.target.id.replace(/-([a-z])/g, g => g[1].toUpperCase())] = e.target.value; // camelCase conversion
                saveState();
                updatePreview();
            });
        });

        // Add Embed
        els.addEmbedBtn.addEventListener('click', addEmbed);

        // Language Toggle
        document.getElementById('language-toggle').addEventListener('click', () => {
            currentLanguage = currentLanguage === 'en' ? 'th' : 'en';
            updateLanguage();
        });

        // Drawer
        els.openTemplatesBtn.addEventListener('click', () => {
            els.templateDrawer.classList.add('open');
            els.drawerBackdrop.classList.add('active');
        });
        
        els.closeDrawerBtn.addEventListener('click', () => {
            els.templateDrawer.classList.remove('open');
            els.drawerBackdrop.classList.remove('active');
        });

        // Mobile Menu Toggle
        const menuToggle = document.getElementById('menu-toggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                els.templateDrawer.classList.toggle('open');
                els.drawerBackdrop.classList.toggle('active');
            });
        }

        // Close drawer on backdrop click
        els.drawerBackdrop.addEventListener('click', () => {
            els.templateDrawer.classList.remove('open');
            els.drawerBackdrop.classList.remove('active');
        });

        // Save Template
        els.saveTemplateBtn.addEventListener('click', () => {
            const name = els.templateNameInput.value.trim();
            if (!name) {
                Swal.fire({
                    icon: 'error',
                    title: t('missingName'),
                    text: t('missingNameText'),
                    background: '#2b2d31',
                    color: '#f2f3f5',
                    confirmButtonColor: '#5865F2'
                });
                return;
            }

            templates[name] = JSON.parse(JSON.stringify(state));
            localStorage.setItem(TEMPLATES_KEY, JSON.stringify(templates));
            renderTemplateList();
            showToast(t('templateSaved'), 'success');
            els.templateNameInput.value = '';
        });

        // Reset
        els.resetBtn.addEventListener('click', async () => {
            const result = await Swal.fire({
                title: t('resetTitle'),
                text: t('resetText'),
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#fa4a4a',
                cancelButtonColor: '#4f545c',
                confirmButtonText: t('confirmReset'),
                cancelButtonText: t('cancel'),
                background: '#2b2d31',
                color: '#f2f3f5'
            });

            if (result.isConfirmed) {
                state = { webhookUrl: '', content: '', username: '', avatarUrl: '', embeds: [createEmptyEmbed()] };
                saveState();
                location.reload();
            }
        });

        // Send
        els.sendBtn.addEventListener('click', sendWebhook);
    }

    // --- Helper for Toggle ---
    window.toggleEmbedBody = function (header) {
        header.parentElement.classList.toggle('collapsed');
        const icon = header.querySelector('.toggle-icon');
        // icon rotation handled by CSS
    };

    // --- Send Logic ---
    async function sendWebhook() {
        if (!state.webhookUrl) {
            Swal.fire({
                icon: 'error',
                title: t('missingWebhookUrl'),
                text: t('missingWebhookUrlText'),
                background: '#2b2d31',
                color: '#f2f3f5',
                confirmButtonColor: '#5865F2'
            });
            return;
        }

        const payload = {
            content: state.content || null,
            username: state.username || undefined,
            avatar_url: state.avatarUrl || undefined,
            embeds: []
        };

        // Construct Embeds
        state.embeds.forEach(e => {
            if (!e.title && !e.description && !e.image && !e.thumbnail && e.fields.length === 0) return;

            const embedObj = {
                title: e.title || undefined,
                description: e.description || undefined,
                url: e.url || undefined,
                color: e.color ? parseInt(e.color.replace('#', ''), 16) : undefined,
                timestamp: e.timestamp ? new Date(e.timestamp).toISOString() : undefined,
                footer: (e.footerText) ? { text: e.footerText, icon_url: e.footerIcon || undefined } : undefined,
                image: (e.image) ? { url: e.image } : undefined,
                thumbnail: (e.thumbnail) ? { url: e.thumbnail } : undefined,
                author: (e.authorName) ? { name: e.authorName, url: e.authorUrl || undefined, icon_url: e.authorIcon || undefined } : undefined,
                fields: (e.fields.length > 0) ? e.fields.map(f => ({ name: f.name, value: f.value, inline: f.inline })) : undefined
            };
            payload.embeds.push(embedObj);
        });

        if (!payload.content && payload.embeds.length === 0) {
            Swal.fire({
                icon: 'warning',
                title: t('emptyMessage'),
                text: t('emptyMessageText'),
                background: '#2b2d31',
                color: '#f2f3f5',
                confirmButtonColor: '#5865F2'
            });
            return;
        }

        const originalText = els.sendBtn.innerHTML;
        els.sendBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${t('sending')}`;
        els.sendBtn.disabled = true;

        try {
            const res = await fetch(state.webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                Swal.fire({
                    icon: 'success',
                    title: t('messageSent'),
                    text: t('messageSentText'),
                    background: '#2b2d31',
                    color: '#f2f3f5',
                    confirmButtonColor: '#23a559',
                    timer: 2000,
                    timerProgressBar: true
                });
            } else {
                const txt = await res.text();
                Swal.fire({
                    icon: 'error',
                    title: `${currentLanguage === 'en' ? 'Error' : 'ข้อผิดพลาด'} ${res.status}`,
                    text: txt || t('errorText'),
                    background: '#2b2d31',
                    color: '#f2f3f5',
                    confirmButtonColor: '#fa4a4a'
                });
            }
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: t('networkError'),
                text: err.message || t('errorText'),
                background: '#2b2d31',
                color: '#f2f3f5',
                confirmButtonColor: '#fa4a4a'
            });
        } finally {
            els.sendBtn.innerHTML = originalText;
            els.sendBtn.disabled = false;
        }
    }

    function showToast(msg, type = 'success') {
        const Toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer);
                toast.addEventListener('mouseleave', Swal.resumeTimer);
            }
        });

        Toast.fire({
            icon: type,
            title: msg,
            background: '#2b2d31',
            color: '#f2f3f5'
        });
    }

    window.toggleEmbedBody = window.toggleEmbedBody; // Global expose
    init();
});
