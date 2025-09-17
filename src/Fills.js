import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Fills = () => {
    const [countries,setCountries]=useState([]);
    const [search,setSearch]=useState("");
    useEffect(()=>{
        axios("http://localhost:4001/country")
        .then((res)=>{
            
            setCountries(res.data)
        })
        .catch((err)=>{
            console.log(err);
            
        })
    },[])
    const filteredCountries=countries.filter((count)=>{
        const querys=search.toLowerCase();
        return(
            count.name.common.toLowerCase().includes(querys)||
            count.capital?.[0].toLowerCase().includes(querys)||
            count.region?.toLowerCase().includes(querys)||
            count.population?.toString().includes(querys)||
            count.flags?.png?.toLowerCase().includes(querys)
        )
    })
  return (
    <div style={{padding:"20px"}}>
        <h3>Countries Data Search Here....</h3>
        <input type='text' placeholder='Countries Data Search Here....'
        value={search} onChange={(e)=>setSearch(e.target.value)}
        style={{padding:"20px", width:"300px",marginBottom:"20px"}}/>
        <table border="3" cellPadding="7" cellSpacing="8">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>name.common</th>
                    <th>region</th>
                    <th>population</th>
                    <th>flags</th>
                </tr>
            </thead>
            <tbody>
                {filteredCountries.length > 0 ?(
                    filteredCountries.map((products,index)=>{
                        return <tr key={index}>
                            <td>{index+1}</td>
                            <td>{products.name.common}</td>
                            <td>{products.region}</td>
                            <td>{products.population}</td>
                            <td>
                   <img
                    src={products.flags?.png}
                    alt={products.name?.common}
                    width="50"
                    height="50"
                  />
                </td>
                
                        </tr>

                    })
                ): (
                <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No matching products found.
              </td>
            </tr>
                )}
            
            </tbody>
        </table>

    </div>
  )
}

export default Fills