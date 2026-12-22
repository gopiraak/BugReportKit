# BugReportKit

[**Open the live editor**](https://gopiraak.github.io/BugReportKit/) · [Report a bug](https://github.com/gopiraak/BugReportKit/issues/new?template=bug_report.yml) · [Contribute](CONTRIBUTING.md) · [Release notes](CHANGELOG.md)

Write a bug report once, then reuse the same steps to check the fix. BugReportKit runs in your browser on desktop and mobile. The offline editor requires no account, build step or API key.

[![The editor shows the steps for an A–Z sorting bug beside a live preview of the report.](docs/kit-editor.jpg)](https://gopiraak.github.io/BugReportKit/)

## Gemini assistant

Choose **Gemini assistant** in the editor to draft a title, generate a manual test case, estimate severity, correct grammar or translate Tamil to English. Review the proposed changes before applying them.

On phones, copy the prepared prompt into Gemini and paste its JSON reply back into the editor. Compatible desktop browsers with a ready on-device model can generate directly. An optional local Node.js server supports the Gemini API. The public site contains no API key.

[Setup, examples and privacy guide](docs/gemini.md)

## Try the sorting example

1. [Open BugReportKit](https://gopiraak.github.io/BugReportKit/). The example shows a fictional store where Coffee Scale appears after Espresso Maker even after sorting A–Z.
2. Edit a step or change the expected order. Check the preview as you type. On a phone, tap **Preview** to jump to it.
3. Switch to **Test case**. The reproduction steps and expected result stay in place. The previous failure disappears so another tester can check the fix.
4. Choose **Copy Markdown** for an issue or **Export** for a Markdown or CSV file. The test case is a manual checklist. It starts at **Not run**.

<details>
<summary>See the regression test generated from this report</summary>

<img src="docs/kit-testcase.jpg" width="380" alt="Regression test with three sorting steps, the expected product order and Not run status">

</details>

## Write a report

Choose **New report**. Describe what went wrong and where. Add one action per step, then record the expected and actual results separately. Include a page URL and your device, OS and browser version when relevant.

**Suggest severity & priority** uses the impact and number of affected users you select. Adjust the suggestion to match your team's rules. **Save report** keeps a draft in this browser. Open **Saved reports** to edit it or load the example again.

## Run offline

Download [index.html](https://raw.githubusercontent.com/gopiraak/BugReportKit/main/index.html) using **Save as** and open it in a browser. The editor, styles and icons are in that one file. Opening a GitHub issue requires internet access.

## Privacy and sharing

- The assistant includes the current title, steps and results in a prompt. Review it first. Sending a prompt to Gemini shares it with Google. Use fictional or anonymized data.

- Saved reports use unencrypted browser storage. Clearing site data, using a private window or switching devices can make drafts unavailable. Storage for local files varies by browser. Export important work.
- Remove confidential information, tokens and customer details before sharing. The GitHub button prepares a draft for a repository you choose. Opening the link sends its title and body to GitHub in the URL, which can appear in browser history.
- Review the draft before submitting. If a link is too long or a repository requires a template, paste the Markdown into GitHub manually.

## Help improve BugReportKit

Try the example on your phone, check that CSV preserves text in your language, or add a regression test. See the [contribution guide](CONTRIBUTING.md), [browser checklist](tests/manual.md) and [open issues](https://github.com/gopiraak/BugReportKit/issues).

Run the automated checks with Node.js 20 or newer from the project root.

~~~sh
node --test tests/core.test.cjs tests/assistant.test.mjs
~~~

## License

[MIT](LICENSE)
