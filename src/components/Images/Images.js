import React from "react";
import Imagescard from "./Imagescard";
import styles from "./Images.module.css";
import imagesData from "../assests/Imagesdata"; 

const Images = () => {
  return (
    <div className={styles.container}>
      {imagesData.map((element, index) => {
        return <Imagescard key={index} images={element} />; 
      })}
    </div>
  );
};

export default Images;
