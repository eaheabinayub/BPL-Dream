import React, { use } from "react";
import Player from "../Player/Player";

const AvailablePlayers = ({
  playersPromise,
  setAvailableBalance,
  availableBalance,
  purchasedPlayer,
  setPurchasedPlayer,
}) => {
  const playerData = use(playersPromise);
  return (
    <div className="max-w-[1200px] mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
      {playerData.map((player) => (
        <Player
          player={player}
          availableBalance={availableBalance}
          setAvailableBalance={setAvailableBalance}
          purchasedPlayer={purchasedPlayer}
          setPurchasedPlayer={setPurchasedPlayer}
        ></Player>
      ))}
    </div>
  );
};

export default AvailablePlayers;
