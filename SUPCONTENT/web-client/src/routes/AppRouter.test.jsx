// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter, Outlet, useLocation } from 'react-router-dom';
import AppRouter from './AppRouter';
import { useAuth } from '../context/AuthContext';

vi.mock('../context/AuthContext', () => ({ useAuth: vi.fn() }));
vi.mock('../layouts/MainLayout', () => ({ default: () => <Outlet /> }));
vi.mock('../pages/auth/Login', () => ({ default: () => <div>Login page</div> }));
vi.mock('../pages/home/Home', () => ({ default: () => <div>Home page</div> }));

function CurrentLocation() {
  return <div data-testid="location">{useLocation().pathname}</div>;
}

function renderHome() {
  render(
    <MemoryRouter initialEntries={['/home']}>
      <CurrentLocation />
      <AppRouter />
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

describe('protected home route', () => {
  it('redirects an unauthenticated visitor to login', () => {
    useAuth.mockReturnValue({ isAuthenticated: false, loading: false });
    renderHome();

    expect(screen.getByTestId('location').textContent).toBe('/login');
    expect(screen.getByText('Login page')).toBeTruthy();
  });

  it('shows the home page to an authenticated visitor', () => {
    useAuth.mockReturnValue({ isAuthenticated: true, loading: false });
    renderHome();

    expect(screen.getByTestId('location').textContent).toBe('/home');
    expect(screen.getByText('Home page')).toBeTruthy();
  });

  it('keeps the protected page hidden while authentication loads', () => {
    useAuth.mockReturnValue({ isAuthenticated: false, loading: true });
    renderHome();

    expect(screen.getByTestId('location').textContent).toBe('/home');
    expect(screen.queryByText('Home page')).toBeNull();
    expect(screen.queryByText('Login page')).toBeNull();
  });
});
