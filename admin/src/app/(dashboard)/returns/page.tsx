import styles from "./Returns.module.css";

const requests = [1, 2, 3, 4];

export default function ReturnsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Returns, warranty</h1>
          <p className={styles.subtitle}>Handle returns and warranty claims</p>
        </div>

        <button className={styles.logButton} type="button">
          Log request
        </button>
      </header>

      <section className={styles.tableCard} aria-label="Return and warranty requests">
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Request ID</th>
                <th scope="col">Customer name</th>
                <th scope="col">Order ID</th>
                <th scope="col">Product</th>
                <th scope="col">Contact number</th>
                <th scope="col">Reason</th>
                <th scope="col">Status</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request}>
                  <td>[Request ID]</td>
                  <td>[Customer name]</td>
                  <td>[Order ID]</td>
                  <td>[Product]</td>
                  <td>[Contact number]</td>
                  <td>[Reason]</td>
                  <td>[Status]</td>
                  <td>
                    <button className={styles.reviewButton} type="button">
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.reviewCard}>
        <h2 className={styles.reviewTitle}>Request review</h2>

        <label className={styles.field}>
          <span>Request ID</span>
          <input name="requestId" />
        </label>

        <label className={styles.field}>
          <span>Inspection notes</span>
          <textarea name="inspectionNotes" rows={2} />
        </label>

        <label className={styles.field}>
          <span>Decision (repair / replace / refund)</span>
          <input name="decision" />
        </label>
      </section>
    </div>
  );
}
