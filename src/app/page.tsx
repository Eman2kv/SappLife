import styles from "./page.module.css";

export default function Home() {
  const produits = [
    { id: 1, nom: "Veste en jean", prix: 30, image: "/produit1.jpg" },
    { id: 2, nom: "Sac à main", prix: 45, image: "/produit2.jpg" },
    { id: 3, nom: "Chaussures", prix: 60, image: "/produit3.jpg" },
    { id: 4, nom: "Casquette", prix: 15, image: "/produit4.jpg" },
    { id: 5, nom: "Pull", prix: 25, image: "/produit5.jpg" },
  ];

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <h1 className={styles.title}>SappLife</h1>
        <input 
          type="text" 
          placeholder="Rechercher un produit..." 
          className={styles.search}
        />
      </header>

      {/* Grille de produits */}
      <main className={styles.main}>
        <div className={styles.grid}>
          {produits.map(produit => (
            <div key={produit.id} className={styles.card}>
              <img src={produit.image} alt={produit.nom} className={styles.image} />
              <h3>{produit.nom}</h3>
              <p>€{produit.prix}</p>
              <button className={styles.button}>Ajouter au panier</button>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        © 2025 SappLife - Tous droits réservés
      </footer>
    </div>
  );
}
