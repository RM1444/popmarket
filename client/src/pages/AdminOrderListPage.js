// popmarket/client/src/pages/AdminOrderListPage.js

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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
`;

const TableContainer = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: 'Inter', sans-serif;
  
  th, td {
    padding: 1rem 1.5rem;
    text-align: left;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  }
  
  th {
    background: rgba(102, 126, 234, 0.1);
    font-weight: 700;
    color: #2d3748;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  
  td {
    color: #4a5568;
    font-weight: 500;
  }
  
  tr:hover {
    background: rgba(102, 126, 234, 0.05);
  }
  
  tr:last-child td {
    border-bottom: none;
  }
`;

const Status = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${props => props.ok ? '#c6f6d5' : '#fed7d7'};
  color: ${props => props.ok ? '#22543d' : '#742a2a'};
  display: inline-block;
`;

const OrderLink = styled(Link)`
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
  
  &:hover {
    color: #764ba2;
    text-decoration: underline;
  }
`;

const UserName = styled.span`
  font-weight: 600;
  color: #2d3748;
`;

const Price = styled.span`
  font-weight: 700;
  color: #48bb78;
  font-size: 1rem;
`;

const DateText = styled.span`
  color: #718096;
  font-size: 0.9rem;
`;

const ActionButton = styled(Link)`
  display: inline-block;
  padding: 0.5rem 1rem;
  background: #667eea;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    background: #5a67d8;
    color: white;
    text-decoration: none;
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const ErrorMessage = styled.div`
  background: rgba(220, 53, 69, 0.1);
  border: 1px solid rgba(220, 53, 69, 0.3);
  color: #dc3545;
  padding: 2rem;
  border-radius: 24px;
  text-align: center;
  font-weight: 600;
  backdrop-filter: blur(20px);
  font-family: 'Inter', sans-serif;
  font-size: 1.1rem;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem;
  color: #718096;
  font-family: 'Inter', sans-serif;
  
  h3 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #4a5568;
    margin-bottom: 0.5rem;
  }
  
  p {
    font-size: 1rem;
    margin: 0;
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
  color: white;
  font-family: 'Inter', sans-serif;
  font-size: 1.2rem;
  font-weight: 600;
`;

const OrderId = styled.span`
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 0.85rem;
  color: #718096;
  background: rgba(113, 128, 150, 0.1);
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
`;

export default function AdminOrderListPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data } = await API.get('/api/orders', config);
        setOrders(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load orders');
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <Container>
        <ContentWrapper>
          <LoadingContainer>
            Loading orders...
          </LoadingContainer>
        </ContentWrapper>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <ContentWrapper>
          <ErrorMessage>{error}</ErrorMessage>
        </ContentWrapper>
      </Container>
    );
  }

  return (
    <Container>
      <ContentWrapper>
        <Header>
          <Title>📋 Admin – Orders</Title>
        </Header>
        
        <TableContainer>
          {orders.length === 0 ? (
            <EmptyState>
              <h3>No Orders Found</h3>
              <p>There are currently no orders in the system.</p>
            </EmptyState>
          ) : (
            <Table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Delivery</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o._id}>
                    <td>
                      <OrderId>{o._id}</OrderId>
                    </td>
                    <td>
                      <UserName>{o.user ? o.user.name : '—'}</UserName>
                    </td>
                    <td>
                      <DateText>{new Date(o.createdAt).toLocaleDateString()}</DateText>
                    </td>
                    <td>
                      <Price>${o.totalPrice.toFixed(2)}</Price>
                    </td>
                    <td>
                      <Status ok={o.isPaid}>
                        {o.isPaid ? new Date(o.paidAt).toLocaleDateString() : 'Unpaid'}
                      </Status>
                    </td>
                    <td>
                      <Status ok={o.isDelivered}>
                        {o.isDelivered ? new Date(o.deliveredAt).toLocaleDateString() : 'Pending'}
                      </Status>
                    </td>
                    <td>
                      <ActionButton to={`/orders/${o._id}`}>
                        👁️ View Details
                      </ActionButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </TableContainer>
      </ContentWrapper>
    </Container>
  );
}