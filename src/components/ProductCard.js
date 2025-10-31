import Image from 'next/image'
import styles from '../../styles/ProductCard.module.css'

export default function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      <div className={styles.image}>
        <Image src={product.image} alt={product.title} width={300} height={300} />
      </div>
      <div className={styles.info}>
        <h3>{product.title}</h3>
        <p>₹{Math.round(product.price * 83)}</p>
      </div>
    </div>
  )
}
