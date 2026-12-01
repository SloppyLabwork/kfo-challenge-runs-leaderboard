export async function fetchResultsCsv({ sheetId, resultsSheet }) {
    // Without a configured sheet, fall back to the bundled sample data.
    const url = sheetId
        ? `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(resultsSheet)}`
        : `${import.meta.env.BASE_URL}sample-results.csv`

    let response
    try {
        response = await fetch(url)
    } catch {
        throw new Error(
            "Could not reach the results sheet. Check that it is shared as “Anyone with the link”.",
        )
    }

    if (!response.ok) {
        throw new Error(
            `Could not load the "${resultsSheet}" tab (HTTP ${response.status}). ` +
            "Check that the sheet is shared as “Anyone with the link”.",
        )
    }

    return response.text()
}
