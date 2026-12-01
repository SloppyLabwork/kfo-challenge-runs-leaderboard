// Shared sample data and helpers for the design demos. Nothing here talks to
// a spreadsheet: the results below are made up so every design shows the same
// leaderboard. Loaded as a classic script so the demos open straight from disk.
window.KFO = (() => {
    const HOUSES = {
        brobnar: { name: "Brobnar", color: "#e9722b" },
        dis: { name: "Dis", color: "#d6337f" },
        logos: { name: "Logos", color: "#35b4d8" },
        sanctum: { name: "Sanctum", color: "#2f7fd6" },
        shadows: { name: "Shadows", color: "#b9b39a" },
        untamed: { name: "Untamed", color: "#3fa45b" },
    }

    // [id, name, houses, runs]; runs are [player, wins, "MM-DD HH:MM"] in any order.
    const RAW = [
        ["doc-malgrith-bannerbreak", "Doc Malgrith Bannerbreak", "brobnar dis logos",
            [["Vexa", 4, "11-26 18:10"], ["LordOfChains", 2, "11-28 20:02"], ["Tidecaller", 3, "11-27 09:40"], ["Brammo", 1, "11-29 13:00"]]],
        ["sir-hurgrid-grimlash", "Sir Hurgrid Grimlash", "brobnar dis sanctum",
            [["SampleArchon", 4, "11-28 16:58"], ["Mulligan Mike", 4, "11-29 11:30"], ["Vexa", 1, "11-30 08:12"], ["Pip Swiftfoot", 2, "11-25 19:20"]]],
        ["the-behemoth-that-dodges-dungeons", "The Behemoth that Dodges Dungeons", "brobnar dis shadows", []],
        ["that-which-furiously-howls-at-fear", "That which Furiously Howls at Fear", "brobnar dis untamed",
            [["NiffleFan", 6, "11-27 10:15"], ["KeyCharger", 5, "11-25 21:40"], ["NiffleFan", 3, "11-24 17:05"], ["Ember Witch", 2, "11-28 22:30"]]],
        ["bexley-the-templar-of-mount-wallop", "Bexley, the Templar of Mount Wallop", "brobnar logos sanctum",
            [["AemberGoblin", 2, "11-30 12:00"], ["Grumpus", 3, "11-26 15:45"], ["Lady Loot", 1, "12-01 09:10"]]],
        ["riku-the-giant-of-boltwick", "Riku, the Giant of Boltwick", "brobnar logos shadows",
            [["LordOfChains", 8, "11-29 19:30"], ["KeyCharger", 6, "11-26 14:05"], ["Vexa", 6, "11-27 20:50"], ["ChainBreaker", 4, "11-28 11:11"]]],
        ["the-onyx-pilgrim", "The Onyx Pilgrim", "brobnar logos untamed",
            [["KeyCharger", 7, "11-25 12:11"], ["NiffleFan", 4, "11-26 21:05"], ["SampleArchon", 4, "11-30 10:20"], ["Glimmer", 3, "11-27 16:40"]]],
        ["isolde-the-loudly-untrustworthy", "Isolde the Loudly Untrustworthy", "brobnar sanctum shadows",
            [["Snarette", 2, "11-29 18:25"], ["Ganger Gus", 1, "11-30 21:00"]]],
        ["the-druid-that-challenges-heaven", "The Druid that Challenges Heaven", "brobnar sanctum untamed",
            [["Mulligan Mike", 3, "11-27 13:33"], ["Old Bruno", 2, "11-28 09:05"], ["Dust Pixie", 2, "11-29 17:50"]]],
        ["nim-lava-ball-fullmoon", "Nim “Lava Ball” Fullmoon", "brobnar shadows untamed",
            [["KeyCharger", 3, "11-29 11:12"], ["AemberGoblin", 3, "12-01 07:48"], ["Ronnie Riptide", 2, "11-26 20:15"]]],
        ["infernal-tobrand-of-cogmire-academy", "Infernal Tobrand of Cogmire Academy", "dis logos sanctum",
            [["Vexa", 5, "11-28 15:00"], ["SampleArchon", 2, "11-29 18:40"], ["ArchonAda", 4, "11-27 12:30"], ["Myx", 1, "11-30 14:14"]]],
        ["ozmund-wicked-thief", "Ozmund, Wicked Thief", "dis logos shadows",
            [["KeyCharger", 5, "11-24 19:40"], ["SampleArchon", 5, "11-25 08:15"], ["SampleArchon", 3, "11-24 18:02"], ["AemberGoblin", 2, "11-25 09:30"], ["Halacor", 4, "11-28 10:00"]]],
        ["drezzin-dead-sync-mossbeard", "Drezzin “Dead Sync” Mossbeard", "dis logos untamed",
            [["NiffleFan", 1, "11-27 14:20"], ["Tocsin", 2, "11-29 22:10"], ["Krump Kid", 1, "11-30 16:30"]]],
        ["light-of-the-radiant-crown", "Light of the Radiant Crown", "dis sanctum shadows", []],
        ["the-feral-herald-of-dustfall-prison", "The Feral Herald of Dustfall Prison", "dis sanctum untamed",
            [["LordOfChains", 4, "11-30 20:31"], ["Mulligan Mike", 2, "12-01 10:05"], ["Wild Wormhole", 3, "11-27 08:45"]]],
        ["nimble-mosswick-of-the-seventh-pit", "Nimble Mosswick of the Seventh Pit", "dis shadows untamed",
            [["AemberGoblin", 5, "11-26 13:20"], ["Vexa", 4, "11-27 17:35"], ["KeyCharger", 4, "11-30 12:50"], ["Dodger Dan", 3, "11-28 19:15"], ["Sir Bluffington", 1, "11-29 09:55"]]],
        ["vat-the-paladin-of-dimwick", "Vat, the Paladin of Dimwick", "logos sanctum shadows",
            [["Quixo Fan", 2, "11-30 15:25"], ["Zyx", 1, "12-01 11:40"]]],
        ["quillax-the-gallantly-fuzzy", "Quillax the Gallantly Fuzzy", "logos sanctum untamed",
            [["Mulligan Mike", 2, "11-28 14:10"], ["Mighty Javelin", 1, "11-29 20:20"], ["Lady Loot", 2, "11-30 18:05"]]],
        ["thistle-footnote-silvertongue", "Thistle “Footnote” Silvertongue", "logos shadows untamed",
            [["SampleArchon", 6, "11-29 12:40"], ["NiffleFan", 5, "11-30 19:00"], ["Tidecaller", 2, "11-28 15:30"], ["Brammo", 2, "12-01 08:30"]]],
        ["the-knight-that-outwits-the-moon", "The Knight that Outwits the Moon", "sanctum shadows untamed",
            [["AemberGoblin", 6, "11-27 10:44"], ["LordOfChains", 3, "11-28 21:15"], ["Ember Witch", 3, "11-29 13:05"], ["Pip Swiftfoot", 1, "11-30 10:10"]]],
    ]

    const YEAR = 2026
    const PAGE_SIZE = 20

    const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

    function parseRunTime(when) {
        const [month, day, hour, minute] = when.split(/[- :]/).map(Number)
        return new Date(YEAR, month - 1, day, hour, minute)
    }

    const shortDate = time => time.toLocaleDateString("en-US", { month: "short", day: "numeric" })

    const moreWinsThenEarlier = (a, b) => b.wins - a.wins || a.at - b.at

    const decks = RAW.map(([id, name, houses, runs]) => {
        const deck = { id, name, houses: houses.split(" ") }
        deck.results = runs
            .map(([player, wins, when]) => {
                const at = parseRunTime(when)
                return { player, wins, at, date: shortDate(at), deck }
            })
            .sort(moreWinsThenEarlier)
        deck.results.forEach((result, place) => { result.medal = place < 3 ? place : null })
        deck.leader = deck.results[0] || null
        return deck
    })

    function collectPlayers() {
        const playersByName = new Map()
        for (const deck of decks) {
            for (const result of deck.results) {
                if (!playersByName.has(result.player)) {
                    playersByName.set(result.player, { id: slug(result.player), name: result.player, bounties: [] })
                }
                const player = playersByName.get(result.player)
                const alreadyCountedThisDeck = player.bounties.some(bounty => bounty.deck === deck)
                if (!alreadyCountedThisDeck) player.bounties.push(result)
            }
        }
        const players = [...playersByName.values()]
        for (const player of players) {
            player.bounties.sort(moreWinsThenEarlier)
            player.total = player.bounties.reduce((sum, bounty) => sum + bounty.wins, 0)
            player.reachedAt = new Date(Math.max(...player.bounties.map(bounty => bounty.at)))
        }
        players.sort((a, b) => b.total - a.total || a.reachedAt - b.reachedAt)
        players.forEach((player, index) => { player.rank = index + 1 })
        return players
    }

    const players = collectPlayers()
    const topPlayer = players[0]
    const pageCount = Math.max(1, Math.ceil(players.length / PAGE_SIZE))
    let currentPlayerPage = 0

    // When submissions close. A placeholder two weeks out from when the demos
    // were made; the real site reads this from its config.
    const CHALLENGE_ENDS_AT = "2026-12-15T23:59:59Z"

    /**
     * Keep `node` showing the time left, redrawn every second. `format`
     * gets { ended, days, hours, minutes, seconds, endDate } and returns
     * the text or nodes to show.
     */
    function countdown(node, format) {
        const end = Date.parse(CHALLENGE_ENDS_AT)
        function tick() {
            const total = Math.max(0, Math.floor((end - Date.now()) / 1000))
            node.replaceChildren(...[format({
                ended: total === 0,
                days: Math.floor(total / 86400),
                hours: Math.floor(total / 3600) % 24,
                minutes: Math.floor(total / 60) % 60,
                seconds: total % 60,
                endDate: new Date(end),
            })].flat())
            return total === 0
        }
        if (tick()) return
        const timer = setInterval(() => { if (tick()) clearInterval(timer) }, 1000)
    }

    const pad = count => String(count).padStart(2, "0")

    const DESIGNS = [
        ["1-broadcast.html", "Broadcast"],
        ["2-stats-screen.html", "Stats Screen"],
        ["3-bounty-board.html", "Bounty Board"],
        ["4-house-colours.html", "House Colours"],
        ["5-arcade.html", "Arcade"],
        ["6-almanac.html", "Almanac"],
    ]

    function el(tag, attrs, ...children) {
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

    const IMG = "../img/"

    function icon(house, className = "house-icon") {
        return el("img", {
            class: className,
            src: `${IMG}houses/${house}.png`,
            alt: HOUSES[house].name,
            title: HOUSES[house].name,
        })
    }

    function icons(deck, className = "houses") {
        return el("span", { class: className }, deck.houses.map(house => icon(house)))
    }

    const wins = count => `${count} ${count === 1 ? "win" : "wins"}`

    // Small bar for hopping between designs.
    function addSwitcher() {
        const file = window.location.pathname.split("/").pop()
        const index = DESIGNS.findIndex(([name]) => name === file)
        if (index === -1) return
        const previous = DESIGNS[(index + DESIGNS.length - 1) % DESIGNS.length]
        const next = DESIGNS[(index + 1) % DESIGNS.length]
        const css =
            "position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:999;" +
            "display:flex;gap:14px;align-items:center;white-space:nowrap;padding:6px 14px;border-radius:999px;" +
            "background:rgba(10,10,16,.88);color:#fff;font:500 13px/1.2 system-ui,sans-serif;" +
            "box-shadow:0 2px 10px rgba(0,0,0,.4)"
        const link = (href, text) =>
            el("a", { href, style: "color:#8fd3ea;text-decoration:none" }, text)
        document.body.append(
            el("nav", { style: css, "aria-label": "Design demos" },
                link(previous[0], "‹ Prev"),
                el("span", {}, `${index + 1}/${DESIGNS.length} · ${DESIGNS[index][1]}`),
                link(next[0], "Next ›"),
                link("index.html", "All designs"),
            ),
        )
    }

    /**
     * The player table, PAGE_SIZE at a time, with Previous/Next buttons
     * under it. The page survives visits to other routes.
     */
    function pagedPlayers(renderRows, {
        previousLabel = "‹ Previous",
        nextLabel = "Next ›",
        status = (page, count) => `Page ${page} of ${count}`,
    } = {}) {
        const container = el("div", { class: "paged-players" })
        function show(page) {
            currentPlayerPage = page
            const onPage = players.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
            const button = (label, target) => {
                const node = el("button", { type: "button", disabled: target < 0 || target >= pageCount ? "" : null }, label)
                node.addEventListener("click", () => show(target))
                return node
            }
            container.replaceChildren(
                renderRows(onPage),
                pageCount > 1 && el("nav", { class: "pager", "aria-label": "Player pages" },
                    button(previousLabel, page - 1),
                    el("span", { class: "pager-status" }, status(page + 1, pageCount)),
                    button(nextLabel, page + 1)),
            )
        }
        show(currentPlayerPage)
        return container
    }

    /**
     * Hash routing shared by every demo: "#/" is the list, "#/deck/<id>"
     * is that deck's detail and "#/player/<id>" is that player's bounties.
     * Each navigation scrolls to the top unless keepScroll() says otherwise.
     */
    function mount({ list, deck: renderDeck, player: renderPlayer }, { keepScroll = () => false } = {}) {
        const root = document.getElementById("app")
        function route() {
            const [, kind, id] = window.location.hash.match(/^#\/(deck|player)\/([^/?]+)/) || []
            const deck = kind === "deck" && decks.find(candidate => candidate.id === id)
            const player = kind === "player" && players.find(candidate => candidate.id === id)
            document.body.classList.toggle("is-detail", Boolean(deck || player))
            root.replaceChildren()
            if (deck) renderDeck(root, deck)
            else if (player) renderPlayer(root, player)
            else list(root)
            if (!keepScroll()) window.scrollTo(0, 0)
        }
        window.addEventListener("hashchange", route)
        route()
        addSwitcher()
    }

    return {
        HOUSES, decks, players, topPlayer, DESIGNS, IMG,
        MEDALS: ["Gold", "Silver", "Bronze"],
        el, icon, icons, wins, mount, countdown, pad, pagedPlayers,
        deckHref: deck => `#/deck/${deck.id}`,
        playerHref: name => `#/player/${slug(name)}`,
        decksClaimed: player => `${player.bounties.length} ${player.bounties.length === 1 ? "deck" : "decks"}`,
    }
})()
