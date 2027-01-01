import styles from "./Orders.module.css";

const orders = [1, 2, 3, 4];

export default function OrdersPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Orders</h1>
          <p className={styles.subtitle}>Follow orders from pending to delivered</p>
        </div>

        <button className={styles.createButton} type="button">
          Create order
        </button>
      </header>

      <section className={styles.tableCard} aria-label="Orders list">
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Order ID</th>
                <th scope="col">Customer</th>
                <th scope="col">Address</th>
                <th scope="col">Product</th>
                <th scope="col">Status</th>
                <th scope="col">Payment status</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order}>
                  <td>[Order ID]</td>
                  <td>[Customer]</td>
                  <td>[Address]</td>
                  <td>[Product]</td>
                  <td>[Status]</td>
                  <td>[Payment status]</td>
                  <td>
                    <button className={styles.updateButton} type="button">
                      Update status
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.filterCard}>
        <h2 className={styles.filterTitle}>Filter orders</h2>

        <label className={styles.field}>
          <span>Order ID</span>
          <input name="orderId" />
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
