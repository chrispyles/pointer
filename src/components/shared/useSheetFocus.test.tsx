import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useSheetFocus } from './useSheetFocus';

const onDismiss = jest.fn();

function Example() {
  const [open, setOpen] = useState(false);
  const sheetRef = useSheetFocus(open, () => {
    onDismiss();
    setOpen(false);
  });
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      {open && (
        <div ref={sheetRef}>
          <button>First</button>
          <button>Last</button>
        </div>
      )}
    </>
  );
}

const button = (name: string) => screen.getByRole('button', { name });

describe('useSheetFocus', () => {
  beforeEach(async () => {
    onDismiss.mockClear();
    render(<Example />);
    await userEvent.click(button('Open'));
  });

  it('moves focus to the first control when the sheet opens', () => {
    expect(button('First')).toHaveFocus();
  });

  it('keeps Tab and Shift+Tab inside the sheet', async () => {
    await userEvent.tab({ shift: true });
    expect(button('Last')).toHaveFocus();
    await userEvent.tab();
    expect(button('First')).toHaveFocus();
    await userEvent.tab();
    expect(button('Last')).toHaveFocus();
  });

  it('dismisses on Escape and returns focus to the control that opened it', async () => {
    await userEvent.keyboard('{Escape}');
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(button('Open')).toHaveFocus();
  });

  it('ignores Escape once closed', async () => {
    await userEvent.keyboard('{Escape}{Escape}');
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
