import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HomePage from '../../src/pages/HomePage';

describe('HomePage', () => {
  it('renders Hello Retro Tool heading', () => {
    render(<HomePage />);
    const heading = screen.getByText(/Hello Retro Tool/i);
    expect(heading).toBeInTheDocument();
  });

  it('renders subtitle text', () => {
    render(<HomePage />);
    const subtitle = screen.getByText(/Your collaborative retrospective platform/i);
    expect(subtitle).toBeInTheDocument();
  });
});
