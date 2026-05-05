import './App.css'
import Header from './components/Header'
import { Container } from '@mui/material'
import Main from './components/Main'
import About from './components/About'
import Crypto from './components/Crypto'
function App() {
  return (
   <>
   <div>
    <Header/>
    <Container fixed>
     <Main/>
     <About/>
    </Container>
     <Crypto/>
   </div>
   </>
  )
}

export default App