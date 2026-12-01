/** Split the time between two timestamps (in ms) into whole units. */
export function timeLeft(endMs, nowMs) {
    const total = Math.max(0, Math.floor((endMs - nowMs) / 1000))
    return {
        ended: total === 0,
        days: Math.floor(total / 86400),
        hours: Math.floor(total / 3600) % 24,
        minutes: Math.floor(total / 60) % 60,
        seconds: total % 60,
    }
}

const pad = value => String(value).padStart(2, "0")

/** e.g. "13d 04:22:10" */
export function formatTimeLeft({ days, hours, minutes, seconds }) {
    return `${days}d ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
}

/**
 * Show a live countdown to `endsAt` (an ISO 8601 string) in `node`.
 * With no end time, or one that can't be read, the node stays hidden.
 */
export function startCountdown(node, endsAt) {
    if (!endsAt) return
    const end = Date.parse(endsAt)
    if (Number.isNaN(end)) {
        console.warn(`Ignoring challengeEndsAt: "${endsAt}" is not a valid date.`)
        return
    }

    const label = document.createElement("span")
    const value = document.createElement("b")
    node.replaceChildren(label, value)
    node.title = `Submissions close ${new Date(end).toLocaleString()}`
    node.hidden = false

    function tick() {
        const left = timeLeft(end, Date.now())
        label.textContent = left.ended ? "The challenge has ended" : "Time left to submit"
        value.textContent = left.ended ? "" : formatTimeLeft(left)
        return left.ended
    }

    if (tick()) return
    const timer = setInterval(() => {
        if (tick()) clearInterval(timer)
    }, 1000)
}
