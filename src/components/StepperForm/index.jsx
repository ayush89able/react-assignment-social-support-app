import * as React from 'react';
import {
    Box,
    Stepper,
    Step,
    StepLabel,
    Button,
    Typography,
    Snackbar,
    Alert
} from '@mui/material';

import { useTranslation } from 'react-i18next';

import { useNavigate } from 'react-router-dom';

import PersonalInfromation from '../Form/PersonalInformation';
import FamilyAndFinancialInfo from '../Form/FamilyAndFinancialInfo';
import SituationDescriptions from '../Form/SituationDescriptions';
import './StepperForm.css';

export default function StepperForm() {
    const { t } = useTranslation();
    const navigate = useNavigate();


    const [activeStep, setActiveStep] = React.useState(0);
    const [isStepValid, setIsStepValid] = React.useState(false);
    const [snackbar, setSnackbar] = React.useState({
        open: false,
        message: '',
        severity: 'success', // 'success' | 'error' | 'info' | 'warning'
    });
    const steps = [
        t('formSteps.step1.title'),
        t('formSteps.step2.title'),
        t('formSteps.step3.title'),
    ];

    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbar({ ...snackbar, open: false });
    };

    const handleNext = async () => {
        console.log('activeStep', activeStep);

        if (activeStep === steps.length - 1) {
            console.log('Form submitted!');
            console.log('Submitting form...');

            const fakeFormData = {
                personalInfo: localStorage.getItem('personalInformationForm') ? JSON.parse(localStorage.getItem('personalInformationForm')) : {},
                familyInfo: localStorage.getItem('familyAndFinancialInfoForm') ? JSON.parse(localStorage.getItem('familyAndFinancialInfoForm')) : {},
                situationInfo: localStorage.getItem('situationDescriptionForm') ? JSON.parse(localStorage.getItem('situationDescriptionForm')) : {},
            };

            try {
                const response = await fetch('http://localhost:8080/api/submit-form', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(fakeFormData),
                });

                if (!response.ok) {
                    throw new Error(`Error: ${response.statusText}`);
                }

                const result = await response.json();
                console.log('Form submitted to API:', result);
                setSnackbar({
                    open: true,
                    message: t('formSubmitSuccess'), // or any success message
                    severity: 'success',
                });
                navigate('/submitted');

                setActiveStep((prevActiveStep) => prevActiveStep + 1); // Move to confirmation step or success screen
            } catch (error) {
                console.error('Failed to submit form:', error);
                setSnackbar({
                    open: true,
                    message: t('formSubmitError'), // or any error message
                    severity: 'error',
                });
            }
        } else {
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
        }

        setIsStepValid(false); // Reset validation for next step
    };


    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
        setIsStepValid(true); // assume previously completed steps are valid
    };

    const handleReset = () => {
        setActiveStep(0);
        setIsStepValid(false);
    };

    return (
        <>
            <Box sx={{ width: '100%' }}>
                <div className='stepper'>
                    <Stepper activeStep={activeStep}>
                        {steps.map((label) => (
                            <Step key={label}>
                                <StepLabel>{label}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                </div>

                {activeStep === steps.length ? (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>
                            {t('formSubmitSuccess')}
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Box sx={{ flex: '1 1 auto' }} />
                            <Button onClick={handleReset}>{t('reset')}</Button>
                        </Box>
                    </React.Fragment>
                ) : (
                    <React.Fragment>
                        {activeStep === 0 && (
                            <PersonalInfromation setStepValid={setIsStepValid} />
                        )}
                        {activeStep === 1 && (
                            <FamilyAndFinancialInfo setStepValid={setIsStepValid} />
                        )}
                        {activeStep === 2 && (
                            <SituationDescriptions setStepValid={setIsStepValid} />
                        )}
                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Button
                                color="inherit"
                                disabled={activeStep === 0}
                                onClick={handleBack}
                                sx={{ mr: 1 }}
                            >
                                {t('back')}
                            </Button>
                            <Box sx={{ flex: '1 1 auto' }} />
                            <Button
                                onClick={handleNext}
                                disabled={!isStepValid}
                            >
                                {activeStep === steps.length - 1 ? t('submit') : t('next')}
                            </Button>
                        </Box>
                    </React.Fragment>
                )}
            </Box>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </>
    );
}
