// popmarket/client/src/components/Header.js

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';

const slideDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const glow = keyframes`
  0%, 100% {
    box-shadow: 0 0 5px rgba(102, 126, 234, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(102, 126, 234, 0.8), 0 0 30px rgba(102, 126, 234, 0.4);
  }
`;

const Nav = styled.nav`
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
    pointer-events: none;
  }
`;

const NavContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 1;
`;

const Brand = styled(Link)`
  font-family: 'Inter', sans-serif;
  font-size: 1.75rem;
  font-weight: 800;
  color: transparent;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &::before {
    content: '🛒';
    font-size: 1.5rem;
    margin-right: 0.25rem;
  }
  
  &:hover {
    transform: scale(1.05);
    filter: brightness(1.2);
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  @media (max-width: 768px) {
    gap: 0.25rem;
  }
`;

const NavLink = styled(Link)`
  color: #4a5568;
  font-size: 0.95rem;
  font-weight: 500;
  font-family: 'Inter', sans-serif;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 12px;
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 0.4rem;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, #667eea, #764ba2);
    border-radius: 12px;
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover {
    color: white;
    transform: translateY(-2px);
    
    &::before {
      opacity: 1;
    }
  }
  
  & > span {
    position: relative;
    z-index: 1;
  }
  
  @media (max-width: 768px) {
    padding: 0.4rem 0.8rem;
    font-size: 0.9rem;
  }
`;

const ActiveNavLink = styled(NavLink)`
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  
  &::before {
    opacity: 1;
  }
`;

const UserMenu = styled.div`
  color: #4a5568;
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
`;

const UserGreeting = styled.span`
  font-size: 0.95rem;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 600;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const LogoutButton = styled.button`
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.2);
  color: #e53e3e;
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 0.9rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 0.4rem;
  
  &::before {
    content: '🚪';
    font-size: 0.9rem;
  }
  
  &:hover {
    background: #e53e3e;
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(229, 62, 62, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const CartBadge = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background: linear-gradient(135deg, #ff6b6b, #ee5a52);
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
  animation: ${glow} 2s infinite;
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #4a5568;
  padding: 0.5rem;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled.div`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding: 1rem;
  animation: ${slideDown} 0.3s ease-out;
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'block' : 'none'};
  }
`;

const MobileNavLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export default function Header() {
  const [userInfo, setUserInfo] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const stored = localStorage.getItem('userInfo');
    if (stored) {
      setUserInfo(JSON.parse(stored));
    }
  }, []);

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    setUserInfo(null);
    navigate('/');
    setMobileMenuOpen(false);
  };

  const getNavIcon = (path) => {
    const icons = {
      '/products': '🛍️',
      '/cart': '🛒',
      '/profile': '👤',
      '/admin/products': '📦',
      '/admin/orders': '📋',
      '/login': '🔑'
    };
    return icons[path] || '•';
  };

  const isActive = (path) => location.pathname === path;

  const NavLinkComponent = ({ to, children, onClick }) => {
    const LinkComponent = isActive(to) ? ActiveNavLink : NavLink;
    return (
      <LinkComponent to={to} onClick={onClick}>
        <span>{getNavIcon(to)}</span>
        <span>{children}</span>
      </LinkComponent>
    );
  };

  return (
    <Nav>
      <NavContainer>
        <Brand to="/">PopMarket</Brand>
        
        {/* Desktop Navigation */}
        <NavLinks>
          <NavLinkComponent to="/products">Products</NavLinkComponent>
          <NavLinkComponent to="/cart">
            Cart
            {/* You can add cart count here if available */}
          </NavLinkComponent>
          
          {userInfo ? (
            <>
              <NavLinkComponent to="/profile">Profile</NavLinkComponent>
              {userInfo.isAdmin && (
                <>
                  <NavLinkComponent to="/admin/products">Admin Products</NavLinkComponent>
                  <NavLinkComponent to="/admin/orders">Admin Orders</NavLinkComponent>
                </>
              )}
              <UserMenu>
                <UserGreeting>Hello, {userInfo.name}</UserGreeting>
                <LogoutButton onClick={logoutHandler}>Logout</LogoutButton>
              </UserMenu>
            </>
          ) : (
            <NavLinkComponent to="/login">Login</NavLinkComponent>
          )}
          
          <MobileMenuButton onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? '✕' : '☰'}
          </MobileMenuButton>
        </NavLinks>
      </NavContainer>
      
      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen}>
        <MobileNavLinks>
          <NavLinkComponent to="/products" onClick={() => setMobileMenuOpen(false)}>
            Products
          </NavLinkComponent>
          <NavLinkComponent to="/cart" onClick={() => setMobileMenuOpen(false)}>
            Cart
          </NavLinkComponent>
          
          {userInfo ? (
            <>
              <NavLinkComponent to="/profile" onClick={() => setMobileMenuOpen(false)}>
                Profile
              </NavLinkComponent>
              {userInfo.isAdmin && (
                <>
                  <NavLinkComponent to="/admin/products" onClick={() => setMobileMenuOpen(false)}>
                    Admin Products
                  </NavLinkComponent>
                  <NavLinkComponent to="/admin/orders" onClick={() => setMobileMenuOpen(false)}>
                    Admin Orders
                  </NavLinkComponent>
                </>
              )}
              <UserMenu style={{ justifyContent: 'center', marginTop: '1rem' }}>
                <UserGreeting style={{ display: 'block' }}>Hello, {userInfo.name}</UserGreeting>
                <LogoutButton onClick={logoutHandler}>Logout</LogoutButton>
              </UserMenu>
            </>
          ) : (
            <NavLinkComponent to="/login" onClick={() => setMobileMenuOpen(false)}>
              Login
            </NavLinkComponent>
          )}
        </MobileNavLinks>
      </MobileMenu>
    </Nav>
  );
}