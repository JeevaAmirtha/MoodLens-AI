
package com.jeeva.mood_analyzer;

import weka.classifiers.bayes.NaiveBayes;
import weka.core.Attribute;
import weka.core.DenseInstance;
import weka.core.Instances;
import weka.filters.Filter;
import weka.filters.unsupervised.attribute.StringToWordVector;

import java.util.ArrayList;

import org.springframework.stereotype.Service;

@Service
public class MoodPredictionService {

    private Instances trainingData;
    private StringToWordVector filter;
    private NaiveBayes classifier;

    public MoodPredictionService() throws Exception {

        ArrayList<Attribute> attributes = new ArrayList<>();

        attributes.add(new Attribute("text", (java.util.List<String>) null));

        ArrayList<String> moods = new ArrayList<>();
        moods.add("Positive");
        moods.add("Negative");
        moods.add("Neutral");

        attributes.add(new Attribute("mood", moods));

        trainingData = new Instances("MoodData", attributes, 0);
        trainingData.setClassIndex(1);

        // Positive examples
        add("I am very happy and excited", "Positive");
        add("I love my life", "Positive");
        add("Today is wonderful", "Positive");
        add("I feel confident and motivated", "Positive");
        add("Everything is going great", "Positive");
        add("I am grateful and thankful", "Positive");
        add("I enjoyed my day", "Positive");
        add("This is amazing news", "Positive");
        add("I am proud of myself", "Positive");
        add("I feel peaceful and joyful", "Positive");
        add("My first project demo went better than expected", "Positive");
        add("Getting selected for the internship made my day", "Positive");
        add("I successfully fixed a difficult coding error", "Positive");
        add("Today's presentation gave me more confidence", "Positive");
        add("I feel motivated to learn new technologies", "Positive");

        // Negative examples
        add("I am sad and disappointed", "Negative");
        add("I hate this situation", "Negative");
        add("Today was terrible", "Negative");
        add("I feel lonely and upset", "Negative");
        add("Nothing is going right", "Negative");
        add("I am angry and frustrated", "Negative");
        add("This is horrible", "Negative");
        add("I feel worried and stressed", "Negative");
        add("I regret my decision", "Negative");
        add("I am unhappy with the result", "Negative");
        add("My application was rejected without explanation", "Negative");
        add("The code keeps failing despite several changes", "Negative");
        add("I feel overwhelmed by upcoming deadlines", "Negative");
        add("My presentation did not go as planned", "Negative");
        add("I regret not preparing for the interview earlier", "Negative");

        // Neutral examples
        add("I went to college today", "Neutral");
        add("I have a meeting tomorrow", "Neutral");
        add("The class starts at nine", "Neutral");
        add("I am reading a book", "Neutral");
        add("The bus arrived late", "Neutral");
        add("I completed my assignment", "Neutral");
        add("Today is Monday", "Neutral");
        add("I bought a notebook", "Neutral");
        add("The exam is next week", "Neutral");
        add("I am attending a class", "Neutral");
        add("I spent the evening reviewing my notes", "Neutral");
        add("The students are preparing for tomorrow's lesson", "Neutral");
        add("I am working through the mathematics chapter", "Neutral");
        add("My study session starts after lunch", "Neutral");
        add("I revised two chapters this morning", "Neutral");
        add("I am studying for my examination", "Neutral");
        add("I am studying computer science", "Neutral");
        add("I spend time studying every evening", "Neutral");
        add("I am studying a new chapter", "Neutral");
        add("I started studying after breakfast", "Neutral");

        filter = new StringToWordVector();
        filter.setAttributeIndices("first");
        filter.setTFTransform(true);
        filter.setIDFTransform(true);
        filter.setLowerCaseTokens(true);
        filter.setInputFormat(trainingData);

        Instances processed = Filter.useFilter(trainingData, filter);

        classifier = new NaiveBayes();
        classifier.buildClassifier(processed);
    }

    private void add(String sentence, String mood) {
        double[] values = new double[2];
        values[0] = trainingData.attribute(0).addStringValue(sentence);
        values[1] = trainingData.attribute(1).indexOfValue(mood);

        trainingData.add(new DenseInstance(1.0, values));
    }

    public synchronized String predict(String sentence) throws Exception {

        Instances input = new Instances(trainingData, 0);

        double[] values = new double[2];
        values[0] = input.attribute(0).addStringValue(sentence);
        values[1] = Double.NaN;

        input.add(new DenseInstance(1.0, values));

        StringToWordVector predictionFilter =
                (StringToWordVector) Filter.makeCopy(filter);

        predictionFilter.input(input.firstInstance());
        predictionFilter.batchFinished();

        Instances processed = predictionFilter.getOutputFormat();
        processed.add(predictionFilter.output());

        double prediction =
                classifier.classifyInstance(processed.firstInstance());

        return processed.classAttribute().value((int) prediction);
    }
}
