import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { AboutPage } from "./pages/About";
import { ArticlePage, BlogPage } from "./pages/Blog";
import { ContactPage, DonatePage } from "./pages/Contact";
import { GalleryPage } from "./pages/Gallery";
import { HomePage } from "./pages/Home";
import { ProgramsPage, WundiaPage } from "./pages/Programs";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/wundia" element={<WundiaPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/support" element={<Navigate to="/donate" replace />} />
          <Route
            path="*"
            element={
              <section className="mx-auto max-w-3xl px-5 py-28 text-center">
                <h1 className="font-serif text-5xl">Page not found</h1>
                <p className="mt-4 text-muted">That page does not exist on the new Gynix Afrika site.</p>
                <Link to="/" className="mt-8 inline-block font-semibold text-brown">
                  Back home
                </Link>
              </section>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
