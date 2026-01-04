// Preview Manager
const PreviewManager = (() => {
    const els = {
        previewAvatar: null,
        previewUsername: null,
        previewContent: null,
        previewEmbedsContainer: null
    };

    function init(elements) {
        els.previewAvatar = elements.previewAvatar;
        els.previewUsername = elements.previewUsername;
        els.previewContent = elements.previewContent;
        els.previewEmbedsContainer = elements.previewEmbedsContainer;
    }

    function update() {
        const state = StateManager.getState();
        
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
            const hasContent = embed.title || embed.description || embed.fields.length > 0 || 
                             embed.image || embed.thumbnail || embed.footerText || embed.authorName;
            
            if (!hasContent && state.embeds.length > 1) return;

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
                        const formatted = d.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                        });
                        html += `<span>${formatted}</span>`;
                    }
                }
                html += `</div>`;
            }

            html += `</div>`; // End inner
            el.innerHTML = html;
            els.previewEmbedsContainer.appendChild(el);
        });
    }

    return {
        init,
        update
    };
})();
