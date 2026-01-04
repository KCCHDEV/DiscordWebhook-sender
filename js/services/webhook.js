// Webhook API Service
const WebhookService = (() => {
    async function send(webhookUrl, payload) {
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        return {
            ok: response.ok,
            status: response.status,
            text: await response.text()
        };
    }

    function buildPayload(state) {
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
                footer: (e.footerText) ? { 
                    text: e.footerText, 
                    icon_url: e.footerIcon || undefined 
                } : undefined,
                image: (e.image) ? { url: e.image } : undefined,
                thumbnail: (e.thumbnail) ? { url: e.thumbnail } : undefined,
                author: (e.authorName) ? { 
                    name: e.authorName, 
                    url: e.authorUrl || undefined, 
                    icon_url: e.authorIcon || undefined 
                } : undefined,
                fields: (e.fields.length > 0) ? e.fields.map(f => ({ 
                    name: f.name, 
                    value: f.value, 
                    inline: f.inline 
                })) : undefined
            };
            
            payload.embeds.push(embedObj);
        });

        return payload;
    }

    async function sendWebhook(sendBtn) {
        const state = StateManager.getState();
        
        if (!state.webhookUrl) {
            Swal.fire({
                icon: 'error',
                title: I18N.t('missingWebhookUrl'),
                text: I18N.t('missingWebhookUrlText'),
                background: '#2b2d31',
                color: '#f2f3f5',
                confirmButtonColor: '#5865F2'
            });
            return;
        }

        const payload = buildPayload(state);

        if (!payload.content && payload.embeds.length === 0) {
            Swal.fire({
                icon: 'warning',
                title: I18N.t('emptyMessage'),
                text: I18N.t('emptyMessageText'),
                background: '#2b2d31',
                color: '#f2f3f5',
                confirmButtonColor: '#5865F2'
            });
            return;
        }

        const originalText = sendBtn.innerHTML;
        sendBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${I18N.t('sending')}`;
        sendBtn.disabled = true;

        try {
            const result = await send(state.webhookUrl, payload);

            if (result.ok) {
                Swal.fire({
                    icon: 'success',
                    title: I18N.t('messageSent'),
                    text: I18N.t('messageSentText'),
                    background: '#2b2d31',
                    color: '#f2f3f5',
                    confirmButtonColor: '#23a559',
                    timer: 2000,
                    timerProgressBar: true
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: `${I18N.getCurrentLanguage() === 'en' ? 'Error' : 'ข้อผิดพลาด'} ${result.status}`,
                    text: result.text || I18N.t('errorText'),
                    background: '#2b2d31',
                    color: '#f2f3f5',
                    confirmButtonColor: '#fa4a4a'
                });
            }
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: I18N.t('networkError'),
                text: err.message || I18N.t('errorText'),
                background: '#2b2d31',
                color: '#f2f3f5',
                confirmButtonColor: '#fa4a4a'
            });
        } finally {
            sendBtn.innerHTML = originalText;
            sendBtn.disabled = false;
        }
    }

    return {
        send,
        buildPayload,
        sendWebhook
    };
})();
