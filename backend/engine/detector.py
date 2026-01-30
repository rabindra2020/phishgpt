import re
import math
from typing import Dict, Any, List
from openai import AsyncOpenAI

class MLClassifier:
    """
    A simple rule-based and feature-extraction classifier for phishing detection.
    In a real-world scenario, this would load a pre-trained RandomForest or XGBoost model.
    """
    
    def __init__(self):
        # Mock keywords that often appear in phishing emails
        self.phish_keywords = [
            "urgent", "action required", "account suspended", "verify your account",
            "password reset", "login attempt", "security alert", "bank", "transaction",
            "invoice", "payment", "limited time", "gift card", "win", "prize",
            "click here", "confirm your identity", "unusual activity", "suspended",
            "lottery", "congratulations", "free", "act now", "expire"
        ]
        
        # Suspicious URL patterns
        self.suspicious_domains = [
            "bit.ly", "tinyurl", "goo.gl", "t.co", "ow.ly",
            "is.gd", "buff.ly", "adf.ly", "bl.ink", "lnkd.in"
        ]

    def extract_url_features(self, url: str) -> Dict[str, Any]:
        features = {}
        features['url_length'] = len(url)
        features['num_dots'] = url.count('.')
        features['has_at'] = 1 if '@' in url else 0
        features['has_https'] = 1 if url.startswith('https') else 0
        features['has_ip'] = 1 if re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url) else 0
        features['has_suspicious_tld'] = 1 if any(tld in url.lower() for tld in ['.top', '.xyz', '.tk', '.ml', '.ga', '.cf', '.gq']) else 0
        features['has_encoded_chars'] = 1 if '%' in url else 0
        features['num_hyphens'] = url.count('-')
        features['num_underscores'] = url.count('_')
        features['has_shortener'] = 1 if any(s in url.lower() for s in self.suspicious_domains) else 0
        
        # Subdomain check
        try:
            domain_parts = url.split('//')[-1].split('/')[0].split('.')
            features['num_subdomains'] = len(domain_parts) - 2 if len(domain_parts) > 2 else 0
        except:
            features['num_subdomains'] = 0
        
        return features

    def score_url(self, url: str) -> float:
        features = self.extract_url_features(url)
        score = 0
        
        # Heuristic scoring based on features
        if features['url_length'] > 75: score += 15
        if features['url_length'] > 100: score += 10
        if features['num_dots'] > 3: score += 15
        if features['num_dots'] > 5: score += 10
        if features['has_ip']: score += 35
        if features['has_at']: score += 20
        if features['num_subdomains'] > 2: score += 15
        if features['num_subdomains'] > 4: score += 10
        if not features['has_https']: score += 10
        if features['has_suspicious_tld']: score += 25
        if features['has_encoded_chars']: score += 10
        if features['num_hyphens'] > 3: score += 10
        if features['has_shortener']: score += 20
        
        return min(max(score, 0), 100)

    def score_text(self, text: str) -> float:
        text_lower = text.lower()
        score = 0
        matches = 0
        
        for kw in self.phish_keywords:
            if kw in text_lower:
                matches += 1
                score += 12
        
        # More hits -> higher risk
        if matches > 3: score += 20
        if matches > 5: score += 15
        
        # Check for urgency indicators
        urgency_patterns = [r'\bimmediately\b', r'\basap\b', r'\b24 hours\b', r'\btoday\b', r'\bnow\b']
        for pattern in urgency_patterns:
            if re.search(pattern, text_lower):
                score += 8
        
        return min(max(score, 0), 100)

class LLMAnalyzer:
    """
    Analyzes content using an LLM to provide natural language explanations.
    """
    
    def __init__(self, api_key: str = None):
        self.api_key = api_key
        self.client = None
        if api_key:
            self.client = AsyncOpenAI(api_key=api_key)

    async def analyze(self, content: str, score: float, type: str = "email") -> str:
        # If no API key or client, use fallback
        if not self.client:
            return self._fallback_explanation(content, score, type)
        
        try:
            # Truncate content for API call
            truncated_content = content[:500] if len(content) > 500 else content
            
            prompt = f"""You are a cybersecurity expert analyzing a potential phishing {type}. 
            
The content to analyze is:
"{truncated_content}"

The ML-based risk score is {score}/100 ({self._get_threat_level(score)} risk).

Provide a brief, clear explanation (2-3 sentences) of why this {type} is suspicious or safe. Focus on specific indicators you observe. Be direct and helpful."""

            response = await self.client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": "You are a concise cybersecurity analyst. Provide brief, actionable threat assessments."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=150,
                temperature=0.3
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            print(f"LLM Error: {e}")
            # Fallback to rule-based explanation
            return self._fallback_explanation(content, score, type)
    
    def _fallback_explanation(self, content: str, score: float, type: str) -> str:
        """Generate explanation without LLM"""
        if score > 70:
            if type == "url" or type == "URL":
                return (f"This URL exhibits multiple high-risk indicators including suspicious domain patterns, "
                        f"unusual structure, and characteristics commonly associated with phishing sites. "
                        f"Risk score: {score}/100. Do not visit this link.")
            else:
                return (f"This email contains multiple phishing indicators including urgent language, "
                        f"suspicious requests, and patterns common in credential harvesting attacks. "
                        f"Risk score: {score}/100. Do not click any links or provide information.")
        elif score > 40:
            return (f"This {type} shows some suspicious characteristics that warrant caution. "
                    f"While it may be legitimate, verify through official channels before interacting. "
                    f"Risk score: {score}/100.")
        else:
            return (f"This {type} appears to be relatively safe based on our analysis. "
                    f"No major red flags detected, but always remain vigilant. "
                    f"Risk score: {score}/100.")
    
    def _get_threat_level(self, score: float) -> str:
        if score > 75: return "High"
        if score > 40: return "Medium"
        return "Low"

class DetectionPipeline:
    def __init__(self, openai_api_key: str = None):
        self.classifier = MLClassifier()
        self.analyzer = LLMAnalyzer(api_key=openai_api_key)

    async def scan_url(self, url: str) -> Dict[str, Any]:
        score = self.classifier.score_url(url)
        explanation = await self.analyzer.analyze(url, score, type="URL")
        
        return {
            "input": url,
            "type": "url",
            "score": score,
            "explanation": explanation,
            "threat_level": self._get_threat_level(score)
        }

    async def scan_email(self, text: str) -> Dict[str, Any]:
        score = self.classifier.score_text(text)
        explanation = await self.analyzer.analyze(text, score, type="email")
        
        # Truncate input for display
        display_input = text[:100] + "..." if len(text) > 100 else text
        
        return {
            "input": display_input,
            "type": "email",
            "score": score,
            "explanation": explanation,
            "threat_level": self._get_threat_level(score)
        }

    def _get_threat_level(self, score: float) -> str:
        if score > 75: return "High"
        if score > 40: return "Medium"
        return "Low"
