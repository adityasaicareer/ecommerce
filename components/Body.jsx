"use client"
import {useState,useEffect} from "react";
import axios from 'axios';
function Body()
{
    const [products,setproducts]=useState([])
    async function getdata(){

        try{
            const result=await axios.get("http://localhost:3002/getdb")
            console.log(result)
            setproducts(result.data)
            console.log("succesfully got data")
        }
        catch(err)
        {
            console.log(err);
        }
    }
    async function handlepayments(p)
    {
        try{
            const res=await axios.post("http://localhost:3002/payment",{productname:"Book",price:120,quantity:2})
            console.log(res);
            window.location.href=res.data.url
        }
        
        catch(err)
        {
            console.log(err);
        }

    }
    useEffect(()=>{
        getdata();
        console.log(products)
    },[])
    return (
        <div className="grid sm:grid-cols-1 md:grid-cold-2 lg:grid-cols-3 gap-5">
            {products.length && products.map((i)=>{
                return (
                    <div className="border-4 border-amber-600 rounded-xl p-3">
                        <div>
                            <h2 className="text-3xl text-yellow-500">{i.productname}</h2>
                            <p className="text-gray-500">{i.description}</p>
                            <div><p>Quantity:</p><input  className="w-[30%] border-2 rounded-xl text-xl p-1" type="number"/></div>
                            <p>Price:<span className="text-green-400">${i.price}</span></p>

                        </div>
                        <div className='flex justify-between'>
                            <button onClick={()=>handlepayments(i)} className="w-[100px] h-[40px] bg-amber-500 font-bold rounded-xl hover:opacity-50 active:opacity-0">Buy now</button>
                            <button className="w-[100px] h-[40px] bg-green-600 font-bold rounded-xl hover:opacity-50 active:opacity-0">Add to cart</button>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default Body;