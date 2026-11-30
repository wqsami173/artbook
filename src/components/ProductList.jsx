
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem } from '../redux/CartSlice';

const plants = [
  {
    id: 1,
    name: 'Snake Plant',
    price: 25,
    category: 'Air Purifying Plants',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400'
  },
  {
    id: 2,
    name: 'Peace Lily',
    price: 30,
    category: 'Air Purifying Plants',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400'
  },
  {
    id: 3,
    name: 'Spider Plant',
    price: 20,
    category: 'Air Purifying Plants',
    image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400'
  },
  {
    id: 4,
    name: 'Aloe Vera',
    price: 18,
    category: 'Air Purifying Plants',
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400'
  },
  {
    id: 5,
    name: 'Areca Palm',
    price: 35,
    category: 'Air Purifying Plants',
    image: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=400'
  },
  {
    id: 6,
    name: 'Boston Fern',
    price: 28,
    category: 'Air Purifying Plants',
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400'
  },
  {
    id: 7,
    name: 'Monstera Deliciosa',
    price: 45,
    category: 'Decorative Plants',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400'
  },
  {
    id: 8,
    name: 'Fiddle Leaf Fig',
    price: 50,
    category: 'Decorative Plants',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400'
  },
  {
    id: 9,
    name: 'Rubber Plant',
    price: 32,
    category: 'Decorative Plants',
    image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400'
  },
  {
    id: 10,
    name: 'Calathea',
    price: 38,
    category: 'Decorative Plants',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400'
  },
  {
    id: 11,
    name: 'ZZ Plant',
    price: 29,
    category: 'Decorative Plants',
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400'
  },
  {
    id: 12,
    name: 'Chinese Evergreen',
    price: 27,
    category: 'Decorative Plants',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400'
  },
  {
    id: 13,
    name: 'Jade Plant',
    price: 15,
    category: 'Succulents',
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400'
  },
  {
    id: 14,
    name: 'Echeveria',
    price: 12,
    category: 'Succulents',
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400'
  },
  {
    id: 15,
    name: 'Haworthia',
    price: 14,
    category: 'Succulents',
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400'
  },
  {
    id: 16,
    name: 'String of Pearls',
    price: 22,
    category: 'Succulents',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400'
  },
  {
    id: 17,
    name: 'Panda Plant',
    price: 16,
    category: 'Succulents',
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400'
  },
  {
    id: 18,
    name: 'Burro Tail',
    price: 19,
    category: 'Succulents',
    image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400'
  }
];

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const categories = [
    'Air Purifying Plants',
    'Decorative Plants',
    'Succulents'
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-page">

      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 5%',
        backgroundColor: '#2e7d32',
        color: 'white'
      }}>
        <h2>Paradise Nursery</h2>

        <div style={{
          display: 'flex',
          gap: '25px',
          alignItems: 'center'
        }}>
          <Link to="/" style={{ color: 'white' }}>Home</Link>
          <Link to="/plants" style={{ color: 'white' }}>Plants</Link>
          <Link to="/cart" style={{ color: 'white' }}>
            🛒 Cart ({cartCount})
          </Link>
        </div>
      </nav>

      <header style={{ textAlign: 'center', padding: '30px' }}>
        <h1>Our Beautiful Plants</h1>
        <p>Bring nature and freshness into your home.</p>
      </header>

      {categories.map((category) => (
        <section key={category} style={{ padding: '20px 5%' }}>
          <h2>{category}</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '25px'
          }}>
            {plants
              .filter((plant) => plant.category === category)
              .map((plant) => {
                const isAdded = cartItems.some(
                  (item) => item.id === plant.id
                );

                return (
                  <div key={plant.id} style={{
                    border: '1px solid #ddd',
                    borderRadius: '10px',
                    padding: '15px',
                    textAlign: 'center'
                  }}>
                    <img
                      src={plant.image}
                      alt={plant.name}
                      style={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover',
                        borderRadius: '8px'
                      }}
                    />

                    <h3>{plant.name}</h3>

                    <p>Price: ${plant.price}</p>

                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAdded}
                      style={{
                        backgroundColor: isAdded ? '#999' : '#2e7d32',
                        color: 'white',
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: isAdded ? 'not-allowed' : 'pointer'
                      }}
                    >
                      {isAdded ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                );
              })}
          </div>
        </section>
      ))}

    </div>
  );
}

export default ProductList;
