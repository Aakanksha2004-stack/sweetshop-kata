import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import App from './App';

vi.mock('axios');

describe('App Component', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('should render login form when not authenticated', () => {
    render(<App />);
    expect(screen.getByText('Sweet Shop')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    expect(screen.getByText('Login')).toBeInTheDocument();
  });

  it('should show registration form', () => {
    render(<App />);
    expect(screen.getByText('Register New Account')).toBeInTheDocument();
  });

  it('should handle login', async () => {
    const mockToken = 'mock-token-123';
    axios.post.mockResolvedValueOnce({ data: { token: mockToken } });
    axios.get.mockResolvedValueOnce({ data: [] });

    render(<App />);
    
    const emailInput = screen.getByPlaceholderText('Email');
    const passwordInput = screen.getByPlaceholderText('Password');
    const loginButton = screen.getByText('Login');

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        'http://localhost:4000/api/auth/login',
        { email: 'test@example.com', password: 'password123' }
      );
    });
  });

  it('should handle registration', async () => {
    axios.post.mockResolvedValueOnce({ data: {} });

    render(<App />);
    
    const emailInput = screen.getByPlaceholderText('Email');
    const passwordInput = screen.getByPlaceholderText('Password');
    const registerButton = screen.getByText('Register New Account');

    fireEvent.change(emailInput, { target: { value: 'new@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(registerButton);

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        'http://localhost:4000/api/auth/register',
        { email: 'new@example.com', password: 'password123' }
      );
    });
  });

  it('should display sweets after login', async () => {
    const mockToken = 'mock-token-123';
    const mockSweets = [
      { id: 1, name: 'Chocolate Bar', category: 'Chocolate', price: 50, quantity: 10 }
    ];

    localStorage.setItem('token', mockToken);
    axios.get.mockResolvedValueOnce({ data: mockSweets });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Chocolate Bar')).toBeInTheDocument();
    });
  });

  it('should show admin badge for admin users', async () => {
    const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYWRtaW4iLCJpYXQiOjE2MDAwMDAwMDB9.test';
    localStorage.setItem('token', mockToken);
    axios.get.mockResolvedValueOnce({ data: [] });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Admin')).toBeInTheDocument();
    });
  });
});

