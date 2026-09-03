import { NextResponse } from "next/server";
import { isDatabaseAvailable } from "@/lib/db";
import { getAllSiteServices, getSiteContent } from "@/lib/models";
import type {
  PublicContent,
  SiteAbout,
  SiteBenefit,
  SiteContacts,
  SiteTestimonial,
} from "@/lib/site-content";

function parseContent<T>(
  id: string,
  fallback: (payload: Record<string, unknown>) => T | null
): Promise<T | null> {
  return getSiteContent(id).then((doc) =>
    doc ? fallback(doc.payload as Record<string, unknown>) : null
  );
}

export async function GET() {
  const dbAvailable = await isDatabaseAvailable();

  if (!dbAvailable) {
    return NextResponse.json(
      { error: "Database is unavailable in static mode" },
      { status: 503 }
    );
  }

  try {
    const [services, contacts, about, benefits, testimonials] =
      await Promise.all([
        getAllSiteServices(),
        parseContent<SiteContacts>("contacts", (p) =>
          p && typeof p.phone === "string"
            ? {
                phone: p.phone,
                instagram: String(p.instagram ?? ""),
                telegram: String(p.telegram ?? ""),
                email: String(p.email ?? ""),
              }
            : null
        ),
        parseContent<SiteAbout>("about", (p) =>
          p && typeof p.p1 === "string"
            ? { p1: p.p1, p2: String(p.p2 ?? ""), p3: String(p.p3 ?? "") }
            : null
        ),
        parseContent<SiteBenefit[]>("benefits", (p) =>
          Array.isArray(p.items) ? (p.items as SiteBenefit[]) : null
        ),
        parseContent<SiteTestimonial[]>("testimonials", (p) =>
          Array.isArray(p.items) ? (p.items as SiteTestimonial[]) : null
        ),
      ]);

    const content: PublicContent = {
      services: services.length > 0 ? services : null,
      contacts,
      about,
      benefits: benefits && benefits.length > 0 ? benefits : null,
      testimonials:
        testimonials && testimonials.length > 0 ? testimonials : null,
    };

    return NextResponse.json(content);
  } catch (error) {
    console.error("Ошибка получения контента сайта:", error);
    return NextResponse.json(
      { error: "Ошибка получения контента сайта" },
      { status: 500 }
    );
  }
}
