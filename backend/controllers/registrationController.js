import { saveRegistration } from "../services/registrationService.js";
import { sendApplyConfirmationEmail } from "../services/emailServices.js";
import { db } from "../config/db.js";
import { assignReviewerDirect } from "./adminController.js";

export const registerPaper = async (req, res) => {
  const userId = req.user.id;
  const { paperTitle, authors, tracks, country, state, city, assignedReviewerId } = req.body;
  const authorsArr = JSON.parse(authors);

  if (!req.file) {
    return res.status(400).json({ error: "Abstract file required" });
  }

  // Validate file type is PDF, DOC, or DOCX
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  if (!allowedTypes.includes(req.file.mimetype)) {
    return res.status(400).json({ error: "Only PDF, DOC, and DOCX files are allowed for abstract" });
  }

  // Validate mobile numbers length
  for (const author of authorsArr) {
    if (!author.mobile || author.mobile.length !== 10 || !/^\d{10}$/.test(author.mobile)) {
      return res.status(400).json({ error: `Invalid mobile number for author ${author.name}. Must be exactly 10 digits.` });
    }
  }

  const abstractFile = req.file.buffer;

  // Check if registration already exists for this user and paper title
  const checkExistingQuery = 'SELECT id FROM registrations WHERE userId = ? AND paperTitle = ? ORDER BY createdAt DESC LIMIT 1';

  db.query(checkExistingQuery, [userId, paperTitle], (err, existingResults) => {
    if (err) {
      console.error("DB error checking existing registration:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (existingResults.length > 0) {
      // Update existing registration record (resubmission)
      const existingId = existingResults[0].id;
      const updateQuery = `
        UPDATE registrations
        SET authors = ?, abstractBlob = ?, tracks = ?, country = ?, state = ?, city = ?, updatedAt = CURRENT_TIMESTAMP
        WHERE id = ?
      `;
      db.query(updateQuery, [JSON.stringify(authorsArr), abstractFile, tracks, country, state, city, existingId], async (updateErr, updateResult) => {
        if (updateErr) {
          console.error("DB error updating registration:", updateErr);
          return res.status(500).json({ error: "Database error" });
        }

        // No need to reassign reviewer, keep existing assignment

        try {
          // Send email to all authors
          await Promise.all(
            authorsArr.map(author =>
              sendApplyConfirmationEmail(author.email, author.name, userId, existingId, paperTitle, authorsArr)
            )
          );
          res.status(200).json({
            message: "Resubmission updated successfully",
            id: existingId
          });
        } catch (emailError) {
          console.error("Email error:", emailError);
          // Don't fail the update if email fails - just log it
          res.status(200).json({
            message: "Resubmission updated but email notification failed",
            id: existingId,
            emailError: emailError.message
          });
        }
      });
    } else {
      // Insert new registration record
      saveRegistration(
        { userId, paperTitle, authors: authorsArr, abstract: abstractFile, tracks, country, state, city },
        async (saveErr, saveResult) => {
          if (saveErr) {
            console.error("DB Insert error:", saveErr);
            return res.status(500).json({ error: "Database error" });
          }

          const paperId = saveResult.insertId;

          // Assign reviewer if assignedReviewerId is provided
          if (assignedReviewerId) {
            try {
              await assignReviewerDirect(paperId, assignedReviewerId);
            } catch (assignErr) {
              console.error("Error assigning reviewer:", assignErr);
            }
          }

          try {
            // Send email to all authors
            await Promise.all(
              authorsArr.map(author =>
                sendApplyConfirmationEmail(author.email, author.name, userId, paperId, paperTitle, authorsArr)
              )
            );
            res.status(200).json({
              message: "Registration successful",
              id: paperId
            });
          } catch (emailError) {
            console.error("Email error:", emailError);
            // Don't fail the registration if email fails - just log it
            res.status(200).json({
              message: "Registration successful but email notification failed",
              id: paperId,
              emailError: emailError.message
            });
          }
        }
      );
    }
  });
};

export const getAllRegistrations = async (req, res) => {
  try {
    // Select latest registration per userId and paperTitle to avoid duplicates on resubmission
    const sql = `
      SELECT r1.*
      FROM registrations r1
      INNER JOIN (
        SELECT userId, paperTitle, MAX(updatedAt) as maxUpdatedAt
        FROM registrations
        GROUP BY userId, paperTitle
      ) r2 ON r1.userId = r2.userId AND r1.paperTitle = r2.paperTitle AND r1.updatedAt = r2.maxUpdatedAt
      ORDER BY r1.createdAt DESC
    `;
    db.query(sql, (err, results) => {
      if (err) {
        console.error("DB Query error:", err);
        return res.status(500).json({ error: "Database error" });
      }
      // Log size of abstractBlob for debugging
      results.forEach(row => {
        console.log("Fetched abstractBlob size:", row.abstractBlob ? row.abstractBlob.length : 0);
      });
      // Parse authors JSON and convert abstractBlob to base64 string for each result
      const processedResults = results.map(row => ({
        ...row,
        authors: typeof row.authors === 'string' ? JSON.parse(row.authors) : row.authors,
        abstractBlob: row.abstractBlob ? row.abstractBlob.toString('base64') : null
      }));
      res.json(processedResults);
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
