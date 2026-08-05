import { Meta } from "@/components/layout/Meta";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Meta
        title="Page not found"
        description="This page does not exist."
        path="/404"
        noIndex
      />
      <Section surface="bone" className="flex min-h-[70vh] items-center pt-28">
        <div className="shell-narrow text-center">
          <p className="eyebrow opacity-45">404</p>
          <h1 className="mt-6 font-display text-display-md">
            This page is not in the book.
          </h1>
          <p className="text-lede mx-auto mt-6 max-w-md opacity-60">
            The grade, or the route, you asked for is not here.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/" withArrow>
              Home
            </ButtonLink>
            <ButtonLink to="/products" variant="outline">
              Catalogue
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
