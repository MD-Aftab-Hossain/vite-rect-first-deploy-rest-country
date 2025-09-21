import { use, useState } from "react"
import Country from "../Country/Country"
import './Countries.css'

export default function Countries({ messagePromise }) {
    const[visitedcountry, setvisitedcountry]=useState([])
    const handlecount=(country)=>{
        console.log('done', country)
        setvisitedcountry([...visitedcountry, country])
    }
    const flag=(x)=>{
        console.log('hmmm',x)
    }

    const messageContent = use(messagePromise)
    console.log(messageContent.countries)
    return (
        <>
            <p>Here is the message: {messageContent.countries.length}</p>
            <h1>total visited countries:{visitedcountry.length}</h1>
            {
                visitedcountry.map(onecountry=><li>{onecountry.name.common}</li>)
            }
            <h1>total visited:</h1>
            <div className="countries">
                {
                    messageContent.countries.map(country => <Country flag={flag} counting={handlecount} country={country}></Country>)
                }
            </div>
        </>
    )
}