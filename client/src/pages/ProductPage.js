import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import API from '../utils/api';
import { useCartDispatch } from '../context/CartContext';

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

const slideInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-40px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(40px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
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
    box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.4);
  }
  50% {
    transform: scale(1.02);
    box-shadow: 0 0 0 10px rgba(102, 126, 234, 0);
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

const BackButton = styled.button`
  position: relative;
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    background: rgba(255, 255, 255, 0.25);
    border-color: rgba(255, 255, 255, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const ProductContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  margin-bottom: 4rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ImageSection = styled.div`
  animation: ${slideInLeft} 0.8s ease-out;
`;

const ImageContainer = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.3);
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 500px;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  
  ${ImageContainer}:hover & {
    transform: scale(1.05);
  }
`;

const LoadingImage = styled.div`
  width: 100%;
  height: 500px;
  background: linear-gradient(90deg, #f0f2f5 25%, #e1e8ed 50%, #f0f2f5 75%);
  background-size: 200px 100%;
  animation: ${shimmer} 2s infinite;
  border-radius: 24px;
`;

const DetailsSection = styled.div`
  animation: ${slideInRight} 0.8s ease-out;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const DetailsCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
    border-radius: 24px;
    pointer-events: none;
  }
`;

const Title = styled.h1`
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #2d3748;
  line-height: 1.3;
  letter-spacing: -0.01em;
`;

const Price = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 2rem;
  font-weight: 800;
  color: #48bb78;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &::before {
    content: '💰';
    font-size: 1.5rem;
  }
`;

const Description = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1.1rem;
  line-height: 1.7;
  color: #4a5568;
  margin-bottom: 2.5rem;
  font-weight: 400;
`;

const StockInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
  padding: 1rem;
  background: ${props => props.inStock ? 'rgba(72, 187, 120, 0.1)' : 'rgba(245, 101, 101, 0.1)'};
  border: 1px solid ${props => props.inStock ? 'rgba(72, 187, 120, 0.2)' : 'rgba(245, 101, 101, 0.2)'};
  border-radius: 12px;
  font-weight: 600;
  color: ${props => props.inStock ? '#38a169' : '#e53e3e'};
`;

const AddToCartSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const QuantityLabel = styled.label`
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  color: #4a5568;
  font-size: 0.95rem;
`;

const Select = styled.select`
  padding: 0.75rem 1rem;
  border: 2px solid rgba(102, 126, 234, 0.2);
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
  font-weight: 500;
  background: white;
  color: #4a5568;
  transition: all 0.3s ease;
  cursor: pointer;
  min-width: 80px;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  &:hover {
    border-color: rgba(102, 126, 234, 0.4);
  }
`;

const AddToCartButton = styled.button`
  position: relative;
  padding: 1rem 2.5rem;
  background: ${props => props.disabled ? '#e2e8f0' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  color: ${props => props.disabled ? '#a0aec0' : 'white'};
  border: none;
  border-radius: 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 1rem;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  overflow: hidden;
  box-shadow: ${props => props.disabled ? 'none' : '0 4px 20px rgba(102, 126, 234, 0.3)'};
  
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
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
    animation: ${pulse} 2s infinite;
    
    &::before {
      left: 100%;
    }
  }
  
  &:active:not(:disabled) {
    transform: translateY(-1px);
  }
`;

const LoadingContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  margin-bottom: 4rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const LoadingDetails = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  .loading-line {
    height: 20px;
    background: linear-gradient(90deg, #f0f2f5 25%, #e1e8ed 50%, #f0f2f5 75%);
    background-size: 200px 100%;
    animation: ${shimmer} 2s infinite;
    border-radius: 4px;
    margin-bottom: 1rem;
    
    &.title { height: 40px; width: 70%; }
    &.price { height: 30px; width: 40%; }
    &.description { height: 16px; }
    &.description:last-child { width: 60%; }
  }
`;

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useCartDispatch();

  const [product, setProduct] = useState({});
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/api/products/${id}`);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    dispatch({ type: 'CART_ADD_ITEM', payload: { ...product, qty } });
    navigate('/cart');
  };

  if (loading) {
    return (
      <Container>
        <ContentWrapper>
          <BackButton onClick={() => navigate(-1)}>
            ← Back
          </BackButton>
          <LoadingContent>
            <LoadingImage />
            <LoadingDetails>
              <div className="loading-line title" />
              <div className="loading-line price" />
              <div className="loading-line description" />
              <div className="loading-line description" />
              <div className="loading-line description" />
            </LoadingDetails>
          </LoadingContent>
        </ContentWrapper>
      </Container>
    );
  }

  return (
    <Container>
      <ContentWrapper>
        <BackButton onClick={() => navigate(-1)}>
          ← Back to Products
        </BackButton>
        
        <ProductContainer>
          <ImageSection>
            <ImageContainer>
              <ProductImage src={product.image} alt={product.name} />
            </ImageContainer>
          </ImageSection>
          
          <DetailsSection>
            <DetailsCard>
              <Title>{product.name}</Title>
              <Price>${product.price?.toFixed(2)}</Price>
              <Description>{product.description}</Description>
              
              <StockInfo inStock={product.countInStock > 0}>
                <span>{product.countInStock > 0 ? '✅' : '❌'}</span>
                {product.countInStock > 0 
                  ? `${product.countInStock} items in stock` 
                  : 'Out of stock'
                }
              </StockInfo>

              {product.countInStock > 0 ? (
                <AddToCartSection>
                  <QuantitySelector>
                    <QuantityLabel htmlFor="qty">Quantity:</QuantityLabel>
                    <Select 
                      id="qty"
                      value={qty} 
                      onChange={e => setQty(Number(e.target.value))}
                    >
                      {[...Array(product.countInStock).keys()].map(x => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </Select>
                  </QuantitySelector>
                  <AddToCartButton onClick={addToCartHandler}>
                    🛒 Add to Cart
                  </AddToCartButton>
                </AddToCartSection>
              ) : (
                <AddToCartButton disabled>
                  ❌ Out of Stock
                </AddToCartButton>
              )}
            </DetailsCard>
          </DetailsSection>
        </ProductContainer>
      </ContentWrapper>
    </Container>
  );
}

export default ProductPage;