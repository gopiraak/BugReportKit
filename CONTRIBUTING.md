# Contributing to BugReportKit

A clear reproduction, a translation example or a documentation correction is useful even if you do not write code.

## Test the editor

1. Open the [live example](https://gopiraak.github.io/BugReportKit/) with fictional data.
2. Change a step, toggle **Test case**, and export a CSV. Check that the action order, expected result and punctuation survive the export.
3. Search [existing issues](https://github.com/gopiraak/BugReportKit/issues) before opening a new one. If you can reproduce a reported issue on another device, add your environment and observations to that issue.
4. For a new problem, use the [bug form](https://github.com/gopiraak/BugReportKit/issues/new?template=bug_report.yml). Include the shortest steps that reproduce it. Describe what you expected and what actually happened.

Use made-up names, URLs and test data. Keep client screenshots, passwords, access tokens, private bug reports and personal information out of public issues.

## Work on a change

- Pick a small issue or propose a feature with an example of the task it helps a tester complete. Discuss large changes first.
- Fork the project, clone your fork and create a branch. Open index.html directly. To test browser storage on a local origin, run the command below from the project root and open [localhost](http://127.0.0.1:8000/).

~~~sh
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Keep the editor usable offline as one HTML file. The core script holds the document model, triage rules and export formatters. The following script handles the interface and storage. Render user input as text and keep drafts on the device.

## Before opening a pull request

1. Run the command below with Node.js 20 or newer. No package installation is needed. Add a test in tests/core.test.cjs for changes to formatting, triage rules or issue links.
2. Use the relevant cases in the [browser checklist](tests/manual.md). For interface changes, check a narrow phone screen and a desktop. Include keyboard navigation and long text.
3. Open a pull request against main. Explain the problem, link any related issue and list the checks you actually ran. Include before and after screenshots for visible changes. Mention anything you could not verify.

~~~sh
node --test tests/core.test.cjs tests/assistant.test.mjs
~~~

Contributions are distributed under the project's [MIT license](LICENSE).

The assistant tests use simulated Gemini responses and a loopback server. Run them without credentials. Never include a real key or client data in a fixture.
