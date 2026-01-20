import re
from collections import Counter
from typing import List, Dict


def extract_keywords(text: str, top_n: int = 30) -> List[Dict[str, float]]:
    """
    Extract keywords with weights using term-frequency scoring and stop-word filtering.
    Returns list of dicts with 'word' and 'weight' keys.
    """
    if not text or not text.strip():
        return []
    
    # Tokenize and clean
    words = re.findall(r"\w+", text.lower())
    
    # Expanded stop word list
    stop = set([
        "the","and","is","in","to","of","a","for","that","on","with","as","are","it",
        "at","be","by","this","or","from","but","not","was","were","been","have","has",
        "had","do","does","did","will","would","should","could","can","may","might",
        "must","shall","been","being","been","which","who","whom","whose","what","where",
        "when","why","how","all","each","every","both","few","more","most","other","some",
        "such","no","nor","only","own","same","so","than","too","very","just","also",
        "then","there","these","those","them","me","him","her","us","you"
    ])
    
    # Filter: remove stop words and short words
    filtered = [w for w in words if w not in stop and len(w) > 2]
    
    if not filtered:
        return []
    
    # Count frequencies
    counter = Counter(filtered)
    most_common = counter.most_common(top_n)
    
    if not most_common:
        return []
    
    # Normalize weights to 0-1 range
    max_count = most_common[0][1]
    min_count = most_common[-1][1]
    range_count = max_count - min_count if max_count > min_count else 1
    
    result = []
    for word, count in most_common:
        # Normalize weight between 0.3 and 1.0
        normalized_weight = 0.3 + 0.7 * (count - min_count) / range_count
        result.append({
            "word": word,
            "weight": round(normalized_weight, 3)
        })
    
    return result
