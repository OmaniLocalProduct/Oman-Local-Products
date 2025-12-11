import React, { useState } from "react";
import { Container, Row, Col, Button } from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../Features/ProductsSlice";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
// Import category images
import Handicraft from "../Images/Handicraft.jpg";
import Tomato from "../Images/Tomato.jpg";
import palmproduct1 from "../Images/palmproduct1.jpg";
import pottery from "../Images/pottery.jpg";
import care0 from "../Images/care0.jpg";
import Location from "./Location";

const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter across all products
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Updated categories with images
  const categories = [
   { name: "Handicrafts", image: Handicraft, path: "/handicrafts" },
    { name: "Agricultural Crops", image: Tomato, path:"/crops"},
    { name: "Palm-Produ", image: palmproduct1, path:"/palm"},
    { name: "Pottery", image: pottery, path:"/pottery" },
    { name: "Care Products", image: care0, path:"/Care" },
  ];

  return (
    <Container fluid className="home-container">
      
      {/* Search Bar */}
      <Row className="justify-content-center mb-5">
        <Col xs="12" md="8" lg="6" className="search-container">
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Search for local products..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="search-button">
              <i className="bi bi-search"></i>
            </button>
            <Location />
          </div>
        </Col>
      </Row>

      {/* If search box is empty → show categories with images */}
      {searchQuery.trim() === "" ? (
        <Row className="category-row justify-content-center">
          {categories.map((cat, index) => (
            <Col 
              key={index} 
              xs="6" 
              sm="4" 
              md="3" 
              lg="2" 
              className="category-card mb-4"
            >
              <Link to={cat.path} className="category-link">
                <div className="category-box text-center">
                  <div className="category-image-container">
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      className="category-image"
                    />
                  </div>
                  <div className="category-title mt-2">
                    {cat.name}
                  </div>
                </div>
              </Link>
            </Col>
          ))}
        </Row>
      ) : (
        // If searching → show matching products
        <Row className="search-results">
          <Col>
            <h4 className="mb-4">Search Results:</h4>
            {filteredProducts.length > 0 ? (
              <Row>
                {filteredProducts.map((item) => (
                  <Col key={item.id} xs="6" sm="4" md="3" lg="2" className="category-card mb-4">
                    <div className="category-box text-center">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="category-image img-fluid mb-2"
                        style={{height: '150px', objectFit: 'cover', width: '100%'}}
                      />
                      <div className="category-title fw-bold">{item.name}</div>
                      <p className="text-success mb-2">${item.price.toFixed(3)}</p>
                      <Button 
                       className="add-btn"
                        color="primary" 
                        size="sm"
                        onClick={() => dispatch(addToCart(item))}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </Col>
                ))}
              </Row>
            ) : (
              <div className="text-center">
                <p>No matching products found.</p>
                
              </div>
              
            )}
          </Col>
        </Row>
      )}

    
    </Container>
  );
};

export default Home;