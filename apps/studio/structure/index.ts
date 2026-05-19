import type { StructureBuilder } from 'sanity/structure'

// Singletons — documents where only one exists
const SINGLETONS = ['homePage', 'aboutPage', 'contactPage', 'siteSettings', 'socialLinks', 'navigationSettings', 'seoDefaults', 'integrationSettings']

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Portfolio Admin')
    .items([
      // ── Pages ──────────────────────────────────────────────────────────────
      S.listItem()
        .title('Pages')
        .icon(() => '🏠')
        .child(
          S.list()
            .title('Pages')
            .items([
              singleton(S, 'Home Page', 'homePage'),
              singleton(S, 'About Page', 'aboutPage'),
              singleton(S, 'Contact Page', 'contactPage'),
            ])
        ),

      S.divider(),

      // ── Collections ────────────────────────────────────────────────────────
      S.listItem()
        .title('Case Studies')
        .icon(() => '📂')
        .schemaType('caseStudy')
        .child(S.documentTypeList('caseStudy').title('Case Studies')),

      S.listItem()
        .title('Blog Posts')
        .icon(() => '✍️')
        .schemaType('blogPost')
        .child(S.documentTypeList('blogPost').title('Blog Posts')),

      S.listItem()
        .title('Testimonials')
        .icon(() => '💬')
        .schemaType('testimonial')
        .child(S.documentTypeList('testimonial').title('Testimonials')),

      S.listItem()
        .title('Services')
        .icon(() => '🎯')
        .schemaType('service')
        .child(S.documentTypeList('service').title('Services')),

      S.listItem()
        .title('Experience')
        .icon(() => '💼')
        .schemaType('experience')
        .child(S.documentTypeList('experience').title('Career Timeline')),

      S.listItem()
        .title('Skills')
        .icon(() => '⚡')
        .schemaType('skill')
        .child(S.documentTypeList('skill').title('Skills')),

      S.listItem()
        .title('Achievements')
        .icon(() => '🏆')
        .schemaType('achievement')
        .child(S.documentTypeList('achievement').title('Achievements & Awards')),

      S.listItem()
        .title('Resources')
        .icon(() => '📥')
        .schemaType('resource')
        .child(S.documentTypeList('resource').title('Resources / Lead Magnets')),

      S.listItem()
        .title('Media & Press')
        .icon(() => '🎙️')
        .schemaType('mediaPress')
        .child(S.documentTypeList('mediaPress').title('Media & Press')),

      S.divider(),

      // ── Inbox ──────────────────────────────────────────────────────────────
      S.listItem()
        .title('Inbox')
        .icon(() => '📥')
        .child(
          S.list()
            .title('Inbox')
            .items([
              S.listItem()
                .title('Form Submissions')
                .icon(() => '📨')
                .schemaType('formSubmission')
                .child(
                  S.documentTypeList('formSubmission')
                    .title('Form Submissions')
                    .filter('_type == "formSubmission"')
                    .defaultOrdering([{ field: '_createdAt', direction: 'desc' }])
                ),
              S.listItem()
                .title('Newsletter Subscribers')
                .icon(() => '📧')
                .schemaType('newsletterSubscriber')
                .child(S.documentTypeList('newsletterSubscriber').title('Subscribers')),
            ])
        ),

      S.divider(),

      // ── Settings ───────────────────────────────────────────────────────────
      S.listItem()
        .title('Settings')
        .icon(() => '⚙️')
        .child(
          S.list()
            .title('Settings')
            .items([
              singleton(S, 'Site Settings', 'siteSettings'),
              singleton(S, 'Navigation', 'navigationSettings'),
              singleton(S, 'Social Links', 'socialLinks'),
              singleton(S, 'SEO Defaults', 'seoDefaults'),
              singleton(S, 'Integrations', 'integrationSettings'),
            ])
        ),
    ])

function singleton(S: StructureBuilder, title: string, type: string) {
  return S.listItem()
    .title(title)
    .schemaType(type)
    .child(S.document().schemaType(type).documentId(type))
}
