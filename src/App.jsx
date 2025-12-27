import { Routes, Route, Navigate } from 'react-router-dom'
import AboutUs from './pages/AboutUs/AboutUs'
import Rewind from './pages/Rewind/Rewind'
import Footer from './components/Footer/Footer'

function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Navigate to="/about-us" replace />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/rewind-2025" element={<Rewind />} />
            </Routes>

            <Footer />
        </>
    )
}

export default App
