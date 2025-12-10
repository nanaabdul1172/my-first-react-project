import React from 'react'
import { Trash2 } from 'lucide-react'
import StarRating from './starRating'

export default function Ratecard({item, onUpdateRating, onDelete}) {
  return (
    <div  className='w-3/6 h-30 bg-white rounded-lg p-6 shadow-lg mb-2'>
        <div className='flex items-center justify-between'>
            <div>
                <h3 className='text-2xl font-semibold text-black-300 mb-3'>{item.name}</h3>
                <StarRating rating={item.rating} onRatingChange={(rating) => onUpdateRating(item.id, rating)}/>
            </div>
            <button onClick={() => onDelete(item.id)} className='ml-4 p-2 text-red-500 hover:bg-red-100 transition-colours rounded-lg'>
                <Trash2/>
            </button>

        </div>

    </div>
  )
}
