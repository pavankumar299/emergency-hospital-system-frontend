import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DispatcherView from './pages/DispatcherView'
import HospitalDashboard from './pages/HospitalDashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DispatcherView />} />
        <Route path="/hospital" element={<HospitalDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App