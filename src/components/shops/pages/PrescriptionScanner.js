import React, { useState } from 'react';
import axios from 'axios';
// 1. Import the private stylesheet for this page
import styles from './PrescriptionScanner.module.css';

const PrescriptionScanner = () => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState('');
    const [detectedText, setDetectedText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setDetectedText(''); // Clear previous results
            setError('');
        }
    };

    const handleSubmit = async () => {
        if (!file) {
            setError('Please upload an image first.');
            return;
        }
        setIsLoading(true);
        setError('');
        setDetectedText('');

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = async () => {
            const base64Data = reader.result.split(',')[1];
            const payload = { imageData: base64Data, mimeType: file.type };
            try {
                const res = await axios.post('http://localhost:5000/api/ai/scan', payload);
                setDetectedText(res.data.detectedText);
            } catch (err) {
                setError(err.response?.data?.msg || 'Failed to analyze the prescription. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };
    };

    return (
        // 2. Use the styles from the imported CSS module
        <div className={styles.scannerContainer}>
            <div className={styles.pageHeader}>
                <h1>AI Prescription Scanner</h1>
                <p>Upload a photo of your prescription, and our AI will identify the medicines for you.</p>
            </div>
            
            <div className={styles.scannerCard}>
                {preview ? (
                    <div className={styles.previewContainer}>
                        <img src={preview} alt="Prescription Preview" className={styles.previewImage} />
                        <button onClick={() => { setFile(null); setPreview(''); }} className={styles.changeImageButton}>
                            Change Image
                        </button>
                    </div>
                ) : (
                    <label htmlFor="file-upload" className={styles.uploadArea}>
                        <i className="fas fa-cloud-upload-alt"></i>
                        <span>Click to Upload Prescription</span>
                        <p>PNG, JPG, or WEBP</p>
                    </label>
                )}
                <input id="file-upload" type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
                
                <button onClick={handleSubmit} className={styles.btn} disabled={isLoading || !file}>
                    {isLoading ? 'Analyzing...' : 'Analyze Prescription'}
                </button>
            </div>

            {error && <p className={styles.errorText}>{error}</p>}

            {detectedText && (
                <div className={styles.resultsContainer}>
                    <h2>Detected Medicines:</h2>
                    <pre className={styles.resultsText}>
                        {detectedText}
                    </pre>
                </div>
            )}
        </div>
    );
};

export default PrescriptionScanner;

