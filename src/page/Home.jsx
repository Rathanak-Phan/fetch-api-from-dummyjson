import { useEffect, useState } from 'react'
import { fetchCategories, fetchProductByCategory, fetchProducts, fetchSearchProducts } from '../api/productsApi';
import { Link } from 'react-router-dom';

function Home({AddToCart}) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    async function getProducts() {
      try {
        const data = await fetchProducts();
        setProducts(data.products);
      } catch (err) {
        console.error('Error get all: ', err);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  useEffect(() => {
    async function getSearchProducts() {
      if (!search.trim()) {
        return;
      }

      try {
        setLoading(true);
        
        const data = await fetchSearchProducts(search);

        setProducts(data.products);
      } catch(err) {
        console.error('Error search: ', err);
      } finally {
        setLoading(false);
      }
    }

    getSearchProducts();
  }, [search]);

  useEffect(() => {
    async function getCategories() {
      try {
        const data = await fetchCategories();

        setCategories(data);
      } catch (err) {
        console.error('Error get categories: ', err);
      }
    }

    getCategories();
  }, []);

  useEffect(() => {
    async function getProductByCategory() {
      if (!selectedCategory.trim()) return;

      try {
        setLoading(true);
        const data = await fetchProductByCategory(selectedCategory);

        setProducts(data.products);
      } catch (err) {
        console.error('Error get product by category: ', err);
      } finally {
        setLoading(false);
      }
    }

    getProductByCategory();
  }, [selectedCategory]);

  return (
    <div className='w-full flex justify-center items-center bg-gray-200 py-20'>
      <div className='w-7xl'>
        {/* Hero section */}
        <section>

        </section>

        {/* Product section */}
        <div>
          <p className='text-sm'>FIND YOUR NEXT FAVORITE</p>
          <h3 className='text-3xl font-bold my-3'>Explore products.</h3>
          <div className='flex justify-between'>
            <p className='text-xs'>A little inspiration for your everyday.</p>
            <p className='text-xs'>194 items</p>
          </div>

          {/* Search bar */}
          <div className='w-full flex justify-between bg-gray-50 h-16 my-10 rounded-md border-2 border-gray-300 p-2.5'>
            <input 
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              type="text" 
              className='border-2 border-gray-300 h-full w-2/5 px-5' 
              placeholder='Search products'/>

            <select 
              name="" 
              id=""
              value={selectedCategory}
              onChange={(event) => {setSelectedCategory(event.target.value)}}
              className='border-2 border-gray-300 h-full w-1/5 px-5'>
              <option value="" disabled selected>All categories</option>
              {categories.map((category) => (
                <option value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Products grid card */}
          {loading? (
            <p>Loading...products</p>
          ) : products.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4'>
              {products.map((item) => (
                <div key={item.id} className='h-96 bg-gray-50 rounded-md border-2 border-gray-300 p-2'>
                  <div className='w-full h-6/10 flex justify-center'>
                    <img className='h-full' src={item.thumbnail} alt="" />
                  </div>

                  <div className='w-full h-4/10'>
                    <p>{item.title}</p>

                    <Link to={`/product/${item.id}`}>Views</Link>
                    <Link onClick={() => AddToCart(item)}>Add</Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <p>Try with other keyword</p>
            </div>
          )}


          
        </div>
      </div>
    </div>
  )
}

export default Home