import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import Header from "./component/Header"
import Home from "./component/Home"
import Projects from "./component/Projects"
import Skills from "./component/Skills"
import Connect from "./component/Connect"
import Footer from "./component/Footer"
import ScrollToTopButton from "./component/ScrollBtn"
function App() {

  return (
    <div>
      <Header/>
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
