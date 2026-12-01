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

    // [id, name, houses, results]; results are [player, wins, date], best first.
    const RAW = [
        ["doc-malgrith-bannerbreak", "Doc Malgrith Bannerbreak", "brobnar dis logos",
            [["Vexa", 4, "Nov 26"], ["LordOfChains", 2, "Nov 28"]]],
        ["sir-hurgrid-grimlash", "Sir Hurgrid Grimlash", "brobnar dis sanctum",
            [["SampleArchon", 4, "Nov 28"], ["Mulligan Mike", 4, "Nov 29"], ["Vexa", 1, "Nov 30"]]],
        ["the-behemoth-that-dodges-dungeons", "The Behemoth that Dodges Dungeons", "brobnar dis shadows", []],
        ["that-which-furiously-howls-at-fear", "That which Furiously Howls at Fear", "brobnar dis untamed",
            [["NiffleFan", 6, "Nov 27"], ["KeyCharger", 5, "Nov 25"], ["NiffleFan", 3, "Nov 24"]]],
        ["bexley-the-templar-of-mount-wallop", "Bexley, the Templar of Mount Wallop", "brobnar logos sanctum",
            [["AemberGoblin", 2, "Nov 30"]]],
        ["riku-the-giant-of-boltwick", "Riku, the Giant of Boltwick", "brobnar logos shadows",
            [["LordOfChains", 8, "Nov 29"], ["KeyCharger", 6, "Nov 26"], ["Vexa", 6, "Nov 27"]]],
        ["the-onyx-pilgrim", "The Onyx Pilgrim", "brobnar logos untamed",
            [["KeyCharger", 7, "Nov 25"], ["NiffleFan", 4, "Nov 26"], ["SampleArchon", 4, "Nov 30"]]],
        ["isolde-the-loudly-untrustworthy", "Isolde the Loudly Untrustworthy", "brobnar sanctum shadows", []],
        ["the-druid-that-challenges-heaven", "The Druid that Challenges Heaven", "brobnar sanctum untamed",
            [["Mulligan Mike", 3, "Nov 27"]]],
        ["nim-lava-ball-fullmoon", "Nim “Lava Ball” Fullmoon", "brobnar shadows untamed",
            [["KeyCharger", 3, "Nov 29"], ["AemberGoblin", 3, "Dec 1"]]],
        ["infernal-tobrand-of-cogmire-academy", "Infernal Tobrand of Cogmire Academy", "dis logos sanctum",
            [["Vexa", 5, "Nov 28"], ["SampleArchon", 2, "Nov 29"]]],
        ["ozmund-wicked-thief", "Ozmund, Wicked Thief", "dis logos shadows",
            [["KeyCharger", 5, "Nov 24"], ["SampleArchon", 5, "Nov 25"], ["SampleArchon", 3, "Nov 24"]]],
        ["drezzin-dead-sync-mossbeard", "Drezzin “Dead Sync” Mossbeard", "dis logos untamed",
            [["NiffleFan", 1, "Nov 27"]]],
        ["light-of-the-radiant-crown", "Light of the Radiant Crown", "dis sanctum shadows", []],
        ["the-feral-herald-of-dustfall-prison", "The Feral Herald of Dustfall Prison", "dis sanctum untamed",
            [["LordOfChains", 4, "Nov 30"], ["Mulligan Mike", 2, "Dec 1"]]],
        ["nimble-mosswick-of-the-seventh-pit", "Nimble Mosswick of the Seventh Pit", "dis shadows untamed",
            [["AemberGoblin", 5, "Nov 26"], ["Vexa", 4, "Nov 27"], ["KeyCharger", 4, "Nov 30"]]],
        ["vat-the-paladin-of-dimwick", "Vat, the Paladin of Dimwick", "logos sanctum shadows", []],
        ["quillax-the-gallantly-fuzzy", "Quillax the Gallantly Fuzzy", "logos sanctum untamed",
            [["Mulligan Mike", 2, "Nov 28"]]],
        ["thistle-footnote-silvertongue", "Thistle “Footnote” Silvertongue", "logos shadows untamed",
            [["SampleArchon", 6, "Nov 29"], ["NiffleFan", 5, "Nov 30"]]],
        ["the-knight-that-outwits-the-moon", "The Knight that Outwits the Moon", "sanctum shadows untamed",
            [["AemberGoblin", 6, "Nov 27"], ["LordOfChains", 3, "Nov 28"]]],
    ]

    const decks = RAW.map(([id, name, houses, results]) => {
        const ranked = results.map(([player, wins, date]) => ({ player, wins, date }))
        return { id, name, houses: houses.split(" "), results: ranked, leader: ranked[0] || null }
    })

    const top = decks.reduce(
        (best, deck) => (deck.leader && (!best || deck.leader.wins > best.leader.wins) ? deck : best),
        null,
    )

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
     * Hash routing shared by every demo: "#/" is the list and
     * "#/deck/<id>" is that deck's detail. Each navigation scrolls to the
     * top unless keepScroll() says otherwise.
     */
    function mount(renderList, renderDetail, { keepScroll = () => false } = {}) {
        const root = document.getElementById("app")
        function route() {
            const match = window.location.hash.match(/^#\/deck\/([^/?]+)/)
            const deck = match && decks.find(candidate => candidate.id === match[1])
            document.body.classList.toggle("is-detail", Boolean(deck))
            root.replaceChildren()
            if (deck) renderDetail(root, deck)
            else renderList(root)
            if (!keepScroll()) window.scrollTo(0, 0)
        }
        window.addEventListener("hashchange", route)
        route()
        addSwitcher()
    }

    return {
        HOUSES, decks, top, DESIGNS, IMG,
        MEDALS: ["Gold", "Silver", "Bronze"],
        el, icon, icons, wins, mount, countdown, pad,
        deckHref: deck => `#/deck/${deck.id}`,
    }
})()
