# Domain — Growth OS (Google Sheets dashboard + Apps Script)

## Facts (stable)
- Tracks Reddit, SEO, YouTube, App Store and GA4/Search Console channels.
- Target sheets by their actual tab name. For columns with a blank header, use the column index.
- Deliver changes through the Drive connector + Apps Script, not by editing directly in the browser.

## Lead agent
- Claude (has the Google Drive/Sheets connectors). Codex reviews script diffs.

## Key files
- Use the task’s explicit script export or diff. Stop if the project or target tab cannot be identified. Record the reviewed revision and tab on the board.
