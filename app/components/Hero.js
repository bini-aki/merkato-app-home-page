import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="hero">

      <Image
        src="/bini.jpg"
        width={220}
        height={220}
        alt="Profile"
        className="profile"
      />

      <h1>Hi, I'm Biniam Aklilu</h1>

      <p>
        Front-End Developer | React Developer | Next.js Developer
      </p>

      <a href="#projects">
        <button>View My Work</button>
      </a>

    </section>
  );
}