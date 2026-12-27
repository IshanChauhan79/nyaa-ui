import { useState } from "react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router";
import { createStore } from "./createStore";

export const AppProviders = ({ children }) => {
  const [store] = useState(createStore);

  return (
    <Provider store={store}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>{children}</BrowserRouter>
    </Provider>
  );
};
