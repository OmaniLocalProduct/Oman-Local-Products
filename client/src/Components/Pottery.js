import React from 'react';
import { Container, Row, Col, Button } from 'reactstrap';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../Features/ProductsSlice';

const Pottery = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);

  // Filter pottery products (IDs 21–25)
  const potteryProducts = products.filter(
    (product) => product.id >= 21 && product.id <= 25
  );

  return (
    <div className="handicrafts-page">
      <Container>
        <Row>
          <h1 className="page-title text-center mt-4 mb-5">
            Omani Pottery Products
          </h1>
        </Row>

        <Row className="justify-content-center">
          {potteryProducts.map((item) => (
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

export default Pottery;
