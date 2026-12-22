# Gemini assistant

[Open the editor](https://gopiraak.github.io/BugReportKit/) and choose **Gemini assistant** under **Bug details**. Start with the fictional sorting example. A new draft needs at least one title, step or result.

## On Android and other browsers

1. Pick a task. Expand **Review prompt and report text** to see exactly what will be copied. Close the assistant to remove anything private from the report.
2. Tap **Copy prompt**, then **Open Gemini**. Paste the prompt in Gemini and send it yourself. The link opens a blank chat without putting the report into a URL.
3. Copy Gemini's entire JSON answer, including the braces. Return to the editor and paste it under **Gemini reply**.
4. Choose **Review reply**. Check the meaning, numbers, quoted interface labels and steps. Apply only if correct. If the reply cannot be read, ask for just the requested JSON object.
5. **Undo AI edit** restores the previous draft until the next manual edit, new suggestion applied or report change. Save or export work that matters before using the assistant.

For Tamil input, try the actual result “விலை தவறாக உள்ளது” and choose **Translate Tamil to English**. A suitable translation would be “The price is incorrect.”

| Task | Fields that may change |
| --- | --- |
| Write a bug title | Only the title |
| Generate a test case | A separate unsaved draft with title, steps and expected result. The device, URL, severity and priority carry over. The actual result is cleared and status starts at Not run. |
| Estimate severity | Low, High or Critical with a reason shown in review. The priority stays unchanged. |
| Correct grammar | Filled title, steps and results |
| Translate Tamil to English | Filled title, steps and results, preserving the number of nonempty steps |

Test generation creates a manual checklist. Check that the suggested steps are possible before using it.

## Optional direct generation

**On device.** If the browser reports an installed, ready [Prompt API](https://developer.chrome.com/docs/ai/prompt-api) model, the editor offers **Generate on device** for supported tasks. Chrome uses Gemini Nano. The editor does not initiate a model download. For Tamil text or translation, use the copy workflow or the local API server.

**Local API server.** On your own computer, download and extract the repository or clone it. Use Node.js 20 or later. No packages are required. Create a key in [Google AI Studio](https://aistudio.google.com/apikey). Check [pricing and data use](https://ai.google.dev/gemini-api/docs/pricing) before sending data. In Bash from the repository root run the following commands. The first command reads the key without printing it or writing it into the command line.

~~~bash
read -rsp "Gemini API key " GEMINI_API_KEY
export GEMINI_API_KEY
node server.mjs
~~~

Open [the local editor](http://127.0.0.1:8787/) on that computer. Start with the fictional example. Review the prompt and choose **Send to Gemini API**. The response goes to review before you can apply it. Stop the server with Ctrl+C and run `unset GEMINI_API_KEY`. The default model is `gemini-3.1-flash-lite`. To use another compatible model set `GEMINI_MODEL` before starting the server.

The server listens only on 127.0.0.1. Keep it on your own computer. Do not expose it to the public or commit a key. The hosted GitHub Pages site does not run this server. Saved drafts are separate for each browser origin.

## Privacy and troubleshooting

The prompt contains the current title, nonempty steps, expected and actual results. It omits URL and environment fields, saved reports and other browser data. Sensitive text pasted into an included field will still be present. Use fictional or anonymized reports. Free-tier content may be used by Google to improve its products.

- If no direct generation button appears, use the copy workflow.
- For quota errors, check AI Studio limits before retrying. For other API errors, verify the server key and model availability. Do not share your key in a screenshot, report or issue.
- If the answer is incomplete, shorten the input. The editor limits input to 12,000 serialized characters and replies to 32,000 characters, with up to 50 steps.
- Closing the assistant cancels the browser's wait. A request already sent to a service may still be processed.
