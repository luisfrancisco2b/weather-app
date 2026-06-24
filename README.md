# 🌤️ Weather App

A modern, responsive, and elegant web application for real-time weather inquiries, integrated with the global OpenWeatherMap API.

---

## 📸 Preview

<p align="center">
  <img src="./img/desktop-preview.png" alt="Desktop Preview" width="65%">
  <img src="./img/mobile-preview.png" alt="Mobile Preview" width="28%" style="margin-left: 2%;">
</p>

## 🚀 Technologies Used

- **HTML5:** Semantic structuring of the user interface.
- **CSS3:** Modern styling utilizing global variables (`:root`), structural Flexbox, Glassmorphism effects with `backdrop-filter`, and fluid transitions based on `@keyframes`.
- **JavaScript (ES6+):** Asynchronous DOM manipulation implementing industry best practices:
  - REST API consumption via the `fetch` method.
  - Asynchronous flow control using `async/await`.
  - Robust exception handling via `try/catch` blocks.
  - Dynamic UI state management (`classList.add` / `classList.remove`).

---

## 🧠 Core Learnings & Implementation Concepts

The main objective of this project was to master the integration of front-end applications with external services and APIs. Key architectural concepts mastered include:

1. **Modern Sticky Footer Layout:** Using advanced Flexbox alignments (`margin: auto 0`) on layout containers to keep the card centered vertically and the footer attached to the bottom edge without breaking semantic document flows or relying on obsolete fixed positionings.

2. **HTTP Response Validation:** Creating custom exception triggers using `throw new Error()` inside the asynchronous flow to catch non-success statuses (like `404 - City Not Found`), preventing app crashes and delivering clean user feedback.

3. **Mirrored DOM State Management:** Implementing mirrored logic pairing within CSS selectors to seamlessly toggle interface components instantly via helper utility classes and the `!important` rule.

---

## 🛠️ How to Run the Project

### 1. Clone this repository:

```bash
git clone https://github.com/luisfrancisco2b/weather-app
```

### 2. Navigate to the project folder

```bash
cd weather-app
```

### 3. 🚀 Running the Project

Since this is a front-end application, you can run it directly.

Open Open the `index.html` file in your browser, or run it using an extension like **Live Server** in VS Code:

http://127.0.0.1:5500/index.html

## 👨‍💻 Author

Luis Francisco
