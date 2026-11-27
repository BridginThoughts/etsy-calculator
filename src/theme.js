import { createTheme } from '@mui/material/styles'
import { formHelperTextClasses } from '@mui/material/FormHelperText'
import { inputLabelClasses } from '@mui/material/InputLabel'
import { outlinedInputClasses } from '@mui/material/OutlinedInput'

const colors = {
  action: '#b9ff5c',
  actionHover: '#a6eb4d',
  actionText: '#16200d',
  border: '#d8d8ce',
  errorField: '#9f1d1d',
  errorOnDark: '#ff7c7c',
  errorSurface: '#ffd6d6',
  focus: '#4b721f',
  form: '#273018',
  formHelper: '#dce4cd',
  formText: '#ffffff',
  input: '#ffffff',
  inputText: '#1f2317',
  lossAccent: '#9f1d1d',
  lossSurface: '#fff0f0',
  muted: '#626657',
  outdatedSurface: '#fff8e6',
  outdatedText: '#8a5a00',
  page: '#f7f5ee',
  results: '#ffffff',
  text: '#202415',
}

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: colors.focus,
      contrastText: colors.formText,
    },
    background: {
      default: colors.page,
      paper: colors.results,
    },
    text: {
      primary: colors.text,
      secondary: colors.muted,
    },
  },
  typography: {
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h3: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.2,
    },
    h5: {
      fontSize: '1.35rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ':root': {
          '--calculator-border': colors.border,
          '--calculator-form-background': colors.form,
          '--calculator-form-text': colors.formText,
          '--calculator-loss-accent': colors.lossAccent,
          '--calculator-loss-surface': colors.lossSurface,
          '--calculator-outdated-surface': colors.outdatedSurface,
          '--calculator-outdated-text': colors.outdatedText,
          '--calculator-page-background': colors.page,
          '--calculator-results-background': colors.results,
          '--calculator-text': colors.text,
        },
        body: {
          backgroundColor: colors.page,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 46,
          padding: '11px 22px',
          borderRadius: 8,
          boxShadow: 'none',
          fontWeight: 600,
          textTransform: 'none',
          '&:focus-visible': {
            outline: `3px solid ${colors.formText}`,
            outlineOffset: 3,
          },
        },
      },
      variants: [
        {
          props: { color: 'primary', variant: 'contained' },
          style: {
            '--variant-containedBg': colors.action,
            '--variant-containedColor': colors.actionText,
            '&:hover': {
              '--variant-containedBg': colors.actionHover,
              boxShadow: 'none',
            },
          },
        },
      ],
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          minHeight: 48,
          backgroundColor: colors.input,
          color: colors.inputText,
          [`&.${outlinedInputClasses.error}`]: {
            backgroundColor: colors.errorSurface,
            [`& .${outlinedInputClasses.notchedOutline}`]: {
              borderColor: colors.errorField,
              borderWidth: 2,
            },
            [`&:hover .${outlinedInputClasses.notchedOutline}`]: {
              borderColor: colors.errorField,
              borderWidth: 2,
            },
            [`&.${outlinedInputClasses.focused} .${outlinedInputClasses.notchedOutline}`]:
              {
                borderColor: colors.errorField,
                borderWidth: 2,
              },
          },
          [`&.${outlinedInputClasses.focused}.${outlinedInputClasses.error}`]: {
            outline: `3px solid ${colors.formText}`,
            outlineOffset: '3px',
          },
        },
        input: {
          fontSize: '1rem',
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          padding: '0 4px',
          backgroundColor: colors.form,
          color: colors.formText,
          fontSize: '1.1667rem',
          fontWeight: 600,
          lineHeight: 1.2,
          [`&.${inputLabelClasses.shrink}`]: {
            boxShadow: `-6px 0 0 ${colors.form}`,
          },
          [`&.${inputLabelClasses.focused}`]: {
            color: colors.formText,
          },
          [`&.${inputLabelClasses.error}`]: {
            backgroundColor: colors.form,
            color: colors.errorOnDark,
          },
          [`&.${inputLabelClasses.focused}.${inputLabelClasses.error}`]: {
            backgroundColor: colors.form,
            color: colors.errorOnDark,
          },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginRight: 0,
          marginLeft: 0,
          color: colors.formHelper,
          fontSize: '0.875rem',
          fontWeight: 500,
          lineHeight: 1.5,
          [`&.${formHelperTextClasses.error}`]: {
            color: colors.errorOnDark,
            fontWeight: 600,
          },
        },
      },
    },
  },
})

export default theme

