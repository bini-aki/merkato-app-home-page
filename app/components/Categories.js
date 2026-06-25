import Image from "next/image";

export default function Categories() {
  return (
    <section className="categories">
      <h2>Shop By Category</h2>

      <div className="category-grid">

        <div className="category-card">
          <Image
            src="/electronics.webp"
            width={250}
            height={180}
            alt="Electronics"
          />
          <h3>Electronics</h3>
        </div>

        <div className="category-card">
          <Image
            src="/fashion.webp"
            width={250}
            height={180}
            alt="Fashion"
          />
          <h3>Fashion</h3>
        </div>

        <div className="category-card">
          <Image
            src="/shoes.webp"
            width={250}
            height={180}
            alt="Shoes"
          />
          <h3>Shoes</h3>
        </div>

        <div className="category-card">
          <Image
            src="/cosmo.webp"
            width={250}
            height={180}
            alt="Beauty"
          />
          <h3>Beauty</h3>
        </div>

      </div>
    </section>
  );
}