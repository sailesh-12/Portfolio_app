import { Routes, Route } from "react-router-dom"
import NotFound from "./pages/NotFound"
import Home from './pages/Home'
function App() {
  return (
    <>
      <div>
        <Routes>
          <Route index path="/" element={<Home/>}/>
          <Route path="*" element={<NotFound/>} />

          <Route />

          <Route />

        </Routes>
      </div>
    </>
  )
}

export default App
