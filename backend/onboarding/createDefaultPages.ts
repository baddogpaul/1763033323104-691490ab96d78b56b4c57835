import payload from "payload";
import { BlockType } from "../../shared/types/BlockTypes";

/**
 * Create Default Pages
 * 
 * Creates default pages with pre-configured blocks for a new school.
 * 
 * Pages created:
 * - Home (index) - Hero, FeatureGrid, CTABanner
 * - About (about) - Text, Split
 * - Contact (contact) - ContactSection
 * - News (news) - NewsList
 * - Events (events) - EventsList
 * - Staff (staff) - StaffList
 * - Policies (policies) - Empty
 * - Enrolment (enrolment) - Empty
 * 
 * @param schoolId - The ID of the school to create pages for
 * @returns Promise<Array> - Array of created page objects with IDs
 */
export async function createDefaultPages(schoolId: string) {
  try {
    payload.logger.info(`Creating default pages for school ${schoolId}...`);

    const pages = [];

    const homePage = await payload.create({
      collection: "pages",
      data: {
        school: schoolId,
        title: "Home",
        slug: "index",
        status: "published",
        publishedAt: new Date().toISOString(),
        blocks: [
          {
            blockType: BlockType.HERO,
            heading: "Welcome to Our School",
            subheading: "Empowering students to achieve their full potential through excellence in education",
            ctaText: "Learn More",
            ctaLink: "/about",
          },
          {
            blockType: BlockType.FEATURE_GRID,
            items: [
              {
                title: "Academic Excellence",
                description: "Rigorous curriculum designed to challenge and inspire students to reach their highest academic potential.",
              },
              {
                title: "Experienced Faculty",
                description: "Dedicated teachers committed to nurturing growth, fostering creativity, and supporting every student.",
              },
              {
                title: "Modern Facilities",
                description: "State-of-the-art classrooms, labs, and learning spaces equipped with the latest educational technology.",
              },
              {
                title: "Holistic Development",
                description: "Comprehensive programs in arts, sports, and extracurricular activities for well-rounded growth.",
              },
            ],
          },
          {
            blockType: BlockType.CTA_BANNER,
            text: "Ready to join our community? Start your enrollment journey today.",
            buttonText: "Enroll Now",
            buttonLink: "/enrolment",
          },
        ],
        seo: {
          title: "Home - Welcome to Our School",
          description: "Discover excellence in education at our school. We provide a nurturing environment for academic growth and personal development.",
        },
      },
    });

    pages.push({ slug: "index", id: homePage.id, title: "Home" });

    const aboutPage = await payload.create({
      collection: "pages",
      data: {
        school: schoolId,
        title: "About",
        slug: "about",
        status: "published",
        publishedAt: new Date().toISOString(),
        blocks: [
          {
            blockType: BlockType.TEXT,
            content: "Our school has been a pillar of educational excellence for over 50 years. We believe in nurturing curious minds, fostering creativity, and building strong character. Our mission is to provide a supportive and challenging environment where every student can discover their passions and develop the skills needed for lifelong success.",
            alignment: "left",
          },
          {
            blockType: BlockType.SPLIT,
            headline: "Our Mission and Values",
            body: "We are committed to providing an exceptional educational experience that prepares students for the challenges of tomorrow. Our values of integrity, respect, excellence, and community guide everything we do. Through innovative teaching methods, personalized attention, and a commitment to continuous improvement, we create an environment where students thrive academically, socially, and emotionally.",
            imagePosition: "right",
          },
        ],
        seo: {
          title: "About Us - Our School",
          description: "Learn about our school's mission, values, and commitment to educational excellence.",
        },
      },
    });

    pages.push({ slug: "about", id: aboutPage.id, title: "About" });

    const contactPage = await payload.create({
      collection: "pages",
      data: {
        school: schoolId,
        title: "Contact",
        slug: "contact",
        status: "published",
        publishedAt: new Date().toISOString(),
        blocks: [
          {
            blockType: BlockType.CONTACT_SECTION,
            address: "123 Education Street\nCity, State 12345\nUnited States",
            phone: "+1 (555) 123-4567",
            email: "info@school.edu",
            mapEmbed: "",
          },
        ],
        seo: {
          title: "Contact Us - Our School",
          description: "Get in touch with our school. Visit us, call us, or send us a message.",
        },
      },
    });

    pages.push({ slug: "contact", id: contactPage.id, title: "Contact" });

    const newsPage = await payload.create({
      collection: "pages",
      data: {
        school: schoolId,
        title: "News",
        slug: "news",
        status: "published",
        publishedAt: new Date().toISOString(),
        blocks: [
          {
            blockType: BlockType.NEWS_LIST,
            limit: 10,
            showExcerpt: true,
          },
        ],
        seo: {
          title: "News - Our School",
          description: "Stay updated with the latest news and announcements from our school.",
        },
      },
    });

    pages.push({ slug: "news", id: newsPage.id, title: "News" });

    const eventsPage = await payload.create({
      collection: "pages",
      data: {
        school: schoolId,
        title: "Events",
        slug: "events",
        status: "published",
        publishedAt: new Date().toISOString(),
        blocks: [
          {
            blockType: BlockType.EVENTS_LIST,
            limit: 15,
            dateRange: "upcoming",
          },
        ],
        seo: {
          title: "Events - Our School",
          description: "Discover upcoming events, activities, and important dates at our school.",
        },
      },
    });

    pages.push({ slug: "events", id: eventsPage.id, title: "Events" });

    const staffPage = await payload.create({
      collection: "pages",
      data: {
        school: schoolId,
        title: "Staff",
        slug: "staff",
        status: "published",
        publishedAt: new Date().toISOString(),
        blocks: [
          {
            blockType: BlockType.STAFF_LIST,
            staff: [
              {
                name: "Dr. Jane Smith",
                role: "Principal",
              },
              {
                name: "John Davis",
                role: "Vice Principal",
              },
              {
                name: "Sarah Johnson",
                role: "Head of Academics",
              },
            ],
          },
        ],
        seo: {
          title: "Staff - Our School",
          description: "Meet our dedicated team of educators and administrators.",
        },
      },
    });

    pages.push({ slug: "staff", id: staffPage.id, title: "Staff" });

    const policiesPage = await payload.create({
      collection: "pages",
      data: {
        school: schoolId,
        title: "Policies",
        slug: "policies",
        status: "published",
        publishedAt: new Date().toISOString(),
        blocks: [],
        seo: {
          title: "Policies - Our School",
          description: "Review our school policies, guidelines, and procedures.",
        },
      },
    });

    pages.push({ slug: "policies", id: policiesPage.id, title: "Policies" });

    const enrolmentPage = await payload.create({
      collection: "pages",
      data: {
        school: schoolId,
        title: "Enrolment",
        slug: "enrolment",
        status: "published",
        publishedAt: new Date().toISOString(),
        blocks: [],
        seo: {
          title: "Enrolment - Our School",
          description: "Learn about our enrolment process and how to join our school community.",
        },
      },
    });

    pages.push({ slug: "enrolment", id: enrolmentPage.id, title: "Enrolment" });

    payload.logger.info(`Successfully created ${pages.length} default pages for school ${schoolId}`);
    return pages;
  } catch (error) {
    payload.logger.error("Error creating default pages:", error);
    throw new Error(`Failed to create default pages: ${error.message}`);
  }
}
