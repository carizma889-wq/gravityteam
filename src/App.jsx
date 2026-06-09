import './App.css'
import Header from './components/Header'
import { Container } from '@mui/material'
import Main from './components/Main'
import About from './components/About'
import Crypto from './components/Crypto'
import Footer from './components/Footer'
function App() {
  return (
   <>
   <div >
    <Header/>
    <Container fixed>
     <Main/>
     {/* <About/> */}
    </Container>
     <Crypto/>
     <Footer/>
   </div>
   </>
  )
}

export default App