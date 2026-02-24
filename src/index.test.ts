import { describe, it, expect } from "vitest"
import { stripUndefined } from "./index"

describe("stripUndefined", () => {
  // ── Core behavior ──────────────────────────────────────────────

  it("removes properties with undefined values", () => {
    const result = stripUndefined({ a: 1, b: undefined, c: 3 })
    expect(result).toEqual({ a: 1, c: 3 })
  })

  it("returns empty object when all values are undefined", () => {
    const result = stripUndefined({ a: undefined, b: undefined })
    expect(result).toEqual({})
  })

  it("returns copy with all properties when none are undefined", () => {
    const input = { a: 1, b: "hello", c: true }
    const result = stripUndefined(input)
    expect(result).toEqual({ a: 1, b: "hello", c: true })
  })

  it("returns empty object for empty input", () => {
    const result = stripUndefined({})
    expect(result).toEqual({})
  })

  // ── Falsy values are preserved ─────────────────────────────────

  it("keeps null", () => {
    const result = stripUndefined({ a: null, b: undefined })
    expect(result).toEqual({ a: null })
  })

  it("keeps false", () => {
    const result = stripUndefined({ a: false, b: undefined })
    expect(result).toEqual({ a: false })
  })

  it("keeps 0", () => {
    const result = stripUndefined({ a: 0, b: undefined })
    expect(result).toEqual({ a: 0 })
  })

  it("keeps empty string", () => {
    const result = stripUndefined({ a: "", b: undefined })
    expect(result).toEqual({ a: "" })
  })

  it("keeps NaN", () => {
    const result = stripUndefined({ a: NaN, b: undefined })
    expect(result).toHaveProperty("a")
    expect(Number.isNaN(result.a)).toBe(true)
  })

  // ── Immutability ───────────────────────────────────────────────

  it("does not mutate the input object", () => {
    const input = { a: 1, b: undefined, c: 3 }
    const copy = { ...input }
    stripUndefined(input)
    expect(input).toEqual(copy)
  })

  it("returns a new object reference", () => {
    const input = { a: 1 }
    const result = stripUndefined(input)
    expect(result).not.toBe(input)
    expect(result).toEqual(input)
  })

  // ── Shallow behavior ───────────────────────────────────────────

  it("does NOT strip undefined inside nested objects", () => {
    const nested = { x: undefined, y: 2 }
    const result = stripUndefined({ a: 1, b: nested })
    expect(result.b).toBe(nested) // same reference
    expect(result.b.x).toBeUndefined()
  })

  it("keeps arrays as-is even if they contain undefined", () => {
    const arr = [1, undefined, 3]
    const result = stripUndefined({ a: arr })
    expect(result.a).toBe(arr)
    expect(result.a).toEqual([1, undefined, 3])
  })

  // ── Inherited properties ───────────────────────────────────────

  it("ignores inherited properties", () => {
    const proto = { inherited: "yes" }
    const obj = Object.create(proto)
    obj.own = "hello"
    obj.nope = undefined

    const result = stripUndefined(obj)
    expect(result).toEqual({ own: "hello" })
    expect(result).not.toHaveProperty("inherited")
  })

  // ── Complex values ─────────────────────────────────────────────

  it("keeps functions", () => {
    const fn = () => 42
    const result = stripUndefined({ handler: fn, unused: undefined })
    expect(result.handler).toBe(fn)
  })

  it("keeps symbols as values", () => {
    const sym = Symbol("test")
    const result = stripUndefined({ id: sym, removed: undefined })
    expect(result.id).toBe(sym)
  })

  it("keeps Date objects", () => {
    const date = new Date("2025-01-01")
    const result = stripUndefined({ created: date, deleted: undefined })
    expect(result.created).toBe(date)
  })

  // ── Real-world patterns ────────────────────────────────────────

  it("cleans up optional API payload fields", () => {
    const name = "Tomas"
    const email = undefined
    const age = 30

    const result = stripUndefined({ name, email, age })
    expect(result).toEqual({ name: "Tomas", age: 30 })
    expect("email" in result).toBe(false)
  })

  it("works with query parameter objects", () => {
    const params = { page: "1", search: undefined, sort: "name" }
    const result = stripUndefined(params)
    expect(Object.keys(result)).toEqual(["page", "sort"])
  })
})
