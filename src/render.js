import { HOUSES } from "./decks.js"

const MEDALS = [
    { key: "gold", label: "Gold" },
    { key: "silver", label: "Silver" },
    { key: "bronze", label: "Bronze" },
]

function el(tag, className, text) {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined) node.textContent = text
    return node
}

function winsText(wins) {
    return `${wins} ${wins === 1 ? "win" : "wins"}`
}

function houseIcons(deck, { withNames = false } = {}) {
    const wrap = el("span", withNames ? "houses houses-named" : "houses")
    for (const house of deck.houses) {
        const img = el("img", "house-icon")
        img.src = `${import.meta.env.BASE_URL}img/houses/${house}.png`
        img.alt = HOUSES[house]
        img.title = HOUSES[house]
        if (withNames) {
            const item = el("span", "house")
            item.append(img, el("span", "house-name", HOUSES[house]))
            wrap.append(item)
        } else {
            wrap.append(img)
        }
    }
    return wrap
}

function submitLink(config, deck) {
    if (!config.formUrl) return null
    let href = config.formUrl
    if (deck && config.formDeckEntryId) {
        const separator = href.includes("?") ? "&" : "?"
        href += `${separator}usp=pp_url&${config.formDeckEntryId}=${encodeURIComponent(deck.name)}`
    }
    const link = el("a", "button", deck ? "Submit a result for this deck" : "Submit a result")
    link.href = href
    link.target = "_blank"
    link.rel = "noopener"
    return link
}

export function renderList({ decks, board, topResult, config }) {
    const view = el("main", "view list-view")

    const bounty = el("section", "bounty")
    bounty.append(el("h2", "bounty-title", "Highest Bounty"))
    if (topResult) {
        const holder = el("a", "bounty-holder")
        holder.href = `#/deck/${topResult.deck.id}`
        holder.append(
            el("span", "bounty-line", `${topResult.result.player} – ${winsText(topResult.result.wins)}`),
            el("span", "bounty-deck", topResult.deck.name),
        )
        bounty.append(holder)
    } else {
        bounty.append(el("p", "bounty-holder bounty-empty", "No verified runs yet"))
    }
    view.append(bounty)

    const list = el("ol", "deck-list")
    // Fill the two columns top to bottom, like the in-game stats screen.
    list.style.setProperty("--rows", Math.ceil(decks.length / 2))
    for (const deck of decks) {
        const leader = board.get(deck.id).ranked[0]
        const item = el("li")
        const link = el("a", "deck-row")
        link.href = `#/deck/${deck.id}`
        link.append(houseIcons(deck), el("span", "deck-name", deck.name))

        const record = el("span", leader ? "deck-record" : "deck-record deck-record-empty")
        if (leader) {
            record.append(
                el("span", "record-player", leader.player),
                el("span", "record-wins", winsText(leader.wins)),
            )
        } else {
            record.textContent = "Unclaimed"
        }
        link.append(record)
        item.append(link)
        list.append(item)
    }
    view.append(list)

    const submit = submitLink(config, null)
    if (submit) {
        const actions = el("div", "actions")
        actions.append(submit)
        view.append(actions)
    }
    return view
}

export function renderDetail({ deck, entry, config }) {
    const view = el("main", "view detail-view")

    const back = el("a", "back-link", "← All decks")
    back.href = "#/"
    view.append(back)

    view.append(el("h2", "detail-name", deck.name), houseIcons(deck, { withNames: true }))

    const podium = el("ol", "podium")
    MEDALS.forEach((medal, position) => {
        const result = entry.ranked[position]
        const item = el("li", `podium-place medal-${medal.key}`)
        item.append(el("span", "medal-label", medal.label))

        if (result) {
            item.append(el("span", "podium-player", result.player))
            const meta = el("span", "podium-meta")
            meta.append(el("span", "podium-wins", winsText(result.wins)))
            if (result.timestampText) {
                const date = result.time === null
                    ? result.timestampText
                    : new Date(result.time).toLocaleDateString(undefined, { dateStyle: "medium" })
                meta.append(el("span", "podium-date", date))
            }
            if (result.proof) {
                const proof = el("a", "podium-proof", "Proof")
                proof.href = result.proof
                proof.target = "_blank"
                proof.rel = "noopener"
                meta.append(proof)
            }
            item.append(meta)
        } else {
            item.classList.add("podium-empty")
            item.append(el("span", "podium-player", "Unclaimed"))
        }
        podium.append(item)
    })
    view.append(podium)

    if (entry.pendingCount > 0) {
        const count = entry.pendingCount
        view.append(el(
            "p",
            "pending-note",
            `${count} ${count === 1 ? "submission is" : "submissions are"} awaiting verification.`,
        ))
    }

    const submit = submitLink(config, deck)
    if (submit) {
        const actions = el("div", "actions")
        actions.append(submit)
        view.append(actions)
    }
    return view
}

export function renderNotFound() {
    const view = el("main", "view")
    view.append(el("p", "message", "That deck isn’t part of the Challenge Run."))
    const back = el("a", "back-link", "← All decks")
    back.href = "#/"
    view.append(back)
    return view
}

export function renderMessage(text, className = "message") {
    const view = el("main", "view")
    view.append(el("p", className, text))
    return view
}
