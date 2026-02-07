import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';

// Example Component Test
// You can delete this file or rename it to start writing your own tests.

const TestComponent = () => <div>Hello Vitest</div>;

describe('App Setup', () => {
  it('should pass a basic truthy test', () => {
    expect(true).toBe(true);
  });

  it('should render a component correctly', () => {
    render(<TestComponent />);
    expect(screen.getByText('Hello Vitest')).toBeInTheDocument();
  });
});
