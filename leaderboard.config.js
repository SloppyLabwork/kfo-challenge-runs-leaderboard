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
