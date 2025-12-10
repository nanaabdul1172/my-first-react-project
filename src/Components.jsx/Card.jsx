import { useState } from 'react'
import { Plus } from 'lucide-react'
import React from 'react'


function Card({onAddItem}) {

  const [itemName, setitemName] = useState('');

const handleSubmit  = (e) => {
  e.preventDefault();

  if(itemName.trim()){
    onAddItem(itemName.trim());
    setitemName('');
  }

  }
  


  return (
    <>
    <div className='bg-white w-3/6 h-30 p-5 rounded-lg'>
        <p className='py-2'>Add a Movie to rate</p>
        <form onSubmit={handleSubmit}>
        <div className='flex gap-2'>
          <input type="text" value={itemName} onChange={(e) => setitemName(e.target.value)} className='p-2 outline-blue-500 rounded-lg w-full border border-gray-400' placeholder='Enter movie name' />
        
        <button className='bg-blue-600 w-25 px-4 py-2 font-semibold text-white rounded-lg flex items-center gap-2 hover:bg-blue-700'>
          <Plus size={20} />
            Add
        </button>
        </div>
        </form>
    </div>
    </>
  )
}

export default Card