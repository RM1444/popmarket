// popmarket/client/src/pages/OrderDetailsPage.js

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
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

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const shimmer = keyframes`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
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
  max-width: 1200px;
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
  font-size: clamp(2rem, 4vw, 2.5rem);
  font-weight: 800;
  margin-bottom: 0.5rem;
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

const OrderIcon = styled.div`
  font-size: 2rem;
  animation: ${float} 3s ease-in-out infinite;
`;

const OrderId = styled.span`
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  background: rgba(255, 255, 255, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const MainContent = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const ErrorCard = styled.div`
  background: rgba(255, 107, 107, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-align: center;
  color: white;
  
  p {
    font-family: 'Inter', sans-serif;
    font-size: 1.1rem;
    font-weight: 500;
    margin: 0;
  }
`;

const LoadingCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-align: center;
  
  p {
    font-family: 'Inter', sans-serif;
    font-size: 1.1rem;
    color: #718096;
    margin: 0;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.2), transparent);
      animation: ${shimmer} 2s infinite;
    }
  }
`;

const SectionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const Section = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 2rem;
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
`;

const SectionTitle = styled.h3`
  font-family: 'Inter', sans-serif;
  font-size: 1.4rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 40px;
    height: 3px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    border-radius: 2px;
  }
`;

const SectionIcon = styled.div`
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
`;

const InfoRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const InfoLabel = styled.span`
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  color: #2d3748;
  font-size: 0.95rem;
`;

const InfoValue = styled.span`
  font-family: 'Inter', sans-serif;
  color: #718096;
  font-size: 0.95rem;
  line-height: 1.5;
  
  a {
    color: #667eea;
    text-decoration: none;
    transition: color 0.3s ease;
    
    &:hover {
      color: #764ba2;
      text-decoration: underline;
    }
  }
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border-radius: 20px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 0.9rem;
  margin-top: 0.5rem;
  
  ${props => props.status === 'delivered' && `
    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
    color: white;
  `}
  
  ${props => props.status === 'not-delivered' && `
    background: linear-gradient(135deg, #ed8936 0%, #dd6b20 100%);
    color: white;
  `}
  
  ${props => props.status === 'paid' && `
    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
    color: white;
  `}
  
  ${props => props.status === 'not-paid' && `
    background: linear-gradient(135deg, #ed8936 0%, #dd6b20 100%);
    color: white;
  `}
`;

const StatusIcon = styled.span`
  font-size: 1rem;
`;

const DeliveredContainer = styled.div`
  margin-top: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: rgba(102, 126, 234, 0.05);
  border-radius: 16px;
  border: 2px solid rgba(102, 126, 234, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(102, 126, 234, 0.1);
    border-color: rgba(102, 126, 234, 0.2);
  }
`;

const Checkbox = styled.input`
  appearance: none;
  width: 24px;
  height: 24px;
  border: 3px solid #667eea;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  position: relative;
  transition: all 0.3s ease;
  
  &:checked {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-color: #667eea;
  }
  
  &:checked::after {
    content: '✓';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: white;
    font-weight: bold;
    font-size: 14px;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  &:hover:not(:disabled) {
    transform: scale(1.1);
  }
`;

const CheckboxLabel = styled.label`
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  color: #2d3748;
  cursor: pointer;
  user-select: none;
  flex: 1;
`;

const OrderItemsSection = styled(Section)`
  grid-column: 1 / -1;
`;

const OrderItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 2rem;
  
  p {
    font-family: 'Inter', sans-serif;
    color: #718096;
    font-size: 1.1rem;
    margin-bottom: 1rem;
  }
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem;
  background: rgba(102, 126, 234, 0.03);
  border-radius: 20px;
  border: 1px solid rgba(102, 126, 234, 0.1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    background: rgba(102, 126, 234, 0.05);
    border-color: rgba(102, 126, 234, 0.2);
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

const ItemPricing = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-family: 'Inter', sans-serif;
  color: #718096;
  font-size: 0.95rem;
  
  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const PriceHighlight = styled.span`
  font-weight: 700;
  color: #48bb78;
  font-size: 1.1rem;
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
  margin-bottom: 2rem;
  align-self: flex-start;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    background: rgba(255, 255, 255, 0.25);
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

export default function OrderDetailsPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data } = await API.get(`/api/orders/${id}`, config);
        setOrder(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load order');
      }
    };
    fetchOrder();
  }, [id, userInfo]);

  const deliverHandler = async e => {
    const checked = e.target.checked;
    if (!checked) return;
    setUpdating(true);
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await API.put(`/api/orders/${id}/deliver`, {}, config);
      setOrder(data);
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
    setUpdating(false);
  };

  if (error) {
    return (
      <Container>
        <ContentWrapper>
          <BackLink to="/">← Back to Orders</BackLink>
          <ErrorCard>
            <p>{error}</p>
          </ErrorCard>
        </ContentWrapper>
      </Container>
    );
  }

  if (!order) {
    return (
      <Container>
        <ContentWrapper>
          <BackLink to="/">← Back to Orders</BackLink>
          <LoadingCard>
            <p>Loading order details...</p>
          </LoadingCard>
        </ContentWrapper>
      </Container>
    );
  }

  return (
    <Container>
      <ContentWrapper>
        <BackLink to="/">← Back to Orders</BackLink>
        
        <Header>
          <Title>
            <OrderIcon>📦</OrderIcon>
            Order Details
          </Title>
          <OrderId>#{order._id}</OrderId>
        </Header>

        <MainContent>
          <SectionGrid>
            <Section>
              <SectionTitle>
                <SectionIcon>🚚</SectionIcon>
                Shipping Information
              </SectionTitle>
              
              <InfoRow>
                <InfoLabel>Customer Name:</InfoLabel>
                <InfoValue>{order.user.name}</InfoValue>
              </InfoRow>
              
              <InfoRow>
                <InfoLabel>Email Address:</InfoLabel>
                <InfoValue>
                  <a href={`mailto:${order.user.email}`}>{order.user.email}</a>
                </InfoValue>
              </InfoRow>
              
              <InfoRow>
                <InfoLabel>Shipping Address:</InfoLabel>
                <InfoValue>
                  {order.shippingAddress.address}<br/>
                  {order.shippingAddress.city}, {order.shippingAddress.postalCode}<br/>
                  {order.shippingAddress.country}
                </InfoValue>
              </InfoRow>
              
              <StatusBadge status={order.isDelivered ? 'delivered' : 'not-delivered'}>
                <StatusIcon>{order.isDelivered ? '✅' : '⏳'}</StatusIcon>
                {order.isDelivered 
                  ? `Delivered on ${new Date(order.deliveredAt).toLocaleDateString()}`
                  : 'Awaiting Delivery'
                }
              </StatusBadge>
              
              {userInfo?.isAdmin && (
                <DeliveredContainer>
                  <Checkbox
                    type="checkbox"
                    checked={order.isDelivered}
                    disabled={order.isDelivered || updating}
                    onChange={deliverHandler}
                  />
                  <CheckboxLabel>
                    {order.isDelivered ? 'Already Delivered' : 'Mark as Delivered'}
                  </CheckboxLabel>
                </DeliveredContainer>
              )}
            </Section>

            <Section>
              <SectionTitle>
                <SectionIcon>💳</SectionIcon>
                Payment Information
              </SectionTitle>
              
              <InfoRow>
                <InfoLabel>Payment Method:</InfoLabel>
                <InfoValue>{order.paymentMethod}</InfoValue>
              </InfoRow>
              
              <StatusBadge status={order.isPaid ? 'paid' : 'not-paid'}>
                <StatusIcon>{order.isPaid ? '✅' : '⏳'}</StatusIcon>
                {order.isPaid 
                  ? `Paid on ${new Date(order.paidAt).toLocaleDateString()}`
                  : 'Payment Pending'
                }
              </StatusBadge>
            </Section>
          </SectionGrid>

          <OrderItemsSection>
            <SectionTitle>
              <SectionIcon>🛍️</SectionIcon>
              Order Items
            </SectionTitle>
            
            {order.orderItems.length === 0 ? (
              <EmptyCart>
                <p>No items found in this order</p>
                <BackLink to="/">Continue Shopping</BackLink>
              </EmptyCart>
            ) : (
              <OrderItems>
                {order.orderItems.map(item => (
                  <Item key={item.product}>
                    <ItemImageContainer>
                      <ItemImage src={item.image} alt={item.name} />
                    </ItemImageContainer>
                    <ItemDetails>
                      <ItemName to={`/products/${item.product}`}>
                        {item.name}
                      </ItemName>
                      <ItemPricing>
                        <span>{item.qty} × ${item.price.toFixed(2)}</span>
                        <span>=</span>
                        <PriceHighlight>${(item.qty * item.price).toFixed(2)}</PriceHighlight>
                      </ItemPricing>
                    </ItemDetails>
                  </Item>
                ))}
              </OrderItems>
            )}
          </OrderItemsSection>
        </MainContent>
      </ContentWrapper>
    </Container>
  );
}