# Youni AI Assistant | مساعد يوني الذكي

## 🌟 Overview | نظرة عامة

Youni is an AI-powered chat assistant that helps users with various tasks. Built with modern web technologies and a clean, responsive interface.

يوني هو مساعد محادثة مدعوم بالذكاء الاصطناعي يساعد المستخدمين في مختلف المهام. تم بناؤه باستخدام تقنيات الويب الحديثة وواجهة نظيفة وسريعة الاستجابة.

## 🚀 Technologies Used | التقنيات المستخدمة

- Node.js & Express.js
- OpenAI API
- HTML5, CSS3, JavaScript (ES6+)
- REST API Architecture
- Responsive Design

## 🔧 Installation | التثبيت

1. Clone the repository | نسخ المستودع
   ```bash
   git clone [repository-url]
   cd youni-ai-agent
   ```

2. Install dependencies | تثبيت المتطلبات
   ```bash
   npm install
   ```

3. Configure environment | إعداد البيئة
   ```bash
   cp .env.example .env
   # Edit .env with your OpenAI API key
   ```

4. Start the server | تشغيل الخادم
   ```bash
   # Development | للتطوير
   npm run dev

   # Production | للإنتاج
   npm start
   ```

## 📁 Project Structure | هيكل المشروع

```
youni-ai-agent/
├── src/
│   ├── config/        # Configuration files
│   ├── controllers/   # Request handlers
│   ├── middleware/    # Custom middleware
│   ├── routes/        # API routes
│   └── utils/         # Utility functions
├── public/           # Static files
│   ├── css/
│   ├── js/
│   └── index.html
├── .env             # Environment variables
├── server.js        # Application entry
└── package.json
```

## �� Features | المميزات

- Real-time AI chat | محادثة ذكية في الوقت الفعلي
- Responsive design | تصميم متجاوب
- Arabic language support | دعم اللغة العربية
- Clean, modern UI | واجهة مستخدم عصرية ونظيفة

## 📝 Notes | ملاحظات

- Requires Node.js 14 or higher
- OpenAI API key required for AI features
- Built with scalability in mind

يتطلب Node.js 14 أو أعلى
مطلوب مفتاح OpenAI API لميزات الذكاء الاصطناعي
تم البناء مع مراعاة قابلية التوسع

## 📄 License | الرخصة

ISC License
