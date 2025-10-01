# TODO: Implement Paper Status Logic for Submission and Reviewer Assignment

## Frontend Changes
- [ ] Modify PaperStatus.jsx to conditionally enable/disable "Submit Another" button based on paper statuses
- [ ] Modify PaperStatus.jsx to pass assignedReviewerId when navigating to registration page

## Backend Changes
- [ ] Modify Registration.jsx to accept assignedReviewerId and include it in form submission
- [ ] Modify registrationController.js to accept reviewerId and assign paper after saving
- [ ] Modify registrationService.js to handle reviewer assignment

## Testing
- [ ] Test the logic for enabling/disabling button
- [ ] Test reviewer assignment for new papers
