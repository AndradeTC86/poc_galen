// O Galen não possui biblioteca de asserções. Este arquivo implementa apenas os
// matchers do Jest usados no projeto original (toBe, toEqual, toBeTruthy,
// toBeGreaterThan e toContain), com a mesma semântica.
function expect(received) {
    function fail(message) {
        throw new Error(message)
    }

    function format(value) {
        return typeof value === 'string' ? '"' + value + '"' : JSON.stringify(value)
    }

    return {
        toBe: function (expected) {
            if (received !== expected) {
                fail('expect(received).toBe(expected)\nExpected: ' + format(expected) + '\nReceived: ' + format(received))
            }
        },
        toEqual: function (expected) {
            if (JSON.stringify(received) !== JSON.stringify(expected)) {
                fail('expect(received).toEqual(expected)\nExpected: ' + format(expected) + '\nReceived: ' + format(received))
            }
        },
        toBeTruthy: function () {
            if (!received) {
                fail('expect(received).toBeTruthy()\nReceived: ' + format(received))
            }
        },
        toBeGreaterThan: function (expected) {
            if (!(received > expected)) {
                fail('expect(received).toBeGreaterThan(expected)\nExpected: > ' + expected + '\nReceived:   ' + received)
            }
        },
        toContain: function (expected) {
            if (received === null || received === undefined || received.indexOf(expected) === -1) {
                fail('expect(received).toContain(expected)\nExpected substring: ' + format(expected) + '\nReceived string:    ' + format(received))
            }
        }
    }
}
