import { ForwardedRef, forwardRef } from "react"

interface EventData {
  id: number
  title: string
  date: string
  description: string
}

interface Props {
  event: EventData
  isActive: boolean
  onOpen: (e: EventData, el: HTMLButtonElement | null) => void
}

const EventMarker = forwardRef(function EventMarker(
  { event, isActive, onOpen }: Props,
  ref: ForwardedRef<HTMLButtonElement>
) {
  return (
    <li className="event-item" role="listitem">
      <button
        ref={ref}
        className="event-marker"
        aria-current={isActive ? "true" : undefined}
        aria-describedby={`desc-${event.id}`}
        onClick={e => onOpen(event, e.currentTarget)}
      >
        {event.title} ({event.date})
      </button>
      <p id={`desc-${event.id}`} hidden>
        Press Enter or Space to view details about {event.title}.
      </p>
    </li>
  )
})

export default EventMarker
