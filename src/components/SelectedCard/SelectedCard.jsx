import React from "react";
import frame from "../../assets/frame.png";

const SelectedCard = ({ player }) => {
  return (
    <div className="flex justify-between items-center rounded-[10px] p-4 shadow-sm mt-5">
      <div className="flex items-center">
        <img
          className="h-[50px] w-[50px] rounded-[10px]"
          src={player.player_image}
          alt=""
        />
        <div className="ml-2">
          <h1>{player.player_name}</h1>
          <p>{player.player_role}</p>
        </div>
      </div>
      <div>
        <img src={frame} alt="" />
      </div>
    </div>
  );
};

export default SelectedCard;
