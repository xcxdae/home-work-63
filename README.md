# Home Work 63 — Робота зі статичними файлами, Cookies та JWT на сервері Express

## 📌 Опис проєкту

Цей проєкт реалізує сервер на **Node.js** з використанням **Express.js**.  
У застосунку продемонстровано:

- налаштування **статичних файлів**
- підключення та відображення **favicon.ico**
- роботу з **PUG** та **EJS** шаблонами
- збереження налаштувань користувача через **Cookies**
- реалізацію **JWT авторизації**
- використання **middleware** для захисту маршрутів
- збереження JWT у **httpOnly cookies**

Проєкт створений як навчальний приклад для демонстрації основних можливостей Express.js.

---

# 🚀 Технології

У проєкті використано:

- **Node.js**
- **Express.js**
- **PUG**
- **EJS**
- **cookie-parser**
- **jsonwebtoken (JWT)**
- **bcryptjs**
- **dotenv**

---

# 📁 Структура проєкту

```bash
home-work-63/
│
├── app.js
├── package.json
├── package-lock.json
├── .env
├── README.md
│
├── controllers/
│   ├── authController.js
│   └── themeController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── routes/
│   ├── authRoutes.js
│   ├── pageRoutes.js
│   └── themeRoutes.js
│
├── views/
│   ├── pug/
│   │   ├── layout.pug
│   │   ├── home.pug
│   │   └── protected.pug
│   │
│   └── ejs/
│       ├── home.ejs
│       ├── login.ejs
│       └── register.ejs
│
└── public/
    ├── favicon.ico
    └── css/
        └── style.css
```
