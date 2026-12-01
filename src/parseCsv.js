export function parseCsvRows(csvText) {
    if (!csvText || !csvText.trim()) return []

    const rows = [[]]
    let current = ""
    let inQuotes = false

    for (let i = 0; i < csvText.length; i++) {
        const char = csvText[i]
        const next = csvText[i + 1]

        if (inQuotes) {
            if (char === '"' && next === '"') {
                current += '"'
                i++
            } else if (char === '"') {
                inQuotes = false
            } else {
                current += char
            }
        } else if (char === '"') {
            inQuotes = true
        } else if (char === ",") {
            rows[rows.length - 1].push(current.trim())
            current = ""
        } else if (char === "\n" || (char === "\r" && next === "\n")) {
            rows[rows.length - 1].push(current.trim())
            current = ""
            if (char === "\r") i++
            rows.push([])
        } else {
            current += char
        }
    }

    if (current.length > 0 || rows[rows.length - 1].length > 0) {
        rows[rows.length - 1].push(current.trim())
    }

    return rows.filter(row => row.some(cell => cell.length > 0))
}
