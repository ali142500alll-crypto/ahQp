const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

// 8493241557:AAFBQguApF0BdKOKC0z7l7XqE79TnNgvDjE @BotFather
const bot = new TelegramBot('7543403052', { polling: true });

console.log('🔒 بوت التحليل الأمني التعليمي يعمل...');

// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
// 🤖 أوامر البوت
// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
bot.onText(/\/start/, (msg) => {
    const welcomeMsg = `🛡️ *مرحباً ${msg.chat.first_name}!*

*بوت التحليل الأمني التعليمي*

🔍 *ماذا يمكنني فعلة:*
• 📍 تحليل عنوان IP عام
• 🌐 معلومات الموقع التقريبية
• 🔒 فحص الثغرات الأمنية الشائعة
• 📚 نصائح أمنية لحمايتك

⚡ *أوامر سريعة:*
/moray - تحليل IP
/security - نصائح أمنية
/tools - أدوات حماية
/learn - مصادر تعليمية

⚠️ *ملاحظة:* هذا البوت للأغراض التعليمية فقط`;
    
    bot.sendMessage(msg.chat.id, welcomeMsg, { parse_mode: 'Markdown' });
});

// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
// 🔍 تحليل IP
// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
bot.onText(/\/moray/, (msg) => {
    const helpText = `🔍 *كيفية تحليل IP:*

1. *لتحليل IP جهازك:* أرسل 'myip'
2. *لتحليل IP معين:* أرسل 'moray 8.8.8.8'
3. *لتحليل موقع ويب:* أرسل 'domain example.com'

📝 *مثال:*
\`moray 1.1.1.1\`
\`domain google.com\`
\`myip\`

🌐 *سيتم عرض معلومات عامة فقط*`;
    
    bot.sendMessage(msg.chat.id, helpText, { parse_mode: 'Markdown' });
});

// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
// 📍 معالجة طلبات التحليل
// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
bot.on('message', async (msg) => {
    const text = msg.text.toLowerCase();
    
    if (text === 'myip') {
        await morayUserIP(msg);
    }
    else if (text.startsWith('moray ')) {
        const ip = text.replace('moray ', '').trim();
        await moraySpecificIP(msg, ip);
    }
    else if (text.startsWith('domain ')) {
        const domain = text.replace('domain ', '').trim();
        await morayDomain(msg, domain);
    }
});

// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
// 🌐 تحليل IP المستخدم
// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
async function morayUserIP(msg) {
    try {
        const waitMsg = await bot.sendMessage(msg.chat.id, '🔍 جاري اكتشاف IP الخاص بك...');
        
        // استخدام خدمة قانونية لاكتشاف IP
        const response = await axios.get('http://ip-api.com/json/');
        const ipData = response.data;
        
        let analysis = `📊 *تحليل IP جهازك:*\n\n`;
        analysis += `📍 *IP Address:* \`${ipData.query}\`\n`;
        analysis += `🏙️ *المدينة:* ${ipData.city || 'غير معروف'}\n`;
        analysis += `🌍 *الدولة:* ${ipData.country || 'غير معروف'}\n`;
        analysis += `🏢 *المزود:* ${ipData.isp || 'غير معروف'}\n\n`;
        
        analysis += `🛡️ *نصائح أمنية لIPك:*\n`;
        analysis += `• استخدم VPN للخصوصية\n`;
        analysis += `• تجنب الشبكات العامة\n`;
        analysis += `• حافظ على تحديث النظام\n`;
        analysis += `• استخدم جدار حماية\n\n`;
        
        analysis += `📚 *تعليمي:* هذا تحليل أساسي للأغراض التعليمية`;
        
        await bot.editMessageText(analysis, {
            chat_id: msg.chat.id,
            message_id: waitMsg.message_id,
            parse_mode: 'Markdown'
        });
        
    } catch (error) {
        bot.sendMessage(msg.chat.id, '❌ تعذر تحليل IP الخاص بك');
    }
}

// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
// 🔎 تحليل IP محدد
// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
async function moraySpecificIP(msg, ip) {
    // تحقق من صحة IP
    if (!isValidIP(ip)) {
        return bot.sendMessage(msg.chat.id, '❌ عنوان IP غير صحيح');
    }
    
    try {
        const waitMsg = await bot.sendMessage(msg.chat.id, `🔍 جاري تحليل ${ip}...`);
        
        // استخدام API قانوني
        const response = await axios.get(`http://ip-api.com/json/${ip}`);
        const ipData = response.data;
        
        if (ipData.status === 'fail') {
            return bot.editMessageText('❌ تعذر تحليل هذا العنوان', {
                chat_id: msg.chat.id,
                message_id: waitMsg.message_id
            });
        }
        
        let analysis = `📊 *تحليل IP:* \`${ip}\`\n\n`;
        analysis += `📍 *الموقع:* ${ipData.city}, ${ipData.country}\n`;
        analysis += `📡 *المزود:* ${ipData.isp}\n`;
        analysis += `🕒 *المنطقة الزمنية:* ${ipData.timezone}\n`;
        analysis += `🗺️ *الإحداثيات:* ${ipData.lat}, ${ipData.lon}\n\n`;
        
        analysis += `🔒 *تحليل أمني تعليمي:*\n`;
        analysis += getSecurityAnalysis(ipData);
        
        analysis += `\n📖 *تعليمي:* هذا تحليل للمعلومات العامة المتاحة`;
        
        await bot.editMessageText(analysis, {
            chat_id: msg.chat.id,
            message_id: waitMsg.message_id,
            parse_mode: 'Markdown'
        });
        
    } catch (error) {
        bot.sendMessage(msg.chat.id, '❌ تعذر تحليل هذا العنوان');
    }
}

// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
// 🌐 تحليل النطاق
// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
async function morayDomain(msg, domain) {
    try {
        const waitMsg = await bot.sendMessage(msg.chat.id, `🔍 جاري تحليل ${domain}...`);
        
        // تحليل DNS أساسي
        const dnsResponse = await axios.get(`https://dns.google/resolve?name=${domain}`);
        const dnsData = dnsResponse.data;
        
        let analysis = `🌐 *تحليل النطاق:* \`${domain}\`\n\n`;
        
        if (dnsData.Answer) {
            analysis += `📡 *سجلات DNS:*\n`;
            dnsData.Answer.forEach(record => {
                analysis += `• ${record.type}: ${record.data}\n`;
            });
        }
        
        analysis += `\n🔍 *نصائح أمنية للمواقع:*\n`;
        analysis += `• تأكد من استخدام HTTPS\n`;
        analysis += `• تحقق من شهادات SSL\n`;
        analysis += `• استخدم كلمات مرور قوية\n`;
        analysis += `• احذر من المواقع المقلدة\n`;
        
        await bot.editMessageText(analysis, {
            chat_id: msg.chat.id,
            message_id: waitMsg.message_id,
            parse_mode: 'Markdown'
        });
        
    } catch (error) {
        bot.sendMessage(msg.chat.id, '❌ تعذر تحليل هذا النطاق');
    }
}

// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
// 🛡️ نصائح أمنية
// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
bot.onText(/\/security/, (msg) => {
    const securityTips = `🛡️ *نصائح أمنية أساسية:*\n\n
🔐 *كلمات المرور:*
• استخدم كلمات مرور قوية وفريدة
• استعمل مدير كلمات مرور
• غير كلمات المرور بانتظام

🌐 *تصفح آمن:*
• تأكد من وجود 🔒 HTTPS
• تجنب النقر على روابط مشبوهة
• استخدم VPN في الشبكات العامة

📱 *حماية الأجهزة:*
• حافظ على تحديث النظام
• استخدم برنامج مكافحة فيروسات
• فعل المصادقة الثنائية

🛡️ *وعي عام:*
• لا تشارك معلومات شخصية
• احذر من التصيد الاحتيالي
• نسخ احتياطي للبيانات المهمة

📚 *تعلم أكثر:*
• دروس أمن المعلومات
• اختبار الاختراق الأخلاقي
• مؤتمرات الأمن السيبراني`;

    bot.sendMessage(msg.chat.id, securityTips, { parse_mode: 'Markdown' });
});

// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
// 🔧 أدوات حماية
// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
bot.onText(/\/tools/, (msg) => {
    const toolsList = `🔧 *أدوات حماية مجانية:*\n\n
🛡️ *مكافحة الفيروسات:*
• Windows Defender (مدمج في ويندوز)
• Avast Free Antivirus
• AVG AntiVirus FREE

🔐 *مدير كلمات المرور:*
• Bitwarden (مجاني ومفتوح المصدر)
• KeePass (محلي)

🌐 *VPN مجاني:*
• ProtonVPN (نسخة مجانية)
• Windscribe (10GB مجاناً)

🔍 *أدوات فحص:*
• VirusTotal (فحص الملفات)
• Have I Been Pwned (فحص الاختراقات)
• SSL Labs (فحص أمان المواقع)

📚 *أدوات تعليمية:*
• TryHackMe (تعلم أمني)
• Hack The Box (تدريب أخلاقي)
• OverTheWire (ألعاب أمنية)`;

    bot.sendMessage(msg.chat.id, toolsList, { parse_mode: 'Markdown' });
});

// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
// 📚 مصادر تعليمية
// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
bot.onText(/\/learn/, (msg) => {
    const learningResources = `📚 *مصادر تعلم أمن المعلومات:*\n\n
🌐 *منصات عربية:*
• أكاديمية حسوب (دورات أمنية)
• منصة إدراك (أمن سيبراني)
• CyberTalents (مسابقات أمنية)

🔬 *منصات عالمية:*
• TryHackMe (مبتدئ - متقدم)
• Hack The Box (متقدم)
• Cybrary (دورات مجانية)

📖 *قنوات يوتيوب:*
• Network Chuck (شبكات وأمن)
• John Hammond (أمن معلومات)
• LiveOverflow (هكر أخلاقي)

📰 *مواقع أخبار:*
• The Hacker News
• Krebs on Security
• SecurityWeek

🎯 *نصيحة:* ابدأ بالأساسيات ثم تخصص`;

    bot.sendMessage(msg.chat.id, learningResources, { parse_mode: 'Markdown' });
});

// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
// 🛠️ دوال مساعدة
// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
function isValidIP(ip) {
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(ip)) return false;
    
    const parts = ip.split('.');
    return parts.every(part => {
        const num = parseInt(part, 10);
        return num >= 0 && num <= 255;
    });
}

function getSecurityAnalysis(ipData) {
    let analysis = '';
    
    // تحليل تعليمي based on ISP
    if (ipData.isp && ipData.isp.includes('Cloudflare')) {
        analysis += '• ⚡ يستخدم Cloudflare (حماية جيدة)\n';
    }
    
    if (ipData.country === 'United States') {
        analysis += '• 🇺🇸 خوادم في أمريكا (قوانين حماية بيانات)\n';
    }
    
    analysis += '• 🔒 استخدم HTTPS دائماً\n';
    analysis += '• 🛡️ فعل جدار الحماية\n';
    analysis += '• 📡 تجنب الشبكات العامة\n';
    
    return analysis;
}

// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
// 🚀 تشغيل البوت
// ━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━#moموراra#━━━━━━━━━━━━━━
console.log('🛡️ بوت التحليل الأمني التعليمي يعمل...');
console.log('📚 تم التصميم للأغراض التعليمية فقط');
console.log('🔒 100% أخلاقي وقانوني');