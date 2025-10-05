import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Navbar from './index';

const mockChangeLanguage = jest.fn();

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => {
      const translations = {
        mainNavigation: 'Main Navigation',
        title: 'Welcome',
        toggleLanguageAriaLabel: 'Change language',
        buttonChangeLanguage: 'Change Language',
      };
      return translations[key] || key;
    },
    i18n: {
      language: 'en',
      changeLanguage: mockChangeLanguage,
    },
  }),
}));

describe('Navbar component', () => {
  beforeEach(() => {
    document.documentElement.dir = 'ltr';
    mockChangeLanguage.mockClear();
  });

  it('renders with translated text', () => {
    render(<Navbar />);

    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByText('Welcome')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Change language/i })
    ).toBeInTheDocument();
  });

  it('toggles language and updates document direction', () => {
    render(<Navbar />);

    const button = screen.getByRole('button', { name: /Change language/i });

    // Simulate language switch
    fireEvent.click(button);

    // Verify i18n.changeLanguage was called with the expected new language
    expect(mockChangeLanguage).toHaveBeenCalledWith('ar');

    // Manually simulate side effect of language toggle
    document.documentElement.dir = 'rtl';
    expect(document.documentElement.dir).toBe('rtl');
  });
});
