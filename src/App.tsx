import { useState } from "react"
import Header from "./components/Header"
import Timeline from "./components/Timeline"
import EventModal from "./components/EventModal"
import FilterPanel from "./components/FilterPanel"
import "./styles.css"

interface EventData {
  id: number
  title: string
  date: string
  description: string
}

const sampleEvents: EventData[] = [
  { id: 1, title: "Event One", date: "2023-01-01", description: "Details about event one" },
  { id: 2, title: "Event Two", date: "2023-06-15", description: "Details about event two" },
  { id: 3, title: "Event Three", date: "2024-03-20", description: "Details about event three" }
]

function App() {
  const [selected, setSelected] = useState<EventData | null>(null)
  const [returnEl, setReturnEl] = useState<HTMLButtonElement | null>(null)

  function handleOpen(e: EventData, el: HTMLButtonElement | null) {
    setReturnEl(el ?? null)
    setSelected(e)
  }

  function handleClose() {
    setSelected(null)
  }

  return (
    <div>
      <a href="#timeline" className="skip-link">Skip to Timeline</a>
      <Header />
      <FilterPanel />
      <main role="main" aria-label="Timeline main content">
        <Timeline events={sampleEvents} onOpen={handleOpen} />
      </main>
      {selected && (
        <EventModal
          event={selected}
          onClose={handleClose}
          returnFocusEl={returnEl}
        />
      )}
      <div aria-live="polite" style={{position: "absolute", left: "-9999px"}}>
        {selected ? `${selected.title}, ${selected.date}` : ""}
      </div>
    </div>
  )
}

export default App
