import React from 'react'
import styles from './Nav.module.css'
const Nav = () => {
  return (
    <div className={styles.nav}>
      <h1>Ali Gallery</h1>
      <ul>
        <li>Home</li>
        <li>About </li>
        <li>Discovery</li>
        <li>Contact</li>
      </ul>
    </div>
  );
}

export default Nav
