// popmarket/client/src/pages/ProfilePage.js

import React, { useState, useEffect } from 'react';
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
  padding: 2rem;
  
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
  max-width: 1000px;
  margin: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
`;

const Header = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 3rem;
  text-align: center;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const PageTitle = styled.h1`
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
`;

const ProfileIcon = styled.div`
  font-size: 2.5rem;
  animation: ${pulse} 2s infinite;
`;

const Section = styled.section`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 24px;
  padding: 2rem;
  flex: 1;
  min-width: 300px;
  position: relative;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
  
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
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
    
    &::before {
      opacity: 1;
    }
  }
`;

const FullWidthSection = styled(Section)`
  width: 100%;
  flex: none;
`;

const Title = styled.h2`
  font-family: 'Inter', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #2d3748;
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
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

const SubTitle = styled.h3`
  font-family: 'Inter', sans-serif;
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-size: 1.2rem;
  font-weight: 600;
  color: #4a5568;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  padding-bottom: 0.5rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  margin-top: 1rem;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  color: #4a5568;
  margin-bottom: 0.5rem;
`;

const Input = styled.input`
  padding: 0.875rem 1rem;
  border: 2px solid rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    background: rgba(255, 255, 255, 0.95);
  }
`;

const Button = styled.button`
  position: relative;
  margin-top: 1.5rem;
  padding: 0.875rem 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 0.95rem;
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
    box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
    
    &::before {
      left: 100%;
    }
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    background: linear-gradient(135deg, #a0aec0 0%, #cbd5e0 100%);
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const SecondaryButton = styled(Button)`
  background: rgba(255, 255, 255, 0.9);
  color: #667eea;
  border: 2px solid #667eea;
  margin-right: 1rem;
  margin-bottom: 0.5rem;
  
  &:hover:not(:disabled) {
    background: #667eea;
    color: white;
    box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
  }
`;

const Message = styled.p`
  color: ${props => (props.error ? '#e53e3e' : '#38a169')};
  margin-top: 1rem;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  background: ${props => (props.error ? 'rgba(229, 62, 62, 0.1)' : 'rgba(56, 161, 105, 0.1)')};
  border: 1px solid ${props => (props.error ? 'rgba(229, 62, 62, 0.2)' : 'rgba(56, 161, 105, 0.2)')};
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const ListItem = styled.li`
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  font-family: 'Inter', sans-serif;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.8);
    transform: translateX(4px);
  }

  button {
    padding: 0.5rem 1rem;
    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    font-weight: 500;
    font-size: 0.85rem;
    transition: all 0.3s ease;
    
    &:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(72, 187, 120, 0.3);
    }
    
    &:disabled {
      background: linear-gradient(135deg, #a0aec0 0%, #cbd5e0 100%);
      cursor: not-allowed;
      transform: none;
    }
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  
  th,
  td {
    padding: 1rem 0.75rem;
    text-align: left;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    font-family: 'Inter', sans-serif;
  }
  
  th {
    background: rgba(102, 126, 234, 0.1);
    font-weight: 600;
    color: #4a5568;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  
  td {
    color: #2d3748;
    
    a {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
      padding: 0.25rem 0.5rem;
      border-radius: 6px;
      transition: all 0.3s ease;
      
      &:hover {
        background: rgba(102, 126, 234, 0.1);
        transform: translateY(-1px);
      }
    }
  }
  
  tr:last-child td {
    border-bottom: none;
  }
`;

const StyledLink = styled(Link)`
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    color: #764ba2;
    text-decoration: underline;
  }
`;

export default function ProfilePage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [defaultAddress, setDefaultAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  
  useEffect(() => {
    const init = async () => {
      const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');
      if (!userInfo) return navigate('/login?redirect=/profile');
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      // fetch profile
      const { data: user } = await API.get('/api/users/profile', config);
      setName(user.name);
      setEmail(user.email);
      // fetch orders
      const { data: myOrders } = await API.get('/api/orders/myorders', config);
      setOrders(myOrders);
      // load saved addresses/payment
      const savedAddrs = JSON.parse(localStorage.getItem('shippingAddresses') || '[]');
      setAddresses(savedAddrs);
      setDefaultAddress(JSON.parse(localStorage.getItem('defaultShippingAddress') || 'null'));
      setPaymentMethod(localStorage.getItem('defaultPaymentMethod') || '');
    };
    init();
  }, [navigate]);

  const submitHandler = async e => {
    e.preventDefault();
    if (password && password !== confirm) {
      setMessage('Passwords do not match');
      return;
    }
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const payload = { name, email };
      if (password) payload.password = password;
      const { data } = await API.put('/api/users/profile', payload, config);
      localStorage.setItem('userInfo', JSON.stringify(data));
      setMessage('Profile updated successfully');
      setPassword('');
      setConfirm('');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Update failed');
    }
  };

  const handleSetDefaultAddress = addr => {
    localStorage.setItem('defaultShippingAddress', JSON.stringify(addr));
    setDefaultAddress(addr);
  };

  return (
    <Container>
      <Header>
        <PageTitle>
          <ProfileIcon>👤</ProfileIcon>
          My Profile
        </PageTitle>
      </Header>
      
      <ContentWrapper>
        <Section>
          <Title>⚙️ Update Profile</Title>
          <Form onSubmit={submitHandler}>
            <Label>Name</Label>
            <Input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
            <Label>Email</Label>
            <Input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <Label>Password (leave blank to keep current)</Label>
            <Input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <Label>Confirm Password</Label>
            <Input
              type="password"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
            />
            <Button type="submit">Save Changes</Button>
            {message && <Message error={message.includes('failed')}>{message}</Message>}
          </Form>
          <SubTitle>Quick Actions</SubTitle>
          <SecondaryButton onClick={() => navigate('/shipping')}>📍 Edit Shipping Address</SecondaryButton>
          <SecondaryButton onClick={() => navigate('/payment')}>💳 Edit Payment Method</SecondaryButton>
        </Section>

        <Section>
          <Title>📍 Saved Addresses</Title>
          {addresses.length === 0 ? (
            <p>No saved addresses. <StyledLink to="/shipping">Add one</StyledLink></p>
          ) : (
            <List>
              {addresses.map((addr, idx) => (
                <ListItem key={idx}>
                  <span>{addr.address}, {addr.city}, {addr.postalCode}, {addr.country}</span>
                  <button
                    onClick={() => handleSetDefaultAddress(addr)}
                    disabled={defaultAddress?.address === addr.address}
                  >
                    {defaultAddress?.address === addr.address ? '✓ Default' : 'Set Default'}
                  </button>
                </ListItem>
              ))}
            </List>
          )}
          <SubTitle>💳 Default Payment Method</SubTitle>
          {paymentMethod ? (
            <p style={{ 
              padding: '1rem', 
              background: 'rgba(255, 255, 255, 0.6)', 
              borderRadius: '12px',
              fontFamily: 'Inter, sans-serif',
              color: '#2d3748'
            }}>
              {paymentMethod}
            </p>
          ) : (
            <p>No default method. <StyledLink to="/payment">Add one</StyledLink></p>
          )}
        </Section>

        <FullWidthSection>
          <Title>📋 My Orders</Title>
          <Table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Delivered</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id}>
                  <td>{o._id}</td>
                  <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td>${o.totalPrice.toFixed(2)}</td>
                  <td>{o.isPaid ? new Date(o.paidAt).toLocaleDateString() : 'No'}</td>
                  <td>{o.isDelivered ? new Date(o.deliveredAt).toLocaleDateString() : 'No'}</td>
                  <td><Link to={`/orders/${o._id}`}>View</Link></td>
                </tr>
              ))}
            </tbody>
          </Table>
        </FullWidthSection>
      </ContentWrapper>
    </Container>
  );
}