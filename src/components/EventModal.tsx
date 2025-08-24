import { useEffect, useRef } from "react"
import ReactDOM from "react-dom"

interface EventData {
  id: number
  title: string
  date: string
  description: string
}

interface Props {
  event: EventData
  onClose: () => void
  returnFocusEl: HTMLButtonElement | null
}

function getFocusable(container: HTMLElement) {
  const selectors = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    '[tabindex]:not([tabindex="-1"])'
  ]
  return Array.from(container.querySelectorAll<HTMLElement>(selectors.join(",")))
}

function EventModal({ event, onClose, returnFocusEl }: Props) {
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    const nodes = getFocusable(panel)
    const first = nodes[0] ?? panel
    first.focus()

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
      if (e.key !== "Tab") return
      const list = getFocusable(panel)
      if (list.length === 0) return
      const current = document.activeElement as HTMLElement
      const i = Math.max(0, list.indexOf(current))
      if (e.shiftKey) {
        const prev = list[(i - 1 + list.length) % list.length]
        e.preventDefault()
        prev.focus()
      } else {
        const next = list[(i + 1) % list.length]
        e.preventDefault()
        next.focus()
      }
    }

    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
      returnFocusEl?.focus()
    }
  }, [onClose, returnFocusEl])

  function onOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === overlayRef.current) onClose()
  }

  return ReactDOM.createPortal(
    <div
      ref={overlayRef}
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${event.title}`}
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
      onMouseDown={onOverlayClick}
    >
      <div ref={panelRef} className="modal-content" tabIndex={-1}>
        <div className="modal-header">
          <h2 id="modal-title">{event.title}</h2>
          <button onClick={onClose} aria-label="Close">Close</button>
        </div>
        <div className="modal-body" id="modal-desc">
          <p>{event.date}</p>
          <p>{event.description}</p>
        </div>
        <div className="modal-actions">
          <button onClick={onClose}>Done</button>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default EventModal
