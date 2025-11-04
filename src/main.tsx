import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { Main } from './pages/Main.tsx';
import { About } from './pages/About.tsx';
import { Products } from './pages/Products.tsx';
import { Product } from './Product.tsx';
import './index.css'
import App from './App.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {index: true},
      {path: '/main', Component: Main},
      {path: '/about', Component: About},
      {path: '/products', Component: Products},
      {path: '/products/:id', Component: Product}
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
