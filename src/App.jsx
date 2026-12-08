import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function getProducts () {
    try {
      const response = await axios.get('https://dummyjson.com/products');

      console.log(response);

      setProducts(response.data.products);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, [])

  if (loading) {
    return (
      <div className='w-screen h-screen flex justify-center items-center'>
        <h2>Loading....</h2>
      </div>
    )
  }

  if(error) {
    return (
      <div className='w-screen h-screen flex justify-center items-center'>
        <h2>Error fetching products</h2>
        {error}
      </div>
    )
  }

  return (
    <div>
      <h2 className='text-center my-10 text-5xl'>Fetch products</h2>

      <div className='w-7xl mx-auto grid grid-cols-4 gap-5'>
        {products.map((item) => (
          <div key={item.id}>
            <img src={item.images} alt="" />
            <p>{item.title}</p>
            <p>{item.price}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default App
