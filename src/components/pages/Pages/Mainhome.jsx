import React from 'react'
import NavBar from '@/components/pages/Navbar/NavBar';
 import styles from './Mainhome.module.css'
const Mainhome = () => {
  return (
    <>
      <NavBar />
      
      <div className={styles.home}>
        <header className={styles.header}>
          <h1> YUVIRA</h1>
          <p>Your gateway to exquisite perfumes</p>
        </header>

        <section className={styles.features}>
          <h2> Features</h2>
          <div className={styles.cards}>
            <div className={styles.card}>
              <h3> Explore Inventory</h3>
              <p>Browse all available books by perfumes or category</p>
            </div>
            <div className={styles.card}>
              <h3> Add New Perfumes</h3>
              <p>Expand your collection with a simple form. Upload cover images and descriptions with ease.</p>
            </div>
          </div>
        </section>

        <section className={styles.quote}>
          <blockquote>
            “A perfume is not a luxury but one of the necessities of life to make a good impression.”
          </blockquote>
        </section>

        <footer className={styles.footer}>
          <p>Made with by a passionate learner</p>
        </footer>
      </div>
    </>
  );
};

export default Mainhome;