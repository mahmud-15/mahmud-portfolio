// Pages (singletons)
import homePage from './pages/homePage'
import aboutPage from './pages/aboutPage'
import contactPage from './pages/contactPage'

// Collections
import caseStudy from './documents/caseStudy'
import blogPost from './documents/blogPost'
import testimonial from './documents/testimonial'
import service from './documents/service'
import experience from './documents/experience'
import skill from './documents/skill'
import achievement from './documents/achievement'
import resource from './documents/resource'
import mediaPress from './documents/mediaPress'

// Inbox
import formSubmission from './documents/formSubmission'
import newsletterSubscriber from './documents/newsletterSubscriber'

// Settings (singletons)
import siteSettings from './settings/siteSettings'
import navigationSettings from './settings/navigationSettings'
import socialLinks from './settings/socialLinks'
import seoDefaults from './settings/seoDefaults'
import integrationSettings from './settings/integrationSettings'

// Shared objects
import seoFields from './objects/seoFields'
import portableTextBody from './objects/portableTextBody'

export const schemaTypes = [
  // Pages
  homePage,
  aboutPage,
  contactPage,
  // Collections
  caseStudy,
  blogPost,
  testimonial,
  service,
  experience,
  skill,
  achievement,
  resource,
  mediaPress,
  // Inbox
  formSubmission,
  newsletterSubscriber,
  // Settings
  siteSettings,
  navigationSettings,
  socialLinks,
  seoDefaults,
  integrationSettings,
  // Objects
  seoFields,
  portableTextBody,
]
