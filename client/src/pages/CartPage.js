// popmarket/client/src/pages/CartPage.js

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { useCartState, useCartDispatch } from '../context/CartContext';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow-x: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 40% 80%, rgba(120, 119, 198, 0.2) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
  padding: 2rem;
  max-width: 1400px;
  margin: auto;
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 3rem;
  text-align: center;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const Title = styled.h1`
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: center;
`;

const CartIcon = styled.div`
  font-size: 2.5rem;
  animation: ${pulse} 2s infinite;
`;

const MainContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 3rem;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ItemsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const EmptyCart = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 3rem 2rem;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  h2 {
    font-family: 'Inter', sans-serif;
    font-size: 1.5rem;
    font-weight: 600;
    color: #2d3748;
    margin-bottom: 1rem;
  }
  
  p {
    color: #718096;
    margin-bottom: 2rem;
    font-family: 'Inter', sans-serif;
  }
`;

const Item = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
    border-radius: 24px;
  }
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
    
    &::before {
      opacity: 1;
    }
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
`;

const ItemImageContainer = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  width: 100px;
  height: 100px;
  flex-shrink: 0;
  background: linear-gradient(45deg, #f0f2f5, #e1e8ed);
`;

const ItemImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  ${Item}:hover & {
    transform: scale(1.1);
  }
`;

const ItemDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ItemName = styled(Link)`
  font-family: 'Inter', sans-serif;
  font-size: 1.2rem;
  font-weight: 600;
  color: #2d3748;
  text-decoration: none;
  transition: color 0.3s ease;
  
  &:hover {
    color: #667eea;
  }
`;

const ItemPrice = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  color: #48bb78;
  margin: 0;
`;

const ItemControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
  
  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const Select = styled.select`
  padding: 0.75rem 1rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  color: #2d3748;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  &:hover {
    border-color: #667eea;
  }
`;

const Button = styled.button`
  position: relative;
  padding: 0.75rem 1.5rem;
  background: ${props => props.variant === 'danger' ? 
    'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)' : 
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  color: white;
  border: none;
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
    
    &::before {
      left: 100%;
    }
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }
  
  &:disabled {
    background: linear-gradient(135deg, #a0aec0 0%, #718096 100%);
    cursor: not-allowed;
    transform: none;
    
    &:hover {
      transform: none;
      box-shadow: none;
    }
  }
`;

const Summary = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  height: fit-content;
  position: sticky;
  top: 2rem;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
  }
`;

const SummaryTitle = styled.h2`
  font-family: 'Inter', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 1.5rem;
  text-align: center;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 3px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    border-radius: 2px;
  }
`;

const SummaryItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  font-family: 'Inter', sans-serif;
  
  &:last-of-type {
    border-bottom: 2px solid rgba(102, 126, 234, 0.2);
    font-weight: 700;
    font-size: 1.1rem;
    color: #2d3748;
    margin-bottom: 1.5rem;
  }
  
  .label {
    color: #718096;
    font-weight: 500;
  }
  
  .value {
    color: #2d3748;
    font-weight: 600;
  }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  margin-bottom: 1rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    background: rgba(255, 255, 255, 0.25);
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

function CartPage() {
  const { cartItems } = useCartState();
  const dispatch = useCartDispatch();
  const navigate = useNavigate();

  const removeFromCart = id => {
    dispatch({ type: 'CART_REMOVE_ITEM', payload: id });
  };

  const checkoutHandler = () => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (userInfo) {
      // Already logged in → go straight to shipping
      navigate('/shipping');
    } else {
      // Not logged in → redirect to login with absolute redirect path
      navigate('/login?redirect=/shipping');
    }
  };

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const itemsCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <Container>
      <ContentWrapper>
        <Header>
          <Title>
            <CartIcon>🛒</CartIcon>
            Shopping Cart
          </Title>
        </Header>

        <MainContent>
          <ItemsSection>
            {cartItems.length === 0 ? (
              <EmptyCart>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added anything to your cart yet</p>
                <BackLink to="/">
                  ← Continue Shopping
                </BackLink>
              </EmptyCart>
            ) : (
              <>
                <BackLink to="/">
                  ← Continue Shopping
                </BackLink>
                {cartItems.map(item => (
                  <Item key={item._id}>
                    <ItemImageContainer>
                      <ItemImage src={item.image} alt={item.name} />
                    </ItemImageContainer>
                    <ItemDetails>
                      <ItemName to={`/products/${item._id}`}>
                        {item.name}
                      </ItemName>
                      <ItemPrice>
                        ${(item.price * item.qty).toFixed(2)}
                        <span style={{ color: '#718096', fontWeight: 500, fontSize: '0.9rem', marginLeft: '0.5rem' }}>
                          (${item.price.toFixed(2)} each)
                        </span>
                      </ItemPrice>
                    </ItemDetails>
                    <ItemControls>
                      <Select
                        value={item.qty}
                        onChange={e =>
                          dispatch({
                            type: 'CART_ADD_ITEM',
                            payload: { ...item, qty: Number(e.target.value) },
                          })
                        }
                      >
                        {[...Array(item.countInStock).keys()].map(x => (
                          <option key={x + 1} value={x + 1}>
                            Qty: {x + 1}
                          </option>
                        ))}
                      </Select>
                      <Button 
                        variant="danger"
                        onClick={() => removeFromCart(item._id)}
                      >
                        Remove
                      </Button>
                    </ItemControls>
                  </Item>
                ))}
              </>
            )}
          </ItemsSection>

          {cartItems.length > 0 && (
            <Summary>
              <SummaryTitle>Order Summary</SummaryTitle>
              <SummaryItem>
                <span className="label">Total Items:</span>
                <span className="value">{itemsCount}</span>
              </SummaryItem>
              <SummaryItem>
                <span className="label">Subtotal:</span>
                <span className="value">${itemsPrice.toFixed(2)}</span>
              </SummaryItem>
              <Button
                onClick={checkoutHandler}
                disabled={cartItems.length === 0}
              >
                Proceed to Checkout →
              </Button>
            </Summary>
          )}
        </MainContent>
      </ContentWrapper>
    </Container>
  );
}

export default CartPage;