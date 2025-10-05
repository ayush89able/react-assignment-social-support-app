import React from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from "react-hook-form";
import { useFormLocalStorage } from '../../../hooks/useFormLocalStorage';

import {
    TextField,
    MenuItem,
    Button,
    Grid,
    Typography
} from '@mui/material';


export default function FamilyAndFinancialInfo({ setStepValid }) {
    const { t } = useTranslation();

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
        reset,
        trigger
    } = useForm();

    useFormLocalStorage('familyAndFinancialInfoForm', watch, setValue);

    React.useEffect(() => {
        setStepValid(false);
    }, [setStepValid]);

    const selectOptions = {
        maritalStatus: [
            { value: 'single', label: t('formSteps.step2.fields.maritalStatus.options.single') },
            { value: 'married', label: t('formSteps.step2.fields.maritalStatus.options.married') },
            { value: 'divorced', label: t('formSteps.step2.fields.maritalStatus.options.divorced') },
            { value: 'widowed', label: t('formSteps.step2.fields.maritalStatus.options.widowed') },
        ],
        employmentStatus: [
            { value: 'employed', label: t('formSteps.step2.fields.employmentStatus.options.employed') },
            { value: 'unemployed', label: t('formSteps.step2.fields.employmentStatus.options.unemployed') },
            { value: 'self_employed', label: t('formSteps.step2.fields.employmentStatus.options.selfEmployed') },
            { value: 'student', label: t('formSteps.step2.fields.employmentStatus.options.student') },
            { value: 'retired', label: t('formSteps.step2.fields.employmentStatus.options.retired') },
        ],
        housingStatus: [
            { value: 'owned', label: t('formSteps.step2.fields.housingStatus.options.own') },
            { value: 'rented', label: t('formSteps.step2.fields.housingStatus.options.rent') },
            { value: 'with_family', label: t('formSteps.step2.fields.housingStatus.options.livingWithFamily') },
            { value: 'shelter', label: t('formSteps.step2.fields.housingStatus.options.shelter') },
            { value: 'homeless', label: t('formSteps.step2.fields.housingStatus.options.homeless') },
        ]
    };

    const onSubmit = (e) => {
        setStepValid(true);
    };

    const handleClear = () => {
        reset();
        localStorage.removeItem('familyAndFinancialInfoForm');
        setStepValid(false);
    };

    return (
        <>
            <Typography variant="h4" component="h2" gutterBottom>
                {t('formSteps.step2.title')}
            </Typography>
            <form id="familyAndFinancialInfoForm" onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={{ xs: 2, md: 6 }}>
                    {/* Marital Status */}
                    <Grid  size={{ xs: 12, md: 6 }}>
                        <TextField
                            select
                            fullWidth
                            label={t('formSteps.step2.fields.maritalStatus.label')}
                            id="maritalStatus"
                            {...register("maritalStatus", { required: true })}
                            value={watch("maritalStatus") || ""}
                            error={!!errors.maritalStatus}
                            helperText={errors.maritalStatus && t('validation.required')}
                            onChange={(e) => {
                                setValue("maritalStatus", e.target.value);
                                trigger("maritalStatus");
                            }}
                        >
                            {selectOptions.maritalStatus.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    {/* Dependents */}
                    <Grid  size={{ xs: 12, md: 6 }}>
                        <TextField
                            fullWidth
                            label={t('formSteps.step2.fields.dependents.label')}
                            id="dependents"
                            type="number"
                            inputProps={{ min: 0 }}
                            {...register("dependents", { required: true })}
                            error={!!errors.dependents}
                            helperText={errors.dependents && t('validation.required')}
                        />
                    </Grid>

                    {/* Employment Status */}
                    <Grid  size={{ xs: 12, md: 6 }}>
                        <TextField
                            select
                            fullWidth
                            label={t('formSteps.step2.fields.employmentStatus.label')}
                            id="employmentStatus"
                            value={watch("employmentStatus") || ""}
                            {...register("employmentStatus", { required: true })}
                            error={!!errors.employmentStatus}
                            helperText={errors.employmentStatus && t('validation.required')}
                            onChange={(e) => {
                                setValue("employmentStatus", e.target.value);
                                trigger("employmentStatus");
                            }}

                        >
                            {selectOptions.employmentStatus.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    {/* Monthly Income */}
                    <Grid  size={{ xs: 12, md: 6 }}>
                        <TextField
                            fullWidth
                            label={t('formSteps.step2.fields.monthlyIncome.label')}
                            id="monthlyIncome"
                            type="number"
                            inputProps={{ min: 0 }}
                            {...register("monthlyIncome", { required: true })}
                            error={!!errors.monthlyIncome}
                            helperText={errors.monthlyIncome && t('validation.required')}
                        />
                    </Grid>

                    {/* Housing Status */}
                    <Grid  size={{ xs: 12, md: 6 }} >
                        <TextField
                            select
                            fullWidth
                            label={t('formSteps.step2.fields.housingStatus.label')}
                            id="housingStatus"
                            value={watch("housingStatus") || ""}
                            {...register("housingStatus", { required: true })}
                            error={!!errors.housingStatus}
                            helperText={errors.housingStatus && t('validation.required')}
                            onChange={(e) => {
                                setValue("housingStatus", e.target.value);
                                trigger("housingStatus");
                            }}
                        >
                            {selectOptions.housingStatus.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    {/* Submit Button */}
                    <Grid  size={{ xs: 12, md: 6 }} offset={{ xs: 0, md: 0.0001 }}>
                        <Button fullWidth variant="contained" color="primary" type="submit">
                            {t('save')}
                        </Button>
                    </Grid>

                    {/* Clear Button */}
                    <Grid  size={{ xs: 12, md: 5.9999 }}>
                        <Button
                            fullWidth
                            variant="outlined"
                            color="secondary"
                            type="button"
                            onClick={handleClear}
                            aria-label={t('formSteps.step1.clearAriaLabel') || 'Clear form'}
                            role="button"
                        >
                            {t('clear') || 'Clear'}
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </>
    )

}
