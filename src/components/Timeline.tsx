import { useEffect, useRef, useState } from "react"
import EventMarker from "./EventMarker"

interface EventData {
  id: number
  title: string
  date: string
  description: string
}

interface Props {
  events: EventData[]
  onOpen: (e: EventData, el: HTMLButtonElement | null) => void
}

function Timeline({ events, onOpen }: Props) {
  const [activeIndex, setActiveIndex] = useState(0)
  const refs = useRef<Array<HTMLButtonElement | null>>([])

  useEffect(() => {
    refs.current = refs.current.slice(0, events.length)
  }, [events.length])

  function moveFocus(delta: number) {
    const next = (activeIndex + delta + events.length) % events.length
    setActiveIndex(next)
    refs.current[next]?.focus()
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault()
      moveFocus(1)
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault()
      moveFocus(-1)
    }
  }

  return (
    <section
      className="timeline"
      role="list"
      aria-label="Timeline events"
      id="timeline"
      onKeyDown={onKeyDown}
    >
      {events.map((event, i) => (
        <EventMarker
          key={event.id}
          event={event}
          isActive={i === activeIndex}
          onOpen={onOpen}
          ref={el => (refs.current[i] = el)}
        />
      ))}
    </section>
  )
}

export default Timeline
