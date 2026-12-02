# KFO Challenge Runs Leaderboard

A static leaderboard for the [KeyForge Online](https://gamefound.com/en/projects/yellow-king/keyforge-online) demo's Challenge Runs. Players race to collect the most wins across the 20 Challenge Run decks. The main page lists every deck's record holder and promotes the player with the most total wins as the Highest Bounty. Each deck's page shows its Gold, Silver and Bronze results and who claimed its bounty, and each player's page shows the runs that make up their total.

Results come from a Google Sheet fed by a Google Form. Moderators verify rows in the sheet, and only verified rows appear on the site.

## How results are ranked

- **Decks:** more wins ranks higher, and ties go to the earlier submission. A player can hold more than one rank on the same deck.
- **Players:** a player's total is the sum of their best verified run on each deck. Ties go to whoever completed their total first. Player names match regardless of case.
- **Bounties:** the first verified run, by submission time, to reach `bountyClaimWins` wins (10 by default) claims that deck's bounty. Claimed decks are starred on the main page, and the claimer is shown on the deck's page even if later runs push them out of the top three.
- Rows that are not marked verified are hidden. A deck's page shows how many submissions are awaiting verification.

## Google Sheet setup

1. Create a Google Form with questions for the player's name, the deck (a dropdown of the 20 deck names), the win count and, optionally, a proof link.
2. Link the form to a Google Sheet and name the responses tab `Results`.
3. Add a `Verified` column to that tab. A checkbox column works well.
4. Share the sheet: **Share > General access > Anyone with the link** (Viewer).

The site reads these columns from the results tab:

| Column | Description |
|---|---|
| **Timestamp** | When the result was submitted. Breaks ties between equal win counts. |
| **Player Name** | Shown on the leaderboard. |
| **Deck** | The deck's name. Matching ignores case, punctuation and quote style. |
| **Wins** | The number of wins in the run. |
| **Proof** | Optional link to a screenshot or video, for moderators checking a result. It is not shown on the site. |
| **Verified** | The row counts when this is `TRUE`, `yes`, `y`, `1`, `x` or `verified`. |

If your form's question titles differ, change the column names in `leaderboard.config.js`. Everything in the sheet is publicly readable, so don't collect anything in it that you wouldn't publish.

## Configuration

Settings live in [`leaderboard.config.js`](leaderboard.config.js). Each can be overridden at build time by an environment variable, which the GitHub Pages workflow fills from repository variables.

| Setting | Environment variable | Repository variable | Description |
|---|---|---|---|
| `title` | `VITE_TITLE` | `LEADERBOARD_TITLE` | Page title |
| `sheetId` | `VITE_SHEET_ID` | `SHEET_ID` | The sheet's ID: the string between `/d/` and `/edit` in its URL |
| `resultsSheet` | `VITE_RESULTS_SHEET` | `RESULTS_SHEET` | Name of the responses tab |
| `formUrl` | `VITE_FORM_URL` | `FORM_URL` | Link to the submission form |
| `formDeckEntryId` | `VITE_FORM_DECK_ENTRY_ID` | `FORM_DECK_ENTRY_ID` | Optional. The form's entry ID for the deck question, e.g. `entry.123456789`, so links from a deck's page pre-select that deck |
| `challengeEndsAt` | `VITE_CHALLENGE_ENDS_AT` | `CHALLENGE_ENDS_AT` | When submissions close, e.g. `2026-12-15T23:59:59-05:00`. The header counts down to it. Leave empty for no countdown |
| `bountyClaimWins` | `VITE_BOUNTY_CLAIM_WINS` | `BOUNTY_CLAIM_WINS` | The win count that claims a deck's bounty. Defaults to `10` |

While `sheetId` is empty the site shows bundled sample data with a banner saying so. While `formUrl` is empty the submit buttons are hidden.

To find the deck entry ID, open the form's menu, choose **Get pre-filled link**, pick a deck, and copy the `entry.NNN` name from the generated link.

For testing, `?sheetId=...` in the page URL overrides the configured sheet.

## Development

Requires Node.js 18 or later.

```bash
npm install
npm run dev     # local dev server
npm test        # ranking and parsing tests
npm run build   # production build in dist/
```

## Deploying to GitHub Pages

The workflow in `.github/workflows/deploy.yml` tests, builds and deploys on every push to `main`. 
1. In the repository, go to **Settings > Pages** and set **Source** to **GitHub Actions**.
2. Optionally add the repository variables above under **Settings > Secrets and variables > Actions > Variables**.
3. Push to `main`.

The deck list is defined in `src/decks.js`.
