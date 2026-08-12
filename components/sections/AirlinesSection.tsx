import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AirlineLogo } from "@/components/AirlineLogo";
import { airlines } from "@/lib/data/airlines";

export function AirlinesSection() {
  return (
    <section className="bg-mist py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Airlines we assist customers with"
            title="Connections across"
            emphasis="the carriers that matter."
            description="We help you compare and book across a wide range of international and regional airlines."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {airlines.map((airline) => (
              <AirlineLogo key={airline} name={airline} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
