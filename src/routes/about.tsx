import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Almuasir" },
      {
        name: "description",
        content:
          "Almuasir is an independent intellectual and literary platform promoting authentic knowledge, meaningful thought, and scholarly engagement.",
      },
      { property: "og:title", content: "About Us — Almuasir" },
      {
        property: "og:description",
        content:
          "An English-language intellectual and literary platform for knowledge, research, thoughtful dialogue, and scholarly contributions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { data: editors = [] } = useQuery({
    queryKey: ["editorial-members-public"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("editorial_members")
        .select("id, full_name, role_title, section, bio, photo_data")
        .eq("active", true)
        .order("position", { ascending: true })
        .order("full_name", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <span className="eyebrow">About</span>
      <h1 className="mt-3 font-serif text-4xl sm:text-5xl">
        About Almuasir
      </h1>

      <div className="prose-reading mt-10">
        <p className="dropcap">
          Almuasir is an independent intellectual and literary platform committed to promoting
          authentic knowledge, meaningful thought, and scholarly engagement. It seeks to bring
          together readers, researchers, writers, academics, and thinkers through a diverse
          collection of articles, essays, academic studies, and literary contributions. We believe
          that knowledge enlightens minds, thought shapes perspectives, and literature gives
          expression to human experience.
        </p>
        <p>
          Our areas of interest encompass a wide range of academic and intellectual disciplines,
          including Seerah and Islamic Studies, philosophy, history and civilisation, politics and
          social sciences, Islamic finance and economics, literature, and language. From the study
          of the Qur'an, Hadith, Fiqh, and Islamic intellectual heritage to contemporary
          philosophical, social, political, and economic questions, we seek to explore ideas that
          contribute to a deeper understanding of the world.
        </p>
        <p>
          In an age characterised by the rapid circulation of information, we believe that the
          pursuit of knowledge must be grounded in authenticity, research, intellectual honesty,
          and critical inquiry. Our purpose extends beyond the mere dissemination of information;
          we aspire to encourage thoughtful engagement, constructive dialogue, and the examination
          of diverse perspectives through reliable sources, reasoned arguments, and responsible
          scholarship. We value intellectual openness, scholarly accuracy, literary excellence, and
          clarity of expression.
        </p>
        <p>
          Almuasir welcomes contributions from scholars, researchers, academics, students, writers,
          and independent thinkers committed to sharing valuable knowledge and original
          perspectives. Whether through academic research, critical essays, historical explorations,
          literary compositions, translations, or examinations of contemporary issues, we seek to
          provide a platform for meaningful intellectual exchange and the development of a vibrant
          culture of reading, writing, and research.
        </p>
        <p>
          Almuasir is the English-language sister publication of Ainul-Haqq, our Arabic literary
          and intellectual platform. While both publications share a common commitment to knowledge
          and intellectual development, Almuasir seeks to engage a wider English-speaking readership
          and provide opportunities for scholarly and independent contributions in English.
          Together, they reflect our aspiration to make meaningful knowledge accessible across
          languages and intellectual communities.
        </p>
        <p>
          Our vision is to become a credible and intellectually vibrant platform that contributes
          to the advancement of knowledge, the enrichment of literary culture, and the cultivation
          of thoughtful, informed, and critically engaged readers across the world. We believe that
          knowledge should not merely be accumulated, but examined, understood, and communicated
          with clarity, depth, and responsibility.
        </p>
        <blockquote>
          Almuasir – Where Knowledge Meets Thought, and Thought Finds Expression.
        </blockquote>
      </div>

      {editors.length > 0 && (
        <section aria-labelledby="editorial-board-heading" className="mt-16 border-t border-border pt-10">
          <div className="rule-accent mb-8">
            <span className="eyebrow">Our people</span>
            <h2 id="editorial-board-heading" className="mt-2 font-serif text-3xl">
              Editorial Board
            </h2>
          </div>
          <div className="divide-y divide-border">
            {editors.map((editor) => (
              <article key={editor.id} className="grid gap-4 py-6 sm:grid-cols-[5rem_minmax(0,1fr)] sm:items-start">
                {editor.photo_data ? (
                  <img src={editor.photo_data} alt={editor.full_name} className="size-20 rounded-full border border-border object-cover" />
                ) : (
                  <div aria-hidden="true" className="flex size-20 items-center justify-center rounded-full bg-muted font-serif text-xl text-muted-foreground">
                    {editor.full_name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")}
                  </div>
                )}
                <div>
                  <p className="eyebrow">{editor.section}</p>
                  <h3 className="mt-1 font-serif text-2xl">{editor.full_name}</h3>
                  {editor.role_title && <p className="mt-1 text-sm font-medium text-accent">{editor.role_title}</p>}
                  {editor.bio && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{editor.bio}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
