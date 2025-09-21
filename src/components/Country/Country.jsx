import React, { useState } from "react";
import './Country.css'
const Country = ({ country, counting, flag }) => {
    const [visitkorse, setdata] = useState(false)
    const handlevisited = () => {
        // type 1

        // if(visitkorse===false){
        //     setdata(true)
        // }
        // else{
        //     setdata(false)
        // }

        // type 2
        setdata(!visitkorse)
        //-----------------------
        counting(country)

    }
    return (
        <div className= {`country ${visitkorse?'green':'yellow'}`}>
            <h3>{country?.name?.common}</h3>
            <img src={country?.flags?.flags?.png} alt={country?.flags?.flags?.alt} />
            <h4>POPULATION: {country.population.population}.  {country.population.population > 1000000 ? 'beshi' : 'kom'}</h4>
            <button countedcountry={country} onClick={handlevisited}>{visitkorse ? 'visited' : 'not visited'}</button>
            <button onClick={()=>{flag(country?.flags?.flags?.png)}}>click</button>
        </div>
    )
}
export default Country