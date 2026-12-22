# Browser acceptance checklist

Use a fresh browser profile with fictional data. Repeat on desktop and phone.

| Action | Expected outcome |
| --- | --- |
| Open the editor at 320, 390 and 1280 CSS pixels | No horizontal page scroll. Preview is reachable. |
| Add a long fourth step and remove the second | Remaining steps wrap and are renumbered in both views. |
| Select a blocked core task affecting most users | Suggestion is Critical and P0. Apply updates both selectors. |
| Save, reload, open Saved reports and edit the entry | Saved fields reappear. Saving an edit updates the same entry. |
| Edit a step, choose New report, then cancel | Unsaved edit remains. |
| Start a blank report and try exporting | Incomplete report is blocked with guidance. |
| Switch a complete report to Test case | Expected result is retained. Actual result is omitted. Status is Not run. |
| Copy Markdown with clipboard access denied | A manual copy dialog appears. |
| Export both formats with commas, quotes, Tamil and line breaks | Text remains legible. CSV has one header row and one data row. |
| Enter a repository in the GitHub dialog | Review link targets the correct issue page. Inspect without posting. |
| Delete a saved test draft and reload | The deleted draft stays absent. |

## Gemini assistant

Use fictional data. A live API key is optional.

1. Open the assistant with a blank report. Expect guidance to add text first.
2. Load the example. Expand the prompt and check the separate URL and environment fields are absent. Change tasks and check the reply and preview clear.
3. For a title, paste invalid text and check for an error. Then paste `{"title":"A–Z sort leaves Coffee Scale last"}`. Verify the report changes only after approval. Undo and check the old title returns.
4. Try `{"severity":"High","reason":"Sorting fails."}`. Review and confirm that priority is unchanged.
5. Save the original, generate a test with `{"title":"Verify sorting","steps":["Open products","Sort A–Z"],"expected":"Coffee Scale comes first."}`, save it, and confirm both drafts exist.
6. Test Tamil and grammar corrections. Reject a changed number of steps. Check a long string at phone width.
7. When available, run the direct modes with the fictional example, cancel mid-request and check that no stale reply appears on reopening.
