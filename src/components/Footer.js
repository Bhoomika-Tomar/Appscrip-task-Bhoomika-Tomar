import React from 'react'
import styles from '../../styles/Footer.module.css'
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa'
import { SiVisa, SiMastercard, SiAmericanexpress, SiPaypal } from 'react-icons/si'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.topSection}>
        <div className={styles.newsletter}>
          <h4>BE THE FIRST TO KNOW</h4>
          <p>Sign up for updates from our store.</p>
          <form className={styles.subscribeForm}>
            <input type="email" placeholder="Enter your email" />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>

        <div className={styles.contact}>
          <h4>CONTACT US</h4>
          <p>+91 123 456 7890</p>
          <p>customerservice@example.com</p>
          <div className={styles.currency}>
            <p>CURRENCY</p>
            <select>
              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
          </div>
        </div>
      </div>

      <div className={styles.linksSection}>
        <div>
          <h5>Our Store</h5>
          <ul>
            <li>About Us</li>
            <li>Stories</li>
            <li>Artisans</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div>
          <h5>Quick Links</h5>
          <ul>
            <li>Orders & Shipping</li>
            <li>Join/Login as Seller</li>
            <li>Payment & Pricing</li>
            <li>Return & Refunds</li>
            <li>FAQs</li>
          </ul>
        </div>

        <div>
          <h5>Follow Us</h5>
          <div className={styles.socials}>
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
          </div>

          <div className={styles.payments}>
            <SiVisa />
            <SiMastercard />
            <SiAmericanexpress />
            <SiPaypal />
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2025 Appscrip | Built by Bhoomika Tomar</p>
      </div>
    </footer>
  )
}

export default Footer
