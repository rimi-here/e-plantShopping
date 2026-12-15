import React, { useState } from "react";
import "./ProductList.css";
import CartItem from "./CartItem";
import { addItem } from "./CartSlice";
import { useDispatch, useSelector } from "react-redux";

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);

  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  // Calculate total number of items in cart
  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        {
          name: "Snake Plant",
          image:
            "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
          description: "A hardy indoor plant with upright green leaves.",
          cost: "$15",
        },
        {
          name: "Spider Plant",
          image:
            "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
          description: "An easy-to-grow plant with beautiful arching leaves.",
          cost: "$12",
        },
        {
          name: "Peace Lily",
          image:
            "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
          description: "An elegant indoor plant with white flowers.",
          cost: "$18",
        },
        {
          name: "Boston Fern",
          image:
            "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg",
          description: "A decorative fern with lush green foliage.",
          cost: "$20",
        },
        {
          name: "Rubber Plant",
          image:
            "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg",
          description: "Features large, glossy green leaves.",
          cost: "$17",
        },
        {
          name: "Aloe Vera",
          image:
            "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
          description: "A beautiful succulent that requires little watering.",
          cost: "$14",
        },
      ],
    },

    {
      category: "Aromatic Fragrant Plants",
      plants: [
        {
          name: "Lavender",
          image:
            "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop",
          description: "Known for its relaxing fragrance and purple flowers.",
          cost: "$20",
        },
        {
          name: "Jasmine",
          image:
            "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop",
          description: "Produces beautiful and fragrant white flowers.",
          cost: "$18",
        },
        {
          name: "Rosemary",
          image:
            "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg",
          description: "An aromatic herb commonly used in cooking.",
          cost: "$15",
        },
        {
          name: "Mint",
          image:
            "https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg",
          description: "A refreshing herb with a pleasant fragrance.",
          cost: "$12",
        },
        {
          name: "Lemon Balm",
          image:
            "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg",
          description: "Features a refreshing lemon-like fragrance.",
          cost: "$14",
        },
        {
          name: "Hyacinth",
          image:
            "https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg",
          description: "Produces colorful and fragrant flowers.",
          cost: "$22",
        },
      ],
    },

    {
      category: "Insect Repellent Plants",
      plants: [
        {
          name: "Oregano",
          image:
            "https://cdn.pixabay.com/photo/2015/05/30/21/20/oregano-790702_1280.jpg",
          description: "An aromatic herb with flavorful green leaves.",
          cost: "$10",
        },
        {
          name: "Marigold",
          image:
            "https://cdn.pixabay.com/photo/2022/02/22/05/45/marigold-7028063_1280.jpg",
          description: "Adds bright orange and yellow colors to your garden.",
          cost: "$8",
        },
        {
          name: "Geraniums",
          image:
            "https://cdn.pixabay.com/photo/2012/04/26/21/51/flowerpot-43270_1280.jpg",
          description: "Beautiful flowering plants with scented varieties.",
          cost: "$20",
        },
        {
          name: "Basil",
          image:
            "https://cdn.pixabay.com/photo/2016/07/24/20/48/tulsi-1539181_1280.jpg",
          description: "A fragrant herb suitable for kitchen gardens.",
          cost: "$9",
        },
        {
          name: "Lavender",
          image:
            "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop",
          description: "A fragrant plant with attractive purple flowers.",
          cost: "$20",
        },
        {
          name: "Catnip",
          image:
            "https://cdn.pixabay.com/photo/2015/07/02/21/55/cat-829681_1280.jpg",
          description: "An aromatic member of the mint family.",
          cost: "$13",
        },
      ],
    },

    {
      category: "Medicinal Plants",
      plants: [
        {
          name: "Aloe Vera",
          image:
            "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
          description: "A succulent known for its gel-filled leaves.",
          cost: "$14",
        },
        {
          name: "Echinacea",
          image:
            "https://cdn.pixabay.com/photo/2014/12/05/03/53/echinacea-557477_1280.jpg",
          description: "A flowering plant with attractive purple petals.",
          cost: "$16",
        },
        {
          name: "Peppermint",
          image:
            "https://cdn.pixabay.com/photo/2017/07/12/12/23/peppermint-2496773_1280.jpg",
          description: "A refreshing herb commonly used in herbal teas.",
          cost: "$13",
        },
        {
          name: "Lemon Balm",
          image:
            "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg",
          description: "An aromatic herb with lemon-scented leaves.",
          cost: "$14",
        },
        {
          name: "Chamomile",
          image:
            "https://cdn.pixabay.com/photo/2016/08/19/19/48/flowers-1606041_1280.jpg",
          description: "Produces small flowers commonly used in herbal tea.",
          cost: "$15",
        },
        {
          name: "Calendula",
          image:
            "https://cdn.pixabay.com/photo/2019/07/15/18/28/flowers-4340127_1280.jpg",
          description: "A flowering plant with vibrant orange petals.",
          cost: "$12",
        },
      ],
    },

    {
      category: "Low Maintenance Plants",
      plants: [
        {
          name: "ZZ Plant",
          image:
            "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=464&auto=format&fit=crop",
          description: "Requires little watering and tolerates low light.",
          cost: "$25",
        },
        {
          name: "Pothos",
          image:
            "https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg",
          description: "An easy-to-grow trailing indoor plant.",
          cost: "$10",
        },
        {
          name: "Snake Plant",
          image:
            "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
          description: "A durable indoor plant requiring minimal attention.",
          cost: "$15",
        },
        {
          name: "Cast Iron Plant",
          image:
            "https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg",
          description: "A resilient plant suitable for shaded indoor spaces.",
          cost: "$20",
        },
        {
          name: "Succulents",
          image:
            "https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg",
          description: "Store water in their leaves and need little watering.",
          cost: "$18",
        },
        {
          name: "Aglaonema",
          image:
            "https://cdn.pixabay.com/photo/2014/10/10/04/27/aglaonema-482915_1280.jpg",
          description: "Requires minimal care and adds color to indoor spaces.",
          cost: "$22",
        },
      ],
    },
  ];

  // Navbar styling
  const styleObj = {
    backgroundColor: "#4CAF50",
    color: "#fff",
    padding: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
  };

  const styleObjUl = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "35px",
  };

  const styleA = {
    color: "white",
    fontSize: "24px",
    textDecoration: "none",
    cursor: "pointer",
  };

  // Navigate to Home
  const handleHomeClick = (e) => {
    e.preventDefault();
    setShowCart(false);
    onHomeClick();
  };

  // Navigate to Cart
  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  // Navigate to Plants
  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  // Continue Shopping
  const handleContinueShopping = () => {
    setShowCart(false);
  };

  // Add product to Redux cart
  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div>
      {/* Common Navbar for Product Listing and Cart */}

      <nav className="navbar" style={styleObj}>
        <div className="tag">
          <div className="luxury">
            <img
              src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png"
              alt="Paradise Nursery Logo"
              width="65"
              height="65"
            />

            <a
              href="/"
              onClick={handleHomeClick}
              style={{ textDecoration: "none" }}
            >
              <div>
                <h3 style={{ color: "white" }}>Paradise Nursery</h3>

                <i style={{ color: "white" }}>Where Green Meets Serenity</i>
              </div>
            </a>
          </div>
        </div>

        <div style={styleObjUl}>
          {/* Home Link */}

          <a href="/" onClick={handleHomeClick} style={styleA}>
            Home
          </a>

          {/* Plants Link */}

          <a href="#plants" onClick={handlePlantsClick} style={styleA}>
            Plants
          </a>

          {/* Cart Link with Dynamic Item Count */}

          <a
            href="#cart"
            onClick={handleCartClick}
            style={{
              ...styleA,
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Cart
            <div
              className="cart"
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 256 256"
                height="55"
                width="55"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="80" cy="216" r="12" fill="white" />

                <circle cx="184" cy="216" r="12" fill="white" />

                <path
                  d="M42.3,72H221.7L195.3,164.4A16,16,0,0,1,180,176H84.1A16,16,0,0,1,68.7,164.7L32.5,37.8A8,8,0,0,0,24.8,32H8"
                  fill="none"
                  stroke="white"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="12"
                />
              </svg>

              {/* Dynamic Cart Count */}

              <span
                className="cart-count"
                aria-live="polite"
                style={{
                  position: "absolute",
                  top: "-5px",
                  right: "-5px",
                  backgroundColor: "red",
                  color: "white",
                  borderRadius: "50%",
                  minWidth: "24px",
                  height: "24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                {totalCartItems}
              </span>
            </div>
          </a>
        </div>
      </nav>

      {/* Product Listing and Cart Page */}

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category) => (
            <div key={category.category}>
              {/* Category Heading */}

              <h1
                style={{
                  textAlign: "center",
                  color: "#333",
                  marginTop: "30px",
                  marginBottom: "30px",
                }}
              >
                {category.category}
              </h1>

              <div className="product-list">
                {category.plants.map((plant) => {
                  // Check whether product already exists in cart
                  const isAdded = cartItems.some(
                    (item) => item.name === plant.name,
                  );

                  return (
                    <div className="product-card" key={plant.name}>
                      {/* Plant Image */}

                      <img
                        className="product-image"
                        src={plant.image}
                        alt={plant.name}
                        loading="lazy"
                      />

                      {/* Plant Name */}

                      <div className="product-title">{plant.name}</div>

                      {/* Plant Description */}

                      <div className="product-description">
                        {plant.description}
                      </div>

                      {/* Plant Price */}

                      <div className="product-cost">{plant.cost}</div>

                      {/* Add to Cart Button */}

                      <button
                        type="button"
                        className="product-button"
                        onClick={() => handleAddToCart(plant)}
                        disabled={isAdded}
                        style={
                          isAdded
                            ? {
                                backgroundColor: "#999",
                                cursor: "not-allowed",
                                opacity: 0.7,
                              }
                            : {}
                        }
                      >
                        {isAdded ? "Added to Cart" : "Add to Cart"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
