import styles from "./Shipping.module.css";

const shipments = [1, 2, 3, 4];

export default function ShippingPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Shipping</h1>
          <p className={styles.subtitle}>Set delivery areas and track shipments</p>
        </div>

        <button className={styles.addButton} type="button">
          Add delivery area
        </button>
      </header>

      <section className={styles.tableCard} aria-label="Shipment list">
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Customer name</th>
                <th scope="col">Order ID</th>
                <th scope="col">Delivery address</th>
                <th scope="col">Contact number</th>
                <th scope="col">Courier</th>
                <th scope="col">Tracking no.</th>
                <th scope="col">Shipping status</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {shipments.map((shipment) => (
                <tr key={shipment}>
                  <td>[Customer name]</td>
                  <td>[Order ID]</td>
                  <td>[Delivery address]</td>
                  <td>[Contact number]</td>
                  <td>[Courier]</td>
                  <td>[Tracking no.]</td>
                  <td>[Shipping status]</td>
                  <td>
                    <button className={styles.updateButton} type="button">
                      Update tracking
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.areaCard}>
        <h2 className={styles.areaTitle}>Delivery area</h2>

        <label className={styles.field}>
          <span>Area name</span>
          <input name="areaName" />
        </label>

        <label className={styles.field}>
          <span>Fee</span>
          <input name="fee" type="number" />
        </label>

        <label className={styles.field}>
          <span>Courier</span>
          <input name="courier" />
        </label>

        <label className={styles.field}>
          <span>Delivery time</span>
          <input name="deliveryTime" />
        </label>
      </section>
    </div>
  );
}
