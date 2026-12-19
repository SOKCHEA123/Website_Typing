import { render, screen } from '@testing-library/react';
import KeyboardView from './KeyboardView';

describe('KeyboardView labels', () => {
  it('shows English and Khmer labels on modifier and Space keys', () => {
    render(<KeyboardView target="" />);

    expect(screen.getByLabelText('Tab: ថេប')).toHaveTextContent('ថេប');
    expect(screen.getByLabelText('Space: ដកឃ្លា')).toHaveTextContent('SPACE');
    expect(screen.getByLabelText('Space: ដកឃ្លា')).toHaveTextContent('ដកឃ្លា');
  });

  it('shows both base and shifted labels on character keys', () => {
    render(<KeyboardView target="" />);
    const key = screen.getByLabelText('q: ឆ');

    expect(key).toHaveTextContent('Q');
    expect(key).toHaveTextContent('ឈ');
    expect(key).toHaveTextContent('q');
    expect(key).toHaveTextContent('ឆ');
  });

  it('shows shifted labels and keeps AltGr outputs available on hover', () => {
    render(<KeyboardView target="" />);
    const numberKey = screen.getByLabelText('1: ១');
    const firstKey = screen.getByLabelText('`: «');

    expect(numberKey).toHaveTextContent('!');
    expect(firstKey).toHaveAttribute('title', 'AltGr: ZWJ');
  });

  it('highlights Shift and 7 for the NIDA shifted-seven character', () => {
    render(<KeyboardView target={'\u17d0'} />);

    expect(screen.getByLabelText('7: ៧')).toHaveClass('hit');
    expect(screen.getAllByLabelText('Shift: ប្តូរ')[0]).toHaveClass('shift-hit');
  });
});
