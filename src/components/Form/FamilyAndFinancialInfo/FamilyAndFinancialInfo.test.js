import React from 'react';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import { useFormLocalStorage as useFormLocalStorageMock } from '../../../hooks/useFormLocalStorage';
import '@testing-library/jest-dom';
import FamilyAndFinancialInfo from './index';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => {
      const translations = {
        'formSteps.step2.fields.maritalStatus.label': 'Marital Status',
        'formSteps.step2.fields.maritalStatus.options.single': 'Single',
        'formSteps.step2.fields.dependents.label': 'Dependents',
        'formSteps.step2.fields.housingStatus.label': 'Housing Status',
        'formSteps.step2.fields.housingStatus.options.own': 'Owned',
        'formSteps.step2.fields.employmentStatus.label': 'Employment Status',
        'formSteps.step2.fields.employmentStatus.options.employed': 'Employed',
        'save': 'Save',
      };
      return translations[key] || key;
    },
  }),
}));


jest.mock('../../../hooks/useFormLocalStorage', () => ({
  useFormLocalStorage: jest.fn(),
}));

describe('FamilyAndFinancialInfo component', () => {
  const setStepValidMock = jest.fn();

  beforeEach(() => {
    setStepValidMock.mockClear();
    localStorage.clear();
  });


it('renders all form fields', () => {
  render(<FamilyAndFinancialInfo setStepValid={setStepValidMock} />);

  expect(screen.getByLabelText('Marital Status')).toBeInTheDocument();
  expect(screen.getByLabelText('Dependents')).toBeInTheDocument();
  expect(screen.getByLabelText('Employment Status')).toBeInTheDocument();
  expect(screen.getByLabelText('Housing Status')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
});

it('clears form and resets state', () => {
  localStorage.setItem('familyAndFinancialInfoForm', JSON.stringify({ dependents: '3' }));

  render(<FamilyAndFinancialInfo setStepValid={setStepValidMock} />);

  const clearButton = screen.getByRole('button', { name: 'formSteps.step1.clearAriaLabel' });
  fireEvent.click(clearButton);

  expect(localStorage.getItem('familyAndFinancialInfoForm')).toBeNull();
  expect(setStepValidMock).toHaveBeenCalledWith(false);
});
});
