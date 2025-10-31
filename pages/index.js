import Head from 'next/head'
import ProductCard from '../src/components/ProductCard'
import SidebarFilter from '../src/components/SidebarFilter'
import styles from '../styles/PLP.module.css'
import Header from '../src/components/Header'
import Footer from '../src/components/Footer'


export default function PLP({ products }) {
  const title = 'Discover Our Products'
  const description = 'Product listing page with filters built for Appscrip assignment.'

  return (
    <>
      <Header />

      <main className={styles.page}>
        {/* HEADER */}
        <header className={styles.header}>
          <h1>{title}</h1>
        </header>

        <div className={styles.layout}>
          {/* FILTER SIDEBAR */}
          <aside className={styles.sidebar}>
            <SidebarFilter />
          </aside>

          {/* PRODUCT GRID */}
          <section className={styles.grid}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        </div>

        {/* FOOTER */}
        <Footer />
      </main>
    </>
  )
}

export async function getServerSideProps() {
  const res = await fetch('https://fakestoreapi.com/products')
  const products = await res.json()
  return { props: { products } }
}
