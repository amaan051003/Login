# 🔐 Authentication UI

A modern and responsive **Login & Sign Up authentication interface** built with React and Tailwind CSS. The project focuses on a clean user experience with animated transitions, theme support, and an interactive sliding ribbon between the Login and Sign Up views.

---

## 📸 Screenshots

### Login

![Login Page](./Screenshot/Screenshot%202026-08-10%20170408.png)

### Sign Up

![Login Page](./Screenshot/Screenshot%202026-08-10%20170408.png)

### Dark / Light Theme

![Login Page](./Screenshot/Screenshot%202026-08-10%20170408.png)
![Login Page](./Screenshot/Screenshot%202026-08-10%20170408.png)

You can add your screenshots to the project like:

```text
project-root/
├── screenshots/
│   ├── login.png
│   ├── signup.png
│   └── theme.png
└── ...
```

---

## ✨ Features

- 🔐 Login interface
- 📝 Sign Up interface
- 🎨 Dark and Light theme support
- 🎭 Animated Login/Sign Up ribbon
- ⚡ Smooth UI transitions
- 📱 Responsive layout
- 🧩 Reusable React components
- 🎯 Form state management
- 🔄 Login/Sign Up view switching
- ⏳ Loading state for authentication
- ❌ Login error handling
- 🌈 Animated gradient background
- ✨ Grain/noise background texture
- 🎨 Custom Tailwind theme colors
- 🔑 Authentication logic through custom React hooks

---

## 🛠️ Tech Stack

### Frontend

- **React**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**
- **React Icons**

### Development

- **Vite**
- **JavaScript / JSX**
- **Git & GitHub**

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── button/
│   │   └── button.jsx
│   │
│   ├── hero/
│   │   └── hero.jsx
│   │
│   ├── login/
│   │   └── login.jsx
│   │
│   ├── ribon/
│   │   └── ribon.jsx
│   │
│   └── sign/
│       └── signin.jsx
│
├── context/
│   └── changetheme.jsx
│
├── hooks/
│   ├── useLogin.js
│   └── useSignin.js
│
├── App.jsx
└── main.jsx
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the project

```bash
cd <project-folder>
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local development URL provided by Vite.

---

## 🎨 Design

The project uses a layered visual structure:

```text
App
│
├── Animated Background
│   ├── Gradient Blobs
│   ├── Theme Colors
│   └── Grain Overlay
│
└── Hero
    │
    ├── Login
    │
    ├── Sign Up
    │
    └── Animated Ribbon
```

The Login and Sign Up forms remain in their respective positions while the ribbon smoothly moves between the two sides.

---

## 🔄 Authentication Flow

The current authentication logic is implemented using custom React hooks.

```text
User
 │
 ├── Login
 │     │
 │     └── useLogin()
 │
 └── Sign Up
       │
       └── useSignin()
```

The authentication layer is currently designed for frontend development and can later be connected to a backend API and database.

---

## 🌗 Theme System

The project uses a shared `ChangeThemeContext` to manage the application's theme.

The theme affects:

- Page background
- Animated background gradients
- Authentication card
- Text colors
- Input colors
- Buttons
- Icons
- Other UI elements

---

## 🎞️ Animations

The interface uses animations for:

- Login/Sign Up transitions
- Ribbon movement
- Theme text changes
- Background gradient movement
- Button interactions
- Hover and active states

Framer Motion is currently used for selected UI transitions, while CSS/Tailwind handles other animations.

---

## 🖼️ Favicon Attribution

The favicon image used in this project is attributed to **Dewi Sari**.

**Author:** [Dewi Sari](https://www.flaticon.com/authors/dewi-sari)

The favicon was obtained from **Flaticon**.

Please refer to the original asset's Flaticon license/attribution requirements when distributing or publishing this project.

---

## 📌 Future Improvements

- [ ] Connect authentication to a backend API
- [ ] Add Express.js backend
- [ ] Add database integration
- [ ] Add password hashing
- [ ] Add JWT/session authentication
- [ ] Add Google authentication
- [ ] Add Forgot Password functionality
- [ ] Add form validation
- [ ] Add protected routes
- [ ] Add user dashboard
- [ ] Add persistent authentication
- [ ] Add automated tests

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

If you would like to contribute:

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Commit your changes
5. Push the branch
6. Open a Pull Request

---

## 📄 License

This project is intended for learning and development purposes.

If you plan to use or distribute the project commercially, review the licenses of all third-party libraries and assets used in the project.

---

## ⭐ Acknowledgements

- React
- Tailwind CSS
- Framer Motion
- Lucide React
- React Icons
- Flaticon
- **Dewi Sari** — favicon artwork attribution

---

**Built with ❤️ using React and Tailwind CSS.**
