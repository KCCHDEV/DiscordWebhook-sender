// State Management
const StateManager = (() => {
    const STORAGE_KEY = 'discord_webhook_data_v2';

    let state = {
        webhookUrl: '',
        content: '',
        username: '',
        avatarUrl: '',
        embeds: []
    };

    function createEmptyEmbed() {
        return {
            id: Date.now().toString(),
            color: '#5865F2',
            authorName: '', authorUrl: '', authorIcon: '',
            title: '', url: '', description: '',
            fields: [],
            image: '', thumbnail: '',
            footerText: '', footerIcon: '', timestamp: ''
        };
    }

    function getState() {
        return state;
    }

    function setState(newState) {
        state = { ...state, ...newState };
        save();
    }

    function updateEmbedState(id, prop, value) {
        const embed = state.embeds.find(e => e.id === id);
        if (embed) {
            embed[prop] = value;
            save();
        }
    }

    function addEmbed() {
        if (state.embeds.length >= 10) {
            return false;
        }
        state.embeds.push(createEmptyEmbed());
        save();
        return true;
    }

    function removeEmbed(id) {
        state.embeds = state.embeds.filter(e => e.id !== id);
        save();
    }

    function addField(embedId) {
        const embed = state.embeds.find(e => e.id === embedId);
        if (!embed) return false;
        
        if (embed.fields.length >= 25) {
            return false;
        }
        
        embed.fields.push({ name: '', value: '', inline: false });
        save();
        return true;
    }

    function removeField(embedId, fieldIndex) {
        const embed = state.embeds.find(e => e.id === embedId);
        if (embed) {
            embed.fields.splice(fieldIndex, 1);
            save();
        }
    }

    function updateFieldIndex(embedId, fieldIndex, data) {
        const embed = state.embeds.find(e => e.id === embedId);
        if (embed) {
            embed.fields[fieldIndex] = data;
            save();
        }
    }

    function save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function load() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                state = { ...state, ...parsed };
                
                if (!state.embeds) state.embeds = [];
                
                return state;
            } catch (e) {
                console.error("Load state error", e);
            }
        }
        
        // Default start with 1 embed
        if (state.embeds.length === 0) {
            state.embeds.push(createEmptyEmbed());
        }
        
        return state;
    }

    function reset() {
        state = {
            webhookUrl: '',
            content: '',
            username: '',
            avatarUrl: '',
            embeds: [createEmptyEmbed()]
        };
        save();
    }

    return {
        getState,
        setState,
        updateEmbedState,
        addEmbed,
        removeEmbed,
        addField,
        removeField,
        updateFieldIndex,
        save,
        load,
        reset,
        createEmptyEmbed
    };
})();
