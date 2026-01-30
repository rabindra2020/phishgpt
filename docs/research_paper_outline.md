# Research Paper Outline: Hybrid LLM + ML for Explainable Phishing Detection

**Title**: PhishGPT: Leveraging Large Language Models for Transparent and Human-Centric Phishing Analysis

## 1. Abstract
Brief summary of the need for explainability in phishing detection and how the hybrid approach achieves high precision while maintaining user trust through natural language feedback.

## 2. Introduction
- Problem: The rise of sophisticated spear-phishing and social engineering.
- Limitation: Traditional black-box ML models provide scores but no context.
- Solution: PhishGPT's hybrid architecture.

## 3. Related Work
- ML-based phishing detection (RandomForest, RNNs).
- LLMs in cybersecurity.
- Explainable AI (SHAP, LIME vs Natural Language).

## 4. Methodology
- **Detection Pipeline**:
    - Metadata & Heuristic extraction (structural analysis).
    - Embedding-based textual analysis.
    - LLM Refusal and Explanation generation.
- **Explainability Layer**: How the prompt engineering extracts specific threats (e.g., sense of urgency, domain spoofing).

## 5. Experiments
- **Dataset**: PhishTank, APWG, and Kaggle Phishing Emails.
- **Baselines**: Standard RandomForest classifier.
- **Metrics**: Accuracy, F1-Score, False Positives.
- **Human Evaluation**: Subjective clarity of AI-generated explanations.

## 6. Results & Discussion
- Quantitative comparison.
- Qualitative impact of XAI on user behavior (do users actually avoid clicking?).

## 7. Conclusion & Future Work
- Scaling to multi-language.
- Direct POP3/IMAP integration.

## 8. References
(To be added)
