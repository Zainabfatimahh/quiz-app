import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What is React?",
    options: ["Framework", "Library", "Language", "Database"],
    answer: 1,
  },
  {
    question: "Which hook is used for state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: 1,
  },
  {
    question: "JSX stands for?",
    options: ["Java XML", "JavaScript XML", "JSON XML", "None"],
    answer: 1,
  },
  {
    question: "Which company developed React?",
    options: ["Google", "Facebook", "Microsoft", "Amazon"],
    answer: 1,
  },
  {
    question: "Props are used to?",
    options: ["Store data", "Pass data", "Style UI", "Fetch API"],
    answer: 1,
  },
  {
    question: "Which method renders lists?",
    options: ["map()", "for()", "if()", "while()"],
    answer: 0,
  },
  {
    question: "State in React is?",
    options: ["Static", "Immutable", "Dynamic", "Global"],
    answer: 2,
  },
  {
    question: "Root component of React app?",
    options: ["index.js", "App.js", "main.js", "root.js"],
    answer: 1,
  },
  {
    question: "React uses which architecture?",
    options: ["MVC", "MVP", "Component-based", "Monolithic"],
    answer: 2,
  },
  {
    question: "Which hook runs side effects?",
    options: ["useState", "useEffect", "useRef", "useContext"],
    answer: 1,
  },
];

function App() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [submitted, setSubmitted] = useState(false); // ✅ FIX

  const submitAnswer = () => {
    setSubmitted(true);

    if (selected === questions[current].answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setSubmitted(false);
    setSelected(null);

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setShowResult(false);
    setSubmitted(false);
  };

  return (
    <div className="container">
      <div className="quiz-card">
        {showResult ? (
          <div className="result">
            <h2>Quiz Completed 🎉</h2>
            <p>
              Your Score: <strong>{score}</strong> / {questions.length}
            </p>
            <button className="btn" onClick={restartQuiz}>
              Restart Quiz
            </button>
          </div>
        ) : (
          <>
            <h3>
              Question {current + 1} of {questions.length}
            </h3>
            <p className="question">{questions[current].question}</p>

            {questions[current].options.map((opt, index) => {
              let className = "option";

              // ✅ ONLY correct answer turns green after submit
              if (submitted && index === questions[current].answer) {
                className += " correct";
              } else if (!submitted && selected === index) {
                className += " active";
              }

              return (
                <button
                  key={index}
                  className={className}
                  onClick={() => !submitted && setSelected(index)}
                >
                  {opt}
                </button>
              );
            })}

            {!submitted ? (
              <button
                className="btn"
                disabled={selected === null}
                onClick={submitAnswer}
              >
                Submit
              </button>
            ) : (
              <button className="btn" onClick={nextQuestion}>
                {current === questions.length - 1 ? "Finish" : "Next"}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
