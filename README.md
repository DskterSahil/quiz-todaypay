

````markdown
# 🎯 Quiz App - TodayPay Assessment

A fun and interactive **Quiz Application** built with **React** that fetches trivia questions from the [Open Trivia Database API](https://opentdb.com/).  
Users can answer one question at a time, review results at the end, and retry quizzes if fetching fails.

---

## ✨ Features

- 📡 Fetches quiz questions from **Open Trivia Database API**  
- 🔄 **Retry mechanism** if fetching fails or returns empty questions  
- 👉 Displays **one question at a time** with "Next / Finish" navigation  
- ✅ User **must select an option** before proceeding  
- 📊 At the end, shows **all questions, correct/incorrect answers, and score**  
- 🔁 **Play Again** option to restart the quiz  
- 🎨 Clean UI with centered questions and answer highlighting  

---

## 🛠️ Tech Stack

- [React](https://react.dev/) (with Context API for state management)  
- [Vite](https://vitejs.dev/) for fast development & build  
- [he](https://www.npmjs.com/package/he) package to decode HTML entities in API responses  

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/dsktersahil/react-quiz-app.git
cd react-quiz-app
````

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app in development mode

```bash
npm run dev
```

The app will start at [http://localhost:5173](http://localhost:5173) (default Vite port).

### 4. Build for production

```bash
npm run build
```

---

## 📂 Project Structure

```
react-quiz-app/
│── public/              # Static assets
│── src/
│   ├── components/
│   │   ├── Intro.jsx    # Intro screen
│   │   ├── Quiz.jsx     # Main quiz logic & UI
│   ├── App.jsx          # Root component with QuizContext
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
│
│── package.json
│── README.md
```

---

## ⚡ Key Implementation Details

* **Context API** (`QuizContext`) is used to share state between `Intro` and `Quiz` components.
* Quiz data is fetched inside `App.jsx` with retry logic:

```js
if (!data.results || data.results.length === 0) {
  throw new Error("No questions returned from API");
}
```

* If fetch fails, the app retries up to 3 times with a delay.
* Users cannot click "Next" until they choose an option.
* After finishing, all questions and answers are displayed for review.

---

## 📸 Screenshots (Optional)

*Add screenshots here after running the app.*

---

## 🔮 Future Improvements

* Add difficulty & category selection on Intro screen
* Add progress bar (`Question X of Y`)
* Save user scores to local storage
* Dark mode toggle 🌙

---

## 👨‍💻 Author

Developed with ❤️ using React.
Feel free to fork, improve, and submit PRs!

```

---

👉 Do you want me to also add a **GIF demo** section in the README (with a small screen recording of your quiz app in action)? It makes the repo look really cool.
```
