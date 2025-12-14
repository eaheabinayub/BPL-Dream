import React, { useState } from "react";
import group from "../../assets/Group.png";
import flag from "../../assets/flag.png";

const Player = ({
  player,
  setAvailableBalance,
  availableBalance,
  purchasedPlayer,
  setPurchasedPlayer,
}) => {
  const [isSelected, setIsSelected] = useState(false);
  const handleClick = (playerData) => {
    const playerPrice = playerData.player_price;
    if (availableBalance < playerPrice) {
      alert("not enough balance");
      return;
    }
    setIsSelected(true);
    setAvailableBalance(availableBalance - playerPrice);
    setPurchasedPlayer([...purchasedPlayer, playerData]);
  };
  return (
    <div className="card bg-base-100 shadow-sm p-4">
      <figure>
        <img
          className="w-full h-[300px]"
          src={player.player_image}
          alt="Shoes"
        />
      </figure>
      <div className="mt-4">
        <div className="flex items-center">
          <img src={group} alt="" />
          <h2 className="card-title ml-2">{player.player_name}</h2>
        </div>
        <div className="flex items-center justify-between mt-4 border-b-1 border-gray-300 pb-2">
          <div className="flex items-center">
            <img src={flag} alt="" />
            <span className="ml-2">{player.player_country}</span>
          </div>
          <button className="btn">{player.player_role}</button>
        </div>
        <div className="flex items-center justify-between mt-4">
          <p className="font-bold">Rating</p>
          <span>{player.player_rating}</span>
        </div>
        <div className="flex items-center justify-between mt-4">
          <span className="font-bold">{player.batting_style}</span>
          <span className="font-bold">{player.bowling_style}</span>
        </div>
        <div className="card-actions flex justify-between items-center mt-4">
          <p className="font-bold">Price: ${player.player_price}</p>
          <button
            disabled={isSelected}
            onClick={() => {
              handleClick(player);
            }}
            className="btn"
          >
            {isSelected === true ? "Selected" : "Choose a player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Player;
