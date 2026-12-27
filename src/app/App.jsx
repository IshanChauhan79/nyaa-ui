import { Layout } from "../shared/components/Layout";
import { AppProviders } from "./AppProviders";
import { AppRoutes } from "./AppRoutes";

export const App = () => (
  <AppProviders>
    <Layout>
      <AppRoutes />
    </Layout>
  </AppProviders>
);
