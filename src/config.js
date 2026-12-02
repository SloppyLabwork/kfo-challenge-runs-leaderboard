import defaults from "../leaderboard.config.js"

const env = import.meta.env
const params = new URLSearchParams(window.location.search)

function pick(envValue, fallback) {
    return envValue && envValue.trim() ? envValue.trim() : fallback
}

export const config = {
    title: pick(env.VITE_TITLE, defaults.title),
    // ?sheetId=... overrides the configured sheet, which is handy for testing.
    sheetId: params.get("sheetId") || pick(env.VITE_SHEET_ID, defaults.sheetId),
    resultsSheet: pick(env.VITE_RESULTS_SHEET, defaults.resultsSheet),
    formUrl: pick(env.VITE_FORM_URL, defaults.formUrl),
    formDeckEntryId: pick(env.VITE_FORM_DECK_ENTRY_ID, defaults.formDeckEntryId),
    challengeEndsAt: pick(env.VITE_CHALLENGE_ENDS_AT, defaults.challengeEndsAt),
    bountyClaimWins: Number.parseInt(pick(env.VITE_BOUNTY_CLAIM_WINS, String(defaults.bountyClaimWins)), 10),
    columns: defaults.columns,
}
