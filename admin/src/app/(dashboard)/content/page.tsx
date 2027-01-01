import styles from "./Content.module.css";

const contentItems = [1, 2, 3, 4];

export default function ContentPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Content</h1>
          <p className={styles.subtitle}>Edit banners and policy pages</p>
        </div>

        <button className={styles.addButton} type="button">
          Add banner
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.tableCard} aria-label="Pages and banners">
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Page or banner</th>
                  <th scope="col">Placement</th>
                  <th scope="col">Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {contentItems.map((item) => (
                  <tr key={item}>
                    <td>[Page or banner]</td>
                    <td>[Placement]</td>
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
          <h2 className={styles.detailsTitle}>Page or banner</h2>

          <label className={styles.field}>
            <span>Title</span>
            <input name="title" />
          </label>

          <label className={styles.field}>
            <span>Image</span>
            <input name="image" />
          </label>

          <label className={styles.field}>
            <span>Placement</span>
            <input name="placement" />
          </label>

          <label className={styles.field}>
            <span>Publish date</span>
            <input name="publishDate" type="date" />
          </label>
        </section>
      </div>
    </div>
  );
}
