import axios from 'axios';
import React, { useEffect, useState } from 'react'

const CountryFilter = () => {
    const [country,setCountry]=useState([]);
    const [search,setSearch]=useState("");
    useEffect(()=>{
        axios("http://localhost:4001/country")
        .then((res)=>{
            setCountry(res.data)
        })
        .catch((err)=>{
            console.log(err);
            
        })
    },[])
    const filtercountry=country.filter((counts)=>{
        const value=search.toLowerCase();
        return(
        counts.name.common.toLowerCase().includes(value)||
         counts.capital?.[0]?.toLowerCase().includes(value)||
        counts.region?.toLowerCase().includes(value)||
        counts.population?.toString().includes(value)||
        counts.flags?.png?.toLowerCase().includes(value)
        )
    })
  return (
    <div style={{padding:"20px"}}>
        <h2>Search here....🔍</h2>
        <input type='text' placeholder='Search here.....' value={search}
        onChange={(e)=>setSearch(e.target.value)}
        style={{padding:"30px",marginBottom:"30px",width:"300px"}}/>
        <table border="2" cellPadding="8" cellSpacing="0">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Capital</th>
                    <th>Region</th>
                    <th>population</th>
                    <th>Flags</th>
                </tr>
            </thead>
            <tbody>
                {filtercountry.length > 0 ?(
                    filtercountry.map((co,i)=>(
                        <tr key={i}>
                            <td>{co.name.common}</td>
                           <td>{co.capital ? co.capital[0] : "N/A"}</td>
                            <td>{co.region}</td>
                          <td>{co.population.toLocaleString()}</td>
                          <td>
   <img src={co.flags.png} alt={co.name.common} width="50" height="30" />
                          </td>
                        </tr>
                    ) )

                ):(
                    <tr>
                        <td colSpan="5" style={{ textAlign: "center" }}>
                No matching countries found.
              </td>

                    </tr>

                )}
            </tbody>
        </table>

    </div>
  )
}

export default CountryFilter
