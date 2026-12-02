import "./styles.css"
import { config } from "./config.js"
import { DECKS } from "./decks.js"
import { fetchResultsCsv } from "./fetchSheetData.js"
import { parseResults, buildLeaderboard, buildStandings } from "./leaderboard.js"
import {
    renderList, renderDeck, renderPlayer, renderAbout, renderNotFound, renderMessage,
    renderHighestBounty, renderSiteNav,
} from "./render.js"
import { startCountdown } from "./countdown.js"

const content = document.getElementById("content")

let board = null
let players = []

function show(view, pageTitle) {
    document.title = pageTitle ? `${pageTitle} – ${config.title}` : config.title
    content.replaceChildren(view)
    window.scrollTo(0, 0)
}

function route() {
    const [, kind, id] = window.location.hash.match(/^#\/(deck|player|about)(?:\/([^/?]+))?/) || []

    if (kind === "about") return show(renderAbout(), "About")
    if (!board) return

    if (kind === "deck") {
        const deck = DECKS.find(candidate => candidate.id === id)
        if (!deck) return show(renderNotFound(), "Not found")
        return show(renderDeck({ deck, entry: board.get(deck.id), config }), deck.name)
    }

    if (kind === "player") {
        const player = players.find(candidate => candidate.id === id)
        if (!player) return show(renderNotFound(), "Not found")
        return show(renderPlayer({ player, board }), player.name)
    }

    show(renderList({ decks: DECKS, board, config }))
}

async function loadResults() {
    try {
        const csv = await fetchResultsCsv(config)
        board = buildLeaderboard(DECKS, parseResults(csv, config.columns), config)
        players = buildStandings(DECKS, board)
    } catch (err) {
        console.error(err)
        show(renderMessage(err.message || "Something went wrong loading results.", "message error"))
        return false
    }
    document.getElementById("highest-bounty").replaceChildren(...renderHighestBounty(players[0]))
    return true
}

async function initialize() {
    document.getElementById("site-title").textContent = config.title
    document.getElementById("sample-banner").hidden = Boolean(config.sheetId)
    document.getElementById("site-nav").replaceChildren(...renderSiteNav(config).filter(Boolean))
    startCountdown(document.getElementById("countdown"), config.challengeEndsAt)
    window.addEventListener("hashchange", route)

    const onAboutPage = window.location.hash.startsWith("#/about")
    if (onAboutPage) route()
    else show(renderMessage("Loading results…"))

    if (await loadResults()) route()
}

initialize()
