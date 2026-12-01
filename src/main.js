import "./styles.css"
import { config } from "./config.js"
import { DECKS } from "./decks.js"
import { fetchResultsCsv } from "./fetchSheetData.js"
import { parseResults, buildLeaderboard, findTopResult } from "./leaderboard.js"
import { renderList, renderDetail, renderNotFound, renderMessage } from "./render.js"
import { startCountdown } from "./countdown.js"

const content = document.getElementById("content")
const titleElement = document.getElementById("site-title")
const sampleBanner = document.getElementById("sample-banner")

let board = null

function show(view) {
    content.replaceChildren(view)
}

function route() {
    if (!board) return

    const match = window.location.hash.match(/^#\/deck\/([^/?]+)/)
    if (!match) {
        document.title = config.title
        show(renderList({ decks: DECKS, board, topResult: findTopResult(DECKS, board), config }))
        return
    }

    const deck = DECKS.find(candidate => candidate.id === decodeURIComponent(match[1]))
    if (!deck) {
        show(renderNotFound())
        return
    }

    document.title = `${deck.name} – ${config.title}`
    show(renderDetail({ deck, entry: board.get(deck.id), config }))
    window.scrollTo(0, 0)
}

async function initialize() {
    titleElement.textContent = config.title
    document.title = config.title
    sampleBanner.hidden = Boolean(config.sheetId)
    startCountdown(document.getElementById("countdown"), config.challengeEndsAt)
    show(renderMessage("Loading results…"))

    try {
        const csv = await fetchResultsCsv(config)
        board = buildLeaderboard(DECKS, parseResults(csv, config.columns))
    } catch (err) {
        console.error(err)
        show(renderMessage(err.message || "Something went wrong loading results.", "message error"))
        return
    }

    window.addEventListener("hashchange", route)
    route()
}

initialize()
