import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Breaking News",
    description:
      "Get live updates the moment stories happen, around the clock.",
  },
  {
    title: "Categories",
    description: "Browse politics, sports, business, tech and more in one tap.",
  },
  {
    title: "Personalized Feed",
    description:
      "Follow your favorite topics and writers to see what matters to you.",
  },
  {
    title: "Save & Share",
    description:
      "Bookmark articles to read later and share them with friends easily.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Everything you need to stay informed
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          One portal for all the news that matters, built to read well on a
          phone first.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
