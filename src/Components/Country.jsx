import React from 'react';
import './Country.css'
const Country = ({country}) => {
console.log(country.flags.flags.png)
    return (
        <div className='per-card'>
            <img src={country.flags.flags.png}  alt={country.flags.flags.alt}></img>
            <h3 className='name'>Name: {country.name.common}</h3>
            <h4 className='area'>Area: {country.area.area} </h4>
            <p className='population'>Population: {country.population.population}</p>

        </div>
    );
};

export default Country;