import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import PersonalInfromation from './index';
import { I18nextProvider } from 'react-i18next';
import i18n from './test-i18n';// Your i18n instance
import '@testing-library/jest-dom';

// Mock hook
jest.mock('../../../hooks/useFormLocalStorage', () => ({
    useFormLocalStorage: jest.fn(),
}));

describe('PersonalInfromation Component', () => {
    const mockSetStepValid = jest.fn();

    const setup = () => {
        render(
            <I18nextProvider i18n={i18n}>
                <PersonalInfromation setStepValid={mockSetStepValid} />
            </I18nextProvider>
        );
    };

    beforeEach(() => {
        jest.clearAllMocks();
        localStorage.clear();
    });

    it('renders all form fields', () => {
        setup();

        expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/national id/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/date of birth/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/gender/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/address/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/city/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/state/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/country/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /save/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /clear/i })).toBeInTheDocument();
    });

    it('shows validation errors when required fields are empty', async () => {
        setup();

        const saveButton = screen.getByRole('button', { name: /Save/i });
        fireEvent.click(saveButton);

        await waitFor(() => {
            expect(screen.getAllByText(/required/i).length).toBeGreaterThan(0);
        });
    });

    it('submits form with valid data and calls setStepValid(true)', async () => {
        setup();

        fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
        fireEvent.change(screen.getByLabelText(/National ID/i), { target: { value: '123456789012345' } });
        fireEvent.change(screen.getByLabelText(/Date of Birth/i), { target: { value: '1990-01-01' } });
        fireEvent.mouseDown(screen.getByRole('combobox'));
        fireEvent.click(screen.getByRole('option', { name: /Female/i }));
        fireEvent.change(screen.getByLabelText(/address/i), { target: { value: '123 Main St' } });
        fireEvent.change(screen.getByLabelText(/city/i), { target: { value: 'New York' } });
        fireEvent.change(screen.getByLabelText(/state/i), { target: { value: 'NY' } });
        fireEvent.change(screen.getByLabelText(/country/i), { target: { value: 'USA' } });
        fireEvent.change(screen.getByLabelText(/phone/i), { target: { value: '1234567890' } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });

        fireEvent.click(screen.getByRole('button', { name: /save/i }));

        await waitFor(() => {
            expect(mockSetStepValid).toHaveBeenCalledWith(true);
        });
    });

    it('clears the form and localStorage on Clear button click', async () => {
        setup();

        const nameInput = screen.getByLabelText(/name/i);
        fireEvent.change(nameInput, { target: { value: 'Jane' } });

        expect(nameInput.value).toBe('Jane');

        fireEvent.click(screen.getByRole('button', { name: /clear/i }));

        await waitFor(() => {
            expect(nameInput.value).toBe('');
            expect(localStorage.getItem('personalInformationForm')).toBeNull();
            expect(mockSetStepValid).toHaveBeenCalledWith(false);
        });
    });
});
