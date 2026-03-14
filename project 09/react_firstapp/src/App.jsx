import './App.css'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Card from './components/card'

function App() {

  return (
    <>
        <Navbar/>
        <div className="cards">
          <Card title="card 1" description="new thing"/>
          <Card title="card 2" description="new thing"/>
          <Card title="card 3" description="new thing"/>
          <Card title="card 4" description="new thing"/>
        </div>
        <Footer/>
    </>
  )
}

export default App
