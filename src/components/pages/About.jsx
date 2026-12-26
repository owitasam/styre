import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import heroImage from "../../assets/hero.png";

const About = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  }, [location.hash]);

  return (
    <main className="bg-bg-primary text-white">
    <section className="relative flex min-h-[440px] items-center overflow-hidden bg-bg-secondary px-6 py-20 sm:px-10 lg:px-20">
      <img
        src={heroImage}
        alt="STYRE collection"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bg-primary via-bg-primary/70 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-accent">
          The STYRE point of view
        </p>
        <h1 className="max-w-3xl font-adineu text-5xl uppercase leading-none sm:text-7xl">
          Built for your own lane.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
          STYRE is a streetwear label for people who move with purpose and wear
          what feels like them. Everyday essentials, made to stand out without
          trying too hard.
        </p>
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-10 md:grid-cols-2 md:items-center lg:px-20 lg:py-24">
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
          Our approach
        </p>
        <h2 className="font-adineu text-4xl uppercase sm:text-5xl">
          Wear it your way.
        </h2>
      </div>
      <p className="text-base leading-8 text-text-secondary">
        We believe personal style should feel effortless. That means considered
        shapes, easy-to-wear pieces, and room to make every look your own. No
        uniform, no rules—just the confidence to show up as yourself.
      </p>
    </section>

    <section
      id="contact"
      className="border-y border-border bg-bg-secondary px-6 py-16 text-center sm:px-10 lg:py-20"
    >
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
        Find your fit
      </p>
      <h2 className="font-adineu text-4xl uppercase sm:text-5xl">
        Your next go-to is waiting.
      </h2>
      <Link
        to="/shop"
        className="mt-7 inline-flex rounded-full bg-accent px-8 py-3 font-Montserrat text-sm font-bold uppercase tracking-wider transition hover:bg-accent-hover"
      >
        Explore the collection
      </Link>
    </section>
    </main>
  );
};

export default About;
