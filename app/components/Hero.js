import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">
        <h1>Welcome To Merkato Store</h1>

        <p>
          Shop Electronics, Fashion,
          Beauty and More.
        </p>

        <button>Shop Now</button>
      </div>

      <div className="hero-image">
        <Image
          src="/hero.png"
          width={500}
          height={400}
          alt="Hero"
        />
      </div>

    </section>
  );
}