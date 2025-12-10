import React from 'react'
import { Star } from 'lucide-react';
import { useState } from 'react';   

export default function StarRating({rating, onRatingChange , maxStar=5}) {
    const [ hoverRating, setHoverRating ] = useState(0);
  return (
    <div className='flex items-center gap-1'>
        {[...Array(maxStar)].map((_, index) => {
            const starValue = index + 1;
            const isFilled = starValue <= (hoverRating || rating )
  
           return (
                <button className='transition-transform hover:scale-110 focus:outline-none'
                onMouseEnter={() => setHoverRating(starValue)}
                onMouseLeave={() => setHoverRating()}
                onClick={() => onRatingChange(starValue)}
                aria-label={`Rate ${starValue} stars`}>

                    <Star size={32} className= {`${isFilled ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}/>
                </button>
           )
        })}

        <span className= 'ml-2 text-gray-600 font-medium'>{rating > 0 ? `${rating}/${maxStar}` : 'Not Rated Yet'}</span>
  </div>
  )
}  
