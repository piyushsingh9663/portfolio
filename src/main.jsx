import { Suspense, React } from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { HelmetProvider } from "react-helmet-async";
import Loader from "./components/loader";

import App from "./App";
import "./index.css";

import { ThemeProvider } from "next-themes"; 

ReactDOM.createRoot(document.getElementById("root")).render(
<ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
    >    <HelmetProvider>
<Suspense
>

<App/>

</Suspense>    </HelmetProvider>
     <Toaster
    position="top-right"
    reverseOrder={false}
  />
  </ThemeProvider>
);