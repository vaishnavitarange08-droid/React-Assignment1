import React, { useState } from 'react';

const UserProfileCard = () => {

  const [player, setPlayer] = useState({
    name: "Virat Kohli",
    role: "Batsman",
    country: "India"
  });

  return (
    <>
      <h1>User Profile Card</h1>

      <button
        onClick={() =>
          setPlayer({
            name: "Virat Kohli",
            role: "Batsman",
            country: "India"
          })
        }
      >
        Virat Kohli
      </button>

      <button
        onClick={() =>
          setPlayer({
            name: "Rohit Sharma",
            role: "Batsman",
            country: "India"
          })
        }
      >
        Rohit Sharma
      </button>

      <button
        onClick={() =>
          setPlayer({
            name: "MS Dhoni",
            role: "Wicket Keeper",
            country: "India"
          })
        }
      >
        MS Dhoni
      </button>

      <hr />

      <h2>Name : {player.name}</h2>

      <h2>Role : {player.role}</h2>

      <h2>Country : {player.country}</h2>

    </>
  );
};

export default UserProfileCard;