import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import Categories from "./components/Categories";
import FeaturedProducts from "./components/FeaturedProducts";
import NewArrivals from "./components/NewArrivals";
import DiscountBanner from "./components/DiscountBanner";
import Reviews from "./components/Reviews";
import Newsletter from "./components/NewsLetter";
import Footer from "./components/Footer";
import "./globals.css";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SearchBar />
      <Categories />
      <FeaturedProducts />
      <NewArrivals />
      <DiscountBanner />
      <Reviews />
      <Newsletter />
      <Footer />
    </>
  );
}