
# MoodLens AI – AI-Based Sentence Mood Analyzer

## Project Overview

MoodLens AI is a machine learning-based web application that analyzes the emotional tone of an English sentence and classifies it into three categories: Positive, Negative, or Neutral.

The application allows users to enter their own sentences and view the predicted mood through an interactive web interface.

## Objectives

- Analyze user-entered English sentences.
- Identify sentence mood using machine learning.
- Classify sentences into three mood categories.
- Integrate a machine learning model with a web application.
- Display prediction results through an interactive interface.

## Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript

### Backend
- Java
- Spring Boot
- REST API

### Machine Learning
- Weka
- TF-IDF (Term Frequency-Inverse Document Frequency)
- Naive Bayes Classifier

## Features

- User-friendly and responsive interface.
- Manual sentence input.
- Automatic mood prediction.
- Positive, Negative, and Neutral classification.
- Real-time result display.
- Loading indicator during analysis.
- Error handling.
- Clear input option.
- Copy prediction result to clipboard.

## How It Works

1. User enters an English sentence.
2. React frontend sends the sentence to the Spring Boot backend.
3. The backend processes the input.
4. TF-IDF converts text into numerical features.
5. The Naive Bayes classifier predicts the sentence mood.
6. The predicted mood is displayed on the frontend.

## Mood Categories

| Category | Description |
|---|---|
| Positive | Happy, joyful, and exciting expressions |
| Negative | Sad, angry, and disappointing expressions |
| Neutral | Ordinary statements without strong emotions |

## How to Run the Project

### Prerequisites

- Java 17 or above
- Node.js and npm

### Backend

Open a terminal and navigate to the backend project:

```bash
cd backend/mood-analyzer/mood-analyzer
```

Build the project:

```powershell
.\mvnw.cmd clean package
```

Run the backend:

```powershell
java -jar target/mood-analyzer-0.0.1-SNAPSHOT.jar
```

Backend URL: http://localhost:8080

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## API Endpoint

### POST /analyze

Request:

```json
{
  "text": "I am very happy today"
}
```

Response:

```json
{
  "mood": "Positive"
}
```

## Conclusion

MoodLens AI demonstrates the integration of machine learning and web technologies to analyze the emotional tone of English sentences. Using TF-IDF and the Naive Bayes classifier, the application predicts whether a sentence expresses a Positive, Negative, or Neutral mood through a simple and interactive interface.
