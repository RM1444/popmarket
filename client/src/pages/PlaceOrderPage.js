// popmarket/client/src/pages/PlaceOrderPage.js

import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import API from '../utils/api';
import { useCartState } from '../context/CartContext';
import CheckoutForm from '../components/CheckoutForm';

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

const LoadingContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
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

const LoadingCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-align: center;
  position: relative;
  z-index: 1;
  animation: ${fadeInUp} 0.8s ease-out;
  
  p {
    font-family: 'Inter', sans-serif;
    font-size: 1.2rem;
    color: #2d3748;
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }
`;

const LoadingSpinner = styled.div`
  width: 24px;
  height: 24px;
  border: 3px solid rgba(102, 126, 234, 0.3);
  border-top: 3px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const MainContainer = styled.div`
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

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
  position: relative;
  z-index: 1;
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 3rem;
  text-align: center;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const MainTitle = styled.h1`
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

const TitleIcon = styled.div`
  font-size: 2rem;
  animation: ${float} 3s ease-in-out infinite;
`;

const Subtitle = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 400;
  margin: 0;
`;

const ProgressBar = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  animation: ${fadeInUp} 0.8s ease-out 0.1s both;
`;

const ProgressStep = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: ${props => props.active ? 
    'rgba(255, 255, 255, 0.2)' : 
    'rgba(255, 255, 255, 0.1)'};
  backdrop-filter: blur(10px);
  border-radius: 12px;
  color: white;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 0.9rem;
  border: 1px solid ${props => props.active ? 
    'rgba(255, 255, 255, 0.3)' : 
    'rgba(255, 255, 255, 0.1)'};
`;

const ProgressIcon = styled.div`
  font-size: 1rem;
  animation: ${props => props.active ? pulse : 'none'} 2s infinite;
`;

const Section = styled.div`
  margin-bottom: 2rem;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 2.5rem;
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
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
    
    &::before {
      opacity: 1;
    }
  }
`;

const Title = styled.h2`
  font-family: 'Inter', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #2d3748;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid rgba(102, 126, 234, 0.1);
`;

const TitleIconSmall = styled.div`
  font-size: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
`;

const OrderItems = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const Item = styled.li`
  display: flex;
  align-items: center;
  padding: 1.5rem;
  background: rgba(102, 126, 234, 0.05);
  border-radius: 16px;
  border: 1px solid rgba(102, 126, 234, 0.1);
  margin-bottom: 1rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(102, 126, 234, 0.08);
    border-color: rgba(102, 126, 234, 0.2);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  }
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 12px;
  margin-right: 1.5rem;
  border: 2px solid rgba(255, 255, 255, 0.5);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: scale(1.05);
  }
`;

const ItemDetails = styled.div`
  flex: 1;
  font-family: 'Inter', sans-serif;
`;

const ItemName = styled.div`
  font-weight: 600;
  color: #2d3748;
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
`;

const ItemInfo = styled.div`
  color: #718096;
  font-size: 0.9rem;
`;

const Summary = styled.div`
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%);
  border: 2px solid rgba(102, 126, 234, 0.15);
  padding: 2rem;
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  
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
  
  &:hover::before {
    opacity: 1;
  }
`;

const SummaryRow = styled(Row)`
  font-family: 'Inter', sans-serif;
  font-weight: ${props => (props.bold ? '700' : '500')};
  font-size: ${props => (props.bold ? '1.2rem' : '1rem')};
  color: ${props => (props.bold ? '#2d3748' : '#4a5568')};
  padding: 0.75rem 0;
  border-bottom: ${props => (props.bold ? '2px solid rgba(102, 126, 234, 0.2)' : '1px solid rgba(102, 126, 234, 0.1)')};
  margin-bottom: ${props => (props.bold ? '1.5rem' : '0.5rem')};
  z-index: 1;
  position: relative;
  
  &:last-of-type {
    border-bottom: none;
    margin-bottom: 0;
  }
`;

const PlaceOrderButton = styled.button`
  width: 100%;
  position: relative;
  padding: 1.25rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  margin-top: 1.5rem;
  z-index: 1;
  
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
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(102, 126, 234, 0.4);
    
    &::before {
      left: 100%;
    }
  }
  
  &:active {
    transform: translateY(-1px);
  }
`;

const BackButton = styled.button`
  position: absolute;
  top: 2rem;
  left: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 12px;
  font-weight: 600;
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 10;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    background: rgba(255, 255, 255, 0.25);
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

function PlaceOrderPage() {
    const navigate = useNavigate();
    const { cartItems } = useCartState();
    const shippingAddress = JSON.parse(localStorage.getItem('shippingAddress') || '{}');
    const paymentMethod = localStorage.getItem('paymentMethod');

    useEffect(() => {
        if (!shippingAddress.address) navigate('/shipping');
        else if (!paymentMethod) navigate('/payment');
    }, [navigate, shippingAddress, paymentMethod]);

    // Price calculations
    const itemsPrice = cartItems.reduce((acc, i) => acc + i.price * i.qty, 0);
    const shippingPrice = itemsPrice > 100 ? 0 : 10;
    const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
    const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

    // Stripe setup
    const [stripePromise, setStripePromise] = useState(null);
    useEffect(() => {
        const fetchKey = async () => {
            const { data } = await API.get('/api/stripe/config');
            setStripePromise(loadStripe(data.publishableKey));
        };
        if (paymentMethod === 'Stripe') fetchKey();
    }, [paymentMethod]);

    const handlePaymentSuccess = async (paymentResult) => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const orderPayload = {
            orderItems: cartItems.map(i => ({
                name: i.name, qty: i.qty, image: i.image, price: i.price, product: i._id
            })),
            shippingAddress,
            paymentMethod,
            paymentResult,
            itemsPrice,
            shippingPrice,
            taxPrice,
            totalPrice,
        };
        const { data } = await API.post('/api/orders', orderPayload, config);
        navigate(`/orders/${data._id}`);
    };

    const goBack = () => {
        navigate('/payment');
    };

    // If Stripe, show card form
    if (paymentMethod === 'Stripe') {
        return stripePromise ? (
            <MainContainer>
                <BackButton onClick={goBack}>
                    ← Back to Payment
                </BackButton>
                
                <Container>
                    <ProgressBar>
                        <ProgressStep>
                            <ProgressIcon>🛒</ProgressIcon>
                            Cart
                        </ProgressStep>
                        <ProgressStep>
                            <ProgressIcon>📦</ProgressIcon>
                            Shipping
                        </ProgressStep>
                        <ProgressStep>
                            <ProgressIcon>💳</ProgressIcon>
                            Payment
                        </ProgressStep>
                        <ProgressStep active>
                            <ProgressIcon active>✅</ProgressIcon>
                            Complete
                        </ProgressStep>
                    </ProgressBar>

                    <Header>
                        <MainTitle>
                            <TitleIcon>🔒</TitleIcon>
                            Secure Payment
                        </MainTitle>
                        <Subtitle>Complete your purchase securely</Subtitle>
                    </Header>

                    <Elements stripe={stripePromise}>
                        <CheckoutForm amount={totalPrice} onSuccessfulPayment={handlePaymentSuccess} />
                    </Elements>
                </Container>
            </MainContainer>
        ) : (
            <LoadingContainer>
                <LoadingCard>
                    <p>
                        <LoadingSpinner />
                        Loading payment...
                    </p>
                </LoadingCard>
            </LoadingContainer>
        );
    }

    // Fallback for non-Stripe (e.g. PayPal)
    const placeOrder = async () => {
        // implement PayPal or direct order here if needed
    };

    return (
        <MainContainer>
            <BackButton onClick={goBack}>
                ← Back to Payment
            </BackButton>
            
            <Container>
                <ProgressBar>
                    <ProgressStep>
                        <ProgressIcon>🛒</ProgressIcon>
                        Cart
                    </ProgressStep>
                    <ProgressStep>
                        <ProgressIcon>📦</ProgressIcon>
                        Shipping
                    </ProgressStep>
                    <ProgressStep>
                        <ProgressIcon>💳</ProgressIcon>
                        Payment
                    </ProgressStep>
                    <ProgressStep active>
                        <ProgressIcon active>✅</ProgressIcon>
                        Complete
                    </ProgressStep>
                </ProgressBar>

                <Header>
                    <MainTitle>
                        <TitleIcon>📋</TitleIcon>
                        Place Your Order
                    </MainTitle>
                    <Subtitle>Review your order details before completing</Subtitle>
                </Header>

                <Section>
                    <Card>
                        <Title>
                            <TitleIconSmall>📦</TitleIconSmall>
                            Order Items
                        </Title>
                        <OrderItems>
                            {cartItems.map((item, index) => (
                                <Item key={index}>
                                    <ItemImage src={item.image} alt={item.name} />
                                    <ItemDetails>
                                        <ItemName>{item.name}</ItemName>
                                        <ItemInfo>
                                            Quantity: {item.qty} × ${item.price.toFixed(2)} = ${(item.qty * item.price).toFixed(2)}
                                        </ItemInfo>
                                    </ItemDetails>
                                </Item>
                            ))}
                        </OrderItems>
                    </Card>
                </Section>

                <Section>
                    <Card>
                        <Title>
                            <TitleIconSmall>💰</TitleIconSmall>
                            Order Summary
                        </Title>
                        <Summary>
                            <SummaryRow>
                                <div>Items:</div>
                                <div>${itemsPrice.toFixed(2)}</div>
                            </SummaryRow>
                            <SummaryRow>
                                <div>Shipping:</div>
                                <div>${shippingPrice.toFixed(2)}</div>
                            </SummaryRow>
                            <SummaryRow>
                                <div>Tax:</div>
                                <div>${taxPrice.toFixed(2)}</div>
                            </SummaryRow>
                            <SummaryRow bold>
                                <div>Total:</div>
                                <div>${totalPrice.toFixed(2)}</div>
                            </SummaryRow>
                            <PlaceOrderButton onClick={placeOrder}>
                                Place Order
                            </PlaceOrderButton>
                        </Summary>
                    </Card>
                </Section>
            </Container>
        </MainContainer>
    );
}

export default PlaceOrderPage;