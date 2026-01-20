from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .services import extract, keywords

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/api/extract')
async def api_extract(url: str):
    try:
        text = extract.extract_text_from_url(url)
        kws = keywords.extract_keywords(text)
        return {"text_preview": text[:500], "keywords": kws}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


from pydantic import BaseModel


class AnalyzeRequest(BaseModel):
    url: str


@app.post('/analyze')
async def analyze(req: AnalyzeRequest):
    try:
        text = extract.extract_text_from_url(req.url)
        kws = keywords.extract_keywords(text)
        return {"items": kws}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
