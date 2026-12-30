
package com.jeeva.mood_analyzer;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class MoodController {

    private final MoodPredictionService moodService;

    public MoodController(MoodPredictionService moodService) {
        this.moodService = moodService;
    }

    @GetMapping("/")
    public String home() {
        return "AI Mood Analyzer Backend is Running!";
    }

    @PostMapping("/analyze")
    public Map<String, String> analyze(@RequestBody Map<String, String> request)
            throws Exception {

        String sentence = request.get("text");

        if (sentence == null || sentence.trim().isEmpty()) {
            return Map.of("error", "Please enter a sentence");
        }

        String mood = moodService.predict(sentence);

        return Map.of("mood", mood);
    }
}
