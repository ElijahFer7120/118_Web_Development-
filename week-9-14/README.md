###  REFLECTIONS 9 ###

to me, it's like disassembling your Computer and putting it back together to have it function smoothly. Like each component of each string serve their own purposes and how each of them handle a single command to have the website run smoothly.


### REFLECTION 14 ###
I decided to update this old show builder i made a while back in week 9 and added a few couple things. i've change the layout of the website itself and added a couple of text input to tell the users on what to do and added in a save feature to the website itself. nothing much, but it helped with the user understanding what the website does and how colorful it looks.

### IMPORTANT SUBMISSION REQUIREMENT

**DO NOT combine multiple weekly assignments in one folder or overwrite an earlier assignment again. Every week must remain in its own separate folder or clearly preserved snapshot. Separate submissions are required so the work completed for each week can be evaluated as it existed at that point in the course. Combining or replacing earlier files obscures the original evidence and makes accurate grading depend on recovering Git history, which may not always be available.**

### Instructor Comments — Week 9 Snapshot

#### Quality Work

- You separated adding, removing, and clearing behavior into distinct, clearly named functions.
- The original show-list interaction correctly added and removed items and returned focus to the input.
- The reflection connects the individual functions to the components of a larger working system.

#### Suggested Improvements

- Explain more specifically which responsibilities were assigned to `addShow`, `createRemoveShowButton`, and `clearshowinput`.

### Instructor Comments — Week 14 Snapshot

#### Quality Work

- The improved layout, instructions, empty-list message, and visual hierarchy make the application easier to understand.
- Saving and restoring the list with `localStorage` provides useful continuity between page loads.
- The final structure uses separate functions for updating, validating, saving, restoring, and removing list entries.

#### Suggested Improvements

- Check for an existing show before appending it to the list; currently the duplicate warning appears after the duplicate has already been added.
- Match the HTML class `input-group` to the CSS selector `.input-row` if that responsive layout rule is intended to apply.
- Use separate submission folders for future assignments as required above.