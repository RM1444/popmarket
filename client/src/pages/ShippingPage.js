// popmarket/client/src/pages/ShippingPage.js

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  max-width: 800px;
  margin: auto;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  justify-content: center;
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

const ShippingIcon = styled.div`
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

const FormCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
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
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    
    &::before {
      opacity: 1;
    }
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  color: #2d3748;
  font-size: 0.95rem;
  margin-left: 0.25rem;
`;

const Input = styled.input`
  padding: 1rem 1.25rem;
  border: 2px solid rgba(0, 0, 0, 0.1);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  color: #2d3748;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
    background: rgba(255, 255, 255, 1);
    transform: translateY(-2px);
  }
  
  &:hover:not(:focus) {
    border-color: rgba(102, 126, 234, 0.3);
  }
  
  &::placeholder {
    color: #a0aec0;
  }
`;

const CheckboxContainer = styled.div`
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
  width: 20px;
  height: 20px;
  border: 2px solid #667eea;
  border-radius: 6px;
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
    font-size: 12px;
  }
  
  &:hover {
    transform: scale(1.1);
  }
`;

const CheckboxLabel = styled.label`
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  color: #2d3748;
  cursor: pointer;
  user-select: none;
  flex: 1;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  
  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

const Button = styled.button`
  position: relative;
  padding: 1rem 2rem;
  background: ${props => props.variant === 'secondary' ? 
    'rgba(255, 255, 255, 0.2)' : 
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  color: ${props => props.variant === 'secondary' ? '#2d3748' : 'white'};
  border: ${props => props.variant === 'secondary' ? 
    '2px solid rgba(0, 0, 0, 0.1)' : 'none'};
  border-radius: 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  flex: 1;
  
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
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    
    &::before {
      left: 100%;
    }
  }
  
  &:active:not(:disabled) {
    transform: translateY(-1px);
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

export default function ShippingPage() {
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [saveAsDefault, setSaveAsDefault] = useState(false);

  useEffect(() => {
    // Prefill from localStorage if exists
    const saved = JSON.parse(localStorage.getItem('shippingAddresses') || '[]');
    const defaultAddr = JSON.parse(localStorage.getItem('defaultShippingAddress') || 'null');
    if (defaultAddr) {
      setAddress(defaultAddr.address);
      setCity(defaultAddr.city);
      setPostalCode(defaultAddr.postalCode);
      setCountry(defaultAddr.country);
    } else if (saved.length) {
      // if no default but has saved, prefill first
      const last = saved[0];
      setAddress(last.address);
      setCity(last.city);
      setPostalCode(last.postalCode);
      setCountry(last.country);
    }
  }, []);

  const submitHandler = e => {
    e.preventDefault();
    const shippingData = { address, city, postalCode, country };
    localStorage.setItem('shippingAddress', JSON.stringify(shippingData));

    // Save to address book
    if (saveAsDefault) {
      localStorage.setItem('defaultShippingAddress', JSON.stringify(shippingData));
    }
    const all = JSON.parse(localStorage.getItem('shippingAddresses') || '[]');
    // avoid duplicates
    const exists = all.find(a => a.address === address && a.postalCode === postalCode);
    if (!exists) {
      all.unshift(shippingData);
      localStorage.setItem('shippingAddresses', JSON.stringify(all));
    }
    navigate('/payment');
  };

  const goBack = () => {
    navigate('/cart');
  };

  return (
    <Container>
      <BackButton onClick={goBack}>
        ← Back to Cart
      </BackButton>
      
      <ContentWrapper>
        <ProgressBar>
          <ProgressStep>
            <ProgressIcon>🛒</ProgressIcon>
            Cart
          </ProgressStep>
          <ProgressStep active>
            <ProgressIcon active>📦</ProgressIcon>
            Shipping
          </ProgressStep>
          <ProgressStep>
            <ProgressIcon>💳</ProgressIcon>
            Payment
          </ProgressStep>
          <ProgressStep>
            <ProgressIcon>✅</ProgressIcon>
            Complete
          </ProgressStep>
        </ProgressBar>

        <Header>
          <Title>
            <ShippingIcon>📦</ShippingIcon>
            Shipping Address
          </Title>
          <Subtitle>Where should we deliver your order?</Subtitle>
        </Header>

        <FormCard>
          <Form onSubmit={submitHandler}>
            <FormGroup>
              <Label>Street Address</Label>
              <Input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="123 Main Street, Apt 4B"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>City</Label>
              <Input
                type="text"
                value={city}
                onChange={e => setCity(e.target.value)}
                placeholder="New York"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Postal Code</Label>
              <Input
                type="text"
                value={postalCode}
                onChange={e => setPostalCode(e.target.value)}
                placeholder="10001"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Country</Label>
              <Input
                type="text"
                value={country}
                onChange={e => setCountry(e.target.value)}
                placeholder="United States"
                required
              />
            </FormGroup>

            <CheckboxContainer>
              <Checkbox
                type="checkbox"
                id="saveDefault"
                checked={saveAsDefault}
                onChange={e => setSaveAsDefault(e.target.checked)}
              />
              <CheckboxLabel htmlFor="saveDefault">
                Save as my default shipping address
              </CheckboxLabel>
            </CheckboxContainer>

            <ButtonGroup>
              <Button type="button" variant="secondary" onClick={goBack}>
                ← Back to Cart
              </Button>
              <Button type="submit">
                Continue to Payment →
              </Button>
            </ButtonGroup>
          </Form>
        </FormCard>
      </ContentWrapper>
    </Container>
  );
}