import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './ProductList.css'

function ProductList() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const loadProducts = () => {
      const savedProducts = localStorage.getItem('products')
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts))
      }
    }

    loadProducts()
  }, [])

  const deleteProduct = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      const updatedProducts = products.filter(product => product.id !== id)
      setProducts(updatedProducts)
      localStorage.setItem('products', JSON.stringify(updatedProducts))
    }
  }

  return (
    <div className="product-list">
      <div className="header">
        <h1>Daftar Produk</h1>
        <Link to="/add-product" className="add-btn">Tambah Produk</Link>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <p>Belum ada produk. <Link to="/add-product">Tambah produk pertama</Link></p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                {product.image ? (
                  <img src={product.image} alt={product.name} />
                ) : (
                  <div className="no-image">No Image</div>
                )}
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">Rp {product.price.toLocaleString()}</p>
                <p className="description">{product.description}</p>
                <div className="actions">
                  <Link to={`/edit-product/${product.id}`} className="edit-btn">Edit</Link>
                  <button onClick={() => deleteProduct(product.id)} className="delete-btn">Hapus</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductList
