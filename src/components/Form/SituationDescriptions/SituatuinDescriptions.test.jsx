import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SituationDescriptions from './index';

// Mock translation hook (i18next)
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => key,
  }),
}));

// Mock SuggestionPopup component to avoid Suspense loading complexity
jest.mock('../../SuggestionPopup', () => (props) => {
  return (
    <div data-testid="suggestion-popup">
      <p>{props.suggestion}</p>
      <button onClick={() => props.onAccept(props.suggestion)}>Accept</button>
      <button onClick={() => props.onEdit(props.suggestion)}>Edit</button>
      <button onClick={props.onDiscard}>Discard</button>
    </div>
  );
});

// Mock fetch for API call
global.fetch = jest.fn();

describe('SituationDescriptions component', () => {
  const setStepValidMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders form fields and buttons correctly', () => {
    render(<SituationDescriptions setStepValid={setStepValidMock} />);

    expect(screen.getByLabelText('formSteps.step3.fields.currentFinancialSituation')).toBeInTheDocument();
    expect(screen.getByLabelText('formSteps.step3.fields.employmentCircumstances')).toBeInTheDocument();
    expect(screen.getByLabelText('formSteps.step3.fields.reasonForApplying')).toBeInTheDocument();

    expect(screen.getAllByText('helpMeWithThis')).toHaveLength(3);
    expect(screen.getByText('save')).toBeInTheDocument();
    expect(screen.getByText('clear')).toBeInTheDocument();
  });

  test('initially calls setStepValid with false', () => {
    render(<SituationDescriptions setStepValid={setStepValidMock} />);
    expect(setStepValidMock).toHaveBeenCalledWith(false);
  });

  test('submitting the form calls setStepValid with true', async () => {
    render(<SituationDescriptions setStepValid={setStepValidMock} />);
    
    // Fill required fields
    fireEvent.change(screen.getByLabelText('formSteps.step3.fields.currentFinancialSituation'), { target: { value: 'My financial situation' } });
    fireEvent.change(screen.getByLabelText('formSteps.step3.fields.employmentCircumstances'), { target: { value: 'My employment circumstances' } });
    fireEvent.change(screen.getByLabelText('formSteps.step3.fields.reasonForApplying'), { target: { value: 'My reason for applying' } });

     fireEvent.click(screen.getByRole('button', { name: /Save/i }));
    
    await waitFor(() => {
      expect(setStepValidMock).toHaveBeenCalledWith(true);
    });
  });

  test('clear button resets form and calls setStepValid with false', () => {
    render(<SituationDescriptions setStepValid={setStepValidMock} />);
    
    fireEvent.click(screen.getByText('clear'));
    
    expect(setStepValidMock).toHaveBeenCalledWith(false);
  });

  test('clicking help button triggers suggestion fetch and opens SuggestionPopup', async () => {
    // Mock fetch response
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ suggestion: "Suggested text" }),
    });

    render(<SituationDescriptions setStepValid={setStepValidMock} />);

    // Enter some text for currentFinancialSituation
    fireEvent.change(screen.getByLabelText('formSteps.step3.fields.currentFinancialSituation'), { target: { value: 'Test text' } });

    fireEvent.click(screen.getAllByText('helpMeWithThis')[0]); // Click help for first textarea

    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:8080/api/suggestion",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: "Test text" }),
      })
    );

    // Wait for SuggestionPopup to appear
    await waitFor(() => {
      expect(screen.getByTestId('suggestion-popup')).toBeInTheDocument();
      expect(screen.getByText("Suggested text")).toBeInTheDocument();
    });
  });

  test('handles API error and shows Snackbar', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ error: "Internal server error" }),
    });

    render(<SituationDescriptions setStepValid={setStepValidMock} />);

    fireEvent.change(screen.getByLabelText('formSteps.step3.fields.currentFinancialSituation'), { target: { value: 'Test text' } });

    fireEvent.click(screen.getAllByText('helpMeWithThis')[0]);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent("Internal server error");
    });
  });

  test('accepting suggestion updates input value and closes popup', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ suggestion: "Suggested text" }),
    });

    render(<SituationDescriptions setStepValid={setStepValidMock} />);

    fireEvent.change(screen.getByLabelText('formSteps.step3.fields.currentFinancialSituation'), { target: { value: 'Test text' } });

    fireEvent.click(screen.getAllByText('helpMeWithThis')[0]);

    await waitFor(() => screen.getByTestId('suggestion-popup'));

    fireEvent.click(screen.getByText('Accept'));

    // Popup should be closed
    await waitFor(() => {
      expect(screen.queryByTestId('suggestion-popup')).not.toBeInTheDocument();
    });

    // The input value should be updated
    expect(screen.getByLabelText('formSteps.step3.fields.currentFinancialSituation').value).toBe("Suggested text");
  });

  test('discarding suggestion closes popup', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ suggestion: "Suggested text" }),
    });

    render(<SituationDescriptions setStepValid={setStepValidMock} />);

    fireEvent.change(screen.getByLabelText('formSteps.step3.fields.currentFinancialSituation'), { target: { value: 'Test text' } });

    fireEvent.click(screen.getAllByText('helpMeWithThis')[0]);

    await waitFor(() => screen.getByTestId('suggestion-popup'));

    fireEvent.click(screen.getByText('Discard'));

    await waitFor(() => {
      expect(screen.queryByTestId('suggestion-popup')).not.toBeInTheDocument();
    });
  });

  test('loading spinner appears when fetching suggestion', async () => {
    let resolveFetch;
    fetch.mockReturnValue(
      new Promise(resolve => {
        resolveFetch = resolve;
      })
    );

    render(<SituationDescriptions setStepValid={setStepValidMock} />);

    fireEvent.change(screen.getByLabelText('formSteps.step3.fields.currentFinancialSituation'), { target: { value: 'Test text' } });
    fireEvent.click(screen.getAllByText('helpMeWithThis')[0]);

    // Loader should appear
    expect(screen.getByRole('progressbar')).toBeInTheDocument();

    // Resolve fetch
    resolveFetch({
      ok: true,
      json: async () => ({ suggestion: "Suggested text" }),
    });

    await waitFor(() => {
      expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    });
  });
});
