import { Media } from "./media";

/**
 * Page banner shared by every top-level section.
 *
 * `image` is optional: sections pass an editorial banner URL and the hero
 * paints it full-bleed behind a warm scrim so the headline keeps its contrast.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      {image ? (
        <>
          <Media
            src={image}
            alt=""
            priority
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-paper from-18% via-paper/70 to-paper/8"
          />
        </>
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-paper-deep via-paper to-paper-deep"
        />
      )}
      <div className="container-page relative py-16 md:py-24">
        {eyebrow ? <p className="eyebrow mb-6">{eyebrow}</p> : null}
        <h1 className="max-w-4xl text-[2.3rem] leading-[1.2] tracking-[0.02em] md:text-[3.4rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-sm leading-7 text-stone md:text-[15px] md:leading-8">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </section>
  );
}
