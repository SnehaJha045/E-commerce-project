import styles from "./Promotions.module.css";

const coupons = [1, 2, 3, 4];

export default function PromotionsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Promotions</h1>
          <p className={styles.subtitle}>Create coupons and sales</p>
        </div>

        <button className={styles.createButton} type="button">
          Create coupon
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.tableCard} aria-label="Coupons">
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Code</th>
                  <th scope="col">Discount</th>
                  <th scope="col">Ends</th>
                  <th scope="col">Uses</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((coupon) => (
                  <tr key={coupon}>
                    <td>[Code]</td>
                    <td>[Discount]</td>
                    <td>[Ends]</td>
                    <td>[Uses]</td>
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
          <h2 className={styles.detailsTitle}>Coupon details</h2>

          <label className={styles.field}>
            <span>Code</span>
            <input name="code" />
          </label>

          <label className={styles.field}>
            <span>Discount</span>
            <input name="discount" />
          </label>

          <label className={styles.field}>
            <span>Start date</span>
            <input name="startDate" type="date" />
          </label>

          <label className={styles.field}>
            <span>End date</span>
            <input name="endDate" type="date" />
          </label>

          <label className={styles.field}>
            <span>Usage limit</span>
            <input name="usageLimit" type="number" />
          </label>
        </section>
      </div>
    </div>
  );
}
