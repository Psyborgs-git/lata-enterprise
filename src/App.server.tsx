import { Route, Routes } from "react-router-dom";

import { Shell } from "@/components/layout/Shell";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import About from "@/pages/About";
import Quality from "@/pages/Quality";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

/** Eager route tree used only while prerendering static HTML. */
export default function ServerApp() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/quality" element={<Quality />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Shell>
  );
}
