import { groq } from 'next-sanity'

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]`

export const homePageQuery = groq`
  *[_type == "homePage"][0]{
    hero,
    stats,
    clientLogos,
    sectionVisibility,
    "featuredCaseStudies": featuredCaseStudies[]->{
      _id, title, slug, coverImage, client, metrics, tags
    },
    "featuredTestimonials": featuredTestimonials[]->{
      _id, authorName, role, company, photo, quote, rating, source
    }
  }
`

export const aboutPageQuery = groq`*[_type == "aboutPage"][0]`

export const contactPageQuery = groq`*[_type == "contactPage"][0]`

export const caseStudiesQuery = groq`
  *[_type == "caseStudy"] | order(publishedAt desc){
    _id, title, slug, coverImage, client, industry, metrics, tags, featured, publishedAt
  }
`

export const caseStudyBySlugQuery = groq`
  *[_type == "caseStudy" && slug.current == $slug][0]{
    ...,
    "serviceType": serviceType[]->{_id, title},
    "testimonial": testimonial->{authorName, role, company, photo, quote, rating}
  }
`

export const blogPostsQuery = groq`
  *[_type == "blogPost" && status == "published"] | order(publishedAt desc){
    _id, title, slug, coverImage, excerpt, category, tags, publishedAt
  }
`

export const blogPostBySlugQuery = groq`
  *[_type == "blogPost" && slug.current == $slug && status == "published"][0]{
    ...,
    "relatedPosts": relatedPosts[]->{_id, title, slug, coverImage, excerpt, publishedAt}
  }
`

export const testimonialsQuery = groq`
  *[_type == "testimonial" && approved == true] | order(date desc){
    _id, authorName, role, company, photo, quote, rating, source, featured
  }
`

export const servicesQuery = groq`
  *[_type == "service" && active == true] | order(order asc){
    _id, title, icon, shortDescription, deliverables, ctaText, ctaLink
  }
`

export const experienceQuery = groq`
  *[_type == "experience"] | order(startDate desc){
    _id, role, company, companyLogo, startDate, endDate, current, achievements, skills, location
  }
`

export const skillsQuery = groq`
  *[_type == "skill"] | order(order asc){
    _id, name, category, proficiency, icon, yearsOfExperience
  }
`

export const navigationQuery = groq`*[_type == "navigationSettings"][0]`

export const socialLinksQuery = groq`*[_type == "socialLinks"][0]`
