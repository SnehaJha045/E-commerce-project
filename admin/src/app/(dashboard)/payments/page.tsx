import styles from "./Payments.module.css";

const payments = [1, 2, 3, 4];

export default function PaymentsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Payments</h1>
          <p className={styles.subtitle}>Check payments and refunds</p>
        </div>

        <button className={styles.exportButton} type="button">
          Export payments
        </button>
      </header>

      <section className={styles.tableCard} aria-label="Payments list">
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Customer name</th>
                <th scope="col">Order ID</th>
                <th scope="col">Delivery address</th>
                <th scope="col">Contact number</th>
                <th scope="col">Payment method</th>
                <th scope="col">Payment status</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment}>
                  <td>[Customer name]</td>
                  <td>[Order ID]</td>
                  <td>[Delivery address]</td>
                  <td>[Contact number]</td>
                  <td>[Payment method]</td>
                  <td>[Payment status]</td>
                  <td>
                    <button className={styles.viewButton} type="button">
                      View payment
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.filterCard}>
        <h2 className={styles.filterTitle}>Filter payments</h2>

        <label className={styles.field}>
          <span>Method</span>
          <input name="method" />
        </label>

        <label className={styles.field}>
          <span>Status</span>
          <input name="status" />
        </label>

        <label className={styles.field}>
          <span>Date range</span>
          <input name="dateRange" />
        </label>
      </section>
    </div>
  );
}
