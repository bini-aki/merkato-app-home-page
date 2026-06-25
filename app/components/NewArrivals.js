import Image from "next/image";

export default function NewArrivals() {
  return (
    <section className="featured">
      <h2>New Arrivals</h2>

      <div className="product-grid">

        <div className="product-card">
          <Image
            src="/laptop.webp"
            width={250}
            height={200}
            alt="Laptop"
          />
          <h3>Gaming Laptop</h3>
          <p>86000 ETB</p>
          <button>Add To Cart</button>
        </div>

        <div className="product-card">
          <Image
            src="/watch.webp"
            width={250}
            height={200}
            alt="Watch"
          />
          <h3>Smart Watch</h3>
          <p>14900 ETB</p>
          <button>Add To Cart</button>
        </div>

        <div className="product-card">
          <Image
            src="/headphone.webp"
            width={250}
            height={200}
            alt="Headphone"
          />
          <h3>Wireless Headphone</h3>
          <p>9900 ETB</p>
          <button>Add To Cart</button>
        </div>

      </div>
    </section>
  );
}