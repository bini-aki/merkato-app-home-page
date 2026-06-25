import Image from "next/image";

export default function FeaturedProducts() {
  return (
    <section className="featured">
      <h2>Featured Products</h2>

      <div className="product-grid">

        <div className="product-card">
          <Image
            src="/i phone 17.webp"
            width={250}
            height={200}
            alt="iPhone 17"
          />
          <h3>iPhone 17</h3>
          <p>270000 ETB</p>
          <button>Add To Cart</button>
        </div>

        <div className="product-card">
          <Image
            src="/samsung s25.webp"
            width={250}
            height={200}
            alt="Samsung"
          />
          <h3>Samsung S25</h3>
          <p>150000 ETB</p>
          <button>Add To Cart</button>
        </div>

        <div className="product-card">
          <Image
            src="/shoes.webp"
            width={250}
            height={200}
            alt="Nike"
          />
          <h3>Nike Air Max</h3>
          <p>15000 ETB</p>
          <button>Add To Cart</button>
        </div>

      </div>
    </section>
  );
}