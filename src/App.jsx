import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Main from './page/Main'
import Calc from './page/Calc'
import Come11 from './page/Come11'


function App() {

  return (
    <>
    <div className="App">
      <header className="App-header">
        <BrowserRouter>
          <Routes>
            <Route path={"/"} element={<Main/>} />
              <Route path={"/Calc"} element={<Calc/>} />
              <Route path={"/Come11"} element={<Come11/>} />
              
          </Routes>
        </BrowserRouter>
      </header>
    </div>

    
    </>
  )
}

export default App