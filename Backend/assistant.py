from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.messages import (
    HumanMessage,
    AIMessage
)
import os
from dotenv import load_dotenv

load_dotenv()


chat_history=[]


llm=ChatOpenAI(
model="openai/gpt-oss-20b:free",
base_url="https://openrouter.ai/api/v1",
api_key=os.environ["OPENROUTER_API_KEY"]
)


prompt=ChatPromptTemplate.from_messages([

(
"system",

"""
You are expert teacher.
Teach only in {language}.
Difficulty:{difficulty}
"""

),

(
"placeholder",
"{chat_history}"
),

(
"human",
"{topic}"

)

])


chain=prompt|llm|StrOutputParser()


def study_assistant(
topic,
difficulty,
language
):

    global chat_history

    result=chain.invoke({

        "topic":topic,

        "difficulty":difficulty,

        "language":language,

        "chat_history":chat_history

    })

    chat_history.append(
        HumanMessage(content=topic)
    )

    chat_history.append(
        AIMessage(content=result)
    )

    return result