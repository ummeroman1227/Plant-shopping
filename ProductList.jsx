import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import CartItem from "./CartItem";
import "./ProductList.css";

function ProductList({ onNavigateHome }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        {
          name: "Snake Plant",
          image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
          description: "Produces oxygen at night and thrives in low light.",
          cost: "$15",
        },
        {
          name: "Spider Plant",
          image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
          description: "Filters indoor air and produces trailing baby offshoots.",
          cost: "$12",
        },
        {
          name: "Peace Lily",
          image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
          description: "Elegant dark-green leaves with white blooms and easy care.",
          cost: "$18",
        },
        {
          name: "Boston Fern",
          image: "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg",
          description: "Lush feathery fronds that add humidity and freshness indoors.",
          cost: "$14",
        },
        {
          name: "Rubber Plant",
          image: "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg",
          description: "Glossy deep-green foliage that makes a bold statement.",
          cost: "$22",
        },
        {
          name: "Areca Palm",
          image: "https://cdn.pixabay.com/photo/2017/08/01/13/37/palm-2565445_1280.jpg",
          description: "Feathery tropical fronds ideal for bright living spaces.",
          cost: "$25",
        },
      ],
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        {
          name: "Lavender",
          image: "https://cdn.pixabay.com/photo/2016/06/13/17/30/lavender-1454777_1280.jpg",
          description: "Calming floral fragrance and silvery-green stems.",
          cost: "$16",
        },
        {
          name: "Jasmine",
          image: "https://cdn.pixabay.com/photo/2018/05/20/20/14/jasmine-3416779_1280.jpg",
          description: "Sweet-scented blossoms that perfume indoor and patio air.",
          cost: "$19",
        },
        {
          name: "Rosemary",
          image: "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg",
          description: "Pine-like aromatic herb great for kitchens and sunny sills.",
          cost: "$11",
        },
        {
          name: "Peppermint",
          image: "https://cdn.pixabay.com/photo/2017/07/12/12/23/peppermint-2496773_1280.jpg",
          description: "Refreshing mint aroma and fast-growing culinary leaves.",
          cost: "$10",
        },
        {
          name: "Lemon Balm",
          image: "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg",
          description: "Crisp citrus scent with soft textured green leaves.",
          cost: "$12",
        },
        {
          name: "Gardenia",
          image: "https://cdn.pixabay.com/photo/2016/08/04/16/22/gardenia-1569362_1280.jpg",
          description: "Creamy white flowers known for a rich, classic perfume.",
          cost: "$24",
        },
      ],
    },
    {
      category: "Medicinal & Succulent Plants",
      plants: [
        {
          name: "Aloe Vera",
          image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
          description: "Soothing gel inside thick leaves; low water needs.",
          cost: "$13",
        },
        {
          name: "Echeveria",
          image: "https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg",
          description: "Rosette succulent that loves bright light and minimal watering.",
          cost: "$9",
        },
        {
          name: "Jade Plant",
          image: "https://cdn.pixabay.com/photo/2018/05/04/20/08/succulent-3374903_1280.jpg",
          description: "Woody-stemmed succulent with plump, lucky-looking leaves.",
          cost: "$15",
        },
        {
          name: "Zebra Haworthia",
          image: "https://cdn.pixabay.com/photo/2017/08/12/18/59/haworthia-2635061_1280.jpg",
          description: "Compact striped succulent that fits desks and shelves easily.",
          cost: "$10",
        },
        {
          name: "Chamomile",
          image: "https://cdn.pixabay.com/photo/2016/05/27/21/46/chamomile-1420739_1280.jpg",
          description: "Delicate daisy-like blooms traditionally used for herbal tea.",
          cost: "$11",
        },
        {
          name: "Holy Basil (Tulsi)",
          image: "https://cdn.pixabay.com/photo/2017/05/20/20/22/basil-2329632_1280.jpg",
          description: "Aromatic herb valued in wellness traditions and warm light.",
          cost: "$12",
        },
      ],
    },
  ];

  const calculateTotalQuantity = () => {
    return cartItems
      ? cartItems.reduce((total, item) => total + item.quantity, 0)
      : 0;
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    setShowCart(false);
    if (onNavigateHome) {
      onNavigateHome();
    }
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-brand">
          <a href="#home" onClick={handleHomeClick}>
            Paradise Nursery
          </a>
        </div>

        <ul className="navbar-links">
          <li>
            <a href="#home" onClick={handleHomeClick}>
              Home
            </a>
          </li>
          <li>
            <a href="#plants" onClick={handlePlantsClick}>
              Plants
            </a>
          </li>
          <li>
            <a href="#cart" onClick={handleCartClick} className="cart-link">
              <span className="cart-icon" aria-label="Shopping Cart">
                🛒
              </span>
              <span className="cart-quantity">{calculateTotalQuantity()}</span>
              <span className="cart-label">Cart</span>
            </a>
          </li>
        </ul>
      </nav>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((categoryObj) => (
            <section key={categoryObj.category} className="category-section">
              <h2 className="category-heading">{categoryObj.category}</h2>
              <div className="plant-list">
                {categoryObj.plants.map((plant) => (
                  <div key={plant.name} className="plant-card">
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="plant-image"
                    />
                    <h3 className="plant-name">{plant.name}</h3>
                    <p className="plant-description">{plant.description}</p>
                    <p className="plant-cost">{plant.cost}</p>
                    <button
                      type="button"
                      className="add-to-cart-btn"
                      disabled={!!addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
