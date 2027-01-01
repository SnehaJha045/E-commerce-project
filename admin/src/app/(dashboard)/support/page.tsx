import styles from "./Support.module.css";

const tickets = [1, 2, 3, 4];

export default function SupportPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Support</h1>
          <p className={styles.subtitle}>Answer customer tickets</p>
        </div>

        <button className={styles.newTicketButton} type="button">
          New ticket
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.tableCard} aria-label="Support tickets">
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Ticket</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Assigned to</th>
                  <th scope="col">Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket}>
                    <td>[Ticket]</td>
                    <td>[Customer]</td>
                    <td>[Assigned to]</td>
                    <td>[Status]</td>
                    <td>
                      <button className={styles.replyButton} type="button">
                        Reply
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.replyCard}>
          <h2 className={styles.replyTitle}>Ticket reply</h2>

          <label className={styles.field}>
            <span>Assign to</span>
            <input name="assignee" />
          </label>

          <label className={styles.field}>
            <span>Message</span>
            <textarea name="message" rows={2} />
          </label>

          <label className={styles.field}>
            <span>Ticket status</span>
            <input name="ticketStatus" />
          </label>
        </section>
      </div>
    </div>
  );
}
