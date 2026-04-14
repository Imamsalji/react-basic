import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './ProductForm.css'

function AddProduct() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    image: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validation
    if (!formData.name || !formData.price || !formData.description) {
      alert('Mohon lengkapi semua field yang wajib!')
      return
    }

    if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      alert('Harga harus berupa angka positif!')
      return
    }

    // Get existing products
    const existingProducts = JSON.parse(localStorage.getItem('products') || '[]')

    // Create new product
    const newProduct = {
      id: Date.now().toString(),
      name: formData.name,
      price: parseFloat(formData.price),
      description: formData.description,
      image: formData.image || ''
    }

    // Save to localStorage
    const updatedProducts = [...existingProducts, newProduct]
    localStorage.setItem('products', JSON.stringify(updatedProducts))

    // Redirect to product list
    navigate('/')
  }

  return (
    <div className="product-form">
      <div className="form-container">
        <h1>Tambah Produk Baru</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nama Produk *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Masukkan nama produk"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Harga *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Masukkan harga produk"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Deskripsi *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Masukkan deskripsi produk"
              rows="4"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">URL Gambar (Opsional)</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate('/')} className="cancel-btn">
              Batal
            </button>
            <button type="submit" className="submit-btn">
              Simpan Produk
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddProduct
