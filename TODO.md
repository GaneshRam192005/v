# TODO for Paper Re-submission and Reviewer Assignment

## Completed Tasks
- [x] Fix registrationController.js to accept assignedReviewerId instead of assignedReviewerName
- [x] Update assignment logic to directly assign reviewer using ID on re-submission
- [x] Confirm download abstract feature is present in ReviewerDashboard

## Pending Tasks
- [ ] Test the re-submission flow: Submit a paper, set status to accepted_with_major_revision, re-submit, check if assigned to same reviewer
- [ ] Verify resubmitted paper appears in reviewer dashboard
- [ ] Ensure download abstract works for resubmitted papers

## Notes
- Re-submission navigates from PaperStatus.jsx to Registration.jsx with prefilled data and assignedReviewerId
- On registration, if assignedReviewerId provided, assigns directly to that reviewer
- ReviewerDashboard fetches all assigned papers, including resubmitted ones
- Download abstract is implemented in ReviewerDashboard
