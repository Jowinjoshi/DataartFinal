import { useEffect, useState } from "react"

function Header() {
  const [theme, setTheme] = useState<"light" | "dark">("light")

  useEffect(() => {
    document.body.className = theme
  }, [theme])

  return (
    <header className="header">
      <h1>My Timeline</h1>
      <button 
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        Toggle Theme
      </button>
    </header>
  )
}

export default Header
