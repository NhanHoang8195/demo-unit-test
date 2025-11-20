import {ConfirmDialog} from './index'
import {render, screen} from '@testing-library/react'
import { vi, expect, it, describe } from 'vitest'; // Mock the date.util module
import { formatDate } from './util';

vi.mock('./util');

describe.skip('ConfirmDialog', () => {
  it('should show invalid date when prop date is empty', () => {

    // Arrange
    vi.mocked(formatDate).mockReturnValue('Invalid date');

    // Act
    render(<ConfirmDialog date={undefined} count={3} />);

    // // Assert
    expect(screen.getByTestId('date').textContent).toBe('Invalid date');
    expect(screen.getByTestId('sum').textContent).toBe("ConfirmDialog return success 3");

  });
});
