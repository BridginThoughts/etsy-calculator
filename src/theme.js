import { createTheme } from '@mui/material/styles'

const colors = {
  action: '#b9ff5c',
  actionHover: '#a6eb4d',
  actionText: '#16200d',
  border: '#d8d8ce',
  focus: '#4b721f',
  form: '#273018',
  formHelper: '#dce4cd',
  formText: '#ffffff',
  input: '#ffffff',
  inputText: '#1f2317',
  muted: '#626657',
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
          backgroundColor: colors.input,
          color: colors.inputText,
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginRight: 0,
          marginLeft: 0,
          color: colors.formHelper,
        },
      },
    },
  },
})

export default theme

