import React, { useEffect, useState } from 'react'
import axios from 'axios';
import './index.css'
import Card from './components/Card.jsx';

const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const responce = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`);
    setUserData(responce.data);
  }

  useEffect(() => {
    getData();
  }, [index])

  let printUserData = <h3 className='text-2xl font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loding...</h3>

  if (userData.length > 0) {
    printUserData = userData.map(function(elem,idx){
      return <div key={idx}>
        <Card elem={elem}/>
      </div>
    })
  }
  return (
    <div className='bg-black overflow-auto p-4 text-white h-screen ' >
      
        <div className='flex h-[90%] flex-wrap gap-4 p-6 justify-center'>
          {printUserData}
        </div>

        <div className='flex justify-center items-center gap-5'>
          <button 
          onClick={() => {
                if (index >1) {
                  setIndex(index - 1);
                  setUserData([]);
                }else{
                  alert("You are on first page")
                }
                
          }}
          className='bg-amber-400 text-black py-2 px-5 rounded cursor-pointer active:scale-95 font-semibold text-sm'>
            Prev
          </button>
         
         <h2>Page {index}</h2>
          <button 
          onClick={() => {
               setUserData([]);
              setIndex(index + 1);
              
          }}
          className='bg-amber-400 text-black py-2 px-5 rounded cursor-pointer active:scale-95 font-semibold text-sm'>
            Next
          </button>
        </div>
    </div>
  )
}

export default App