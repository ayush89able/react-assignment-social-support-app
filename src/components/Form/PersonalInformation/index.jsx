import React from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from "react-hook-form";
import { useFormLocalStorage } from '../../../hooks/useFormLocalStorage';

import './PersonalInformation.css';
import {
  TextField,
  MenuItem,
  Button,
  Grid,
  Typography
} from '@mui/material';

const genders = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' }
];

export default function PersonalInfromation({ setStepValid }) {
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    trigger,
    formState: { errors },
  } = useForm()

  React.useEffect(() => {
    setStepValid(false);
  }, [setStepValid]);

  useFormLocalStorage('personalInformationForm', watch, setValue);

  const onSubmit = (e) => {
    console.log('hello');
    setStepValid(true);
  };


  const handleClear = () => {
    reset();
    localStorage.removeItem('personalInformationForm'); // Clears localStorage
    setStepValid(false);
  };

  return (
    <>
      <Typography variant="h4" component="h2" gutterBottom>
        {t('formSteps.step1.title')}
      </Typography>

      <form id='personalInformationForm' onSubmit={handleSubmit(onSubmit)} role="form">
        <Grid container spacing={{ xs: 2, md: 6 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            {/* Name */}
            <TextField
              id="name"
              fullWidth
              label={t('formSteps.step1.fields.name')}
              {...register("name", { required: true })}
              error={!!errors.name}
              helperText={errors.name && t('validation.required')}
              aria-invalid={!!errors.name}
              aria-describedby="name"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            {/* National ID */}
            <TextField
              id="nationalId"
              fullWidth
              label={t('formSteps.step1.fields.nationalId')}
              {...register("nationalId", {
                required: true,
                pattern: {
                  value: /^\d{15}$/,
                  message: t('validation.nationalId15Digits') // add a new translation key if needed
                }
              })}
              error={!!errors.nationalId}
              helperText={errors.nationalId ? errors.nationalId.message || t('validation.required') : ''}
              aria-invalid={!!errors.nationalId}
              aria-describedby="nationalId"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            {/* Date of Birth */}
            <TextField
              id="dob"
              fullWidth
              label={t('formSteps.step1.fields.dateOfBirth')}
              type="date"
              InputLabelProps={{ shrink: true }}
              {...register("dob", { required: true })}
              error={!!errors.dob}
              helperText={errors.dob && t('validation.required')}
              aria-invalid={!!errors.dob}
              aria-describedby="dob"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            {/* Gender */}
            <TextField
              id="gender"
              select
              fullWidth
              label={t('formSteps.step1.fields.gender')}
              {...register("gender", { required: true })}
              value={watch("gender") || ""}
              error={!!errors.gender}
              helperText={errors.gender && t('validation.required')}
              aria-invalid={!!errors.gender}
              aria-describedby="gender"
              onChange={(e) => {
                setValue("gender", e.target.value);
                trigger("gender");
              }}
            >
              {genders.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            {/* Address */}
            <TextField
              id="address"
              fullWidth
              label={t('formSteps.step1.fields.address')}
              multiline
              rows={2}
              {...register("address", { required: true })}
              error={!!errors.address}
              helperText={errors.address && t('validation.required')}
              aria-invalid={!!errors.address}
              aria-describedby="address"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            {/* City */}
            <TextField
              id="city"
              fullWidth
              label={t('formSteps.step1.fields.city')}
              {...register("city", { required: true })}
              error={!!errors.city}
              helperText={errors.city && t('validation.required')}
              aria-invalid={!!errors.city}
              aria-describedby="city"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            {/* State */}
            <TextField
              id="state"
              fullWidth
              label={t('formSteps.step1.fields.state')}
              {...register("state", { required: true })}
              error={!!errors.state}
              helperText={errors.state && t('validation.required')}
              aria-invalid={!!errors.state}
              aria-describedby="state"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            {/* Country */}
            <TextField
              id="country"
              fullWidth
              label={t('formSteps.step1.fields.country')}
              {...register("country", { required: true })}
              error={!!errors.country}
              helperText={errors.country && t('validation.required')}
              aria-invalid={!!errors.country}
              aria-describedby="country"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            {/* Phone */}
            <TextField
              id="phone"
              fullWidth
              label={t('formSteps.step1.fields.phone')}
              type="tel"
              {...register("phone", {
                required: true,
                pattern: {
                  value: /^[0-9]{10,15}$/,
                  message: t('validation.invalidPhone'),
                }
              })}
              error={!!errors.phone}
              helperText={errors.phone ? errors.phone.message || t('validation.required') : ''}
              aria-invalid={!!errors.phone}
              aria-describedby="phone"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            {/* Email */}
            <TextField
              id="email"
              fullWidth
              label={t('formSteps.step1.fields.email')}
              type="email"
              {...register("email", {
                required: true,
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: t('validation.invalidEmail'),
                },
              })}
              error={!!errors.email}
              helperText={errors.email ? errors.email.message || t('validation.required') : ''}
              aria-invalid={!!errors.email}
              aria-describedby="email"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            {/* Submit Button */}
            <Button fullWidth variant="contained" color="primary" type="submit" aria-label={t('formSteps.step1.submitAriaLabel')} aria-roledescription='save-button' role="button">
              {t('save')}
            </Button>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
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
    </>
  );
}
