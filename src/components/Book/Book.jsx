 import React from 'react';
 import './Book.css'
 
 const Book = ({book}) => {
    return (
        <div className='book-container'>
            {
               book.map(player => <div>
                 <img className='book-img' src={player.player_image} alt="" />
               </div>)
            }
        </div>
    );
 };
 
 export default Book;