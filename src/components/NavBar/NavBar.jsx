import React from "react";
import img from "../../assets/logo.png";
import coinImg from "../../assets/Currency.png";

const NavBar = ({ availableBalance }) => {
  return (
    <div className="navbar max-w-[1200px] mx-auto">
      <div className="flex-1">
        <img src={img} alt="" />
      </div>
      <div className="flex items-center">
        <span className="mr-1">{availableBalance}</span>
        <span className="mr-1">Coin</span>
        <img src={coinImg} alt="" />
      </div>
    </div>
  );
};

export default NavBar;
