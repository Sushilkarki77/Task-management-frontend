import './App.css';
import { Button, createTheme, ThemeProvider } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#f50057',
    },
  },
});

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <div style={{ padding: '2rem' }}>
          <Button variant="contained" color="primary">
            Hello Material UI
          </Button>
        </div>
      </ThemeProvider>

    </>
  )
}

export default App
