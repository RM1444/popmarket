// popmarket/client/src/pages/AdminProductListPage.js

import React, { useEffect, useState, useRef } from 'react';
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

const Controls = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  animation: ${fadeInUp} 0.8s ease-out 0.1s both;
`;

const Button = styled.button`
  position: relative;
  padding: 0.75rem 1.5rem;
  background: ${props => 
    props.delete 
      ? 'rgba(220, 53, 69, 0.9)' 
      : 'rgba(255, 255, 255, 0.15)'
  };
  backdrop-filter: blur(20px);
  border: 1px solid ${props => 
    props.delete 
      ? 'rgba(220, 53, 69, 0.3)' 
      : 'rgba(255, 255, 255, 0.2)'
  };
  color: white;
  border-radius: 12px;
  font-weight: 600;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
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
    background: ${props => 
      props.delete 
        ? 'rgba(220, 53, 69, 1)' 
        : 'rgba(255, 255, 255, 0.25)'
    };
    
    &::before {
      left: 100%;
    }
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }
`;

const FileInput = styled.input`
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  
  &::file-selector-button {
    padding: 0.5rem 1rem;
    background: rgba(255, 255, 255, 0.2);
    border: none;
    border-radius: 8px;
    color: white;
    font-family: 'Inter', sans-serif;
    font-weight: 600;
    margin-right: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  &::file-selector-button:hover {
    background: rgba(255, 255, 255, 0.3);
  }
  
  &:hover {
    border-color: rgba(255, 255, 255, 0.3);
  }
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

const Checkbox = styled.input`
  transform: scale(1.3);
  accent-color: #667eea;
  cursor: pointer;
`;

const ProductLink = styled(Link)`
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
  
  &:hover {
    color: #764ba2;
    text-decoration: underline;
  }
`;

const ActionButton = styled.button`
  padding: 0.5rem 1rem;
  margin-right: 0.5rem;
  background: ${props => (props.delete ? '#dc3545' : '#667eea')};
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    background: ${props => (props.delete ? '#c82333' : '#5a67d8')};
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const Price = styled.span`
  font-weight: 700;
  color: #48bb78;
`;

const Stock = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${props => props.count > 0 ? '#c6f6d5' : '#fed7d7'};
  color: ${props => props.count > 0 ? '#22543d' : '#742a2a'};
`;

const ErrorMessage = styled.div`
  background: rgba(220, 53, 69, 0.1);
  border: 1px solid rgba(220, 53, 69, 0.3);
  color: #dc3545;
  padding: 1rem;
  border-radius: 12px;
  text-align: center;
  font-weight: 600;
  backdrop-filter: blur(20px);
`;

export default function AdminProductListPage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const fileInputRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await API.get('/api/products', config);
      setProducts(data);
      setSelected([]);
      setSelectAll(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products');
    }
  };

  const deleteHandler = async id => {
    if (!window.confirm('Delete this product?')) return;
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await API.delete(`/api/products/${id}`, config);
      setProducts(prev => prev.filter(p => p._id !== id));
      setSelected(prev => prev.filter(pid => pid !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const toggleSelect = id => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelected([]);
    } else {
      setSelected(products.map(p => p._id));
    }
    setSelectAll(!selectAll);
  };

  const bulkDeleteHandler = async () => {
    if (selected.length === 0) return;
    if (!window.confirm(`Delete ${selected.length} selected products?`)) return;
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      // Delete one by one
      await Promise.all(selected.map(id => API.delete(`/api/products/${id}`, config)));
      setProducts(prev => prev.filter(p => !selected.includes(p._id)));
      setSelected([]);
      setSelectAll(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Bulk delete failed');
    }
  };

  const importHandler = async e => {
    const file = e.target.files[0];
    if (!file) return;
    const text = await file.text();
    let items;
    try {
      if (file.name.endsWith('.json')) {
        items = JSON.parse(text);
      } else if (file.name.endsWith('.csv')) {
        const lines = text.split('\n').filter(l => l.trim());
        const headers = lines[0].split(',').map(h => h.trim());
        items = lines.slice(1).map(line => {
          const cols = line.split(',').map(c => c.trim());
          const obj = {};
          headers.forEach((h, i) => (obj[h] = cols[i]));
          return {
            name: obj.name,
            price: parseFloat(obj.price),
            description: obj.description,
            image: obj.image,
            countInStock: parseInt(obj.countInStock, 10),
          };
        });
      } else {
        throw new Error('Unsupported file type');
      }
    } catch (parseErr) {
      alert('Failed to parse file: ' + parseErr.message);
      fileInputRef.current.value = null;
      return;
    }

    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
          'Content-Type': 'application/json',
        },
      };
      await API.post('/api/products/import', items, config);
      alert(`Imported ${items.length} products`);
      fileInputRef.current.value = null;
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'Import failed');
    }
  };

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
          <Title>📦 Admin – Products</Title>
        </Header>
        
        <Controls>
          <Button onClick={() => navigate('/admin/product/create')}>
            ➕ Create Product
          </Button>
          <FileInput
            type="file"
            accept=".json,.csv"
            ref={fileInputRef}
            onChange={importHandler}
          />
          <Button
            delete
            disabled={selected.length === 0}
            onClick={bulkDeleteHandler}
          >
            🗑️ Delete Selected ({selected.length})
          </Button>
        </Controls>
        
        <TableContainer>
          <Table>
            <thead>
              <tr>
                <th>
                  <Checkbox 
                    type="checkbox" 
                    checked={selectAll} 
                    onChange={handleSelectAll} 
                  />
                </th>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id}>
                  <td>
                    <Checkbox
                      type="checkbox"
                      checked={selected.includes(p._id)}
                      onChange={() => toggleSelect(p._id)}
                    />
                  </td>
                  <td>{p._id}</td>
                  <td>
                    <ProductLink to={`/products/${p._id}`}>
                      {p.name}
                    </ProductLink>
                  </td>
                  <td>
                    <Price>${p.price.toFixed(2)}</Price>
                  </td>
                  <td>
                    <Stock count={p.countInStock}>
                      {p.countInStock}
                    </Stock>
                  </td>
                  <td>
                    <ActionButton onClick={() => navigate(`/admin/product/${p._id}/edit`)}>
                      ✏️ Edit
                    </ActionButton>
                    <ActionButton delete onClick={() => deleteHandler(p._id)}>
                      🗑️ Delete
                    </ActionButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </TableContainer>
      </ContentWrapper>
    </Container>
  );
}