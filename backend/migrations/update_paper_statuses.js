export const updatePaperStatuses = (db) => {
  // Update registrations table status enum
  const updateRegistrationsQuery = `
    ALTER TABLE registrations
    MODIFY COLUMN status ENUM('submitted', 'under_review', 'accepted', 'accepted_with_minor_revision', 'accepted_with_major_revision', 'rejected', 'published') DEFAULT 'submitted'
  `;

  db.query(updateRegistrationsQuery, (err) => {
    if (err) {
      console.error("Error updating registrations status enum:", err);
    } else {
      console.log("Registrations status enum updated successfully");
    }
  });

  // Update paper_reviews table status enum
  const updateReviewsQuery = `
    ALTER TABLE paper_reviews
    MODIFY COLUMN status ENUM('under_review', 'accepted', 'accepted_with_minor_revision', 'accepted_with_major_revision', 'rejected', 'published') NOT NULL
  `;

  db.query(updateReviewsQuery, (err) => {
    if (err) {
      console.error("Error updating paper_reviews status enum:", err);
    } else {
      console.log("Paper_reviews status enum updated successfully");
    }
  });
};
