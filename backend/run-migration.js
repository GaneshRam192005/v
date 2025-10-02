import { db } from "./config/db.js";
import { updatePaperStatuses } from "./migrations/update_paper_statuses.js";

console.log("Running paper status update migration...");

updatePaperStatuses(db);

// Close the database connection after a short delay to allow queries to complete
setTimeout(() => {
  db.end((err) => {
    if (err) {
      console.error("Error closing database connection:", err);
    } else {
      console.log("Database connection closed. Migration completed.");
    }
    process.exit(err ? 1 : 0);
  });
}, 2000);
