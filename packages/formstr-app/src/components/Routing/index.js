import { Routes, Route, Navigate } from "react-router-dom";
import PublicForms from "../../containers/PublicForms";
import { ROUTES } from "../../constants/routes";
import { FormFiller } from "../../containers/FormFillerNew";
import { NostrHeader } from "../Header";
import { CreateFormHeader as CreateFormHeaderNew } from "../../containers/CreateFormNew/components/Header/Header";
import NewFormBuilderProvider from "../../containers/CreateFormNew/providers/FormBuilder";
import { Response } from "../../containers/ResponsesNew";
import { V1DraftsController } from "../../containers/Drafts";
import CreateForm from "../../containers/CreateFormNew";
import { Dashboard } from "../../containers/Dashboard";
import EditForm from "../../containers/EditForm";
import { CustomUrlForm } from "../../containers/FormFillerNew/CustomUrlForm";

const withNostrHeaderWrapper = (Component, props) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      <NostrHeader selected="Create Form" />
      <div style={{ flex: 1, minHeight: 0, overflow: "auto" }}>
        <Component {...props} />
      </div>
    </div>
  );
};

const withNewCreateFormHeaderWrapper = (Component, props) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      <NewFormBuilderProvider>
        <CreateFormHeaderNew />
        <div style={{ flex: 1, minHeight: 0, overflow: "hidden" }}>
          <Component {...props} />
        </div>
      </NewFormBuilderProvider>
    </div>
  );
};

function Routing() {
  return (
    <Routes>
      <Route
        path="forms/:formSecret/responses"
        element={withNostrHeaderWrapper(DeprecatedRoute)}
      />
      <Route index element={<Navigate replace to={ROUTES.DASHBOARD} />} />
      <Route
        path={`${ROUTES.CREATE_FORMS_NEW}/*`}
        element={withNewCreateFormHeaderWrapper(CreateForm)}
      />
      <Route
        path={`${ROUTES.EDIT_FORM_SECRET}/*`}
        element={withNewCreateFormHeaderWrapper(EditForm)}
      />
      <Route
        path={`${ROUTES.PUBLIC_FORMS}/*`}
        element={withNostrHeaderWrapper(PublicForms)}
      />
      <Route path={`${ROUTES.FORM_FILLER}/*`} element={<DeprecatedRoute />} />
      <Route
        path={`${ROUTES.FORM_FILLER_OLD}/*`}
        element={<DeprecatedRoute />}
      />
      <Route
        path={`${ROUTES.EMBEDDED}/*`}
        element={<DeprecatedRoute embedded={true} />}
      />
      <Route
        path={`${ROUTES.RESPONSES}/*`}
        element={withNostrHeaderWrapper(DeprecatedRoute)}
      />
      <Route
        path={`${ROUTES.RESPONSES_NEW}/*`}
        element={withNostrHeaderWrapper(Response)}
      />
      <Route
        path={`${ROUTES.RESPONSES_SECRET}/*`}
        element={withNostrHeaderWrapper(Response)}
      />
      <Route
        path={`${ROUTES.DRAFT}/*`}
        element={withNostrHeaderWrapper(V1DraftsController)}
      />
      <Route path={`${ROUTES.FORM_FILLER_NEW}/*`} element={<FormFiller />} />
      <Route
        path={`${ROUTES.DASHBOARD}/:filterType?`}
        element={withNostrHeaderWrapper(Dashboard)}
      />
      <Route path={`${ROUTES.CUSTOM_URL}`} element={<CustomUrlForm />} />
    </Routes>
  );
}

const DeprecatedRoute = () => {
  return (
    <div style={{ padding: "2rem", textAlign: "center", height: "100%", overflowY: "auto" }}>
      <h2>⚠️ Link Deprecated</h2>
      <p>
        This link is no longer supported.
        <br />
        Please navigate to the dashboard or use the latest version of this page.
      </p>
    </div>
  );
};

export default Routing;
