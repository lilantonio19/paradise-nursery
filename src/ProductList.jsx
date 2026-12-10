import { useDispatch, useSelector } from 'react-redux';
import CartItem from './CartItem.jsx';
import { addItem, selectTotalQuantity } from './CartSlice.jsx';
import './ProductList.css';

const image = (file) => `${import.meta.env.BASE_URL}images/${file}.jpg`;

// Three categories with six unique houseplants each.
const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: image('snake-plant'), cost: 15 },
      { name: 'Spider Plant', image: image('spider-plant'), cost: 12 },
      { name: 'Peace Lily', image: image('peace-lily'), cost: 18 },
      { name: 'Boston Fern', image: image('boston-fern'), cost: 20 },
      { name: 'Rubber Plant', image: image('rubber-plant'), cost: 22 },
      { name: 'Golden Pothos', image: image('golden-pothos'), cost: 10 },
    ],
  },
  {
    category: 'Aromatic Plants',
    plants: [
      { name: 'Lavender', image: image('lavender'), cost: 14 },
      { name: 'Rosemary', image: image('rosemary'), cost: 11 },
      { name: 'Mint', image: image('mint'), cost: 8 },
      { name: 'Lemon Balm', image: image('lemon-balm'), cost: 9 },
      { name: 'Jasmine', image: image('jasmine'), cost: 19 },
      { name: 'Basil', image: image('basil'), cost: 7 },
    ],
  },
  {
    category: 'Succulents',
    plants: [
      { name: 'Aloe Vera', image: image('aloe-vera'), cost: 13 },
      { name: 'Jade Plant', image: image('jade-plant'), cost: 16 },
      { name: 'Echeveria', image: image('echeveria'), cost: 9 },
      { name: 'Zebra Plant', image: image('zebra-plant'), cost: 12 },
      { name: "Burro's Tail", image: image('burros-tail'), cost: 17 },
      { name: 'Panda Plant', image: image('panda-plant'), cost: 11 },
    ],
  },
];

function ProductList({ page, onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector(selectTotalQuantity);

  // A button stays disabled while its plant is in the cart.
  const isInCart = (name) => cartItems.some((item) => item.name === name);

  return (
    <>
      {/* Navigation bar shared by the product listing and the cart */}
      <header className="navbar">
        <button type="button" className="navbar-brand" onClick={() => onNavigate('home')}>
          🌿 Paradise Nursery
        </button>
        <nav className="navbar-links">
          <button type="button" onClick={() => onNavigate('home')}>
            Home
          </button>
          <button
            type="button"
            className={page === 'plants' ? 'active' : ''}
            onClick={() => onNavigate('plants')}
          >
            Plants
          </button>
          <button
            type="button"
            className={`cart-link ${page === 'cart' ? 'active' : ''}`}
            onClick={() => onNavigate('cart')}
            aria-label={`Cart, ${totalQuantity} items`}
          >
            <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 4h2l2.4 11h10.2L20 7H6M9 20h.01M17 20h.01"
              />
            </svg>
            <span className="cart-count">{totalQuantity}</span>
            Cart
          </button>
        </nav>
      </header>

      {page === 'cart' ? (
        <CartItem onContinueShopping={() => onNavigate('plants')} />
      ) : (
        <main className="product-page">
          {plantsArray.map(({ category, plants }) => (
            <section key={category}>
              <h2>{category}</h2>
              <div className="product-grid">
                {plants.map((plant) => (
                  <article className="product-card" key={plant.name}>
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p className="price">${plant.cost.toFixed(2)}</p>
                    <button
                      type="button"
                      className="add-button"
                      disabled={isInCart(plant.name)}
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </main>
      )}
    </>
  );
}

export default ProductList;
