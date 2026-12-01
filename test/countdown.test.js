import { test } from "node:test"
import assert from "node:assert/strict"
import { timeLeft, formatTimeLeft } from "../src/countdown.js"

const SECOND = 1000
const DAY = 86400 * SECOND

test("splits the remaining time into days, hours, minutes and seconds", () => {
    const left = timeLeft(13 * DAY + (4 * 3600 + 22 * 60 + 10) * SECOND, 0)
    assert.deepEqual(left, { ended: false, days: 13, hours: 4, minutes: 22, seconds: 10 })
    assert.equal(formatTimeLeft(left), "13d 04:22:10")
})

test("the last second still counts as running", () => {
    assert.equal(timeLeft(1500, 0).ended, false)
    assert.equal(timeLeft(1500, 0).seconds, 1)
})

test("at or after the end time, it has ended with nothing left", () => {
    for (const now of [5000, 5000 + DAY]) {
        assert.deepEqual(timeLeft(5000, now), { ended: true, days: 0, hours: 0, minutes: 0, seconds: 0 })
    }
})
