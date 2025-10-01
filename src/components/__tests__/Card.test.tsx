import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Card } from '../common/Card';

describe('Card Component', () => {
  it('renders children correctly', () => {
    render(
      <Card>
        <h2>Test Card</h2>
        <p>Card content</p>
      </Card>
    );
    
    expect(screen.getByText('Test Card')).toBeInTheDocument();
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('applies default styling classes', () => {
    render(<Card>Test Card</Card>);
    const card = screen.getByText('Test Card').parentElement;
    expect(card).toHaveClass('bg-white', 'rounded-xl', 'border', 'border-gray-200', 'shadow-sm');
  });

  it('applies hover styles when hover prop is true', () => {
    render(<Card hover>Hover Card</Card>);
    const card = screen.getByText('Hover Card').parentElement;
    expect(card).toHaveClass('hover:shadow-md', 'transition-shadow', 'duration-200', 'cursor-pointer');
  });

  it('applies different padding classes', () => {
    const { rerender } = render(<Card padding="sm">Small Padding</Card>);
    let card = screen.getByText('Small Padding').parentElement;
    expect(card).toHaveClass('p-4');

    rerender(<Card padding="md">Medium Padding</Card>);
    card = screen.getByText('Medium Padding').parentElement;
    expect(card).toHaveClass('p-6');

    rerender(<Card padding="lg">Large Padding</Card>);
    card = screen.getByText('Large Padding').parentElement;
    expect(card).toHaveClass('p-8');
  });

  it('handles click events when onClick is provided', () => {
    const handleClick = jest.fn();
    render(<Card onClick={handleClick}>Clickable Card</Card>);
    
    fireEvent.click(screen.getByText('Clickable Card'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies custom className', () => {
    render(<Card className="custom-class">Custom Card</Card>);
    const card = screen.getByText('Custom Card').parentElement;
    expect(card).toHaveClass('custom-class');
  });
});