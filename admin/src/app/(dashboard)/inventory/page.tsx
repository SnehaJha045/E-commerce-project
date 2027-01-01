import styles from "./Inventory.module.css";

const stockRows = [1, 2, 3, 4];

export default function InventoryPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Inventory</h1>
          <p className={styles.subtitle}>Track stock for each variant</p>
        </div>

        <button className={styles.addButton} type="button">
          Add stock
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.tableCard} aria-label="Inventory list">
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Image</th>
                  <th scope="col">Name</th>
                  <th scope="col">In stock</th>
                  <th scope="col">Reserved</th>
                  <th scope="col">Alert level</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {stockRows.map((row) => (
                  <tr key={row}>
                    <td>[Image]</td>
                    <td>[Name]</td>
                    <td>[In stock]</td>
                    <td>[Reserved]</td>
                    <td>[Alert level]</td>
                    <td>
                      <button className={styles.adjustButton} type="button">
                        Adjust stock
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.formCard}>
          <h2 className={styles.formTitle}>Stock adjustment</h2>

          <label className={styles.field}>
            <span>Name</span>
            <input name="name" />
          </label>

          <label className={styles.field}>
            <span>Quantity</span>
            <input name="quantity" type="number" />
          </label>

          <label className={styles.field}>
            <span>Supplier</span>
            <input name="supplier" />
          </label>

          <label className={styles.field}>
            <span>Serial or IMEI</span>
            <input name="serialOrImei" />
          </label>
        </section>
      </div>
    </div>
  );
}
