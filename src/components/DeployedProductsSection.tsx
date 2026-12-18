"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "@phosphor-icons/react";
import type { PortfolioProject } from "@/lib/portfolio-data";

gsap.registerPlugin(ScrollTrigger);

export function DeployedProductsSection({
  products,
}: {
  products: PortfolioProject[];
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".deployed-card", {
        y: 18,
        scale: 0.97,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".deployed-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  if (!products.length) return null;

  return (
    <section
      id="products"
      ref={sectionRef}
      className="border-t border-hairline py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Deployed products and active systems
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            Production-oriented mobile apps and multi-tenant platforms built from architecture to deployment.
          </p>
        </div>

        <div className="deployed-grid mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {products.slice(0, 3).map((product) => (
            <article
              key={product.slug}
              className="deployed-card group flex flex-col justify-between overflow-hidden rounded-[16px] border border-hairline bg-paper p-3"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-hairline bg-surface">
                  <Image
                    src={product.coverImage}
                    alt={`${product.title} interface preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="px-2 pt-4 pb-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span>{product.platform}</span>
                    <span>{product.deploymentStatus}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                    {product.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                    {product.shortDesc}
                  </p>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between gap-3 border-t border-hairline px-2 pt-3 pb-1">
                <span className="text-xs font-medium text-muted">
                  {product.category}
                </span>
                {product.githubUrl && (
                  <a
                    href={product.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover whitespace-nowrap"
                  >
                    <span>Source</span>
                    <ArrowUpRight size={14} weight="regular" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
