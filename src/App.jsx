import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProductList from './pages/ProductList'
import AddProduct from './pages/AddProduct'
import EditProduct from './pages/EditProduct'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />
        <Route path="/home" element={
          <>
            <section id="center">
              <div>
                <h1>Solusi Terbaik untuk Bisnis Anda</h1>
                <p>
                  Tingkatkan produktivitas dan efisiensi dengan platform modern kami yang dirancang khusus untuk memenuhi kebutuhan bisnis Anda.
                </p>
              </div>
              <div className="button-center">
                <button
                  className="counter"
                  onClick={() => setCount((count) => count + 1)}
                >
                  Mulai Sekarang  {count}
                </button>
                <button
                  className="counter"
                  onClick={() => setCount((count) => count + 1)}
                >
                  Pelajari Lebih Lanjut 
                </button>
              </div>
            </section>

            <div className="ticks"></div>

            {/* <!-- Features Section --> */}
            <section class="features" id="features">
                <h2 class="section-title">Fitur Unggulan</h2>
                <div class="features-grid">
                    <div class="feature-card">
                        <div class="feature-icon">⚡</div>
                        <h3>Cepat & Handal</h3>
                        <p>Performa maksimal dengan kecepatan loading yang sangat cepat dan uptime 99.9%.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">🔒</div>
                        <h3>Aman & Terpercaya</h3>
                        <p>Enkripsi tingkat enterprise dan compliance dengan standar keamanan internasional.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">📊</div>
                        <h3>Analytics Mendalam</h3>
                        <p>Dashboard komprehensif dengan insights real-time untuk pengambilan keputusan yang lebih baik.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">🎯</div>
                        <h3>Mudah Digunakan</h3>
                        <p>Interface intuitif yang tidak memerlukan pelatihan khusus untuk memulai.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">🌐</div>
                        <h3>Integrasi Sempurna</h3>
                        <p>Terhubung dengan tools favorit Anda melalui API dan integrasi yang fleksibel.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">👥</div>
                        <h3>Dukungan 24/7</h3>
                        <p>Tim support responsif kami siap membantu Anda kapan saja.</p>
                    </div>
                </div>
            </section>
            <div className="ticks"></div>
            <section id="spacer"></section>
          </>
        } />
      </Routes>
    </Router>
  )
}

export default App
