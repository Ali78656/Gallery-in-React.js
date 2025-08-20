import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faCalendar } from "@fortawesome/free-solid-svg-icons";
import styles from "./Images.module.css"; 

const Imagescard = ({ images }) => {
  return (
    <div className={styles.card}>
      <img
        src={images.image_url} 
        alt="card image"
      />
      <h1>{images.name}</h1>
      <p>{images.desc}</p>
      <div>
        <p>
          <FontAwesomeIcon icon={faUser} />
          <span>{images.author}</span>
        </p>
        <p>
          <FontAwesomeIcon icon={faCalendar} />
          <span>{images.date}</span>
        </p>
      </div>
    </div>
  );
};

export default Imagescard;
