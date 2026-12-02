// Site configuration. Edit the values here, or override any of them at build
// time with the matching VITE_* environment variable (see README). In the
// GitHub Pages workflow those come from repository variables.

export default {
    // Shown in the page header and browser tab.
    title: "Challenge Run Leaderboard",

    // ID of the Google Sheet holding results: the long string between /d/ and
    // /edit in the sheet's URL. While empty, the site shows bundled sample data.
    sheetId: "",

    // Name of the tab that receives the Google Form responses.
    resultsSheet: "Results",

    // Link to the Google Form for submitting a result. While empty, the
    // submit buttons are hidden.
    formUrl: "",

    // Optional: the form's entry ID for the deck question (e.g. "entry.123456789").
    // When set, submit links on a deck's page pre-select that deck in the form.
    formDeckEntryId: "",

    // When submissions close, as an ISO 8601 date and time with a UTC offset,
    // e.g. "2026-12-15T23:59:59-05:00". The header counts down to it. Leave
    // empty for no countdown.
    challengeEndsAt: "2026-12-15T23:59:59Z",

    // The win count that claims a deck's bounty. The first verified run to
    // reach it, by submission time, claims that deck for good.
    bountyClaimWins: 10,

    // Column headers in the results tab. Matching ignores case and
    // surrounding spaces. Only "proof" is optional.
    columns: {
        timestamp: "Timestamp",
        player: "Player Name",
        deck: "Deck",
        wins: "Wins",
        proof: "Proof",
        verified: "Verified",
    },
}
