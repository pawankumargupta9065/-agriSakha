from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load FREE model
MODEL_NAME = "google/flan-t5-base"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)

AGRI_KEYWORDS = [
    "agriculture","crop","farm","soil","fertilizer",
    "irrigation","rain","wheat","rice","maize",
    "plant","harvest","yield","pest","disease"
]

class Query(BaseModel):
    question: str

def is_agriculture(q: str) -> bool:
    return any(word in q.lower() for word in AGRI_KEYWORDS)

@app.post("/ask")
def ask(q: Query):
    if not is_agriculture(q.question):
        return {"answer": "Only agriculture-related questions are allowed."}

    prompt = (
        "You are an agriculture expert. "
        "Give clear, practical advice for farmers.\n\n"
        f"Question: {q.question}"
    )

    inputs = tokenizer(prompt, return_tensors="pt")
    outputs = model.generate(
        **inputs,
        max_new_tokens=120,
        do_sample=False
    )

    answer = tokenizer.decode(outputs[0], skip_special_tokens=True)
    return {"answer": answer}
