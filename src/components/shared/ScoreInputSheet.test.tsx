import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ScoreInputSheet } from './ScoreInputSheet';

function setup(props: Partial<Parameters<typeof ScoreInputSheet>[0]> = {}) {
  const onSubmit = jest.fn();
  const onCancel = jest.fn();
  render(
    <ScoreInputSheet
      open={true}
      playerName="Alice"
      onSubmit={onSubmit}
      onCancel={onCancel}
      {...props}
    />
  );
  return { onSubmit, onCancel };
}

describe('ScoreInputSheet', () => {
  describe('visibility', () => {
    it('renders nothing when closed', () => {
      setup({ open: false });
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders dialog when open', () => {
      setup();
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('shows the player name in the title', () => {
      setup({ playerName: 'Bob' });
      expect(screen.getByText(/Enter score for Bob/)).toBeInTheDocument();
    });
  });

  describe('display', () => {
    it('shows placeholder 0 when no digits typed', () => {
      setup();
      // The muted placeholder is a <span>, distinct from the numpad "0" button
      expect(screen.getByText('0', { selector: 'span' })).toBeInTheDocument();
    });

    it('shows signed positive value after typing digits', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: '1' }));
      await userEvent.click(screen.getByRole('button', { name: '3' }));
      expect(screen.getByText('+13')).toBeInTheDocument();
    });

    it('shows negative value after typing and toggling sign', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: '5' }));
      await userEvent.click(screen.getByRole('button', { name: 'Toggle sign' }));
      expect(screen.getByText('−5')).toBeInTheDocument();
    });
  });

  describe('numpad input', () => {
    it('tapping digits 7–9 builds the display value', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: '7' }));
      await userEvent.click(screen.getByRole('button', { name: '8' }));
      await userEvent.click(screen.getByRole('button', { name: '9' }));
      expect(screen.getByText('+789')).toBeInTheDocument();
    });

    it('does not allow leading zeros', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: '0' }));
      expect(screen.queryByText('+0')).not.toBeInTheDocument();
    });

    it('caps input at 4 digits', async () => {
      setup();
      for (const d of ['1', '2', '3', '4', '5', '6']) {
        await userEvent.click(screen.getByRole('button', { name: d }));
      }
      expect(screen.getByText('+1234')).toBeInTheDocument();
    });

    it('backspace removes the last digit', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: '1' }));
      await userEvent.click(screen.getByRole('button', { name: '3' }));
      await userEvent.click(screen.getByRole('button', { name: 'Backspace' }));
      expect(screen.getByText('+1')).toBeInTheDocument();
    });

    it('backspace on empty input shows placeholder 0', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: 'Backspace' }));
      expect(screen.getByText('0', { selector: 'span' })).toBeInTheDocument();
    });

    it('toggling sign twice returns to positive', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: '5' }));
      await userEvent.click(screen.getByRole('button', { name: 'Toggle sign' }));
      await userEvent.click(screen.getByRole('button', { name: 'Toggle sign' }));
      expect(screen.getByText('+5')).toBeInTheDocument();
    });
  });

  describe('Done button', () => {
    it('is disabled when no digits are entered', () => {
      setup();
      const done = screen.getByRole('button', { name: 'Done' });
      expect(done).toHaveAttribute('aria-disabled', 'true');
    });

    it('is enabled after a non-zero digit is entered', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: '5' }));
      const done = screen.getByRole('button', { name: 'Done' });
      expect(done).toHaveAttribute('aria-disabled', 'false');
    });

    it('becomes disabled again when all digits are backspaced', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: '5' }));
      await userEvent.click(screen.getByRole('button', { name: 'Backspace' }));
      const done = screen.getByRole('button', { name: 'Done' });
      expect(done).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('onSubmit', () => {
    it('calls onSubmit with positive delta when Done is clicked', async () => {
      const { onSubmit } = setup();
      await userEvent.click(screen.getByRole('button', { name: '1' }));
      await userEvent.click(screen.getByRole('button', { name: '3' }));
      await userEvent.click(screen.getByRole('button', { name: 'Done' }));
      expect(onSubmit).toHaveBeenCalledTimes(1);
      expect(onSubmit).toHaveBeenCalledWith(13);
    });

    it('calls onSubmit with negative delta after sign toggle', async () => {
      const { onSubmit } = setup();
      await userEvent.click(screen.getByRole('button', { name: '5' }));
      await userEvent.click(screen.getByRole('button', { name: 'Toggle sign' }));
      await userEvent.click(screen.getByRole('button', { name: 'Done' }));
      expect(onSubmit).toHaveBeenCalledWith(-5);
    });

    it('does not call onSubmit when Done is disabled', async () => {
      const { onSubmit } = setup();
      await userEvent.click(screen.getByRole('button', { name: 'Done' }));
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it('is empty and positive when reopened', async () => {
    const props = { playerName: 'Alice', onSubmit: jest.fn(), onCancel: jest.fn() };
    const { rerender } = render(<ScoreInputSheet open {...props} />);
    await userEvent.click(screen.getByRole('button', { name: '5' }));
    await userEvent.click(screen.getByRole('button', { name: 'Toggle sign' }));
    expect(screen.getByText('−5')).toBeInTheDocument();

    rerender(<ScoreInputSheet open={false} {...props} />);
    rerender(<ScoreInputSheet open {...props} />);
    expect(screen.queryByText('−5')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '7' }));
    expect(screen.getByText('+7')).toBeInTheDocument();
  });

  describe('onCancel', () => {
    it('calls onCancel when Cancel is clicked', async () => {
      const { onCancel } = setup();
      await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
      expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it('calls onCancel when backdrop is clicked', async () => {
      const { onCancel } = setup();
      const backdrop = document.querySelector('.bg-black\\/50');
      expect(backdrop).not.toBeNull();
      await userEvent.click(backdrop!);
      expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it('calls onCancel when Escape is pressed', async () => {
      const { onCancel } = setup();
      await userEvent.keyboard('{Escape}');
      expect(onCancel).toHaveBeenCalledTimes(1);
    });
  });
});
