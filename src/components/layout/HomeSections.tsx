import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative h-[640px] w-full overflow-hidden md:h-[780px]">
      <Image
        src="/images/hero-banner.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[30%_center]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
      <div className="relative mx-auto flex h-full max-w-[1440px] items-end px-4 pb-10 md:justify-end md:px-10 md:pb-[104px] md:pr-[186px]">
        <h1
          id="hero-title"
          className="max-w-[413px] text-xl font-bold uppercase leading-[30px] text-white md:text-[28px] md:leading-10"
        >
          Handcrafted delights for every occasion. Made fresh daily.
        </h1>
      </div>
    </section>
  );
}

export function UnionMadeSection() {
  return (
    <section aria-labelledby="union-made-title" className="relative h-[480px] w-full overflow-hidden bg-[#1a2210] md:h-[660px]">
      <Image
        src="/images/union-made-banner.png"
        alt="A whole cake beside a slice, dressed with meringue peaks"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="relative mx-auto flex h-full max-w-[1440px] items-end px-4 pb-10 md:px-10 md:pb-12">
        <div className="flex max-w-[628px] flex-col gap-2 text-white">
          <h2 id="union-made-title" className="text-xl font-bold uppercase leading-7 md:text-2xl md:leading-8">
            Union made is well made
          </h2>
          <p className="text-sm font-medium leading-5 opacity-70">
            Our cakes are crafted with premium ingredients to guarantee quality in every bite.
          </p>
        </div>
      </div>
    </section>
  );
}

export function GroupOrderSection() {
  return (
    <section id="group-order" aria-labelledby="group-order-title" className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-12 md:grid-cols-2 md:gap-0 md:px-0 md:py-0">
      <div className="flex flex-col gap-6 md:px-20 md:py-20">
        <div className="flex flex-col gap-4">
          <Logo tone="green" width={162} />
          <h2 id="group-order-title" className="text-2xl font-bold uppercase leading-7 md:text-[32px] md:leading-10">
            Group order
          </h2>
          <p className="text-sm font-medium leading-5 text-[#211d1f]/70 md:max-w-[438px]">
            Whether you&apos;re treating clients or celebrating a company milestone, our cakes are sure to impress. We offer a variety of sizes to suit any occasion.
          </p>
        </div>
        <Button asChild className="w-fit">
          <Link href="https://wa.me/6288211573980">Discover more</Link>
        </Button>
      </div>
      <div className="relative aspect-[668/534] w-full overflow-hidden">
        <Image
          src="/images/group-order-cake.png"
          alt="A slice of pistachio raspberry tart on a white plate"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
