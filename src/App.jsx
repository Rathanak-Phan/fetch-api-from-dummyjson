import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products');

        if (!response.ok) {
          throw Error("Can't fetch products");
        }

        const data = await response.json();
        
        return setProducts(data.products);
      } catch(error) {
        console.error(error);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, [])

  console.log(loading);

  if (loading) {
    return (
      <div className='w-screen h-screen flex justify-center items-center'>
        <h2>Loading....products</h2>
      </div>
    )
  }

  if(error) {
    return (
      <div className='w-screen h-screen flex justify-center items-center'>
        <h2>Error fetching products</h2>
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
