import { useState } from "react"
import axios from "axios"

export default function App() {

const [topic,setTopic]=useState("")

const [difficulty,setDifficulty]=
useState("beginner")

const [language,setLanguage]=
useState("english")

const [answer,setAnswer]=
useState("")

const [loading,setLoading]=
useState(false)


async function generate(){

try{

setLoading(true)

const res=
await axios.post(

"http://127.0.0.1:8000/study",

{
topic,
difficulty,
language
}

)

setAnswer(
res.data.answer
)

}

finally{

setLoading(false)

}

}


return(

<div
className="min-h-screen bg-zinc-950 text-white flex justify-center items-center"
>

<div
className="w-full max-w-3xl bg-zinc-900 rounded-3xl p-10 shadow-xl"
>

<h1
className="text-5xl font-bold mb-6"
>

🎓 AI Study Assistant

</h1>

<input

className="w-full p-4 rounded-xl bg-zinc-800"

placeholder="Topic"

value={topic}

onChange={(e)=>

setTopic(
e.target.value
)

}

/>

<div className="mt-4 flex gap-4">

<select

className="flex-1 p-3 rounded-xl bg-zinc-800"

value={difficulty}

onChange={(e)=>

setDifficulty(
e.target.value
)

}

>

<option>beginner</option>

<option>intermediate</option>

<option>advanced</option>

</select>

<select

className="flex-1 p-3 rounded-xl bg-zinc-800"

value={language}

onChange={(e)=>

setLanguage(
e.target.value
)

}

>

<option>english</option>

<option>arabic</option>

</select>

</div>

<button

onClick={generate}

className="mt-5 w-full p-4 rounded-xl bg-blue-600"

>

{

loading

?

"Generating..."

:

"Generate"

}

</button>

<div
className="mt-8 bg-zinc-800 rounded-xl p-6"
>

<pre
className="whitespace-pre-wrap"
>

{answer}

</pre>

</div>

</div>

</div>

)

}