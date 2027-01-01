import styles from "./Reviews.module.css";

const reviews = [1, 2, 3, 4];

export default function ReviewsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Reviews</h1>
          <p className={styles.subtitle}>Moderate ratings and questions</p>
        </div>

        <button className={styles.exportButton} type="button">
          Export reviews
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.tableCard} aria-label="Customer reviews">
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Customer</th>
                  <th scope="col">Contact</th>
                  <th scope="col">Ratings</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map((review) => (
                  <tr key={review}>
                    <td>[Customer]</td>
                    <td>[Contact]</td>
                    <td>[Ratings]</td>
                    <td>
                      <button className={styles.moderateButton} type="button">
                        Moderate
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.moderationCard}>
          <h2 className={styles.moderationTitle}>Moderation</h2>

          <label className={styles.field}>
            <span>Rating filter</span>
            <input name="ratingFilter" />
          </label>

          <label className={styles.field}>
            <span>Reply to customer</span>
            <textarea name="reply" rows={2} />
          </label>

          <label className={styles.field}>
            <span>Decision (approve / hide)</span>
            <input name="decision" />
          </label>
        </section>
      </div>
    </div>
  );
}
