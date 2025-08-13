import React from "react";

const Player = ({ name, team, nationality, jerseyNumber, age, image }) => {
  const cardStyle = {
    width: "18rem",
    margin: "1rem",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
    borderRadius: "10px",
    textAlign: "center"
  };

  return (
    <div className="card" style={cardStyle}>
      <img src={image} className="card-img-top" alt={name} style={{ height: "250px", objectFit: "cover" }} />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </p>
      </div>
    </div>
  );
};

// Default props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: "N/A",
  image: "https://via.placeholder.com/250"
};

export default Player;
