// Embed Editor
const EmbedEditor = (() => {
    let embedsContainer = null;
    let embedTemplate = null;

    function init(container, template) {
        embedsContainer = container;
        embedTemplate = template;
    }

    function render() {
        if (!embedsContainer || !embedTemplate) return;
        
        const state = StateManager.getState();
        embedsContainer.innerHTML = '';
        
        state.embeds.forEach((embed, index) => {
            const clone = embedTemplate.content.cloneNode(true);
            const card = clone.querySelector('.embed-card');
            card.dataset.id = embed.id;
            card.style.borderLeftColor = embed.color;

            // Bind Labels
            clone.querySelector('h3').textContent = `${I18N.t('embed')} ${index + 1}`;

            // Bind values to inputs
            const setVal = (cls, val) => {
                const el = card.querySelector(cls);
                if (el) el.value = val || '';
            };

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
                const nameInput = fRow.querySelector('.field-name');
                const valueInput = fRow.querySelector('.field-value');
                const inlineInput = fRow.querySelector('.field-inline');

                nameInput.addEventListener('input', (e) => {
                    StateManager.updateFieldIndex(embed.id, fIndex, {
                        name: e.target.value,
                        value: valueInput.value,
                        inline: inlineInput.checked
                    });
                    PreviewManager.update();
                });

                valueInput.addEventListener('input', (e) => {
                    StateManager.updateFieldIndex(embed.id, fIndex, {
                        name: nameInput.value,
                        value: e.target.value,
                        inline: inlineInput.checked
                    });
                    PreviewManager.update();
                });

                inlineInput.addEventListener('change', (e) => {
                    StateManager.updateFieldIndex(embed.id, fIndex, {
                        name: nameInput.value,
                        value: valueInput.value,
                        inline: e.target.checked
                    });
                    PreviewManager.update();
                });

                fRow.querySelector('.delete-field-btn').addEventListener('click', () => {
                    StateManager.removeField(embed.id, fIndex);
                    render();
                    PreviewManager.update();
                });

                fieldsContainer.appendChild(fRow);
            });

            // Listeners for Card Inputs
            const bindInput = (cls, prop) => {
                const input = card.querySelector(cls);
                input.addEventListener('input', (e) => {
                    StateManager.updateEmbedState(embed.id, prop, e.target.value);
                    PreviewManager.update();
                });
            };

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
                StateManager.updateEmbedState(embed.id, 'color', e.target.value);
                card.style.borderLeftColor = e.target.value;
                PreviewManager.update();
            });

            colorPicker.addEventListener('input', (e) => {
                colorInput.value = e.target.value;
                StateManager.updateEmbedState(embed.id, 'color', e.target.value);
                card.style.borderLeftColor = e.target.value;
                PreviewManager.update();
            });

            // Swatches
            card.querySelectorAll('.color-swatch').forEach(swatch => {
                swatch.addEventListener('click', () => {
                    const c = swatch.dataset.color;
                    colorInput.value = c;
                    colorPicker.value = c;
                    StateManager.updateEmbedState(embed.id, 'color', c);
                    card.style.borderLeftColor = c;
                    PreviewManager.update();
                });
            });

            // Timestamp Now
            card.querySelector('.embed-timestamp-now').addEventListener('change', (e) => {
                if (e.target.checked) {
                    const now = new Date();
                    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
                    const str = now.toISOString().slice(0, 16);
                    card.querySelector('.embed-timestamp').value = str;
                    StateManager.updateEmbedState(embed.id, 'timestamp', str);
                    PreviewManager.update();
                    e.target.checked = false;
                }
            });

            // Card Actions
            card.querySelector('.delete-embed-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                StateManager.removeEmbed(embed.id);
                render();
                PreviewManager.update();
            });

            card.querySelector('.add-field-btn').addEventListener('click', () => {
                const success = StateManager.addField(embed.id);
                if (!success) {
                    Swal.fire({
                        icon: 'warning',
                        title: I18N.t('fieldLimitReached'),
                        text: I18N.t('fieldLimitText'),
                        background: '#2b2d31',
                        color: '#f2f3f5',
                        confirmButtonColor: '#5865F2'
                    });
                    return;
                }
                render();
                PreviewManager.update();
            });

            embedsContainer.appendChild(clone);
        });
    }

    function addEmbed() {
        const success = StateManager.addEmbed();
        if (!success) {
            Swal.fire({
                icon: 'warning',
                title: I18N.t('limitReached'),
                text: I18N.t('embedLimitText'),
                background: '#2b2d31',
                color: '#f2f3f5',
                confirmButtonColor: '#5865F2'
            });
            return;
        }
        render();
        PreviewManager.update();
    }

    return {
        init,
        render,
        addEmbed
    };
})();

// Expose to window for external access
window.EmbedEditor = EmbedEditor;
