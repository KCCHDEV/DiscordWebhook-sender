<div align="center">

# 🚀 Discord Webhook Sender PRO

[![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red.svg)](https://github.com/golft)
[![Netlify Status](https://api.netlify.com/api/v1/badges/6959ceff87f16e95dc0590e7/deploy-status)](https://app.netlify.com/sites/dishooksend/deploys)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Discord](https://img.shields.io/badge/Discord-5865F2?style=flat&logo=discord&logoColor=white)](https://discord.com)
[![SweetAlert2](https://img.shields.io/badge/SweetAlert2-8A2BE2?style=flat)](https://sweetalert2.github.io/)

**A Professional Discord Webhook Sender with Rich Embed Support**

*เครื่องมือส่ง Discord Webhook แบบมืออาชีพพร้อม Rich Embed*

[🌐 English](#english) | [🇹🇭 ภาษาไทย](#thai) | [🚀 Deploy](#deploy)

---

</div>

## <a name="english"></a>🌍 English

### ✨ Features

- 🎨 **Rich Embed Builder** - Create beautiful Discord embeds with full customization
- 🖼️ **Image Support** - Add thumbnails and full-size images to your embeds
- 🎯 **Field Management** - Add unlimited inline and block fields (up to 25 per embed)
- 🎨 **Color Picker** - Quick color selection with preset Discord colors
- 👤 **Author Customization** - Override username and avatar for each message
- 💾 **Template System** - Save and reuse your favorite webhook configurations
- 🌐 **Multi-language** - Full support for English and Thai
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 👁️ **Live Preview** - Real-time Discord-style message preview
- ⚡ **Modern UI** - Glassmorphism design with smooth animations
- 🔔 **Smart Notifications** - Beautiful SweetAlert2 alerts and toasts
- 💫 **No Dependencies** - Pure vanilla JavaScript (except SweetAlert2 for alerts)

### 🎯 Key Highlights

✅ Up to **10 embeds** per message  
✅ Up to **25 fields** per embed  
✅ Custom **colors** with quick presets  
✅ **Timestamp** support with "Set to Now" button  
✅ **Footer** with icon support  
✅ **Author** section with avatar  
✅ **Template management** with local storage  
✅ **Dark theme** optimized for Discord users  
✅ **Mobile-first** responsive design  

### 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure and semantic markup |
| **CSS3** | Styling with glassmorphism effects |
| **JavaScript (ES6+)** | Logic and interactivity |
| **SweetAlert2** | Beautiful alerts and notifications |
| **Font Awesome 6** | Icons and visual elements |
| **LocalStorage API** | Data persistence |

### 📦 Project Structure

```
DiscordWebhook-sender/
├── index.html              # Main HTML file
├── style.css               # Styles with responsive design
├── js/
│   ├── app.js             # Main application entry point
│   ├── config/
│   │   └── i18n.js        # Internationalization (EN/TH)
│   ├── utils/
│   │   ├── state.js       # State management
│   │   └── ui.js          # UI utilities
│   ├── services/
│   │   └── webhook.js     # Discord webhook API
│   ├── components/
│   │   ├── embedEditor.js    # Embed form editor
│   │   ├── preview.js        # Live preview renderer
│   │   └── templateManager.js # Template CRUD
│   └── ...
├── LICENSE                 # MIT License
└── README.md              # This file
```

### 🚀 Getting Started

#### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- A Discord webhook URL

#### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/DiscordWebhook-sender.git
   cd DiscordWebhook-sender
   ```

2. **Open in browser**
   ```bash
   # Simply open index.html in your browser
   # Or use a local server:
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

3. **Get your Discord Webhook URL**
   - Go to your Discord server
   - Edit Channel → Integrations → Webhooks
   - Create a new webhook or copy existing URL
   - Paste it into the application

### <a name="deploy"></a>🚀 Deploy to Netlify

This project is ready to deploy on Netlify with zero configuration!

#### One-Click Deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/KCCHDEV/DiscordWebhook-sender)

#### Manual Deploy

1. **Fork this repository** to your GitHub account

2. **Connect to Netlify**
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Choose "Deploy with GitHub"
   - Select your forked repository

3. **Configure Build Settings**
   - Build command: *Leave empty* (no build needed)
   - Publish directory: `.` (root directory)
   - The `netlify.toml` file will handle the rest automatically

4. **Deploy!**
   - Click "Deploy site"
   - Your site will be live in seconds!

#### Configuration

The project includes a `netlify.toml` file with:
- ✅ Node.js 20 (LTS) configuration
- ✅ Automatic routing for SPA
- ✅ Security headers
- ✅ Cache optimization for static assets
- ✅ No build process required (pure static site)

#### Custom Domain (Optional)

After deployment, you can add a custom domain:
1. Go to Site settings → Domain management
2. Add your custom domain
3. Configure DNS settings as instructed

#### Usage

1. **Enter Webhook URL** - Paste your Discord webhook URL
2. **Compose Message** - Add message content (optional)
3. **Customize Bot** - Change username and avatar (optional)
4. **Add Embeds** - Click "Add Embed" to create rich embeds
5. **Fill Embed Details**:
   - Choose a color
   - Add author, title, description
   - Add fields (inline or block)
   - Add images (thumbnail and main image)
   - Add footer with timestamp
6. **Preview** - Check the live preview on the right
7. **Send** - Click "Send Webhook" button
8. **Save Template** - Save your configuration for later use

### 🎨 Features in Detail

#### 📝 Message Content
- Plain text messages (up to 2000 characters)
- Username override
- Avatar URL override

#### 🎴 Embed Customization
- **Color**: Hex color picker with quick Discord presets
- **Author**: Name, URL, and icon
- **Title**: With optional URL link
- **Description**: Rich text content
- **Fields**: Name/value pairs with inline option
- **Images**: Thumbnail (top-right) and main image (bottom)
- **Footer**: Text and icon with timestamp

#### 💾 Template Management
- Save current configuration as template
- Load saved templates instantly
- Delete unwanted templates
- All stored in browser's local storage

#### 🌐 Language Support
- Toggle between English and Thai
- All UI elements translated
- SweetAlert messages localized
- Persistent language preference

### 📱 Responsive Design

The application is fully responsive and works seamlessly on:

- 🖥️ **Desktop** (1024px+) - Full two-column layout
- 📱 **Tablet** (768px-1024px) - Optimized spacing
- 📱 **Mobile** (< 768px) - Single column, preview on top
- 🔄 **Landscape Mode** - Special layout for mobile landscape

### 🎯 Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome/Edge (Chromium) | ✅ Latest |
| Firefox | ✅ Latest |
| Safari | ✅ Latest |
| Opera | ✅ Latest |

### 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### 🙏 Acknowledgments

- [Discord](https://discord.com) for the webhook API
- [SweetAlert2](https://sweetalert2.github.io/) for beautiful alerts
- [Font Awesome](https://fontawesome.com/) for amazing icons
- [Inter Font](https://fonts.google.com/specimen/Inter) by Google Fonts

### 📧 Contact

Made with ❤️ by [NAYGOLF OF nagami TEAM]

---

## <a name="thai"></a>🇹🇭 ภาษาไทย

### ✨ ฟีเจอร์

- 🎨 **ตัวสร้าง Rich Embed** - สร้าง Discord embeds ที่สวยงามพร้อมปรับแต่งได้เต็มรูปแบบ
- 🖼️ **รองรับรูปภาพ** - เพิ่มรูปย่อและรูปขนาดเต็มใน embeds
- 🎯 **จัดการฟิลด์** - เพิ่มฟิลด์ได้ไม่จำกัด แบบแนวนอนและบล็อก (สูงสุด 25 ต่อ embed)
- 🎨 **เลือกสี** - เลือกสีด่วนด้วยสีที่มีใน Discord
- 👤 **ปรับแต่งผู้เขียน** - เปลี่ยนชื่อและรูปโปรไฟล์สำหรับแต่ละข้อความ
- 💾 **ระบบเทมเพลต** - บันทึกและใช้การตั้งค่า webhook ซ้ำ
- 🌐 **หลายภาษา** - รองรับภาษาอังกฤษและไทยเต็มรูปแบบ
- 📱 **Responsive Design** - ใช้งานได้ดีบนเดสก์ท็อป แท็บเล็ต และมือถือ
- 👁️ **ดูตัวอย่างสด** - ดูข้อความแบบ Discord แบบเรียลไทม์
- ⚡ **UI ทันสมัย** - ออกแบบแบบ Glassmorphism พร้อมแอนิเมชันนุ่มนวล
- 🔔 **การแจ้งเตือนอัจฉริยะ** - แจ้งเตือนและ toasts ด้วย SweetAlert2 ที่สวยงาม
- 💫 **ไม่ต้องพึ่งพา Library** - JavaScript แบบ vanilla ล้วนๆ (ยกเว้น SweetAlert2)

### 🎯 จุดเด่นหลัก

✅ สูงสุด **10 embeds** ต่อข้อความ  
✅ สูงสุด **25 ฟิลด์** ต่อ embed  
✅ **สี**แบบกำหนดเองพร้อมพรีเซ็ตด่วน  
✅ รองรับ **Timestamp** พร้อมปุ่ม "ตั้งเป็นเวลาปัจจุบัน"  
✅ **Footer** พร้อมรองรับไอคอน  
✅ ส่วน **Author** พร้อมรูปโปรไฟล์  
✅ **จัดการเทมเพลต** ด้วย local storage  
✅ **ธีมมืด** ปรับให้เหมาะกับผู้ใช้ Discord  
✅ ออกแบบ **Mobile-first** แบบ responsive  

### 🛠️ เทคโนโลยีที่ใช้

| เทคโนโลยี | วัตถุประสงค์ |
|-----------|--------------|
| **HTML5** | โครงสร้างและ semantic markup |
| **CSS3** | จัดสไตล์ด้วยเอฟเฟกต์ glassmorphism |
| **JavaScript (ES6+)** | ตรรกะและการโต้ตอบ |
| **SweetAlert2** | แจ้งเตือนและการแจ้งเตือนที่สวยงาม |
| **Font Awesome 6** | ไอคอนและองค์ประกอบภาพ |
| **LocalStorage API** | เก็บข้อมูลถาวร |

### 📦 โครงสร้างโปรเจค

```
DiscordWebhook-sender/
├── index.html              # ไฟล์ HTML หลัก
├── style.css               # สไตล์พร้อม responsive design
├── js/
│   ├── app.js             # จุดเริ่มต้นของแอปพลิเคชัน
│   ├── config/
│   │   └── i18n.js        # ระบบแปลภาษา (EN/TH)
│   ├── utils/
│   │   ├── state.js       # จัดการ state
│   │   └── ui.js          # ยูทิลิตี้ UI
│   ├── services/
│   │   └── webhook.js     # Discord webhook API
│   ├── components/
│   │   ├── embedEditor.js    # แก้ไขฟอร์ม embed
│   │   ├── preview.js        # แสดงตัวอย่างสด
│   │   └── templateManager.js # จัดการเทมเพลต
│   └── ...
├── LICENSE                 # ใบอนุญาต MIT
└── README.md              # ไฟล์นี้
```

### 🚀 เริ่มต้นใช้งาน

#### ข้อกำหนดเบื้องต้น

- เว็บเบราว์เซอร์สมัยใหม่ (Chrome, Firefox, Edge, Safari)
- URL ของ Discord webhook

#### การติดตั้ง

1. **โคลนโปรเจค**
   ```bash
   git clone https://github.com/yourusername/DiscordWebhook-sender.git
   cd DiscordWebhook-sender
   ```

2. **เปิดในเบราว์เซอร์**
   ```bash
   # เพียงเปิดไฟล์ index.html ในเบราว์เซอร์
   # หรือใช้ local server:
   python -m http.server 8000
   # จากนั้นไปที่ http://localhost:8000
   ```

3. **รับ Discord Webhook URL**
   - ไปที่เซิร์ฟเวอร์ Discord ของคุณ
   - แก้ไขช่อง → Integrations → Webhooks
   - สร้าง webhook ใหม่หรือคัดลอก URL ที่มีอยู่
   - วางลงในแอปพลิเคชัน

### 🚀 Deploy บน Netlify

โปรเจคนี้พร้อม deploy บน Netlify โดยไม่ต้องตั้งค่าอะไรเลย!

#### Deploy แบบคลิกเดียว

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/KCCHDEV/DiscordWebhook-sender)

#### Deploy แบบ Manual

1. **Fork repository นี้** ไปยัง GitHub account ของคุณ

2. **เชื่อมต่อกับ Netlify**
   - ไปที่ [Netlify](https://app.netlify.com/)
   - คลิก "Add new site" → "Import an existing project"
   - เลือก "Deploy with GitHub"
   - เลือก repository ที่ fork ไว้

3. **ตั้งค่า Build Settings**
   - Build command: *เว้นว่าง* (ไม่ต้อง build)
   - Publish directory: `.` (โฟลเดอร์ root)
   - ไฟล์ `netlify.toml` จะจัดการส่วนที่เหลือโดยอัตโนมัติ

4. **Deploy!**
   - คลิก "Deploy site"
   - เว็บไซต์จะทำงานภายในไม่กี่วินาที!

#### การตั้งค่า

โปรเจคมีไฟล์ `netlify.toml` ที่รวม:
- ✅ การตั้งค่า Node.js 20 (LTS)
- ✅ Routing อัตโนมัติสำหรับ SPA
- ✅ Security headers
- ✅ Cache optimization สำหรับ static assets
- ✅ ไม่ต้องมีขั้นตอน build (เว็บไซต์แบบ static)

#### Custom Domain (ไม่บังคับ)

หลัง deploy คุณสามารถเพิ่ม custom domain:
1. ไปที่ Site settings → Domain management
2. เพิ่ม custom domain ของคุณ
3. ตั้งค่า DNS ตามคำแนะนำ

#### วิธีใช้งาน

1. **ใส่ Webhook URL** - วาง Discord webhook URL ของคุณ
2. **เขียนข้อความ** - เพิ่มเนื้อหาข้อความ (ไม่บังคับ)
3. **ปรับแต่งบอท** - เปลี่ยนชื่อผู้ใช้และรูปโปรไฟล์ (ไม่บังคับ)
4. **เพิ่ม Embeds** - คลิก "เพิ่ม Embed" เพื่อสร้าง rich embeds
5. **กรอกรายละเอียด Embed**:
   - เลือกสี
   - เพิ่มผู้เขียน, หัวข้อ, คำอธิบาย
   - เพิ่มฟิลด์ (แนวนอนหรือบล็อก)
   - เพิ่มรูปภาพ (รูปย่อและรูปหลัก)
   - เพิ่มส่วนท้ายพร้อม timestamp
6. **ดูตัวอย่าง** - ดูตัวอย่างสดทางด้านขวา
7. **ส่ง** - คลิกปุ่ม "ส่งข้อความ"
8. **บันทึกเทมเพลต** - บันทึกการตั้งค่าของคุณเพื่อใช้ภายหลัง

### 🎨 รายละเอียดฟีเจอร์

#### 📝 เนื้อหาข้อความ
- ข้อความธรรมดา (สูงสุด 2000 ตัวอักษร)
- เปลี่ยนชื่อผู้ใช้
- เปลี่ยน URL รูปโปรไฟล์

#### 🎴 ปรับแต่ง Embed
- **สี**: เลือกสีแบบ Hex พร้อมพรีเซ็ต Discord
- **ผู้เขียน**: ชื่อ, URL และไอคอน
- **หัวข้อ**: พร้อม URL ลิงก์ (ไม่บังคับ)
- **คำอธิบาย**: เนื้อหาข้อความ
- **ฟิลด์**: คู่ชื่อ/ค่าพร้อมตัวเลือกแนวนอน
- **รูปภาพ**: รูปย่อ (บนขวา) และรูปหลัก (ด้านล่าง)
- **ส่วนท้าย**: ข้อความและไอคอนพร้อม timestamp

#### 💾 จัดการเทมเพลต
- บันทึกการตั้งค่าปัจจุบันเป็นเทมเพลต
- โหลดเทมเพลตที่บันทึกไว้ทันที
- ลบเทมเพลตที่ไม่ต้องการ
- เก็บทั้งหมดใน local storage ของเบราว์เซอร์

#### 🌐 รองรับภาษา
- สลับระหว่างภาษาอังกฤษและไทย
- แปลองค์ประกอบ UI ทั้งหมด
- ข้อความ SweetAlert แปลเป็นภาษาท้องถิ่น
- การตั้งค่าภาษาถาวร

### 📱 Responsive Design

แอปพลิเคชันรองรับการแสดงผลแบบ responsive อย่างสมบูรณ์บน:

- 🖥️ **Desktop** (1024px+) - เลย์เอาต์สองคอลัมน์เต็มรูปแบบ
- 📱 **Tablet** (768px-1024px) - ระยะห่างที่ปรับให้เหมาะสม
- 📱 **Mobile** (< 768px) - คอลัมน์เดียว ตัวอย่างด้านบน
- 🔄 **โหมดแนวนอน** - เลย์เอาต์พิเศษสำหรับมือถือแนวนอน

### 🎯 รองรับเบราว์เซอร์

| เบราว์เซอร์ | รองรับ |
|-------------|--------|
| Chrome/Edge (Chromium) | ✅ เวอร์ชันล่าสุด |
| Firefox | ✅ เวอร์ชันล่าสุด |
| Safari | ✅ เวอร์ชันล่าสุด |
| Opera | ✅ เวอร์ชันล่าสุด |

### 🤝 การมีส่วนร่วม

ยินดีรับการมีส่วนร่วม! สามารถ:

1. Fork repository
2. สร้าง feature branch (`git checkout -b feature/ฟีเจอร์ใหม่`)
3. Commit การเปลี่ยนแปลง (`git commit -m 'เพิ่มฟีเจอร์ใหม่'`)
4. Push ไปยัง branch (`git push origin feature/ฟีเจอร์ใหม่`)
5. เปิด Pull Request

### 📄 ใบอนุญาต

โปรเจคนี้ได้รับอนุญาตภายใต้ MIT License - ดูไฟล์ [LICENSE](LICENSE) สำหรับรายละเอียด

### 🙏 กิตติกรรมประกาศ

- [Discord](https://discord.com) สำหรับ webhook API
- [SweetAlert2](https://sweetalert2.github.io/) สำหรับการแจ้งเตือนที่สวยงาม
- [Font Awesome](https://fontawesome.com/) สำหรับไอคอนที่ยอดเยี่ยม
- [Inter Font](https://fonts.google.com/specimen/Inter) โดย Google Fonts

### 📧 ติดต่อ

สร้างด้วย ❤️ โดย [NAYGOLF OF nagami TEAM]

---

<div align="center">

### ⭐ ถ้าชอบโปรเจคนี้ อย่าลืมกด Star นะครับ! | If you like this project, don't forget to give it a Star!

**Made with ❤️ and ☕**

</div>
