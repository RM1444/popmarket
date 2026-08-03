// popmarket/client/src/components/CheckoutForm.js

import React, { useState, useEffect } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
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
    transform: scale(1.02);
  }
`;

const Form = styled.form`
  max-width: 500px;
  margin: 2rem auto;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const CardContainer = styled.div`
  padding: 2rem;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 2rem;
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

  .StripeElement {
    padding: 1.25rem;
    background: rgba(102, 126, 234, 0.05);
    border-radius: 16px;
    border: 2px solid rgba(102, 126, 234, 0.1);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 16px;
    color: #2d3748;
  }

  .StripeElement:focus,
  .StripeElement--focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    background: rgba(102, 126, 234, 0.08);
  }

  .StripeElement--invalid {
    border-color: #e53e3e;
    box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.1);
  }

  .StripeElement--webkit-autofill {
    background-color: rgba(102, 126, 234, 0.05) !important;
  }
`;

const CardLabel = styled.div`
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 1.1rem;
  color: #2d3748;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const CardIcon = styled.div`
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

const Button = styled.button`
  width: 100%;
  position: relative;
  padding: 1.25rem 2rem;
  background: ${props => props.disabled ? 
    'linear-gradient(135deg, #a0aec0 0%, #718096 100%)' : 
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  color: white;
  border: none;
  border-radius: 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  animation: ${props => props.processing ? pulse : 'none'} 2s infinite;
  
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
    box-shadow: 0 15px 40px rgba(102, 126, 234, 0.4);
    
    &::before {
      left: 100%;
    }
  }
  
  &:active:not(:disabled) {
    transform: translateY(-1px);
  }
  
  &:disabled {
    transform: none;
    
    &:hover {
      transform: none;
      box-shadow: none;
    }
  }
`;

const ErrorMsg = styled.p`
  color: #e53e3e;
  background: rgba(229, 62, 62, 0.1);
  border: 1px solid rgba(229, 62, 62, 0.2);
  border-radius: 12px;
  padding: 1rem 1.5rem;
  margin: 1rem 0;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  text-align: center;
  animation: ${fadeInUp} 0.3s ease-out;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &::before {
    content: '⚠️';
    font-size: 1.1rem;
  }
`;

const ProcessingIndicator = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  
  &::after {
    content: '';
    width: 16px;
    height: 16px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top: 2px solid white;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

function CheckoutForm({ amount, onSuccessfulPayment }) {
  const stripe = useStripe();
  const elements = useElements();
  const [clientSecret, setClientSecret] = useState('');
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const createIntent = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data } = await API.post(
          '/api/stripe/create-payment-intent',
          { amount: Math.round(amount * 100) },
          config
        );
        setClientSecret(data.clientSecret);
      } catch (err) {
        setError(err.response?.data?.message || 'Payment init failed');
      }
    };
    createIntent();
  }, [amount]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);
    const cardElement = elements.getElement(CardElement);
    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: { card: cardElement },
    });
    if (stripeError) {
      setError(stripeError.message);
      setProcessing(false);
    } else if (paymentIntent.status === 'succeeded') {
      onSuccessfulPayment({
        id: paymentIntent.id,
        status: paymentIntent.status,
        update_time: new Date(paymentIntent.created * 1000).toISOString(),
        email_address: paymentIntent.receipt_email,
      });
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <CardContainer>
        <CardLabel>
          <CardIcon>💳</CardIcon>
          Credit or Debit Card
        </CardLabel>
        <CardElement options={{ 
          hidePostalCode: true,
          style: {
            base: {
              fontSize: '16px',
              color: '#2d3748',
              fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              '::placeholder': {
                color: '#a0aec0',
              },
            },
            invalid: {
              color: '#e53e3e',
            },
          }
        }} />
      </CardContainer>
      {error && <ErrorMsg>{error}</ErrorMsg>}
      <Button 
        type="submit" 
        disabled={!stripe || processing}
        processing={processing}
      >
        {processing ? (
          <ProcessingIndicator>
            Processing Payment
          </ProcessingIndicator>
        ) : (
          `Pay $${amount.toFixed(2)}`
        )}
      </Button>
    </Form>
  );
}

export default CheckoutForm;