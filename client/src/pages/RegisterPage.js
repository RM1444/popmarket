// popmarket/client/src/pages/RegisterPage.js

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const checkmark = keyframes`
  0% {
    transform: scale(0) rotate(45deg);
    opacity: 0;
  }
  50% {
    transform: scale(1.2) rotate(45deg);
    opacity: 1;
  }
  100% {
    transform: scale(1) rotate(45deg);
    opacity: 1;
  }
`;

const MainContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  position: relative;
  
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
  max-width: 500px;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 3rem;
  border-radius: 24px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 1;
  animation: ${fadeInUp} 0.8s ease-out;
  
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

const IconContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
  font-size: 4rem;
  animation: ${pulse} 2s infinite;
`;

const Title = styled.h2`
  margin-bottom: 0.5rem;
  text-align: center;
  font-family: 'Inter', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #6b7280;
  margin-bottom: 2rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const InputGroup = styled.div`
  margin-bottom: 1.5rem;
  position: relative;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  color: #374151;
  font-size: 0.95rem;
`;

const InputContainer = styled.div`
  position: relative;
`;

const InputIcon = styled.div`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.1rem;
  color: #9ca3af;
  z-index: 1;
`;

const ValidationIcon = styled.div`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.1rem;
  z-index: 1;
  
  &.valid {
    color: #10b981;
    animation: ${checkmark} 0.3s ease-out;
    
    &::before {
      content: '✓';
    }
  }
  
  &.invalid {
    color: #ef4444;
    
    &::before {
      content: '✗';
    }
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 3rem 1rem 3rem;
  border: 2px solid ${props => 
    props.isValid === true ? '#10b981' : 
    props.isValid === false ? '#ef4444' : 
    '#e5e7eb'
  };
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(255, 255, 255, 0.8);
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    background: rgba(255, 255, 255, 1);
  }
  
  &::placeholder {
    color: #9ca3af;
  }
`;

const PasswordStrength = styled.div`
  margin-top: 0.5rem;
  display: flex;
  gap: 0.25rem;
`;

const StrengthBar = styled.div`
  flex: 1;
  height: 3px;
  border-radius: 2px;
  background: ${props => props.active ? props.color : '#e5e7eb'};
  transition: all 0.3s ease;
`;

const StrengthText = styled.div`
  font-size: 0.8rem;
  font-family: 'Inter', sans-serif;
  color: ${props => props.color};
  margin-top: 0.25rem;
  font-weight: 500;
`;

const Button = styled.button`
  margin-top: 1.5rem;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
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
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
    
    &::before {
      left: 100%;
    }
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;

const ErrorMsg = styled.div`
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  color: #dc2626;
  padding: 1rem;
  border-radius: 12px;
  margin-top: 1rem;
  text-align: center;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  animation: ${shake} 0.5s ease-in-out;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &::before {
    content: '⚠️';
    font-size: 1.1rem;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 2rem 0 1.5rem;
  
  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, #e5e7eb, transparent);
  }
  
  span {
    padding: 0 1rem;
    color: #9ca3af;
    font-family: 'Inter', sans-serif;
    font-size: 0.9rem;
  }
`;

const LoginLink = styled.div`
  text-align: center;
  font-family: 'Inter', sans-serif;
  color: #6b7280;
  
  a {
    color: #667eea;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.3s ease;
    
    &:hover {
      color: #764ba2;
      text-decoration: underline;
    }
  }
`;

const LoadingSpinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-right: 0.5rem;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const BackToHome = styled(Link)`
  position: absolute;
  top: 2rem;
  left: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.1);
  padding: 0.75rem 1rem;
  border-radius: 12px;
  backdrop-filter: blur(10px);
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateX(-2px);
  }
`;

function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const getPasswordStrength = (password) => {
    let strength = 0;
    let color = '#ef4444';
    let text = 'Weak';
    
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    if (strength >= 4) {
      color = '#10b981';
      text = 'Strong';
    } else if (strength >= 3) {
      color = '#f59e0b';
      text = 'Medium';
    }
    
    return { strength, color, text };
  };

  const isEmailValid = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isNameValid = (name) => {
    return name.length >= 2;
  };

  const passwordsMatch = password && confirm && password === confirm;
  const passwordStrength = getPasswordStrength(password);

  const submitHandler = async e => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    if (password !== confirm) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }
    
    try {
      const { data } = await API.post('/api/users', { name, email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MainContainer>
      <BackToHome to="/">
        <span>←</span>
        <span>Back to Home</span>
      </BackToHome>
      
      <Container>
        <IconContainer>👤</IconContainer>
        <Title>Join PopMarket</Title>
        <Subtitle>Create your account and start shopping today</Subtitle>
        
        <Form onSubmit={submitHandler}>
          <InputGroup>
            <Label htmlFor="name">Full Name</Label>
            <InputContainer>
              <InputIcon>👤</InputIcon>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={e => setName(e.target.value)}
                isValid={name ? isNameValid(name) : null}
                required
                disabled={isLoading}
              />
              {name && (
                <ValidationIcon className={isNameValid(name) ? 'valid' : 'invalid'} />
              )}
            </InputContainer>
          </InputGroup>
          
          <InputGroup>
            <Label htmlFor="email">Email Address</Label>
            <InputContainer>
              <InputIcon>📧</InputIcon>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                isValid={email ? isEmailValid(email) : null}
                required
                disabled={isLoading}
              />
              {email && (
                <ValidationIcon className={isEmailValid(email) ? 'valid' : 'invalid'} />
              )}
            </InputContainer>
          </InputGroup>
          
          <InputGroup>
            <Label htmlFor="password">Password</Label>
            <InputContainer>
              <InputIcon>🔒</InputIcon>
              <Input
                id="password"
                type="password"
                placeholder="Create a strong password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                isValid={password ? passwordStrength.strength >= 3 : null}
                required
                disabled={isLoading}
              />
              {password && (
                <ValidationIcon className={passwordStrength.strength >= 3 ? 'valid' : 'invalid'} />
              )}
            </InputContainer>
            {password && (
              <>
                <PasswordStrength>
                  {[...Array(5)].map((_, i) => (
                    <StrengthBar
                      key={i}
                      active={i < passwordStrength.strength}
                      color={passwordStrength.color}
                    />
                  ))}
                </PasswordStrength>
                <StrengthText color={passwordStrength.color}>
                  Password strength: {passwordStrength.text}
                </StrengthText>
              </>
            )}
          </InputGroup>
          
          <InputGroup>
            <Label htmlFor="confirm">Confirm Password</Label>
            <InputContainer>
              <InputIcon>🔐</InputIcon>
              <Input
                id="confirm"
                type="password"
                placeholder="Confirm your password"
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
                isValid={confirm ? passwordsMatch : null}
                required
                disabled={isLoading}
              />
              {confirm && (
                <ValidationIcon className={passwordsMatch ? 'valid' : 'invalid'} />
              )}
            </InputContainer>
          </InputGroup>
          
          <Button type="submit" disabled={isLoading}>
            {isLoading && <LoadingSpinner />}
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </Button>
          
          {error && <ErrorMsg>{error}</ErrorMsg>}
        </Form>
        
        <Divider>
          <span>Already have an account?</span>
        </Divider>
        
        <LoginLink>
          <Link to="/login">Sign in here</Link>
        </LoginLink>
      </Container>
    </MainContainer>
  );
}

export default RegisterPage;