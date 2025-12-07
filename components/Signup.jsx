"use client";
import {useState,useEffect,useLayoutEffect} from "react";

import Link from "next/link";
import gsap from 'gsap'
import {auth} from "../firebase"
import {useRouter} from "next/navigation";
import { GoogleAuthProvider,signInWithPopup,createUserWithEmailAndPassword,sendEmailVerification } from "firebase/auth";

function signup()
{
    const router=useRouter();
    const [email,setemail]=useState("");
    const [password,setpassword]=useState("");
    const [cpassword,setcpassword]=useState("");
    const [check,setcheck]=useState(false);
    const [loading,setloading]=useState(false);
    const [gloading,setgloading]=useState(false);
    const [error,seterror]=useState("");
    const [popup,setpopup]=useState(false);
    const [popupmessage,setpopupmessage]=useState("");

    useEffect(()=>{
        console.log(cpassword,password)
        if(cpassword==password)
        {   
            setcheck(false);
        }
        else{
            setcheck(true);
        }

    },[cpassword])
     useLayoutEffect(()=>{
        const ctx=gsap.context(()=>{
            gsap.from(".signinimage",{
                y:-100,
                duration:1,
                ease:"back.out(2)"
            }),
            gsap.from(".signinform",{
                y:-100,
                duration:1,
                ease:"back.out(2)"
            })
        })
        return ()=>ctx.revert();
    },[router.asPath])
    async function handlegoogleauth()
    {
        setgloading(true);
        let error="";
        try{
            const provider=new GoogleAuthProvider();
            await signInWithPopup(auth,provider);
            router.push("/");
        }
        catch(err)
        {
            console.log(err);
            seterror(err?.message||"autentication failed")
        }
        finally
        {
            setgloading(false);
        }
    }

    async function handlesubmit(e)
    {
        e.preventDefault();
        
        if(password!=cpassword)
        {
            setpopup(true);
            setpopupmessage("Password and confirmpassword did not matched");
        }
        else if(password==cpassword)
        {
            try{
                setpopup(false);
                setloading(true);
                const userCred=await createUserWithEmailAndPassword(auth,email,password);
                console.log(userCred)
                await sendEmailVerification(userCred.user);
                router.push("/signin")
            }
            catch(err)
            {
                console.log(err);
            }finally
            {
                setloading(false);
            }
        }
        
    }

    return (
        <div className="flex w-[100vw] h-[100vh] font-mono relative">
            <div className="signinimage flex justify-center w-[50vw] items-center">

                <img src="/signup.png" className="h-[80vh] rounded-2xl"/>

            </div>
            <div className="signinform flex justify-center w-[50vw] h-[100vh] items-center">
                <div className="w-[70%]  bg-amber-400 [&>*]:w-[full]  rounded-xl p-5">
                    <div className="text-amber-800 text-4xl flex justify-center">
                        <h1>SIGNUP</h1>
                    </div>
                    
                    <form className="flex flex-col justify-between" onSubmit={handlesubmit}>
                        <div className="flex flex-col font-bold">
                             <label className="text-2xl">
                                Email
                            </label>
                            <input className="p-4 rounded-2xl border-2 border-amber-500" type="email" onChange={(e)=>setemail(e.target.value)} required/>
                        </div>
                        <div className="flex flex-col font-bold">
                             <label className="text-2xl">
                                Password
                            </label>
                            <input className="p-4 rounded-2xl border-2 border-amber-500" type="text" onChange={(e)=>setpassword(e.target.value)} required />
                        </div>
                        <div className="flex flex-col font-bold">
                             <label className="text-2xl">
                                Confirm Password
                            </label>
                            <input className="p-4 rounded-2xl border-2 border-amber-500" type="password" onChange={(e)=>setcpassword(e.target.value)} />
                            {check && <div><p className="text-red-500">Password and Confirm Password not matched</p></div>}
                        </div>
                        <div className="mt-4 "> 
                            <button className="p-5 w-full bg-amber-600 rounded-2xl text-xl font-bold hover:bg-amber-600 active:bg-amber-700 cursor-pointer">Signup</button>
                        </div>
                    </form>
                    <div className="w-full border-t-2 border-black mt-4 flex flex-col items-start [&>*]:mt-4">
                        <div className="w-full flex justify-center ">

                            <div onClick={()=>handlegoogleauth()} className="w-[80%] flex  items-center bg-green-500 rounded-xl font-bold hover:bg-green-400 active:bg-green-700 cursor-pointer">
                                <img src="/googlesvg.png"/>
                                <div className="flex justify-center">
                                    <p>Signup with google</p>
                                </div>
                                
                            </div>
                        </div>
                        <div className="w-full flex justify-center ">

                            <div className="w-[80%] flex  items-center bg-blue-500 rounded-xl font-bold hover:bg-blue-400 active:bg-blue-700 cursor-pointer">
                                <img src="/facebooksvg.png"/>
                                <div className="flex justify-center">
                                    <p>Signup with facebook</p>
                                </div>
                                
                            </div>  
                        </div>
                    </div>
                    <div className="w-full flex justify-center mt-3">
                        <Link href="/signin"><div className="p-2 flex justify-center text-black bg-white rounded-xl font-bold hover:opacity-50 active:opacity-100 cursor-pointer">
                            <p>Already Have Account SignIn</p>
                        </div>
                        </Link>
                    </div>
                </div>
            </div>
            {popup && <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-400 w-[25%] h-[20%] flex justify-center p-3 rounded-2xl flex-col font-bold ">
                    <p>{popupmessage}</p>
                    <div className="flex justify-end">
                        <button onClick={()=>setpopup(false)} className="p-3 px-4 bg-red-600 hover:bg-red-500 rounded-xl active:bg-red-900">ok</button>
                    </div>
                </div>}
        </div>
    )
}

export default signup;