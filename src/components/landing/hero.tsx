import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full py-20 lg:py-28">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight font-headline sm:text-5xl md:text-5xl">
              Bridging Open Source AI Research and Multidisciplinary Expertise
            </h1>
            <p className="max-w-2xl mx-auto lg:mx-0 text-lg text-foreground/80">
              OpenMinds is the bridge between non-technical experts and open-source AI Research organizations. Contribute your unique skills in mathematics, ethics, law, and more to solve real-world problems and shape the future of artificial intelligence.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Button size="lg" className="rounded-full" asChild>
                <Link href="/issues">Find Issues <ArrowRight /></Link>
              </Button>
              <Button size="lg" variant="secondary" className="rounded-full" asChild>
                <Link href="https://forms.gle/3dYyQPU41ePSruAm6" target="_blank">Join Contributor Waitlist</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full bg-background/50" asChild>
                <Link href="https://forms.gle/EP7hDrXbrtQ5WNSCA" target="_blank">Join Organization Waitlist</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="/animation.gif"
              alt="Hero Animation"
              width={600}
              height={400}
              className="rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
