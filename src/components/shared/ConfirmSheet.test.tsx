import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfirmSheet } from './ConfirmSheet';

function setup(props: Partial<Parameters<typeof ConfirmSheet>[0]> = {}) {
  const onConfirm = jest.fn();
  const onCancel = jest.fn();
  render(
    <ConfirmSheet
      open={true}
      title="End Game"
      confirmLabel="End Game"
      onConfirm={onConfirm}
      onCancel={onCancel}
      {...props}
    />
  );
  return { onConfirm, onCancel };
}

describe('ConfirmSheet', () => {
  describe('visibility', () => {
    it('renders nothing when open={false}', () => {
      setup({ open: false });
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders dialog when open={true}', () => {
      setup();
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
  });

  describe('content', () => {
    it('shows the title prop', () => {
      setup({ title: 'Are you sure?' });
      expect(screen.getByText('Are you sure?')).toBeInTheDocument();
    });

    it('shows description when provided', () => {
      setup({ description: 'This will end the current game.' });
      expect(screen.getByText('This will end the current game.')).toBeInTheDocument();
    });

    it('omits description when not provided', () => {
      setup();
      // no <p> text beyond the title should appear
      expect(screen.queryByText(/This will end/)).not.toBeInTheDocument();
    });

    it('uses the provided confirmLabel', () => {
      setup({ confirmLabel: 'Delete Forever' });
      expect(screen.getByRole('button', { name: 'Delete Forever' })).toBeInTheDocument();
    });

    it('uses default "Cancel" label when cancelLabel is omitted', () => {
      setup();
      expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
    });

    it('uses custom cancelLabel when provided', () => {
      setup({ cancelLabel: 'Go Back' });
      expect(screen.getByRole('button', { name: 'Go Back' })).toBeInTheDocument();
    });
  });

  describe('destructive styling', () => {
    it('applies red background when destructive={true}', () => {
      setup({ destructive: true, confirmLabel: 'End Game' });
      const confirmBtn = screen.getByRole('button', { name: 'End Game' });
      expect(confirmBtn.className).toMatch(/bg-red/);
    });

    it('applies indigo background when destructive is false', () => {
      setup({ destructive: false, confirmLabel: 'Save' });
      const confirmBtn = screen.getByRole('button', { name: 'Save' });
      expect(confirmBtn.className).toMatch(/bg-indigo/);
    });
  });

  describe('onConfirm', () => {
    it('calls onConfirm when confirm button is clicked', async () => {
      const { onConfirm } = setup({ confirmLabel: 'Confirm' });
      await userEvent.click(screen.getByRole('button', { name: 'Confirm' }));
      expect(onConfirm).toHaveBeenCalledTimes(1);
    });
  });

  describe('onCancel', () => {
    it('calls onCancel when cancel button is clicked', async () => {
      const { onCancel } = setup();
      await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
      expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it('calls onCancel when backdrop is clicked', async () => {
      const { onCancel } = setup();
      const backdrop = document.querySelector('[aria-hidden="true"]');
      expect(backdrop).not.toBeNull();
      await userEvent.click(backdrop!);
      expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it('calls onCancel when Escape key is pressed', async () => {
      const { onCancel } = setup();
      await userEvent.keyboard('{Escape}');
      expect(onCancel).toHaveBeenCalledTimes(1);
    });
  });

  describe('onDismiss', () => {
    it('calls onDismiss instead of onCancel when backdrop is clicked', async () => {
      const onDismiss = jest.fn();
      const { onCancel } = setup({ onDismiss });
      await userEvent.click(document.querySelector('[aria-hidden="true"]')!);
      expect(onDismiss).toHaveBeenCalledTimes(1);
      expect(onCancel).not.toHaveBeenCalled();
    });

    it('calls onDismiss instead of onCancel when Escape is pressed', async () => {
      const onDismiss = jest.fn();
      const { onCancel } = setup({ onDismiss });
      await userEvent.keyboard('{Escape}');
      expect(onDismiss).toHaveBeenCalledTimes(1);
      expect(onCancel).not.toHaveBeenCalled();
    });

    it('still calls onCancel when the cancel button is clicked', async () => {
      const onDismiss = jest.fn();
      const { onCancel } = setup({ onDismiss });
      await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(onDismiss).not.toHaveBeenCalled();
    });
  });

  describe('focus trap', () => {
    it('wraps Tab from last focusable element to first', async () => {
      setup({ confirmLabel: 'Confirm' });
      const buttons = screen.getAllByRole('button');
      const lastButton = buttons[buttons.length - 1];
      lastButton.focus();
      expect(document.activeElement).toBe(lastButton);
      await userEvent.tab();
      expect(document.activeElement).toBe(buttons[0]);
    });

    it('wraps Shift+Tab from first focusable element to last', async () => {
      setup({ confirmLabel: 'Confirm' });
      const buttons = screen.getAllByRole('button');
      const firstButton = buttons[0];
      firstButton.focus();
      expect(document.activeElement).toBe(firstButton);
      await userEvent.tab({ shift: true });
      expect(document.activeElement).toBe(buttons[buttons.length - 1]);
    });
  });

  describe('button type attribute', () => {
    it('confirm button has type="button"', () => {
      setup({ confirmLabel: 'Confirm' });
      const confirmBtn = screen.getByRole('button', { name: 'Confirm' });
      expect(confirmBtn).toHaveAttribute('type', 'button');
    });

    it('cancel button has type="button"', () => {
      setup();
      const cancelBtn = screen.getByRole('button', { name: 'Cancel' });
      expect(cancelBtn).toHaveAttribute('type', 'button');
    });
  });
});
