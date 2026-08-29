import { useEffect, useState } from 'react'

const ROW_SELECTOR = '[data-row]'

export function DomCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const update = () => {
      setCount(document.querySelectorAll(ROW_SELECTOR).length)
    }

    update()
    const observer = new MutationObserver(update)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  return (
    <p className="dom-counter">
      Linhas no DOM agora: <strong>{count}</strong>
      <span className="hint"> (procure por [data-row] no DevTools)</span>
    </p>
  )
}
