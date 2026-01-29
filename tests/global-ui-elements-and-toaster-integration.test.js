```javascript
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

// Import the App component to be tested
import App from '../App';

// Mocking child components:
// In a real application, if Navbar or Footer had complex logic,
// API calls, or dependencies, you would mock them to isolate the App component's test.
// For simple presentational components as assumed here, rendering them directly is fine
// and allows verifying their integration and basic rendering.
// Example of how you would mock if needed:
/*
jest.mock('../Navbar', () => {
  return function MockNavbar() {
    return <nav data-testid="mock-navbar">Mock Navbar Content</nav>;
  };
});

jest.mock('../Footer', () => {
  return function MockFooter() {
    return <footer data-testid="mock-footer">Mock Footer Content</footer>;
  };
});
*/

describe('App Component - Global UI Elements and Toaster Integration', () => {
  /**
   * Test Case 1: Ensures the App component renders without crashing
   * and that the Navbar component is present in the document.
   * It uses `getByRole` for semantic elements, which is a best practice.
   */
  test('1. Renders the App component and verifies Navbar presence', () => {
    render(<App />);

    // Query for the Navbar using its ARIA role 'navigation' and an accessible name (if provided).
    // The Navbar component (Navbar.jsx) has a <span> with aria-label="Application Name"
    // and visible text "My Awesome App", which can be used to construct the accessible name.
    const navbarElement = screen.getByRole('navigation', { name: /my awesome app/i });
    expect(navbarElement).toBeInTheDocument();

    // Optionally, verify specific text content within the Navbar
    expect(screen.getByText(/home/i)).toBeInTheDocument();
    expect(screen.getByText(/about/i)).toBeInTheDocument();
    expect(screen.getByText(/contact/i)).toBeInTheDocument();

    // Verify main content is also present, indicating the app loaded fully
    expect(screen.getByText(/welcome to the global app layout!/i)).toBeInTheDocument();
  });

  /**
   * Test Case 2: Verifies that the Footer component is correctly integrated
   * and present within the App's rendered output.
   * It uses `getByRole` for semantic elements and checks for specific text content.
   */
  test('2. Ensures the Footer component is present in the document', () => {
    render(<App />);

    // Query for the Footer using its ARIA role 'contentinfo' (standard role for footer).
    const footerElement = screen.getByRole('contentinfo');
    expect(footerElement).toBeInTheDocument();

    // Verify the specific copyright text within the footer
    expect(screen.getByText(/© 2023 Global App Layout\. All rights reserved\./i)).toBeInTheDocument();
  });

  /**
   * Test Case 3: Confirms that the Toaster notification system (from 'sonner')
   * is present in the document.
   * A `data-testid` attribute is added to the Toaster component in App.jsx
   * to provide a stable and reliable way to query it in tests.
   */
  test('3. Verifies that the Toaster notification system is present', () => {
    render(<App />);

    // Query for the Toaster component using its `data-testid`.
    // This is the most reliable way to target third-party components that might not
    // expose clear roles or unique text by default when no toast is active.
    const toasterElement = screen.getByTestId('app-toaster');
    expect(toasterElement).toBeInTheDocument();

    // Negative test case (implicit):
    // The `getBy*` queries will throw an error if the element is not found,
    // effectively serving as a negative test against their absence.
    // For example, if `<Navbar />` was missing, the first test would fail.
  });

  /**
   * Optional Negative Test Case:
   * This test explicitly demonstrates checking for the absence of an element.
   * It's useful for ensuring certain elements or text are NOT rendered when they shouldn't be.
   */
  test('4. Does not render an arbitrary non-existent element or text', () => {
    render(<App />);

    // Use `queryBy*` for checking the absence of an element, as it returns null instead of throwing an error.
    const nonExistentElement = screen.queryByText('This component or text should never be present');
    expect(nonExistentElement).not.toBeInTheDocument();
  });
});
```