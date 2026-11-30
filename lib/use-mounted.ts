import { useEffect, useState } from 'react'

/**
 * False during hydration, true right after. For text that depends on today's date:
 * suppressHydrationWarning keeps the build-time text through hydration, and
 * `key={mounted ? 'client' : 'server'}` remounts the node so today's value replaces it.
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted
}
