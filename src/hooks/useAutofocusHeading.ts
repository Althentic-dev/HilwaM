import { useEffect, useRef } from 'react'

/** Focuses a heading when it first appears, for screen reader orientation. */
export function useAutofocusHeading<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [])

  return ref
}
