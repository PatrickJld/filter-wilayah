import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import FilterPage, { loader } from "./filterPage"; 
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <FilterPage />,
    loader: loader,
  },
]);

const rootElement = document.getElementById("root")!;

ReactDOM.createRoot(rootElement).render(
  <RouterProvider router={router} />
);