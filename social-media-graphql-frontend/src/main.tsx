import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import "./global.css";
import { ApolloProvider } from "@apollo/client";
import client from "./graphql/apolloClient.ts";
import { RecoilRoot } from "recoil";
import { GoogleOAuthProvider } from "@react-oauth/google";

const googleClientId = import.meta.env.VITE_REACT_APP_GOOGLE_CLIENT_ID;

if (!googleClientId) {
  throw new Error("Missing VITE_REACT_APP_GOOGLE_CLIENT_ID environment variable.");
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <RecoilRoot>
        <ApolloProvider client={client}>
          <GoogleOAuthProvider clientId={googleClientId}>
            <App />
          </GoogleOAuthProvider>
        </ApolloProvider>
      </RecoilRoot>
    </BrowserRouter>
  </React.StrictMode>
);
