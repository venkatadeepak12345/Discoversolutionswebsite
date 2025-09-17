import axios from 'axios';
import React, { useEffect, useState } from 'react'
const Sear = () => {
    const [products,setProducts]=useState([]);
    const [search,setSearch]=useState("");
    useEffect(()=>{
        axios("http://localhost:4000/carts")
        .then((res)=>{
            const allProducts=res.data.flatMap((user)=>{
                return user.products.map((product)=>({
                    ...product,
                    userId:user.id,
                    userName:user.name ||"UNKNOWN"
                }))
            })
            setProducts(allProducts)

        })
        .catch((err)=>{
            console.error(err)
        })
    },[])
    const filteredProducts=products.filter((product)=>{
        const value=search.toLowerCase();
        return(
            product.id.toString().includes(value)||
            product.title?.toLowerCase().includes(value)||
            product.price?.toString().includes(value)||
            product.quantity?.toString().includes(value)||
            product.total?.toString().includes(value)||
            product.discountPercentage?.toString().includes(value)||
            product.discountedPrice?.toString().includes(value)||
            product.thumbnail?.toLowerCase().includes(value)
        )
    })
  return (
    <div style={{padding:"20px"}}>
        <h2>Search Bar by Using Filtering.......</h2>
        <input type='text' placeholder='Search here.... '  value={search}
        onChange={(e)=>setSearch(e.target.value)}
        style={{padding:"20px",marginBottom:"20px",width:"300px"}}/>
        <table border="2" cellPadding="10" cellSpacing="4">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>discountPercentage</th>
                    <th>discountedPrice</th>
                    <th>Thumbnail</th>
                </tr>
            </thead>
            <tbody>
                {filteredProducts.length > 0 ?(
                    filteredProducts.map((product,index)=>(
                        <tr key={index}>
                         <td>{product.id}</td>
                         <td>{product.title}</td>
                         <td>{product.price}</td>
                         <td>{product.quantity}</td>
                         <td>{product.total}</td>
                         <td>{product.discountPercentage}</td>
                         <td>{product.discountedPrice}</td>
                         <td>
                            <img
                    src={product.thumbnail}
                    alt={product.title}
                    width="50"
                    height="50"
                  />
                         </td>



                            </tr>
            
                        
                    ))

                    
                ):(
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
export default Sear