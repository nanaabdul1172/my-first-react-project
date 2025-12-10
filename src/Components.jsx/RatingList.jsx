import React from 'react'
import Ratecard from './Ratecard'

function RatingList({items, onUpdateRating, onDelete}) {


    if (items.length === 0){
        return (
            <div className='w-3/6 bg-white rounded-lg p-8 shadow-md text-center'>
        <p>No movies to rate, add one above</p>
    </div>
        )
    };


  return (
    <>
        {items.map((item) => (
            <Ratecard key={item.id} item={item} onUpdateRating={onUpdateRating} onDelete={onDelete} />
        ))}
    </>
    
  )
}

export default RatingList