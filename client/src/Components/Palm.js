import React from 'react';
import { Container, Row, Col, Button } from 'reactstrap';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../Features/ProductsSlice';

const Palm = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);

  // Filter palm products (IDs 16–20)
  const palmProducts = products.filter(
    (product) => product.id >= 16 && product.id <= 20
  );

  return (
    <div className="handicrafts-page">
      <Container>
        <Row>
          <h1 className="page-title text-center mt-4 mb-5">
            Omani Palm Products
          </h1>
        </Row>

        <Row className="justify-content-center">
          {palmProducts.map((item) => (
            <Col key={item.id} xs="12" sm="6" md="4" lg="2" className="mb-5">
              <div className="handicraft-card text-center shadow-sm p-3 rounded-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="handicraft-image mb-3"
                />
                <h5 className="handicraft-name mb-2">{item.name}</h5>
                <p className="handicraft-price text-success fw-bold">
                  {item.price.toFixed(3)} OMR
                </p>
                <Button
                  className="add-btn"
                  onClick={() => dispatch(addToCart(item))}
                >
                  Add to Cart
                </Button>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Palm;
