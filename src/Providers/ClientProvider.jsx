"use client";

import { ApolloProvider } from "@apollo/client/react";
import client from "@/graphql/client";
import { Provider } from "react-redux";
import store from "@/store";
import { ThemeRegistry } from "./ThemeRegistry";

export default function ClientProvider({ children }) {
  return (
    <Provider store={store}>
      <ThemeRegistry>
        <ApolloProvider client={client}>{children}</ApolloProvider>
      </ThemeRegistry>
    </Provider>
  );
}
