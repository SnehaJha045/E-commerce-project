import styles from "./Products.module.css";

const products = [1, 2, 3, 4];

export default function ProductsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Products</h1>
          <p className={styles.subtitle}>Add and edit items for sale</p>
        </div>

        <button className={styles.addButton} type="button">
          Add product
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.tableCard} aria-label="Product list">
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">SKU</th>
                  <th scope="col">Price</th>
                  <th scope="col">Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product}>
                    <td>[Product]</td>
                    <td>[SKU]</td>
                    <td>[Price]</td>
                    <td>[Status]</td>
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
          <h2 className={styles.detailsTitle}>Product details</h2>

          <label className={styles.field}>
            <span>Name</span>
            <input name="name" />
          </label>

          <label className={styles.field}>
            <span>Category</span>
            <input name="category" />
          </label>

          <label className={styles.field}>
            <span>Brand</span>
            <input name="brand" />
          </label>

          <label className={styles.field}>
            <span>Price</span>
            <input name="price" type="number" />
          </label>

          <label className={styles.field}>
            <span>Images</span>
            <input name="images" />
          </label>

          <label className={styles.field}>
            <span>Warranty period</span>
            <input name="warrantyPeriod" />
          </label>
        </section>
      </div>
    </div>
  );
}
