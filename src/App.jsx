import './App.css'
import Header from './components/Header'
import { Container } from '@mui/material'
import Main from './components/Main'
import About from './components/About'
function App() {
  return (
   <>
   <div>
    <Header/>
    <Container fixed>
     <Main/>
     <About/>
    </Container>
   </div>
   </>
  )
}

export default App