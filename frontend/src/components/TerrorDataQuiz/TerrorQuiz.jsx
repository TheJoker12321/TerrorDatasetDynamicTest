import { useContext } from 'react'
import './TerrorQuiz.css'
import { AppContext } from '../../context/appProvider'
import { useState } from 'react'

export default function TerrorQuiz() {

    const {data} = useContext(AppContext)
    const [index, setIndex] = useState(Math.floor(Math.random() * 50))
    const [flagButton, setFlagButton] = useState(true)
    const [answer, setAnswer] = useState("")
    const [flagAnswer, setFlagAnswer] = useState(false)

    console.log(data);
    
    function submit() {

        if (answer === data.result[index]) {

            flagAnswer(true)
        }
    }

    function nextQuestion() {

        setFlagAnswer(false)
        setIndex(Math.floor(Math.random() * 50))
        

    }


    function back() {

        navigate('/terror/System')
    }
  return (
      
    <div className='quiz-page'>

        <div className='tytle-quiz'>Terror Data Quiz</div>
        <div>When country = {data.result[index].country_txt} and Year = {data.result[index].iyear} , what is the Attack Type?</div>
        <div>
            <label htmlFor="">Your Answer:</label>
            <input onChange={e => setAnswer(e.target.value)} type="text" />
        <div>
            <button onClick={submit}>Submit Answer</button>
        </div>
        {flagAnswer && <><div className='correct-answer'>תשובה נכונה</div></> || <><div>תשובה שגויה</div></>}
    </div>

    <footer>
        <button onClick={back}>Back to Data Page</button>
        <button onClick={nextQuestion}>Next Question</button>
    </footer>
    </div>
  )
}
