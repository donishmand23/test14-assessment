import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Items from '../Items';
import { DataProvider } from '../../state/DataContext';

global.fetch = jest.fn();

const mockItems = [
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Mouse', price: 29 },
];

beforeEach(() => {
  fetch.mockClear();
});

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <DataProvider>
        {component}
      </DataProvider>
    </BrowserRouter>
  );
};

test('renders loading state initially', () => {
  fetch.mockImplementation(() => 
    new Promise(() => {})
  );
  
  renderWithProviders(<Items />);
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
});

test('renders items after fetch', async () => {
  fetch.mockResolvedValueOnce({
    json: async () => ({ items: mockItems, total: 2 })
  });
  
  renderWithProviders(<Items />);
  
  await waitFor(() => {
    expect(screen.getByText(/Laptop/i)).toBeInTheDocument();
  });
});

test('handles search', async () => {
  fetch.mockResolvedValue({
    json: async () => ({ items: mockItems, total: 2 })
  });
  
  renderWithProviders(<Items />);
  
  await waitFor(() => {
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
  });
  
  const searchInput = screen.getByPlaceholderText(/search/i);
  const searchButton = screen.getByRole('button', { name: /search/i });
  
  fireEvent.change(searchInput, { target: { value: 'Laptop' } });
  fireEvent.click(searchButton);
  
  await waitFor(() => {
    expect(fetch).toHaveBeenCalled();
  });
});

test('handles pagination', async () => {
  fetch.mockResolvedValue({
    json: async () => ({ items: mockItems, total: 50 })
  });
  
  renderWithProviders(<Items />);
  
  await waitFor(() => {
    expect(screen.getByText(/next/i)).toBeInTheDocument();
  });
  
  const nextButton = screen.getByRole('button', { name: /next/i });
  fireEvent.click(nextButton);
  
  await waitFor(() => {
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});

