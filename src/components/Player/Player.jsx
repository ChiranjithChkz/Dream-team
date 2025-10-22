import React from 'react';
import './Player.css'

const Player = ({ player , handleBookNow}) => {
    console.log(player);
    return (
        <div className='player-container'>
            <img className="player-card" src={player.player_image} alt="" />
            <div className='player-details'>
                <h2>{player.player_name}</h2>
                <p>Rating: {player.rating}</p>
                <p>Country: {player.player_country}</p>
                <p>Role: {player.playing_role}</p>
                <p>Price :${player.price}</p>
                <button onClick={() => handleBookNow(player)} className='btn'>Book Now</button>
            </div>
        </div>
    );
};

export default Player; 