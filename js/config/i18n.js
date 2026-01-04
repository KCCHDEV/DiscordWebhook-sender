// Internationalization Configuration
const I18N = (() => {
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

    function getCurrentLanguage() {
        return currentLanguage;
    }

    function setLanguage(lang) {
        currentLanguage = lang;
        localStorage.setItem(LANGUAGE_KEY, lang);
    }

    function toggleLanguage() {
        currentLanguage = currentLanguage === 'en' ? 'th' : 'en';
        setLanguage(currentLanguage);
        return currentLanguage;
    }

    function updateUI() {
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
        const langText = document.getElementById('lang-text');
        if (langText) {
            langText.textContent = currentLanguage === 'en' ? 'TH' : 'EN';
        }
        
        // Update mobile button texts
        const buttons = document.querySelectorAll('.header-actions .btn');
        if (buttons.length >= 4) {
            buttons[0].setAttribute('data-lang-text', currentLanguage === 'en' ? 'TH' : 'EN');
            buttons[1].setAttribute('data-i18n-mobile', t('templates'));
            buttons[2].setAttribute('data-i18n-mobile', t('reset'));
            buttons[3].setAttribute('data-i18n-mobile', t('send'));
        }
    }

    return {
        t,
        getCurrentLanguage,
        setLanguage,
        toggleLanguage,
        updateUI
    };
})();
