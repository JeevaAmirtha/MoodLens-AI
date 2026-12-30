
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // Single sentence states
  const [sentence, setSentence] = useState("");
  const [mood, setMood] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  // Analysis mode
  const [analysisMode, setAnalysisMode] = useState("single");

  // Multiple sentence states
  const [multipleText, setMultipleText] = useState("");
  const [multipleResults, setMultipleResults] = useState([]);
  const [multipleLoading, setMultipleLoading] = useState(false);
  const [multipleError, setMultipleError] = useState("");

  // Analysis history
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moodHistory")) || [];
    } catch {
      return [];
    }
  });

  // Save history in localStorage
  useEffect(() => {
    localStorage.setItem("moodHistory", JSON.stringify(history));
  }, [history]);

  // Add analysis to history
  const saveToHistory = (text, detectedMood) => {
    const newEntry = {
      id: Date.now() + Math.random(),
      sentence: text,
      mood: detectedMood,
    };

    setHistory((prev) => [newEntry, ...prev]);
  };

  // Single sentence analysis
  const analyzeMood = async () => {
    if (!sentence.trim()) {
      setError("Please enter a sentence first.");
      setMood("");
      return;
    }

    setLoading(true);
    setError("");
    setMood("");
    setCopied(false);

    try {
      const response = await fetch(
        "http://localhost:8080/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: sentence.trim(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to analyze sentence.");
      }

      const data = await response.json();

      setMood(data.mood);
      saveToHistory(sentence.trim(), data.mood);
    } catch (err) {
      setError(
        "Unable to connect to the backend. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Multiple sentence analysis
  const analyzeMultipleSentences = async () => {
    if (!multipleText.trim()) {
      setMultipleError("Please enter a paragraph first.");
      setMultipleResults([]);
      return;
    }

    const sentences =
      multipleText
        .match(/[^.!?]+[.!?]+|[^.!?]+$/g)
        ?.map((item) => item.trim())
        .filter(Boolean) || [];

    if (sentences.length === 0) {
      setMultipleError("Please enter valid sentences.");
      return;
    }

    setMultipleLoading(true);
    setMultipleError("");
    setMultipleResults([]);

    try {
      const results = [];

      for (const item of sentences) {
        const response = await fetch(
          "http://localhost:8080/analyze",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              text: item,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Unable to analyze sentences.");
        }

        const data = await response.json();

        results.push({
          id: Date.now() + Math.random(),
          sentence: item,
          mood: data.mood,
        });
      }

      setMultipleResults(results);

      setHistory((prev) => [
        ...results.map((item) => ({
          ...item,
          id: Date.now() + Math.random(),
        })),
        ...prev,
      ]);
    } catch (err) {
      setMultipleError(
        "Unable to connect to backend. Please try again."
      );
    } finally {
      setMultipleLoading(false);
    }
  };

  // Copy single analysis result
  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(
        `Sentence: ${sentence}\nDetected Mood: ${mood}`
      );

      setCopied(true);
      setError("");
    } catch {
      setError("Unable to copy result. Please try again.");
    }
  };

  // Clear single sentence input
  const clearInput = () => {
    setSentence("");
    setMood("");
    setError("");
    setCopied(false);
  };

  // Clear history
  const clearHistory = () => {
    setHistory([]);
  };

  // Mood statistics
  const totalAnalyses = history.length;

  const positiveCount = history.filter(
    (item) => item.mood.toLowerCase() === "positive"
  ).length;

  const negativeCount = history.filter(
    (item) => item.mood.toLowerCase() === "negative"
  ).length;

  const neutralCount = history.filter(
    (item) => item.mood.toLowerCase() === "neutral"
  ).length;

  const getPercentage = (count) => {
    return totalAnalyses === 0
      ? 0
      : Math.round((count / totalAnalyses) * 100);
  };

  const moodType = mood.toLowerCase();

  return (
    <div className="app-container">

      {/* BRAND TITLE */}

      <div className="brand">
        <span className="brand-icon">✦</span>
        <span>MOODLENS AI</span>
      </div>

      <p className="subtitle">
        Discover the emotion behind your words with AI-powered
        sentence analysis.
      </p>

      {/* ANALYSIS MODE TABS */}

      <div className="analysis-tabs">

        <button
          className={
            analysisMode === "single" ? "active-tab" : ""
          }
          onClick={() => setAnalysisMode("single")}
        >
          Single Sentence
        </button>

        <button
          className={
            analysisMode === "multiple" ? "active-tab" : ""
          }
          onClick={() => setAnalysisMode("multiple")}
        >
          Multiple Sentences
        </button>

      </div>

      {/* SINGLE SENTENCE ANALYSIS */}

      {analysisMode === "single" && (
        <>
          <div className="analyzer-card">

            <div className="section-label">
              SINGLE SENTENCE ANALYSIS
            </div>

            <h2>Every sentence has a mood.</h2>

            <p className="input-description">
              Enter a sentence and let AI understand its mood.
            </p>

            <textarea
              value={sentence}
              onChange={(e) => {
                setSentence(e.target.value);
                setError("");
              }}
              placeholder="Type your sentence here..."
              rows="4"
            />

            <div className="button-group">

              <button
                className="analyze-btn"
                onClick={analyzeMood}
                disabled={loading}
              >
                {loading ? "Analyzing..." : "Analyze Mood"}
              </button>

              <button
                className="clear-btn"
                onClick={clearInput}
              >
                Clear
              </button>

            </div>

          </div>

          {error && (
            <p className="error-message">{error}</p>
          )}

          {/* SINGLE ANALYSIS RESULT */}

          {mood && (
            <div className={`result-box ${moodType}`}>

              <div className="result-top">
                <span>ANALYSIS RESULT</span>
                <span className="result-check">✓</span>
              </div>

              <div className="result-content">

                <div className="result-symbol">
                  {moodType === "positive"
                    ? "😊"
                    : moodType === "negative"
                    ? "😔"
                    : "😐"}
                </div>

                <h2>{mood}</h2>

                <p>
                  Your sentence has been analyzed successfully.
                </p>

                <button
                  className="copy-btn"
                  onClick={copyResult}
                >
                  {copied ? "✓ Copied!" : "Copy Result"}
                </button>

              </div>
            </div>
          )}
        </>
      )}

      {/* MULTIPLE SENTENCE ANALYSIS */}

      {analysisMode === "multiple" && (
        <div className="multiple-section">

          <div className="section-label">
            MULTIPLE SENTENCE ANALYSIS
          </div>

          <h2>Analyze an entire paragraph.</h2>

          <p className="multiple-description">
            Enter multiple sentences. AI will analyze each
            sentence separately and identify its mood.
          </p>

          <textarea
            className="multiple-textarea"
            value={multipleText}
            onChange={(e) => {
              setMultipleText(e.target.value);
              setMultipleError("");
            }}
            placeholder="Enter your paragraph here..."
            rows="5"
          />

          <button
            className="analyze-btn multiple-btn"
            onClick={analyzeMultipleSentences}
            disabled={multipleLoading}
          >
            {multipleLoading
              ? "Analyzing Sentences..."
              : "Analyze All Sentences"}
          </button>

          {multipleError && (
            <p className="error-message">
              {multipleError}
            </p>
          )}

          {/* MULTIPLE ANALYSIS RESULTS */}

          {multipleResults.length > 0 && (
            <div className="multiple-results">

              <div className="multiple-result-heading">
                <h3>Sentence-wise Results</h3>

                <span>
                  {multipleResults.length} Sentences
                </span>
              </div>

              {multipleResults.map((item, index) => (
                <div
                  className="multiple-result-item"
                  key={item.id}
                >

                  <div className="multiple-sentence">

                    <span className="sentence-number">
                      {index + 1}
                    </span>

                    <p>{item.sentence}</p>

                  </div>

                  <span
                    className={`history-mood ${item.mood.toLowerCase()}`}
                  >
                    {item.mood}
                  </span>

                </div>
              ))}

            </div>
          )}

        </div>
      )}

      {/* MOOD STATISTICS */}

      <div className="statistics-section">

        <h3>Mood Statistics</h3>

        <p className="statistics-subtitle">
          Overview of your analyzed sentences
        </p>

        <div className="statistics-total">
          <span>Total Analyses</span>
          <strong>{totalAnalyses}</strong>
        </div>

        <div className="statistics-grid">

          <div className="stat-card positive-stat">
            <span>😊</span>
            <h4>{positiveCount}</h4>
            <p>Positive</p>
            <small>
              {getPercentage(positiveCount)}%
            </small>
          </div>

          <div className="stat-card negative-stat">
            <span>😔</span>
            <h4>{negativeCount}</h4>
            <p>Negative</p>
            <small>
              {getPercentage(negativeCount)}%
            </small>
          </div>

          <div className="stat-card neutral-stat">
            <span>😐</span>
            <h4>{neutralCount}</h4>
            <p>Neutral</p>
            <small>
              {getPercentage(neutralCount)}%
            </small>
          </div>

        </div>
      </div>

      {/* ANALYSIS HISTORY */}

      <div className="history-section">

        <div className="history-header">

          <h3>Analysis History</h3>

          {history.length > 0 && (
            <button
              className="history-clear"
              onClick={clearHistory}
            >
              Clear History
            </button>
          )}

        </div>

        {history.length === 0 ? (
          <div className="empty-history">
            No analysis history yet. Start analyzing sentences!
          </div>
        ) : (

          <div className="history-list">

            {history.map((item) => (
              <div
                className="history-item"
                key={item.id}
              >

                <p>{item.sentence}</p>

                <span
                  className={`history-mood ${item.mood.toLowerCase()}`}
                >
                  {item.mood}
                </span>

              </div>
            ))}

          </div>

        )}

      </div>

      {/* FOOTER */}

      <footer>
        <p>
          MOODLENS AI · Understand your words, discover your mood.
        </p>
      </footer>

    </div>
  );
}

export default App;
