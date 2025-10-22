import React, { use, useState } from 'react';
import Player from '../Player/Player';
import "./Players.css"
import Book from '../Book/book';
 


const Players = ({ playerPromise }) => {


    const [book, setBook] = useState([])

    const players = use(playerPromise)
    console.log(players);


    const handleBookNow = (player) => {
        //console.log("book now clicked", player)
        const newBook = [...book, player];
        setBook(newBook);

    }

    return (
        <div className='players-card'>
            <h2>Players : {players.length}</h2>
            <h1>Booked: {book.length}</h1>
            <Book book={book}></Book>
            <div className='players-container'>
                {
                    players.map(player => <Player
                        handleBookNow={handleBookNow} player={player}></Player>)
                }
            </div>
        </div>
    );
};

export default Players;