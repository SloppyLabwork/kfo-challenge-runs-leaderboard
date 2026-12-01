import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { DECKS } from "../src/decks.js"
import defaults from "../leaderboard.config.js"
import { parseResults, buildLeaderboard, findTopResult, normalizeName } from "../src/leaderboard.js"

const columns = defaults.columns
const HEADER = "Timestamp,Player Name,Deck,Wins,Proof,Verified\n"
const board = rows => buildLeaderboard(DECKS, parseResults(HEADER + rows, columns))
const ranked = (b, id) => b.get(id).ranked.map(r => `${r.player}:${r.wins}`)

test("there are 20 decks with unique ids, names and house sets", () => {
    assert.equal(DECKS.length, 20)
    assert.equal(new Set(DECKS.map(d => d.id)).size, 20)
    assert.equal(new Set(DECKS.map(d => normalizeName(d.name))).size, 20)
    assert.equal(new Set(DECKS.map(d => [...d.houses].sort().join())).size, 20)
})

test("ranks by wins, then by earliest submission", () => {
    const b = board(
        '11/25/2026 08:00:00,Late,"Ozmund, Wicked Thief",5,,TRUE\n' +
        '11/24/2026 08:00:00,Early,"Ozmund, Wicked Thief",5,,TRUE\n' +
        '11/26/2026 08:00:00,Best,"Ozmund, Wicked Thief",8,,TRUE\n',
    )
    assert.deepEqual(ranked(b, "ozmund-wicked-thief"), ["Best:8", "Early:5", "Late:5"])
})

test("one player can hold several ranks", () => {
    const b = board(
        "11/24/2026 08:00:00,Ana,The Onyx Pilgrim,5,,TRUE\n" +
        "11/25/2026 08:00:00,Ana,The Onyx Pilgrim,4,,TRUE\n",
    )
    assert.deepEqual(ranked(b, "the-onyx-pilgrim"), ["Ana:5", "Ana:4"])
})

test("unverified rows are counted as pending, not ranked", () => {
    const b = board(
        "11/24/2026 08:00:00,Ana,The Onyx Pilgrim,5,,FALSE\n" +
        "11/25/2026 08:00:00,Ben,The Onyx Pilgrim,9,,\n" +
        "11/26/2026 08:00:00,Cy,The Onyx Pilgrim,2,,yes\n",
    )
    assert.deepEqual(ranked(b, "the-onyx-pilgrim"), ["Cy:2"])
    assert.equal(b.get("the-onyx-pilgrim").pendingCount, 2)
})

test("deck names match regardless of quote style and punctuation", () => {
    const b = board(
        '11/24/2026 08:00:00,Ana,"Drezzin ""Dead-Sync"" Mossbeard",3,,TRUE\n' +
        "11/25/2026 08:00:00,Ben,nim “lava ball” fullmoon,2,,TRUE\n",
    )
    assert.deepEqual(ranked(b, "drezzin-dead-sync-mossbeard"), ["Ana:3"])
    assert.deepEqual(ranked(b, "nim-lava-ball-fullmoon"), ["Ben:2"])
})

test("row order breaks ties when timestamps cannot be parsed", () => {
    const b = board(
        "not a date,First,The Onyx Pilgrim,5,,TRUE\n" +
        "also not a date,Second,The Onyx Pilgrim,5,,TRUE\n",
    )
    assert.deepEqual(ranked(b, "the-onyx-pilgrim"), ["First:5", "Second:5"])
})

test("skips rows with unknown decks, missing players or bad win counts", () => {
    const b = board(
        "11/24/2026 08:00:00,Ana,Not A Deck,5,,TRUE\n" +
        "11/24/2026 08:00:00,,The Onyx Pilgrim,5,,TRUE\n" +
        "11/24/2026 08:00:00,Ben,The Onyx Pilgrim,lots,,TRUE\n",
    )
    assert.ok([...b.values()].every(entry => entry.ranked.length === 0))
})

test("only http(s) proof links are kept", () => {
    const results = parseResults(
        HEADER +
        "11/24/2026 08:00:00,Ana,The Onyx Pilgrim,5,javascript:alert(1),TRUE\n" +
        "11/24/2026 08:00:00,Ben,The Onyx Pilgrim,5,https://example.com/x,TRUE\n",
        columns,
    )
    assert.deepEqual(results.map(r => r.proof), ["", "https://example.com/x"])
})

test("a missing required column is reported", () => {
    assert.throws(
        () => parseResults("Timestamp,Player Name,Deck,Wins\nx,Ana,The Onyx Pilgrim,5\n", columns),
        /Verified/,
    )
})

test("sample data yields the expected top result", () => {
    const csv = readFileSync(new URL("../public/sample-results.csv", import.meta.url), "utf8")
    const b = buildLeaderboard(DECKS, parseResults(csv, columns))
    const top = findTopResult(DECKS, b)
    assert.equal(top.deck.id, "the-onyx-pilgrim")
    assert.equal(top.result.player, "KeyCharger")
    assert.deepEqual(ranked(b, "ozmund-wicked-thief").slice(0, 3), ["KeyCharger:5", "SampleArchon:5", "SampleArchon:3"])
    assert.equal(b.get("ozmund-wicked-thief").pendingCount, 1)
})
