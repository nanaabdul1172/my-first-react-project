import React from 'react'
import Header from './Components.jsx/Header'
import Card from './Components.jsx/Card'
import { useState } from 'react'
import Ratecard from './Components.jsx/Ratecard'
import RatingList from './Components.jsx/RatingList'




export default function App() {


  const [items, setItems] = useState([
  {
    id: 1,
    name :'The Shawshank Redemption',
    rating : 0
  },
  {
    id: 2,
    name :'The GodFather',
    rating : 0
  }
])

const addItem = (name) => {
  const newItem = {
    id: Date.now(),
    name,
    rating : 0
  };
  setItems([newItem, ...items])
}

const updateRating = (id, rating) => {
  setItems(items.map((item) => item.id === id ? {...item, rating} : item)
)
}

const deleteItem = (id) => {
  setItems(items.filter(item => item.id !== id))
};

  return (
    <>
    <div className='flex flex-col gap-6 pb-20 items-center min-h-screen bg-[#ccc]'>
      <Header/>
      <Card onAddItem={addItem}/>
     <RatingList items={items} onUpdateRating={updateRating} onDelete={deleteItem}/>
       
       
        
    </div>
    </>
  )
}
