# BugReportKit
Open-source QA toolkit for bug reporting, test case management and software testing automation.

Turn a defect into a readable bug report and a repeatable regression test. The editor runs in one HTML file with no build step, external assets, account, or API key.

## Try it

Open **index.html** in a recent browser. The included example shows an A–Z sorting error on a fictional store. Edit it directly or choose **New report**.

1. Describe the problem in the title. Add the affected page URL if relevant.
2. Enter one action per step. Put observations under **Actual result**.
3. Describe the correct result and add device, OS, and browser or app version.
4. Choose **Suggest severity & priority** to estimate urgency from impact and reach. You can override both fields. These are simple rules, not a platform's official rating.
5. Check **Preview**. On a phone, tap the Preview button to jump down. The **Test case** tab reuses your steps and expected result, omits the observed failure and starts with “Not run”. It generates a manual checklist and does not execute tests.
6. Save the draft, copy Markdown or export the selected view to Markdown or UTF-8 CSV.

## Storage and sharing

Save report stores the underlying report in browser local storage. Reopening and saving an existing report updates that entry. Use New report for a separate entry. Find saved drafts and the original example in **Saved reports**. Clearing site data, switching devices or using private browsing can lose drafts. Local file storage varies by browser. Export important work before leaving.

Do not enter secrets or confidential client data. Local storage is unencrypted. The GitHub button builds a draft using an owner/repository name. Opening the link sends the title and body to GitHub as URL parameters, which can appear in browser history. Check the destination and content before posting. For long links, restricted repositories or issue templates, copy Markdown into GitHub manually. No issue is submitted automatically.

## Development

The inline core script contains the data model, triage rules, formatters and issue link builder. The next script controls the editor and storage. Edit index.html directly. Run the tests with Node.js 20 or newer from the project root.

~~~sh
node --test tests/core.test.cjs
~~~

For browser checks see [tests/manual.md](tests/manual.md). Contributions are welcome. Include a reproducible example and tests for changed behavior. Use fictional data in screenshots and issues.

## License

[MIT](LICENSE)
