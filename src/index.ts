/**
 * Mapped type that removes keys whose value type includes `undefined`.
 *
 * @remarks
 * This is intentionally conservative: if a key is typed as `T | undefined`,
 * it is excluded from the result type entirely. At runtime the key is only
 * removed when the value *actually is* `undefined`, so the type is stricter
 * than the runtime behavior. This keeps downstream code safe — you will never
 * accidentally access a possibly-undefined property on the result.
 *
 * @typeParam T - The source object type
 *
 * @example
 * ```ts
 * type Input = { name: string; age: number | undefined }
 * type Output = StripUndefined<Input>
 * //   ^? { name: string }
 * ```
 *
 * @since 1.0.0
 */
export type StripUndefined<T extends Record<string, any>> = {
  [K in keyof T as undefined extends T[K] ? never : K]: Exclude<T[K], undefined>
}

/**
 * Remove own properties whose value is strictly `undefined` from an object.
 *
 * Returns a **new** plain object — the input is never mutated.
 * Only top-level properties are checked (shallow). Nested objects are
 * copied by reference and left untouched.
 *
 * Values like `null`, `false`, `0`, and `""` are kept.
 *
 * @typeParam T - The source object type
 * @param obj - The object to strip `undefined` values from
 * @returns A new object without any `undefined`-valued properties
 *
 * @example
 * ```ts
 * import { stripUndefined } from "strip-undefined-values"
 *
 * stripUndefined({ name: "Tomas", age: undefined, active: true })
 * // => { name: "Tomas", active: true }
 * ```
 *
 * @example
 * ```ts
 * // Safe for API payloads
 * const payload = JSON.stringify(stripUndefined({ name, email, age }))
 * // age is omitted from the payload if undefined
 * ```
 *
 * @see {@link StripUndefined} for the companion utility type
 * @since 1.0.0
 */
export function stripUndefined<T extends Record<string, any>>(
  obj: T
): StripUndefined<T> {
  const result: any = {}

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key]
      if (value !== undefined) {
        result[key] = value
      }
    }
  }

  return result
}
