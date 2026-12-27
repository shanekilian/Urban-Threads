import heroImg from "../assets/Hero_Img.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p>
          "walk into the light displayin diamonds and pearls in my fashion" -
          lady gaga
        </p>
      </div>
      <img src={heroImg} alt="urban threads streetwear" className="hero-img" />
    </section>
  );
}
