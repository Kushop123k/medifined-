import React, { useState } from 'react';
import axios from 'axios';
// We'll use a simple library to convert the AI's markdown response to HTML
import { Remarkable } from 'remarkable';
// 1. Import the private stylesheet for this page
import styles from './SymptomChecker.module.css';

const SymptomChecker = () => {
    const [symptoms, setSymptoms] = useState('');
    const [suggestion, setSuggestion] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const md = new Remarkable();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!symptoms) return;

        setIsLoading(true);
        setError('');
        setSuggestion('');

        try {
            const res = await axios.post('http://localhost:5000/api/ai/symptoms', { symptoms });
            setSuggestion(res.data.suggestionText);
        } catch (err) {
            setError(err.response?.data?.msg || 'An error occurred. Please try again.');
        }
        setIsLoading(false);
    };

    return (
        // 2. Use the styles from the imported CSS module
        <div className={styles.symptomContainer}>
            <div className={styles.pageHeader}>
                <h1>AI Symptom Checker</h1>
                <p>Describe your symptoms below to get a general suggestion for over-the-counter remedies.</p>
            </div>

            <div className={styles.checkerCard}>
                <form onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label htmlFor="symptoms">How are you feeling?</label>
                        <textarea
                            id="symptoms"
                            value={symptoms}
                            onChange={(e) => setSymptoms(e.target.value)}
                            placeholder="e.g., I have a runny nose and a slight headache..."
                            rows="5"
                            required
                        />
                    </div>
                    <button type="submit" className={styles.btn} disabled={isLoading}>
                        {isLoading ? 'Consulting AI...' : 'Get Suggestion'}
                    </button>
                </form>
            </div>

            {error && <p className={styles.errorText}>{error}</p>}

            {suggestion && (
                <div className={styles.resultsContainer}>
                    <h2>AI Suggestion:</h2>
                    {/* This will safely render the AI's markdown response as HTML */}
                    <div className={styles.suggestionContent} dangerouslySetInnerHTML={{ __html: md.render(suggestion) }} />
                </div>
            )}
        </div>
    );
};

export default SymptomChecker;

