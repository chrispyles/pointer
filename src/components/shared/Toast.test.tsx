import { render, screen } from '@testing-library/react';
import { Toast } from './Toast';

describe('Toast', () => {
  it('renders nothing when not visible', () => {
    render(<Toast message="Hello" visible={false} />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('renders the message when visible', () => {
    render(<Toast message="Undone: +13 for Alice" visible={true} />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Undone: +13 for Alice')).toBeInTheDocument();
  });

  it('has aria-live="polite" for screen reader announcement', () => {
    render(<Toast message="test" visible={true} />);
    expect(screen.getByRole('status')).toHaveAttribute('aria-live', 'polite');
  });
});
