import React, { use } from 'react';
import Country from './Country';
import './Countries.css'
const Countries = ({countries}) => {

const getCountries= use(countries)
const indvCountry= getCountries.countries 

    return (
       
        <div className='countries-div'>
            {
              indvCountry.map(country =><Country country={country} key={country.ccn3.ccn3}></Country>)
              
            }

        </div>
    );
};

export default Countries;