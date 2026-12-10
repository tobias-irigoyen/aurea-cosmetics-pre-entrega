import { useEffect, useState } from "react";

import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Home from "@/views/Home/Home";
import CartView from "@/views/Cart/CartView";
import Products from "@/views/Products/Products";
import ProductDetail from "@/views/ProductDetail/ProductDetail";
import Contact from "@/views/Contact/Contact";
import About from "@/views/About/About";
import AdminProducts from "@/views/Admin/AdminProducts";
import AdminCoupons from "@/views/Admin/AdminCoupons";
import ProductFormContainer from "@/components/ui/Forms/ProductFormContainer";
import MainContainer from "@/components/MainContainer/MainContainer";
import { CartProvider } from "./context/CartContext";
import { getProductBySlug } from "@/services/products";

import sections from "@/sections/sections.json";

import "@/App.css";

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

function AppContent() {
  const location = useLocation();
  const [productInfo, setProductInfo] = useState({ slug: null, name: null });

  const isProductDetail = location.pathname.startsWith("/productos/");
  const slug = isProductDetail ? location.pathname.split("/")[2] : null;

  // Nombre del producto para el encabezado de la sección
  useEffect(() => {
    if (!slug) return;
    let active = true;
    getProductBySlug(slug)
      .then((product) => {
        if (active) setProductInfo({ slug, name: product ? product.name : "Producto" });
      })
      .catch(() => {
        if (active) setProductInfo({ slug, name: "Producto" });
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const productName = productInfo.slug === slug ? productInfo.name : null;

  let section = sections[location.pathname];

  if (isProductDetail) {
    section = {
      currentSection: "Productos",
      currentProduct: productName || "Producto",
      sectionTitle: productName || "Producto",
    };
  } else if (location.pathname.startsWith("/admin/productos/editar/")) {
    section = { currentSection: "Administración", sectionTitle: "Editar producto" };
  }

  return (
    <>
      <Header />

      {section && (
        <SectionHeader
          currentSection={section.currentSection}
          currentProduct={section.currentProduct}
          sectionTitle={section.sectionTitle}
        />
      )}

      <MainContainer>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Products />} />
          <Route path="/productos/:slug" element={<ProductDetail />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/carrito-de-compras" element={<CartView />} />
          <Route path="/admin/productos" element={<AdminProducts />} />
          <Route path="/admin/productos/nuevo" element={<ProductFormContainer />} />
          <Route path="/admin/productos/editar/:id" element={<ProductFormContainer />} />
          <Route path="/admin/cupones" element={<AdminCoupons />} />
        </Routes>
      </MainContainer>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
