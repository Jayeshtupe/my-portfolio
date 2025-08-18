import { useState, useEffect } from "react"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "./App.css"
import Header from "./component/Header"
import Home from "./component/Home"
import Projects from "./component/Projects"
import Skills from "./component/Skills"
import Connect from "./component/Connect"
import Footer from "./component/Footer"
import ScrollToTopButton from "./component/ScrollBtn"

function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark")

  const toggleDarkMode = () => setDarkMode(prev => !prev)

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light")
  }, [darkMode])

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode}/>
      <Home/>
      <Projects/>
      <Skills/>
      <Connect/>
      <ScrollToTopButton/>
      <Footer/>
        
    </div>
  )
}

export default App
