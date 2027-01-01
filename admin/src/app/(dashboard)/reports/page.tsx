import styles from "./Reports.module.css";

const reports = [1, 2, 3, 4];

export default function ReportsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Reports</h1>
          <p className={styles.subtitle}>Review sales, profit and stock</p>
        </div>

        <button className={styles.exportButton} type="button">
          Export report
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.tableCard} aria-label="Reports list">
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Report</th>
                  <th scope="col">Date range</th>
                  <th scope="col">Last run</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report}>
                    <td>[Report]</td>
                    <td>[Date range]</td>
                    <td>[Last run]</td>
                    <td>
                      <button className={styles.openButton} type="button">
                        Open
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.optionsCard}>
          <h2 className={styles.optionsTitle}>Report options</h2>

          <label className={styles.field}>
            <span>Report type</span>
            <input name="reportType" />
          </label>

          <label className={styles.field}>
            <span>From</span>
            <input name="from" type="date" />
          </label>

          <label className={styles.field}>
            <span>To</span>
            <input name="to" type="date" />
          </label>

          <label className={styles.field}>
            <span>Export format</span>
            <input name="exportFormat" />
          </label>
        </section>
      </div>
    </div>
  );
}
