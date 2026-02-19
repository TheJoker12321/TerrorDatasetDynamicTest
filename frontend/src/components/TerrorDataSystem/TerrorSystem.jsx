import { useContext, useEffect } from 'react'
import './TerrorSystem.css'
import { AppContext } from '../../context/appProvider'
import { useState } from 'react'
import { useNavigate } from "react-router";

export default function TerrorSystem() {


    const navigate = useNavigate()

    const [country, setCountry] = useState("")
    const [smallYear, setSmallYear] = useState("")
    const [bigYear, setBigYear] = useState("")
    const { data ,setData} = useContext(AppContext)
    const [resultData, setResultData] = useState([])

    useEffect(() => {
        async function fetchData() {
        const res = await fetch('http://localhost:3000/loadCSV')
        const newData = await res.json()
        console.log(newData);
        
        setData(newData)
        }
        console.log(data);
        
        fetchData()
    })

    function moveToQuestion() {

        navigate('/terror/Quiz')
        
    }

    async function searchInData() {

        const findResult = data.result.filter((obj) => (obj.country_txt === country) && obj.iyear > Number(bigYear) && obj.iyear < Number(smallYear))

        setResultData(findResult)
        

    }

  return (
      <div className='system-page'>
        <div className='system-title'>Terror Data System</div>
        <button onClick={moveToQuestion}>move to question</button>
        <div className='filter-search-div'>
            <div className='search'>
                <label htmlFor="search">Search: </label>
                <input onChange={(e) => {setCountry(e.target.value)}} id='search' type="text" required/>
            </div>
            <div className='small-from'>
                <label htmlFor="year-big">Year {'> '}</label>
                <input onChange={(e) => {setBigYear(e.target.value)}} id='year-big' type="text" required/>
            </div>
            <div className='big-from'>
                <label htmlFor="year-small">Year {'< '} </label>
                <input onChange={(e) => {setSmallYear(e.target.value)}} id='year-small' type="text" required/>
            </div>
            <button onClick={searchInData} id='filter'>filter</button>
        </div>
        <section>
            <div className='titles'>
                <div className='title'>Event ID</div>
                <div className='title'>Year</div>
                <div className='title'>Country</div>
                <div className='title'>City</div>
                <div className='title'>Attack Type</div>
                <div className='title'>Motive</div>
            </div>
            {resultData.length !== 0 && resultData.map((dataObj, index) => {
                
                return (

                <div key={index} className='contents'>
                    <div className='content'>{dataObj.eventid}</div>
                    <div className='content'>{dataObj.iyear}</div>
                    <div className='content'>{dataObj.country_txt}</div>
                    <div className='content'>{dataObj.city}</div>
                    <div className='content'>{dataObj.attacktype1_txt}</div>
                    <div className='content'>{dataObj.motive}</div>
                </div>
            )})}
        </section>
      </div>
  )
}

