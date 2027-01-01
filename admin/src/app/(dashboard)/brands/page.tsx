import styles from "./Brands.module.css";

const brands = [
  "[Brand name]",
  "[Brand name]",
  "[Brand name]",
  "[Brand name]",
];

export default function BrandsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Brands</h1>
          <p className={styles.subtitle}>Manage product brands</p>
        </div>

        <button className={styles.addButton} type="button">
          Add brand
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.tableCard} aria-label="Brand list">
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Brand name</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>

              <tbody>
                {brands.map((brand, index) => (
                  <tr key={`${brand}-${index}`}>
                    <td>{brand}</td>
                    <td>
                      <button className={styles.editButton} type="button">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.detailsCard}>
          <h2 className={styles.detailsTitle}>Brand details</h2>

          <label className={styles.label} htmlFor="brand-name">
            Brand name
          </label>
          <input className={styles.input} id="brand-name" name="brandName" />
        </section>
      </div>
    </div>
  );
}
