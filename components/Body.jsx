"use client"
import {useState,useEffect} from "react";
import axios from 'axios';
function Body()
{
    const [products,setproducts]=useState([])
    const [cart,setcart]=useState([]);
    const [hero,sethero]=useState([]);
    const [index,setindex]=useState(0);
    function rightarrow()
    {
        if(index==hero.length-1)
        {
            setindex(0);
        }
        else{
            setindex(index+1)
        }
    }
    function leftarrow()
    {
        if(index==0)
        {
            setindex(hero.length-1);
        }
        else{
            setindex(index-1)
        }
    }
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
            const res=await axios.post("http://localhost:3002/payment",{productname:"Book",price:p.price,quantity:p.quantity})
            console.log(res);
            window.location.href=res.data.url
        }
        
        catch(err)
        {
            console.log(err);
        }

    }
    function handlecart(product)
    {
        setcart([...cart,{product}])

    }
    async function getheroimages()
    {

        const result=await axios.get("http://localhost:3002/hero")
        sethero(result.data.images);
        console.log(result.data.images);

    }
    useEffect(()=>{
        getdata();
        getheroimages();

    },[])
    return (
        <div>
        <div className="relative">
                {hero.map((i,ind)=>{
                    return <div key={ind} className={`${index==ind? "block":"hidden"} w-[100vw] h-[82vh] flex justify-center`}>
                            <img className="w-[80vw] rounded-xl" src={i.url} />
                        </div>
                })}
                <div className="flex justify-end w-[90vw] m-3">


                    <div onClick={()=>leftarrow()} className="w-[50px] h-[50px] rounded-[50%] flex justify-center items-center active:bg-gray-200 hover:bg-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h18" />
</svg>
                    </div>
                                        <div onClick={()=>rightarrow()} className="w-[50px] h-[50px] rounded-[50%] flex justify-center items-center active:bg-gray-200 hover:bg-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
</svg>
                    </div>
                    
                </div>
        </div>
        <div className="grid sm:grid-cols-1 md:grid-cold-2 lg:grid-cols-3 gap-5 font-mono m-3">
            
            {products.length && products.map((i,index)=>{
                return (
                    <div key={index} className="border-4 border-amber-600 rounded-xl p-3">
                        <div>
                            <h2 className="text-3xl text-yellow-500">{i.productname}</h2>
                            <p className="text-gray-500">{i.description}</p>
                            <div><p>Quantity:</p><input  className="w-[30%] border-2 rounded-xl text-xl p-1" type="number" onChange={(e)=>i.quantity=Number(e.target.value)}/></div>
                            <p>Price:<span className="text-green-400">${i.price}</span></p>

                        </div>
                        <div className='flex justify-between'>
                            <button onClick={()=>handlepayments(i)} className="w-[100px] h-[40px] bg-amber-500 font-bold rounded-xl hover:opacity-50 active:opacity-0">Buy now</button>
                            <button className="w-[150px] h-[40px] text-[1rem] bg-green-600 font-bold rounded-xl hover:opacity-50 active:opacity-0" onClick={()=>handlecart(i)}>Add to cart</button>
                        </div>
                    </div>
                )
            })}
        </div>
        </div>
    )
}

export default Body;