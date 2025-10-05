import React, { useState, useRef, Suspense } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import SuggestionPopup from "../../SuggestionPopup";
import { useFormLocalStorage } from '../../../hooks/useFormLocalStorage';

import './SituationDescriptions.css';
import {
    Grid,
    TextField,
    Button,
    Typography,
    CircularProgress,
    Snackbar,
    Alert
} from "@mui/material";

export default function SituationDescriptions({ setStepValid }) {

    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const [currentProperty, setCurrentProperty] = useState("");
    const [suggestionText, setSuggestionText] = useState({
        "currentFinancialSituation": "",
        "employmentCircumstances": "",
        "reasonForApplying": ""
    })
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");

    const currentFinancialRef = useRef(null);
    const employmentRef = useRef(null);
    const reasonRef = useRef(null);


    const {
        register,
        handleSubmit,
        setValue,
        watch,
        trigger,
        formState: { errors },
        reset,
    } = useForm();

    React.useEffect(() => {
        setStepValid(false);
    }, [setStepValid]);

    useFormLocalStorage('situationDescriptionForm', watch, setValue);

    const onSubmit = (e) => {
        setStepValid(true);
    };

    const handleClear = () => {
        reset();
        localStorage.removeItem('situationDescriptionForm');
        setStepValid(false);
    };

    const getSuggestionFromBackend = async (property) => {
        try {
            setLoading(true);
            setCurrentProperty(property);
            const val = watch(property);
            console.info("Current value of", property, "is:", val);

            const res = await fetch("http://localhost:8080/api/suggestion", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ message: val }),
            });

            const data = await res.json();

            if (!res.ok) {
                // If response contains error, show it in Snackbar
                throw new Error(data?.error || `API responded with status ${res.status}`);
            }

            if (!data?.suggestion) {
                throw new Error("Invalid response from server: missing 'suggestion'");
            }

            setSuggestionText(prev => ({
                ...prev,
                [property]: data.suggestion
            }));

            setOpen(true);
            return data.suggestion;
        } catch (err) {
            console.error("Error fetching from backend:", err);
            if(err.message === 'Invalid request body') {
                setApiError(t('validation.emptyRequestBody'));
                return
            }
            setApiError(err.message || "Failed to fetch suggestion. Please try again.");
        } finally {
            setLoading(false);
        }
    };


    const handleAccept = (text) => {
        setValue(currentProperty, text);
        trigger(currentProperty);
        setOpen(false);
    };

    const handleEdit = (text) => {
        setValue(currentProperty, text);
        trigger(currentProperty);
        setTimeout(() => {
            switch (currentProperty) {
                case "currentFinancialSituation":
                    currentFinancialRef.current?.focus();
                    break;
                case "employmentCircumstances":
                    employmentRef.current?.focus();
                    break;
                case "reasonForApplying":
                    reasonRef.current?.focus();
                    break;
                default:
                    break;
            }
        }, 100);
        setOpen(false);
    };

    const handleDiscard = () => {
        console.info("Suggestion discarded.");
        setOpen(false);
    };

    return (
        <>
            <Typography variant="h4" component="h2" gutterBottom>
                {t('formSteps.step3.title')}
            </Typography>

            <form id="situationDescriptionForm" onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={{ xs: 2, md: 6 }}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        {/* Current Financial Situation */}
                        <TextField
                            fullWidth
                            label={t('formSteps.step3.fields.currentFinancialSituation')}
                            name="currentFinancialSituation"
                            id="currentFinancialSituation"
                            multiline
                            rows={5}
                            {...register("currentFinancialSituation", { required: true })}
                            error={!!errors.currentFinancialSituation}
                            helperText={errors.currentFinancialSituation && t('validation.required')}
                            InputLabelProps={{ shrink: true }}
                            inputRef={currentFinancialRef}
                        />
                        <Button variant="outline" color="primary" onClick={() => getSuggestionFromBackend('currentFinancialSituation')}>
                            {t('helpMeWithThis')}
                        </Button>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        {/* Employment Circumstances */}
                        <TextField
                            fullWidth
                            label={t('formSteps.step3.fields.employmentCircumstances')}
                            name="employmentCircumstances"
                            id="employmentCircumstances"
                            multiline
                            rows={5}
                            {...register("employmentCircumstances", { required: true })}
                            error={!!errors.employmentCircumstances}
                            helperText={errors.employmentCircumstances && t('validation.required')}
                            InputLabelProps={{ shrink: true }}
                            inputRef={employmentRef}
                        />
                        <Button variant="outline" color="primary" onClick={() => getSuggestionFromBackend('employmentCircumstances')}>
                            {t('helpMeWithThis')}
                        </Button>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        {/* Reason for Applying */}
                        <TextField
                            fullWidth
                            label={t('formSteps.step3.fields.reasonForApplying')}
                            name="reasonForApplying"
                            id="reasonForApplying"
                            multiline
                            rows={5}
                            {...register("reasonForApplying", { required: true })}
                            error={!!errors.reasonForApplying}
                            helperText={errors.reasonForApplying && t('validation.required')}
                            InputLabelProps={{ shrink: true }}
                            inputRef={reasonRef}
                        />
                        <Button variant="outline" color="primary" onClick={() => getSuggestionFromBackend('reasonForApplying')}>
                            {t('helpMeWithThis')}
                        </Button>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }} offset={{ xs: 0, md: 0.0001 }}>
                        {/* Submit Button */}
                        <Button fullWidth variant="contained" color="primary" type="submit">
                            {t('save')}
                        </Button>
                    </Grid>

                    <Grid size={{ xs: 12, md: 5.9999 }}>
                        {/* Clear Button */}
                        <Button
                            fullWidth
                            variant="outlined"
                            color="secondary"
                            type="button"
                            onClick={handleClear}
                            aria-label={t('formSteps.step1.clearAriaLabel') || 'Clear form'}
                        >
                            {t('clear') || 'Clear'}
                        </Button>
                    </Grid>
                </Grid>
            </form>

            {open && (
                <Suspense fallback={<div>Loading...</div>}>
                    <SuggestionPopup
                        suggestion={suggestionText[currentProperty]}
                        open={open}
                        onAccept={handleAccept}
                        onEdit={handleEdit}
                        onDiscard={handleDiscard}
                    />
                </Suspense>
            )}

            {/* Code for Loader */}
            {loading && (
                <div className="loader-container" style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                    <CircularProgress />
                </div>
            )}

            {/* Code for Snackbar */}
            <Snackbar
                open={!!apiError}
                autoHideDuration={6000}
                onClose={() => setApiError("")}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity="error" onClose={() => setApiError("")}>
                    {apiError}
                </Alert>
            </Snackbar>
        </>
    )
}