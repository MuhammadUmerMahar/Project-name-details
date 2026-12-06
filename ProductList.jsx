
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem, updateQuantity } from "./CartSlice";

// Plant data: 3 categories, 6 plants in each category
const plantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        id: 1,
        name: "Snake Plant",
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=500",
        cost: 25
      },
      {
        id: 2,
        name: "Peace Lily",
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=500",
        cost: 30
      },
      {
        id: 3,
        name: "Spider Plant",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500",
        cost: 20
      },
      {
        id: 4,
        name: "Areca Palm",
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500",
        cost: 35
      },
      {
        id: 5,
        name: "Boston Fern",
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
        cost: 28
      },
      {
        id: 6,
        name: "Rubber Plant",
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
        cost: 32
      }
    ]
  },
  {
    category: "Aromatic Fragrant Plants",
    plants: [
      {
        id: 7,
        name: "Lavender",
        image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=500",
        cost: 18
      },
      {
        id: 8,
        name: "Jasmine",
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500",
        cost: 22
      },
      {
        id: 9,
        name: "Rosemary",
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=500",
        cost: 15
      },
      {
        id: 10,
        name: "Mint",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500",
        cost: 12
      },
      {
        id: 11,
        name: "Gardenia",
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500",
        cost: 27
      },
      {
        id: 12,
        name: "Lemon Balm",
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
        cost: 16
      }
    ]
  },
  {
    category: "Medicinal Plants",
    plants: [
      {
        id: 13,
        name: "Aloe Vera",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500",
        cost: 14
      },
      {
        id: 14,
        name: "Tulsi",
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500",
        cost: 19
      },
      {
        id: 15,
        name: "Chamomile",
        image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=500",
        cost: 17
      },
      {
        id: 16,
        name: "Calendula",
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=500",
        cost: 21
      },
      {
        id: 17,
        name: "Lemongrass",
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
        cost: 13
      },
      {
        id: 18,
        name: "Echinacea",
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500",
        cost: 24
      }
    ]
  }
];

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();

  // Read cart items from Redux store
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  // Calculate total quantity of all products
  const calculateTotalQuantity = () => {
    return cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  // Add product to Redux cart
  const handleAddToCart = (product) => {
    dispatch(addItem(product));

    setAddedToCart((prev) => ({
      ...prev,
      [product.name]: true
    }));
  };

  // Navigate to the plant listing
  const handlePlantsClick = () => {
    setShowCart(false);
  };

  // Navigate to the cart
  const handleCartClick = () => {
    setShowCart(true);
  };

  // Navigate to the home page
  const handleHomeClick = () => {
    setShowCart(false);

    if (onHomeClick) {
      onHomeClick();
    }
  };

  // Remove a product from the cart
  const handleRemoveItem = (product) => {
    dispatch(removeItem(product.id));

    setAddedToCart((prev) => ({
      ...prev,
      [product.name]: false
    }));
  };

  // Change product quantity
  const handleQuantityChange = (id, quantity) => {
    if (quantity < 1) return;

    dispatch(updateQuantity({ id, quantity }));
  };

  return (
    <div className="product-list-page">

      {/* Navigation bar appears on both pages */}
      <nav className="navbar">
        <div className="logo">
          <button onClick={handleHomeClick}>
            Paradise Nursery
          </button>
        </div>

        <div className="nav-links">
          <button onClick={handleHomeClick}>
            Home
          </button>

          <button onClick={handlePlantsClick}>
            Plants
          </button>

          <button onClick={handleCartClick}>
            <span role="img" aria-label="shopping cart">
              🛒
            </span>
            Cart
            <span
              id="cart_quantity_count"
              className="cart-quantity-count"
            >
              {calculateTotalQuantity()}
            </span>
          </button>
        </div>
      </nav>

      {/* Product listing and shopping cart */}
      {!showCart ? (
        <main className="plants-page">
          <h1>Our Beautiful Plants</h1>

          <p>
            Discover our collection and bring nature
            into your home.
          </p>

          {plantsArray.map((category) => (
            <section
              className="category-section"
              key={category.category}
            >
              <h2>{category.category}</h2>

              <div className="product-list">
                {category.plants.map((plant) => (
                  <div
                    className="plant-card"
                    key={plant.id}
                  >
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="plant-image"
                    />

                    <h3>{plant.name}</h3>

                    <p>
                      Price: ${plant.cost}
                    </p>

                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={addedToCart[plant.name]}
                    >
                      {addedToCart[plant.name]
                        ? "Added to Cart"
                        : "Add to Cart"}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </main>
      ) : (
        <main className="cart-page">
          <h1>Your Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <p>Your cart is currently empty.</p>
          ) : (
            <>
              {cartItems.map((item) => (
                <div
                  className="cart-item"
                  key={item.id}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    width="100"
                  />

                  <h3>{item.name}</h3>

                  <p>Price: ${item.cost}</p>

                  <label>
                    Quantity:
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityChange(
                          item.id,
                          Number(e.target.value)
                        )
                      }
                    />
                  </label>

                  <p>
                    Subtotal: $
                    {(item.cost * item.quantity).toFixed(2)}
                  </p>

                  <button
                    onClick={() => handleRemoveItem(item)}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <h2>
                Total: $
                {cartItems.reduce(
                  (total, item) =>
                    total + item.cost * item.quantity,
                  0
                ).toFixed(2)}
              </h2>
            </>
          )}

          <button onClick={handlePlantsClick}>
            Continue Shopping
          </button>
        </main>
      )}
    </div>
  );
}

export default ProductList;
