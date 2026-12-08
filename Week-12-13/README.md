### REFLECTION 12 ###

thinking about helped me understand how certain websites and apps handle junk data and try to avoid them anyway possible. which could possible help me with my capstone website project i'm working on 





### DOCUMENTATION ###
- compressed the image size for better performance and optimization. It may look a little crusty but it's optimized.
- added in a new fade-in animation for background. I also changes the container Background to somewhat match the image itself. 
- there were a couple of bugs i found out when i made my fade animation. normally I would ask ai to help me fix it but i decided to move the code for background image from 'body' to 'body: :before.
- added a debounce function to avoid any unnecessary junk for better optimization 


### REFLECTION 13 ###

"it's honestly like applying the concept of murphy's law into making the program. when you thought you made the most secured and robust function into your website, only for it to show a couple of imperfections and some *vulnerabilities (like my spelling) that can be easily mess all of that hard work you made."

### IMPORTANT SUBMISSION REQUIREMENT

**DO NOT combine multiple weekly assignments in one folder or overwrite an earlier assignment again. Every week must remain in its own separate folder or clearly preserved snapshot. Separate submissions are required so the work completed for each week can be evaluated as it existed at that point in the course. Combining or replacing earlier files obscures the original evidence and makes accurate grading depend on recovering Git history, which may not always be available.**

### Instructor Comments — Week 12 Snapshot

#### Quality Work

- The 300-millisecond debounce reduces repeated filtering while the user is still typing.
- The performance note identifies file size, repeated work, animation, and the reason for the optimization.
- The search remains functional after the performance improvements.

#### Suggested Improvements

- Give the exact image optimization result, such as the before-and-after file size, so the performance improvement is measurable.
- Remove unused state such as `filteredRiders`, which is declared but never used.

### Instructor Comments — Week 13 Snapshot

#### Quality Work

- Input normalization makes searches reliable across differences in capitalization, spaces, and hyphens.
- Displaying values with `textContent` avoids inserting user-controlled content as HTML.
- Testing confirmed that unexpected text produces a clear no-results message without breaking the page.

#### Suggested Improvements

- Expand the reliability note to identify at least two specific risks, what could happen, and how each protection addresses the risk.
- Add a visible explanation of accepted search formatting if the application needs to guide users more clearly.