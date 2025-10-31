import React from 'react'
import styles from '../../styles/Header.module.css'
import { FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa'

const Header = () => {
  return (
    <header className={styles.header}>
      {/* Top Black Bar */}
      <div className={styles.topBar}>
        <span>FREE SHIPPING ABOVE ₹999 | EASY 7-DAY RETURN | 24/7 SUPPORT</span>
      </div>

      {/* Main Navbar */}
      <div className={styles.navbar}>
        {/* Logo */}
        <div className={styles.logo}>LOGO</div>

        {/* Nav Links */}
        <nav className={styles.navLinks}>
          <a href="#">Shop</a>
          <a href="#">Skills</a>
          <a href="#">Stories</a>
          <a href="#">About</a>
          <a href="#">Contact Us</a>
        </nav>

        {/* Icons */}
        <div className={styles.icons}>
          <button className={styles.iconBtn}><FaSearch /></button>
          <button className={styles.iconBtn}><FaUser /></button>
          <button className={styles.iconBtn}><FaShoppingCart /></button>
          <span className={styles.currency}>ENG ₹</span>
        </div>
      </div>
    </header>
  )
}

export default Header
