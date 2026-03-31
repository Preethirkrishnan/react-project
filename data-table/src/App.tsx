import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Users from "./pages/users";
import Counter from "./pages/Counter";
import Posts from "./pages/Posts";
import NotFoundPage from "./pages/NotFoundPage";
import Products from "./pages/Products";
import Product from "./pages/Product";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Users />,
      errorElement: <NotFoundPage />,
    },
    {
      path: "/Counter",
      element: <Counter />,
    },
    {
      path: "/posts",
      element: <Posts />,
    },
    {
      path: "/products",
      element: <Products />,
      children: [
        {
          path: "/products/:productId",
          element: <Product />
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
