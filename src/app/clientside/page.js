'use client'
import React from 'react'
import { useState, useEffect } from 'react'
const Page = () => {
    const [joke,setJoke]= useState('')

    useEffect(()=>{
        async function fetchJoke(){
            const res = await fetch('https://api.chucknorris.io/jokes/random');
            const data = await res.json();
            setJoke(data.value);
        }
        fetchJoke();
    }, []);
  return (
<>
<h1>Random Joke</h1>
<p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga atque, quia itaque nobis voluptatibus maxime reprehenderit. Soluta aliquid tempore ex officiis reprehenderit voluptate quisquam hic amet deleniti tenetur modi voluptatem harum, sunt illum dolorem eius, repudiandae alias facere id consequuntur corrupti. Magnam ut reiciendis est atque pariatur quaerat libero dolorem.</p>
<h1>{joke}</h1>
</>  )
}

export default Page