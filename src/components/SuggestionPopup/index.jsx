import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Typography,
} from '@mui/material';

const SuggestionPopup = ({ suggestion, open, onAccept, onEdit, onDiscard }) => {
    const { t } = useTranslation();
    const [editedSuggestion, setEditedSuggestion] = useState(suggestion);

    // Sync state with prop
    useEffect(() => {
        setEditedSuggestion(suggestion);
    }, [suggestion]);

    const handleChange = (e) => setEditedSuggestion(e.target.value);

    return (
        <Dialog
            open={open}
            onClose={onDiscard}
            maxWidth="sm"
            fullWidth
            aria-labelledby="suggestion-dialog-title"
            aria-describedby="suggestion-dialog-description"
        >
            <DialogTitle id="suggestion-dialog-title">
                {t('suggestionPopup.suggestion')}
            </DialogTitle>

            <DialogContent dividers>
                <Typography
                    gutterBottom
                    id="suggestion-dialog-description"
                >
                    {t('suggestionPopup.title')}
                </Typography>

                <TextField
                    multiline
                    fullWidth
                    variant="outlined"
                    value={editedSuggestion}
                    onChange={handleChange}
                    aria-label={t('suggestionPopup.ariaInputLabel') || "Edit suggestion"}
                    inputProps={{
                        'aria-multiline': true,
                    }}
                />
            </DialogContent>

            <DialogActions>
                <Button
                    onClick={onDiscard}
                    color="error"
                    aria-label={t('suggestionPopup.ariaDiscardButton') || "Discard suggestion"}
                >
                    {t('suggestionPopup.discard')}
                </Button>
                <Button
                    onClick={() => onEdit(editedSuggestion)}
                    color="secondary"
                    aria-label={t('suggestionPopup.ariaEditButton') || "Edit suggestion"}
                >
                    {t('suggestionPopup.edit')}
                </Button>
                <Button
                    onClick={() => onAccept(editedSuggestion)}
                    variant="contained"
                    color="primary"
                    aria-label={t('suggestionPopup.ariaAcceptButton') || "Accept suggestion"}
                >
                    {t('suggestionPopup.accept')}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default SuggestionPopup;
