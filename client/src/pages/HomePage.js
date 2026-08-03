// popmarket/client/src/pages/HomePage.js

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import API from '../utils/api';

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
  margin-bottom: 4rem;
  text-align: center;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const Title = styled.h1`
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  letter-spacing: -0.02em;
`;

const SubTitle = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: clamp(1.1rem, 2.5vw, 1.4rem);
  margin-bottom: 2rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 400;
  line-height: 1.6;
  max-width: 600px;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 2rem;
`;

const NavButton = styled(Link)`
  position: relative;
  padding: 1rem 2rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 16px;
  text-decoration: none;
  font-weight: 600;
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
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
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    background: rgba(255, 255, 255, 0.25);
    border-color: rgba(255, 255, 255, 0.3);
    
    &::before {
      left: 100%;
    }
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const Section = styled.section`
  margin-bottom: 4rem;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const SectionTitle = styled.h2`
  font-family: 'Inter', sans-serif;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: white;
  text-align: center;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 4px;
    background: linear-gradient(90deg, #ff6b6b, #feca57);
    border-radius: 2px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  overflow: hidden;
  text-align: center;
  display: flex;
  flex-direction: column;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(255, 255, 255, 0.2);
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
  }
  
  &:hover {
    transform: translateY(-8px) rotate(1deg);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    
    &::before {
      opacity: 1;
    }
  }
`;

const CardImageContainer = styled.div`
  position: relative;
  overflow: hidden;
  height: 200px;
  background: linear-gradient(45deg, #f0f2f5, #e1e8ed);
`;

const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  ${Card}:hover & {
    transform: scale(1.1);
  }
`;

const CardBody = styled.div`
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const ProductName = styled(Link)`
  display: block;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: #2d3748;
  text-decoration: none;
  font-family: 'Inter', sans-serif;
  line-height: 1.4;
  transition: color 0.3s ease;
  
  &:hover {
    color: #667eea;
  }
`;

const Price = styled.p`
  font-weight: 700;
  font-size: 1.25rem;
  color: #48bb78;
  margin: 0;
  font-family: 'Inter', sans-serif;
`;

const LoadingCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  overflow: hidden;
  height: 320px;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, #f0f2f5 25%, #e1e8ed 50%, #f0f2f5 75%);
    background-size: 200px 100%;
    animation: ${shimmer} 2s infinite;
  }
`;

const WelcomeIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
  animation: ${pulse} 2s infinite;
`;

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const { data } = await API.get('/api/products');
        // pick first 8 as featured
        setFeatured(data.slice(0, 8));
      } catch (err) {
        console.error('Failed to load featured products', err);
      } finally {
        setLoading(false);
      }
    };
    loadFeatured();
  }, []);

  const getNavIcon = (type) => {
    const icons = {
      products: '🛍️',
      login: '🔑',
      register: '👤',
      profile: '👨‍💼',
      manageProducts: '📦',
      manageOrders: '📋'
    };
    return icons[type] || '•';
  };

  return (
    <Container>
      <ContentWrapper>
        <Header>
          <WelcomeIcon>🛒</WelcomeIcon>
          <Title>Welcome to PopMarket</Title>
          <SubTitle>
            Your premium online supermarket for everyday essentials. 
            Discover quality products with lightning-fast delivery.
          </SubTitle>
          <NavLinks>
            <NavButton to="/products">
              {getNavIcon('products')} Browse All Products
            </NavButton>
            {!userInfo && (
              <NavButton to="/login">
                {getNavIcon('login')} Login
              </NavButton>
            )}
            {!userInfo && (
              <NavButton to="/register">
                {getNavIcon('register')} Register
              </NavButton>
            )}
            {userInfo && (
              <NavButton to="/profile">
                {getNavIcon('profile')} My Profile
              </NavButton>
            )}
            {userInfo?.isAdmin && (
              <>
                <NavButton to="/admin/products">
                  {getNavIcon('manageProducts')} Manage Products
                </NavButton>
                <NavButton to="/admin/orders">
                  {getNavIcon('manageOrders')} Manage Orders
                </NavButton>
              </>
            )}
          </NavLinks>
        </Header>

        <Section>
          <SectionTitle>✨ Featured Products</SectionTitle>
          <Grid>
            {loading ? (
              // Show loading cards
              Array.from({ length: 8 }).map((_, index) => (
                <LoadingCard key={index} />
              ))
            ) : (
              featured.map(p => (
                <Card key={p._id}>
                  <CardImageContainer>
                    <CardImage src={p.image} alt={p.name} />
                  </CardImageContainer>
                  <CardBody>
                    <ProductName to={`/products/${p._id}`}>
                      {p.name}
                    </ProductName>
                    <Price>${p.price.toFixed(2)}</Price>
                  </CardBody>
                </Card>
              ))
            )}
          </Grid>
        </Section>
      </ContentWrapper>
    </Container>
  );
}