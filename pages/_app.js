// pages/_app.js (Next.js)
import { ThemeProvider } from "../utilizer/themeContent";
import "../styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}