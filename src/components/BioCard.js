import React from 'react';
import '../styles/BioCard.css';

function BioCard(props) {
  return (
    <div className="bio-card">
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>{props.bio}</p>
    </div>
  );
}

export default BioCard;
