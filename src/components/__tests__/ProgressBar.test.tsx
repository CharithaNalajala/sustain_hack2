import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ProgressBar } from '../common/ProgressBar';

describe('ProgressBar Component', () => {
  it('renders with correct percentage', () => {
    render(<ProgressBar value={50} max={100} />);
    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  it('renders with label when provided', () => {
    render(<ProgressBar value={25} max={100} label="Progress" />);
    expect(screen.getByText('Progress')).toBeInTheDocument();
    expect(screen.getByText('25%')).toBeInTheDocument();
  });

  it('handles values exceeding max correctly', () => {
    render(<ProgressBar value={150} max={100} />);
    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  it('hides percentage when showPercentage is false', () => {
    render(<ProgressBar value={75} max={100} showPercentage={false} />);
    expect(screen.queryByText('75%')).not.toBeInTheDocument();
  });

  it('applies correct color classes', () => {
    const { rerender } = render(<ProgressBar value={50} max={100} color="success" />);
    let progressBar = screen.getByRole('progressbar').querySelector('.bg-success-500');
    expect(progressBar).toBeInTheDocument();

    rerender(<ProgressBar value={50} max={100} color="warning" />);
    progressBar = screen.getByRole('progressbar').querySelector('.bg-warning-500');
    expect(progressBar).toBeInTheDocument();

    rerender(<ProgressBar value={50} max={100} color="error" />);
    progressBar = screen.getByRole('progressbar').querySelector('.bg-error-500');
    expect(progressBar).toBeInTheDocument();
  });

  it('applies correct size classes', () => {
    const { rerender } = render(<ProgressBar value={50} max={100} size="sm" />);
    let progressBars = screen.getByRole('progressbar').querySelectorAll('.h-2');
    expect(progressBars).toHaveLength(2);

    rerender(<ProgressBar value={50} max={100} size="lg" />);
    progressBars = screen.getByRole('progressbar').querySelectorAll('.h-4');
    expect(progressBars).toHaveLength(2);
  });

  it('sets correct aria attributes', () => {
    render(<ProgressBar value={60} max={100} />);
    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('aria-valuenow', '60');
    expect(progressBar).toHaveAttribute('aria-valuemax', '100');
  });
});