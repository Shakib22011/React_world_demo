import { use } from "react";
import { useState } from "react";
// import React from 'react';
import Country from "../country/Country";
import "./countries.css";

const Countries = ({ countriespromise }) => {

  const [visitedcountries,setvisitedcountries]=useState([]);

  const handlevisitedcountries=(particularcountry)=>{
    console.log('clicked :',particularcountry);
    const newvisitedcountries=[...visitedcountries,particularcountry];
    setvisitedcountries(newvisitedcountries);
  }

  const countriesobject = use(countriespromise);
  const countries = countriesobject.countries;
  console.log(countries);
  return (
    <div>
      <h3>Countries : {countries.length}</h3>
      <h4>Total visited: {visitedcountries.length}</h4>
      <div className="countries">
        {countries.map((country) => (
          <Country key={country.cca3.cca3} particularcountry={country} handlevisitedcountries={handlevisitedcountries} />
        ))}
      </div>
    </div>
  );
};

export default Countries;
