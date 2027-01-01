import styles from "./Customers.module.css";

const customers = [1, 2, 3, 4];

export default function CustomersPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Profiles</h1>
          <p className={styles.subtitle}>See customer details and history</p>
        </div>

        <button className={styles.exportButton} type="button">
          Export customers
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.tableCard} aria-label="Customer profiles">
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Customer</th>
                  <th scope="col">Contact</th>
                  <th scope="col">Orders</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer}>
                    <td>[Customer]</td>
                    <td>[Contact]</td>
                    <td>[Orders]</td>
                    <td>
                      <button className={styles.viewButton} type="button">
                        View profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.searchCard}>
          <h2 className={styles.searchTitle}>Find a customer</h2>

          <label className={styles.field}>
            <span>Name</span>
            <input name="name" />
          </label>

          <label className={styles.field}>
            <span>Email or phone</span>
            <input name="contact" />
          </label>

          <label className={styles.field}>
            <span>Account status</span>
            <input name="accountStatus" />
          </label>
        </section>
      </div>
    </div>
  );
}
