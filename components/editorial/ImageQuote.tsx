import Image from "next/image";

type ImageQuoteProps = {
  image: { src: string; alt: string };
  quote: string;
  attribution: string;
};

export function ImageQuote({ image, quote, attribution }: ImageQuoteProps) {
  return (
    <section className="relative min-h-[420px] overflow-hidden md:min-h-[560px]">
      <Image src={image.src} alt={image.alt} fill priority={false} className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(16,14,11,0.72),rgba(16,14,11,0.28))]" />
      <div className="relative flex min-h-[420px] flex-col items-center justify-center px-6 py-20 text-center md:min-h-[560px]">
        <div className="mb-6 h-px w-9 bg-white/50" />
        <blockquote className="max-w-[688px] font-[family-name:var(--font-display)] text-[28px] leading-[1.2] text-white/95 md:text-[36px] md:leading-[1.2]">
          {quote}
        </blockquote>
        <p className="mt-5 font-[family-name:var(--font-body)] text-[13px] text-white/70">{attribution}</p>
      </div>
    </section>
  );
}
