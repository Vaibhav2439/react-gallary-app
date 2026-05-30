import React, { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [userdata, setUserdata] = useState([])
  const [index, setindex] = useState(1)

  const getData=async()=>{
    const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
    setUserdata(response.data)
    console.log(response.data) 
  }
   
   useEffect(function(){
    getData()
   },[index])

   let Printdata=<h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -transslate-y-1/2'>
     Loading</h3>
   
  
  

   if(userdata.length>0){
   Printdata= userdata.map(function(elem,idx){
        return(
        <div key={idx}>
          <a href={elem.url} target='_blank'>
          <div className='h-40 w-44  rounded-xl overflow-hidden '>
          <img className='h-full w-full  object-cover' src={elem.download_url} alt=""/>
        </div>
        <h2 className='font-bold text-lg'>{elem.author}</h2>
        </a>
        </div>
   )})}

   return(
    <div className='bg-black h-screen text-white p-4 overflow-auto'>
    <div className='flex flex-wrap gap-4'>
     {Printdata}
    </div>  
    <div className='flex gap-3 justify-center p-4 '>
      <button 
      style={{opacity: index == 1 ? 0.6 : 1}}
      onClick={()=>{
        if(index>1){
         setindex(index-1)
         setUserdata([])
        }

      }}
      className='bg-amber-400 cursor-pointer active:scale-95 text-sm rounded items-center text-black px-4 py-2 fon-semibold '>
        Previous</button>
    
        <button
         onClick={()=>{
         setindex(1)
         setUserdata([])
        }}
        style={{opacity: index == 1 ? 0.6 : 1}}
        className='bg-amber-400 cursor-pointer active:scale-85 text-sm rounded items-center text-black px-4 py-2 fon-semibold '
        >1</button>

        <button
         onClick={()=>{
         setindex(2)
         setUserdata([])
        }}
        style={{opacity: index == 2 ? 0.6 : 2}}
        className='bg-amber-400 cursor-pointer active:scale-85 text-sm rounded items-center text-black px-4 py-2 fon-semibold '
        >2</button>

        <button
         onClick={()=>{
         setindex(3)
         setUserdata([])
        }}
        style={{opacity: index == 3 ? 0.6 : 1}}
        className='bg-amber-400 cursor-pointer active:scale-85 text-sm rounded items-center text-black px-4 py-2 fon-semibold '
        >3</button>
        
        <button
         onClick={()=>{
         setindex(4)
         setUserdata([])
        }}
        style={{opacity: index == 4 ? 0.6 : 1}}
        className='bg-amber-400 cursor-pointer active:scale-85 text-sm rounded items-center text-black px-4 py-2 fon-semibold '
        >4</button>
        
        <button
         onClick={()=>{
         setindex(5)
         setUserdata([])
        }}
        style={{opacity: index == 5 ? 0.6 : 1}}
        className='bg-amber-400 cursor-pointer active:scale-85 text-sm rounded items-center text-black px-4 py-2 fon-semibold '
        >5</button>
       
        <button
         onClick={()=>{
         setindex(6)
         setUserdata([])
        }}
        style={{opacity: index == 6 ? 0.6 : 1}}
        className='bg-amber-400 cursor-pointer active:scale-85 text-sm rounded items-center text-black px-4 py-2 fon-semibold '
        >6</button>

{/* 
        <button onClick={()=>{
         setindex(2)
         setUserdata([])
        }}>2</button>

        <button onClick={()=>{
         setindex(3)
         setUserdata([])
        }}>3</button>

        <button onClick={()=>{
         setindex(4)
         setUserdata([])
        }}>4</button>

        <button onClick={()=>{
         setindex(5)
         setUserdata([])
        }}>5</button>

        <button onClick={()=>{
         setindex(6)
         setUserdata([])
        }}>6</button> */}
        
        {/* <h4>Page {index}</h4> */}
      <button
      onClick={()=>{
       setindex(index+1)
        setUserdata([])
      }}
      className='bg-amber-400 cursor-pointer active:scale-95 text-sm rounded items-center text-black px-6 py-2 fon-semibold'>
        Next</button>
    </div>
    </div>
  )
}
export default App