import { Typography, Breadcrumbs, Link } from "@mui/material"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"

const Submitted = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const handleClick = (event) => {
        event.preventDefault();
        navigate('/');
    };

    return (
        <>
            <Breadcrumbs aria-label="breadcrumb" sx={{ mt: 2 }}>
                <Link
                    underline="hover"
                    color="inherit"
                    href="/"
                    onClick={handleClick}
                >
                    {t('home')}
                </Link>
                <Typography color="text.primary">{t('formSubmitted')}</Typography>
            </Breadcrumbs>

            <Typography sx={{ mt: 2, mb: 1 }}>
                {t('formSubmitSuccess')}
            </Typography>
        </>
    );
}

export default Submitted;
