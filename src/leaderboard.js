import { parseCsvRows } from "./parseCsv.js"

const VERIFIED_VALUES = new Set(["true", "yes", "y", "1", "x", "verified", "✓", "✔"])

// Compare names on letters and digits only, so quote styles, hyphens and
// spacing differences between the form and the site don't break matching.
export function normalizeName(name) {
    return String(name ?? "").toLowerCase().replace(/[^a-z0-9]/g, "")
}

function safeUrl(value) {
    return /^https?:\/\//i.test(value) ? value : ""
}

/**
 * Turn the results tab's CSV into result objects. Throws if a required
 * column is missing, so a renamed form question fails loudly.
 */
export function parseResults(csvText, columns) {
    const rows = parseCsvRows(csvText)
    if (rows.length === 0) return []

    const headers = rows[0].map(header => header.trim().toLowerCase())
    const indexOf = key => headers.indexOf(columns[key].trim().toLowerCase())

    const index = {}
    for (const key of ["timestamp", "player", "deck", "wins", "verified"]) {
        index[key] = indexOf(key)
        if (index[key] === -1) {
            throw new Error(`The results sheet has no "${columns[key]}" column.`)
        }
    }
    index.proof = columns.proof ? indexOf("proof") : -1

    const results = []
    rows.slice(1).forEach((row, order) => {
        const player = row[index.player] || ""
        const wins = Number.parseInt(row[index.wins], 10)
        if (!player || !Number.isFinite(wins) || wins < 0) return

        const timestampText = row[index.timestamp] || ""
        const time = Date.parse(timestampText)

        results.push({
            player,
            deckKey: normalizeName(row[index.deck]),
            wins,
            timestampText,
            time: Number.isNaN(time) ? null : time,
            order,
            proof: index.proof === -1 ? "" : safeUrl(row[index.proof] || ""),
            verified: VERIFIED_VALUES.has((row[index.verified] || "").toLowerCase()),
        })
    })
    return results
}

// More wins first; ties go to the earlier submission. Sheet row order
// breaks any remaining tie, since form responses are appended in order.
export function compareResults(a, b) {
    if (a.wins !== b.wins) return b.wins - a.wins
    if (a.time !== null && b.time !== null && a.time !== b.time) return a.time - b.time
    return a.order - b.order
}

/**
 * Rank verified results for each deck. Returns a Map of deck id to
 * { ranked, pendingCount, claim }. A player may appear more than once.
 */
export function buildLeaderboard(decks, results, { bountyClaimWins = Infinity } = {}) {
    const byDeckKey = new Map(
        decks.map(deck => [normalizeName(deck.name), { ranked: [], pendingCount: 0 }]),
    )

    for (const result of results) {
        const entry = byDeckKey.get(result.deckKey)
        if (!entry) continue
        if (result.verified) entry.ranked.push(result)
        else entry.pendingCount++
    }

    const board = new Map()
    for (const deck of decks) {
        const entry = byDeckKey.get(normalizeName(deck.name))
        entry.ranked.sort(compareResults)
        entry.claim = findBountyClaim(entry.ranked, bountyClaimWins)
        board.set(deck.id, entry)
    }
    return board
}

const playerKey = name => name.trim().toLowerCase()

export const playerId = name => encodeURIComponent(playerKey(name))

const isEarlierSubmission = (a, b) =>
    a.time !== null && b.time !== null && a.time !== b.time ? a.time < b.time : a.order < b.order

/**
 * The first verified run, by submission time, that reaches `claimWins`.
 * That run claims the deck's bounty even if later runs beat it.
 */
export function findBountyClaim(ranked, claimWins) {
    return ranked
        .filter(result => result.wins >= claimWins)
        .reduce((earliest, result) => (!earliest || isEarlierSubmission(result, earliest) ? result : earliest), null)
}

/**
 * Rank players by the sum of their best verified run on each deck.
 * Ties go to whoever completed that total first.
 */
export function buildStandings(decks, board) {
    const playersByKey = new Map()
    for (const deck of decks) {
        board.get(deck.id).ranked.forEach((result, place) => {
            const key = playerKey(result.player)
            if (!playersByKey.has(key)) {
                playersByKey.set(key, { id: playerId(result.player), name: result.player, bounties: [] })
            }
            const player = playersByKey.get(key)
            const alreadyCountedThisDeck = player.bounties.some(bounty => bounty.deck === deck)
            if (!alreadyCountedThisDeck) player.bounties.push({ deck, result, place })
        })
    }

    const players = [...playersByKey.values()]
    for (const player of players) {
        player.bounties.sort((a, b) => compareResults(a.result, b.result))
        player.total = player.bounties.reduce((sum, bounty) => sum + bounty.result.wins, 0)
        player.completedBy = player.bounties
            .map(bounty => bounty.result)
            .reduce((latest, result) => (isEarlierSubmission(latest, result) ? result : latest))
    }

    players.sort((a, b) => {
        if (a.total !== b.total) return b.total - a.total
        if (a.completedBy === b.completedBy) return 0
        return isEarlierSubmission(a.completedBy, b.completedBy) ? -1 : 1
    })
    players.forEach((player, index) => { player.rank = index + 1 })
    return players
}
