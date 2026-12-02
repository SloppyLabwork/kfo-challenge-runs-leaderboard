import { HOUSES } from "./decks.js"
import { playerId } from "./leaderboard.js"

const MEDALS = [
    { key: "gold", label: "Gold" },
    { key: "silver", label: "Silver" },
    { key: "bronze", label: "Bronze" },
]

export const GAMEFOUND_URL = "https://gamefound.com/en/projects/yellow-king/keyforge-online"

export function el(tag, attrs, ...children) {
    const node = document.createElement(tag)
    for (const [key, value] of Object.entries(attrs || {})) {
        if (value === null || value === undefined || value === false) continue
        if (key === "class") node.className = value
        else if (key === "style") node.style.cssText = value
        else node.setAttribute(key, value)
    }
    for (const child of children.flat()) {
        if (child === null || child === undefined || child === false) continue
        node.append(child)
    }
    return node
}

const winsText = wins => `${wins} ${wins === 1 ? "win" : "wins"}`

const decksText = count => `${count} ${count === 1 ? "deck" : "decks"}`

export const deckHref = deck => `#/deck/${deck.id}`

export const playerHref = name => `#/player/${playerId(name)}`

const isSamePlayer = (a, b) => playerId(a) === playerId(b)

function formatDate(result) {
    if (result.time === null) return result.timestampText
    return new Date(result.time).toLocaleDateString(undefined, { month: "short", day: "numeric" })
}

function houseIcon(house) {
    return el("img", {
        class: "house-icon",
        src: `${import.meta.env.BASE_URL}img/houses/${house}.png`,
        alt: HOUSES[house],
        title: HOUSES[house],
    })
}

function houseIcons(deck) {
    return el("span", { class: "houses" }, deck.houses.map(houseIcon))
}

function namedHouseIcons(deck) {
    return el("div", { class: "houses houses-named" },
        deck.houses.map(house => el("span", { class: "house" }, houseIcon(house), HOUSES[house])))
}

function claimStar(claim) {
    return el("span", { class: "claim-star", title: `Bounty claimed by ${claim.player}` }, "★")
}

export function submitHref(config, deck) {
    if (!config.formUrl) return null
    if (!deck || !config.formDeckEntryId) return config.formUrl
    const separator = config.formUrl.includes("?") ? "&" : "?"
    return `${config.formUrl}${separator}usp=pp_url&${config.formDeckEntryId}=${encodeURIComponent(deck.name)}`
}

function submitButton(config, deck) {
    const href = submitHref(config, deck)
    if (!href) return null
    return el("p", { class: "actions" },
        el("a", { class: "submit", href, target: "_blank", rel: "noopener" },
            deck ? "Submit a result for this deck" : "Submit a result"))
}

function backLink() {
    return el("a", { class: "back", href: "#/" }, "← Leaderboard")
}

export function renderHighestBounty(topPlayer) {
    if (!topPlayer) {
        return [
            el("h2", {}, "Highest Bounty"),
            el("p", { class: "bounty-box bounty-empty" }, "No verified runs yet"),
        ]
    }
    return [
        el("h2", {}, "Highest Bounty"),
        el("a", { class: "bounty-box", href: playerHref(topPlayer.name) },
            `${topPlayer.name}  –  ${winsText(topPlayer.total)}`),
        el("p", { class: "bounty-sub" }, `across ${decksText(topPlayer.bounties.length)}`),
    ]
}

function deckRow(deck, entry) {
    const leader = entry.ranked[0]
    return el("li", {}, el("a", { class: "deck-row", href: deckHref(deck) },
        houseIcons(deck),
        el("span", { class: "deck-name" }, deck.name, entry.claim && claimStar(entry.claim)),
        el("span", { class: "dots" }),
        leader
            ? el("span", { class: "holder" },
                el("span", { class: "holder-name" }, leader.player),
                el("b", { class: "holder-wins" }, winsText(leader.wins)))
            : el("span", { class: "holder holder-none" }, "No runs yet"),
    ))
}

export function renderList({ decks, board, config }) {
    return el("main", { class: "view list-view" },
        el("ol", { class: "decks", style: `--rows:${Math.ceil(decks.length / 2)}` },
            decks.map(deck => deckRow(deck, board.get(deck.id)))),
        el("p", { class: "legend" }, el("span", { class: "claim-star", "aria-hidden": "true" }, "★"),
            ` Bounty claimed by a verified run of ${config.bountyClaimWins}+ wins`),
        submitButton(config, null),
    )
}

function claimBanner(entry, config) {
    if (!entry.claim) {
        return el("p", { class: "claim-open" },
            `Bounty open: the first verified run of ${config.bountyClaimWins}+ wins claims it.`)
    }
    const { claim } = entry
    return el("a", { class: "claim-banner", href: playerHref(claim.player) },
        el("span", { class: "claim-label" }, "★ Bounty claimed"),
        el("span", { class: "claim-player" }, claim.player),
        el("span", { class: "claim-meta" }, `${winsText(claim.wins)} · ${formatDate(claim)}`),
    )
}

function podiumPlace(medal, result) {
    if (!result) {
        return el("li", { class: `place place-empty medal-${medal.key}` },
            el("span", { class: "medal" }, medal.label),
            el("span", { class: "who" }, "Open"))
    }
    return el("li", { class: `place medal-${medal.key}` },
        el("span", { class: "medal" }, medal.label),
        el("a", { class: "who", href: playerHref(result.player) }, result.player),
        el("span", { class: "place-meta" },
            el("span", { class: "score" }, winsText(result.wins)),
            result.timestampText && el("span", { class: "date" }, formatDate(result))),
    )
}

export function renderDeck({ deck, entry, config }) {
    const pending = entry.pendingCount
    return el("main", { class: "view detail" },
        backLink(),
        el("h2", { class: "detail-title" }, deck.name),
        namedHouseIcons(deck),
        claimBanner(entry, config),
        el("ol", { class: "places" }, MEDALS.map((medal, position) => podiumPlace(medal, entry.ranked[position]))),
        pending > 0 && el("p", { class: "pending-note" },
            `${pending} ${pending === 1 ? "submission is" : "submissions are"} awaiting verification.`),
        submitButton(config, deck),
    )
}

function bountyRow({ deck, result, place }, claimedHere) {
    const medal = MEDALS[place]
    return el("li", {}, el("a", { class: "bounty-row", href: deckHref(deck) },
        houseIcons(deck),
        el("span", { class: "deck-name" }, deck.name),
        el("span", { class: "tags" },
            medal && el("span", { class: `medal-tag medal-${medal.key}` }, medal.label),
            claimedHere && el("span", { class: "claimed-tag" }, "★ Claimed")),
        el("span", { class: "bounty-score" },
            el("b", {}, winsText(result.wins)),
            result.timestampText && el("span", { class: "date" }, formatDate(result))),
    ))
}

export function renderPlayer({ player, board }) {
    return el("main", { class: "view detail" },
        backLink(),
        el("h2", { class: "detail-title" }, player.name),
        el("p", { class: "summary" },
            `#${player.rank}  ·  ${winsText(player.total)} across ${decksText(player.bounties.length)}`),
        el("ol", { class: "bounties" }, player.bounties.map(bounty => {
            const claim = board.get(bounty.deck.id).claim
            return bountyRow(bounty, Boolean(claim) && isSamePlayer(claim.player, player.name))
        })),
    )
}

export function renderAbout() {
    return el("main", { class: "view detail prose" },
        backLink(),
        el("h2", { class: "detail-title" }, "About"),
        el("p", {}, "Placeholder: a short introduction to the Challenge Run bounty hunt goes here."),
        el("h3", {}, "How scoring works"),
        el("p", {}, "Placeholder: explain how wins are totalled and how ties are broken."),
        el("h3", {}, "Claiming a bounty"),
        el("p", {}, "Placeholder: explain what it takes to claim a deck's bounty."),
        el("h3", {}, "Verification"),
        el("p", {}, "Placeholder: explain how submissions are checked before they appear."),
    )
}

export function renderSiteNav(config) {
    const submit = submitHref(config, null)
    return [
        el("a", { href: "#/" }, "Leaderboard"),
        el("a", { href: "#/about" }, "About"),
        submit && el("a", { href: submit, target: "_blank", rel: "noopener" }, "Submit a result"),
        el("a", { href: GAMEFOUND_URL, target: "_blank", rel: "noopener" }, "KeyForge Online on Gamefound ↗"),
    ]
}

export function renderNotFound() {
    return el("main", { class: "view detail" },
        backLink(),
        el("p", { class: "message" }, "There’s nothing here. It may be a deck or player that isn’t on the board."))
}

export function renderMessage(text, className = "message") {
    return el("main", { class: "view" }, el("p", { class: className }, text))
}
