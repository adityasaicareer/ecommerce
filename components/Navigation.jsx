"use client";
import {useState,useLayoutEffect,useRef,useEffect} from "react";
import Image from "next/image";
import gsap from "gsap";
import Link from "next/link";
import {auth} from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import {signOut} from "firebase/auth";
function Navigation()
{
    const [Username,setUsername]=useState("user");
    const [Pmenu,setPmenu]=useState(false);
    const [email,setemail]=useState("");
    const menuref=useRef(null);
    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,(user)=>{
            if(user) setemail(user.email);
        })
    },[])

    async function signout()
    {
        console.log("initialted")
        try{
            await signOut(auth);
            console.log("Signed Out");
            window.location.href="/signin";

        }
        catch(err)
        {
            console.log(err);
        }
    }
    return (
        <div className="p-4 flex justify-between">
            <div className="[&>div>svg]:text-amber-700 flex justify-center items-center">
                <div>
                <svg
          data-slot="icon"
          width="32"
          fill="none"
          strokeWidth="1.5"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
          />
        </svg></div>
                
                <h1 className="text-3xl font-bold text-amber-500">Shop Book Online</h1>
            </div>
            <div onClick={()=>setPmenu(!Pmenu)} className=" cursor-pointer flex justify-center items-center relative">
                <div className="[&>svg]:text-amber-800">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
  <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
</svg>

                </div>
                <p className="text-2xl">{email || "User"}</p>
                <div>
                    <svg
  xmlns="http://www.w3.org/2000/svg"
  fill="none"
  viewBox="0 0 24 24"
  strokeWidth="1.5"
  stroke="currentColor"
  className="size-6"
>
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m19.5 8.25-7.5 7.5-7.5-7.5"
  />
</svg>

                </div>
                {Pmenu &&  <div className="cursor-pointer w-[300px] p-4 shadow-xl shadow-amber-300 absolute top-full right-0 rounded-xl font-bold text-amber-600 [&>*]:hover:bg-amber-500 [&>*]:rounded-xl [&>*]:p-3 [&>*]:active:bg-amber-700 z-100 bg-white">
                    <p>Profile</p>
                    <div><Link href="/cart" className="bg-amber-500"><p>cart</p></Link></div>
                    <div onClick={()=>signout()}><p onclick={()=>signout()}>Signout</p></div>
                   
                    
                </div>}
               
            </div>
        </div>
    )
}
export default Navigation;