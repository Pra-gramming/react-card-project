import React from "react";
import { Bookmark } from "lucide-react";

const Card = (props) => {
  return (
    <div className="card">
      <div className="header">
        <h2>{props.pay}</h2>
        <Bookmark className="icon" size={26} color="currentColor" />
      </div>
      <div className="center">
        <h1>{props.post1}</h1>
        <h1>{props.post2}</h1>
      </div>
      <div className="footer">
        <div className="footer-container">
          <img src={props.img} alt="Logo" />

          <div className="info">
            <h2>{props.post1}</h2>
            <h2>{props.post2}</h2>
          </div>
        </div>
        <button>View</button>
      </div>
    </div>
  );
};

export default Card;
