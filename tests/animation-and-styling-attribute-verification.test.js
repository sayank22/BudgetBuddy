import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Details from '../src/pages/Details'; // Adjust path based on your project structure

// Mock framer-motion to allow inspection of its animation props.
// We replace 'motion.div' with a standard 'div' element, and any framer-motion
// specific props like 'initial', 'animate', 'transition' are passed through
// as 'data-' attributes, stringified if they are objects, to make them assertable
// using React Testing Library's `toHaveAttribute`.
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => {
      // Convert all props into data-attributes for easier testing
      const dataAttributes = Object.keys(props).reduce((acc, key) => {
        // Stringify object props (like initial, animate, transition)
        // so they can be asserted as string attributes on the DOM element.
        if (typeof props[key] === 'object' && props[key] !== null) {
          acc[`data-${key}`] = JSON.stringify(props[key]);
        } else {
          acc[`data-${key}`] = props[key];
        }
        return acc;
      }, {});
      return <div {...dataAttributes}>{children}</div>;
    },
  },
}));

describe('Animation and Styling Attribute Verification for Details Page', () => {
  // Render the Details component before each test to ensure a clean slate
  beforeEach(() => {
    render(<Details />);
  });

  // Test 1: Verifies the `initial` animation prop is correctly set on the root motion.div.
  // This ensures the fade-in animation starts from an invisible state.
  it('should configure the root element with the correct initial opacity animation prop', () => {
    // Find the main title, which is a child of the root motion.div.
    // Then, access its parent element, which represents our mocked motion.div.
    const h1Element = screen.getByText(/Smart Financial Planning with BudgetBuddy/i);
    const rootMotionDiv = h1Element.parentElement; // The mocked div replacing motion.div

    expect(rootMotionDiv).toBeInTheDocument();
    // Assert that the 'data-initial' attribute exists and matches the expected JSON string.
    expect(rootMotionDiv).toHaveAttribute('data-initial', JSON.stringify({ opacity: 0 }));
  });

  // Test 2: Verifies the `animate` animation prop is correctly set on the root motion.div.
  // This ensures the fade-in animation transitions to a fully visible state.
  it('should configure the root element with the correct animate opacity animation prop', () => {
    const h1Element = screen.getByText(/Smart Financial Planning with BudgetBuddy/i);
    const rootMotionDiv = h1Element.parentElement;

    expect(rootMotionDiv).toBeInTheDocument();
    // Assert that the 'data-animate' attribute exists and matches the expected JSON string.
    expect(rootMotionDiv).toHaveAttribute('data-animate', JSON.stringify({ opacity: 1 }));
  });

  // Test 3: Verifies the `transition` duration prop is correctly set on the root motion.div.
  // This ensures the fade-in animation has the specified duration.
  it('should configure the root element with the correct transition duration prop', () => {
    const h1Element = screen.getByText(/Smart Financial Planning with BudgetBuddy/i);
    const rootMotionDiv = h1Element.parentElement;

    expect(rootMotionDiv).toBeInTheDocument();
    // Assert that the 'data-transition' attribute exists and matches the expected JSON string.
    expect(rootMotionDiv).toHaveAttribute('data-transition', JSON.stringify({ duration: 0.6 }));
  });

  // Test 4: Verifies the presence of the `bg-slate-400` utility class on the root motion.div.
  // This checks that the background styling is correctly applied.
  it('should apply the "bg-slate-400" class to the root element for background styling', () => {
    const h1Element = screen.getByText(/Smart Financial Planning with BudgetBuddy/i);
    const rootMotionDiv = h1Element.parentElement;

    expect(rootMotionDiv).toBeInTheDocument();
    // Assert that the root div has the 'bg-slate-400' class.
    expect(rootMotionDiv).toHaveClass('bg-slate-400');
    // Negative check: Ensure it doesn't have an incorrect background class.
    expect(rootMotionDiv).not.toHaveClass('bg-red-500');
  });

  // Test 5: Verifies the presence of primary text color classes on the main title (`h1`).
  // This checks that the text color styling is correctly applied, including dark mode variants.
  it('should apply the correct text color classes to the main title (h1)', () => {
    // Find the h1 element by its role and accessible name (text content).
    const mainTitle = screen.getByRole('heading', {
      level: 1, // Specifies it's an h1
      name: /Smart Financial Planning with BudgetBuddy/i, // Matches the text content
    });

    expect(mainTitle).toBeInTheDocument();
    // Assert that the h1 has the expected text color classes.
    expect(mainTitle).toHaveClass('text-blue-700');
    expect(mainTitle).toHaveClass('dark:text-blue-300');
    // Negative check: Ensure it doesn't have an incorrect text color class.
    expect(mainTitle).not.toHaveClass('text-red-500');
  });
});