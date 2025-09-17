import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Search = () => {
    const[products,setProducts]=useState([""]);
    const[search,setSearch]=useState("");
    useEffect(()=>{
        axios("http://localhost:4000/carts")
        .then((res)=>{
            const allProducts=res.data.flatMap((user)=>{
                return user.map((product)=>({
                    ...product,
                    userId:user.id,
                    userName:user.name ||"UNKNOWN"
                }))
            })
            setProducts(allProducts)
            
        })
        .catch((err)=>{
            console.error(err);
            
        })

    },[])
    const filteredProducts=products.filter((product)=>{
        const value=search.toLowerCase();
        return(
            product.id.toString().toLowerCase.includes(value)||
            product.title?.toLowerCase.includes(value)||
            product.price?.toString().toLowerCase.includes(value)||
            product.quantity?.toString().toLowerCase.includes(value)||
            product.total?.toString().toLowerCase.includes(value)||
            product.discountPercentage.toString().toLowerCase.includes(value)||
            product.discountPrice?.toString().includes(value) ||
            product.thumbnail?.toLowerCase().includes(value)
        )
    })
  return (
    <div style={{padding:"10px"}}>
        <h2>Search Bar Filtering Data.....</h2>
        <input type='text' placeholder='Serach here...' value={search}
        onChange={(e)=>setSearch(e.target.value)}/>

    </div>
  )
}

export default Search