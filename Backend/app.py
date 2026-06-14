from fastapi import FastAPI
from pydantic import BaseModel

from assistant import study_assistant
from fastapi.middleware.cors import CORSMiddleware


app=FastAPI()
app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)

class Request(BaseModel):

    topic:str

    difficulty:str

    language:str


@app.post("/study")

def generate(
request:Request
):

    response=study_assistant(

        request.topic,

        request.difficulty,

        request.language

    )

    return {

        "answer":response

    }