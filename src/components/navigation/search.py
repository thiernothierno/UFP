import cohere
import numpy as np
import pandas as pd

import faiss
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pathlib import Path
import os
from dotenv import load_dotenv


# QuestioWhat it tests
# 1	How many annual leave days does an employee receive?	Basic retrieval
# 2	What are the requirements for working remotely?	Multiple facts
# 3	Can an employee claim reimbursement for a $220 hotel room per night?	Numerical reasoning
# 4	How many days of sick leave can be carried forward?	Precise retrieval
# 5	An employee has worked for 8 months. Can they request remote work and annual leave?	Multi-condition reasoning
# 6	What happens if an employee receives a performance rating of 2?	Policy retrieval
# 7	An employee spends $350 on an ergonomic chair. Can they claim the full amount?	Numerical reasoning
# 8	What happens if an employee leaves within three months after completing an externally funded certification?	Conditional reasoning
# 9	How quickly must an employee report a suspected security incident?	Exact fact retrieval
# 10 Does TechNova provide free gym memberships?	Unanswerable question / hallucination test
# 11	An employee has a rating of 5. Are they guaranteed a salary increase?	Exception handling
# 12	How much referral bonus is paid for a senior position, and when is it paid?	Multi-chunk retrieval

# Load environment variables from .env
env_path = Path(__file__).resolve().parents[3] / ".env.local"
load_dotenv(env_path)


# Retrieve your API key
api_key = os.getenv("API_KEY")
if not api_key:
    raise RuntimeError("Set API_KEY in the backend environment.")

# Create and retrieve a Cohere API key from os.cohere.ai
co = cohere.Client(api_key)

text = Path(__file__).with_name("text.txt").read_text(encoding="utf-8")
texts = [part.strip() for part in text.split(".") if part.strip()]


response = co.embed(
    texts=texts,
    model="embed-english-v3.0",
    input_type="search_document",
).embeddings



embeds = np.array(response)
# print(embeds.shape)


dim = embeds.shape[1]
index = faiss.IndexFlatL2(dim)
# print(index.is_trained)
index.add(np.float32(embeds))

# Search 

def search(query, number_of_results=3):
    query_embed = co.embed(texts=[query],
                           input_type="search_query",
                           model="embed-english-v3.0").embeddings[0]

    distances, similar_item_ids = index.search(np.float32([query_embed]), number_of_results)

    texts_np = np.array(texts)
    results = pd.DataFrame(data={'texts': texts_np[similar_item_ids[0]],
                                 'distances': distances[0]})

    # print(f"query: {query} \nNearest neighbords")
    return results



app = FastAPI()
frontend_origins = os.getenv(
    "FRONTEND_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173,https://main.dr9gx9ipvfo6y.amplifyapp.com",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip().rstrip("/")
        for origin in frontend_origins.split(",")
        if origin.strip()
    ],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)

# Define the incoming request
class Question(BaseModel):
    question: str

# Create an API endpoint
@app.post("/ask")
def ask_question(data: Question):

    # Get user's question
    user_question = data.question

    # Run your existing RAG pipeline
    answer = search(user_question)

    # # Grounded generation
    docs_dict = [{'text': text} for text in answer['texts']]
    response = co.chat(
        message=user_question,
        documents=docs_dict
    )


    # Return answer as JSON
    return {
        "question": user_question,
        "answer": str(response.text)
    }






























# query = "How much referral bonus is paid for a senior position, and when is it paid?"

# results = search(query)

# # Grounded generation
# docs_dict = [{'text': text} for text in results['texts']]
# response = co.chat(
#     message=query,
#     documents=docs_dict
# )

# print(response.text)