import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

const lastUpdated = "December 8, 2026";

const terms = [
  {
    title: "Acceptance of terms",
    description:
      "By creating an account or using this news portal, you agree to these terms. If you do not agree, please do not register or use the site.",
  },
  {
    title: "Using the portal",
    description:
      "You may read, share and bookmark articles for personal use. You must not misuse the site, try to break its security, or collect its content with automated tools without permission.",
  },
  {
    title: "Your account",
    description:
      "You must give correct details when you register. You are responsible for keeping your password safe and for all activity under your account. Tell us right away if you think someone else has used it.",
  },
  {
    title: "Content and copyright",
    description:
      "All articles, photos, videos and graphics belong to us or our contributors. You may share links and short excerpts with credit, but you may not copy or republish full stories without written permission.",
  },
  {
    title: "Comments and user content",
    description:
      "You own what you post, but you give us the right to display it on the portal. Hate speech, threats, spam and false claims will be removed, and repeat offenders may lose access.",
  },
  {
    title: "Accuracy of news",
    description:
      "We work to report facts and correct mistakes quickly. News develops fast, so some details may change after publication. Articles are for information and are not legal, medical or financial advice.",
  },
  {
    title: "Third-party links and ads",
    description:
      "Some pages link to other websites or show advertisements. We do not control these and are not responsible for their content or practices.",
  },
  {
    title: "Privacy and cookies",
    description:
      "We use cookies to keep you signed in and to improve your reading experience. Please read our Privacy Policy to see what we collect and how we use it.",
  },
  {
    title: "Limitation of liability",
    description:
      "The portal is provided as it is. We are not liable for losses that come from using the site, relying on its content, or temporary downtime.",
  },
  {
    title: "Changes to these terms",
    description:
      "We may update these terms from time to time. The date at the top of this page shows the latest version, and continued use means you accept the changes.",
  },
  {
    title: "Contact us",
    description:
      "If you have questions about these terms, send us a message from the Contact page and we will get back to you.",
  },
];

export default function Terms() {
  return (
    <section id="terms" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h1 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Terms and Conditions
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          Please read these terms carefully before using our news portal.
        </p>
        <p className="mt-2 text-center text-sm text-slate-500">
          Last updated: {lastUpdated}
        </p>

        <div className="mx-auto mt-10 max-w-3xl space-y-4">
          {terms.map((term, index) => (
            <article
              key={term.title}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                {index + 1}. {term.title}
              </h2>
              <p className="mt-2 text-slate-600">{term.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button as={Link} to="/register">
            Back to register
          </Button>
        </div>
      </Container>
    </section>
  );
}
