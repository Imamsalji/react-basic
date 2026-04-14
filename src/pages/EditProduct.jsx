import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './ProductForm.css'

function EditProduct() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    image: ''
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProduct = () => {
      const products = JSON.parse(localStorage.getItem('products') || '[]')
      const product = products.find(p => p.id === id)

      if (product) {
        setFormData({
          name: product.name,
          price: product.price.toString(),
          description: product.description,
          image: product.image || ''
        })
      } else {
        alert('Produk tidak ditemukan!')
        navigate('/')
      }
      setLoading(false)
    }

    loadProduct()
  }, [id, navigate])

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
    const products = JSON.parse(localStorage.getItem('products') || '[]')

    // Update product
    const updatedProducts = products.map(product =>
      product.id === id
        ? {
            ...product,
            name: formData.name,
            price: parseFloat(formData.price),
            description: formData.description,
            image: formData.image || ''
          }
        : product
    )

    // Save to localStorage
    localStorage.setItem('products', JSON.stringify(updatedProducts))

    // Redirect to product list
    navigate('/')
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="product-form">
      <div className="form-container">
        <h1>Edit Produk</h1>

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
              Update Produk
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditProduct
