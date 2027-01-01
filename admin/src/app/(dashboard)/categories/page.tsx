import styles from "./Categories.module.css";

const categories = [
  "[Category name]",
  "[Category name]",
  "[Category name]",
  "[Category name]",
];

export default function CategoriesPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Categories</h1>
          <p className={styles.subtitle}>Group products and set spec fields</p>
        </div>

        <button className={styles.addButton} type="button">
          Add category
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.tableCard} aria-label="Category list">
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Category name</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category, index) => (
                <tr key={`${category}-${index}`}>
                  <td>{category}</td>
                  <td>
                    <button className={styles.editButton} type="button">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className={styles.detailsCard}>
          <h2 className={styles.detailsTitle}>Category details</h2>
          <label className={styles.label} htmlFor="category-name">
            Category name
          </label>
          <textarea
            className={styles.input}
            id="category-name"
            name="categoryName"
            rows={2}
          />
        </section>
      </div>
    </div>
  );
}
