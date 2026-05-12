// import React from 'react';
import './country.css';
import { useState } from 'react';

const Country = ({particularcountry,handlevisitedcountries}) => {

    const [visited,setvisited]=useState(false);

    const handlevisited=()=>{
        setvisited(!visited);
        handlevisitedcountries(particularcountry);
    }

    return (
        <div className={`country ${visited  && 'country-visited'}`}>
            <img src={particularcountry.flags.flags.png} alt={particularcountry.flags.flags.alt} />
            <h4>Name : {particularcountry.name.common}</h4>
            <h5>Area : {particularcountry.area.area} {particularcountry.area.area>300000?'Big country':'Small country'}</h5>
            <button onClick={handlevisited}>{visited ? 'Visited' : 'Not visited'}</button>
        </div>
    );
};

export default Country;