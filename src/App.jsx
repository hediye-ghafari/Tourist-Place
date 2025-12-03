import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "./component/pages/ProductList";
import ProductForm from "./component/pages/ProductForm";
import ProductDetail from "./component/pages/ProductDetail";
import NotFound from "./component/pages/Notfound";
import ErrorPage from "./component/pages/Errorpage";
import Layout from "./component/layout/Layout";
import { ThemeProvider } from "./component/layout/ThemeContext";

const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/add" element={<ProductForm />} />
            <Route path="/edit/:id" element={<ProductForm />} />
            <Route path="/details/:id" element={<ProductDetail />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
};

export default App;
