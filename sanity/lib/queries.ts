export const POSTS_QUERY = `*[_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc) {
  _id,
  _updatedAt,
  title,
  excerpt,
  publishedAt,
  "slug": slug.current,
  mainImage,
  author->{name, image},
  categories[]->{title}
}`

export const POST_QUERY = `*[_type == "post" && slug.current == $slug && defined(publishedAt) && publishedAt <= now()][0] {
  _id,
  _updatedAt,
  title,
  excerpt,
  publishedAt,
  "slug": slug.current,
  mainImage,
  body,
  author->{name, image, bio},
  categories[]->{title}
}`

export const POST_SLUGS_QUERY = `*[_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()].slug.current`

/** Fields shared by every project read so listing and detail stay in sync. */
const PROJECT_FIELDS = `
  _id,
  _updatedAt,
  name,
  "slug": slug.current,
  industry,
  summary,
  description,
  liveUrl,
  scope,
  technologies,
  previewVariant,
  coverImage,
  videoFile{asset->{url}},
  videoUrl,
  videoPoster,
  featured,
  order
`

export const PROJECTS_QUERY = `*[_type == "project" && defined(slug.current)] | order(order asc, name asc) {
  ${PROJECT_FIELDS}
}`

export const PROJECT_QUERY = `*[_type == "project" && slug.current == $slug][0] {
  ${PROJECT_FIELDS}
}`

export const PROJECT_SLUGS_QUERY = `*[_type == "project" && defined(slug.current)].slug.current`

export const PROJECT_SITEMAP_QUERY = `*[_type == "project" && defined(slug.current)] | order(order asc, name asc) {
  "slug": slug.current,
  _updatedAt
}`

export const POST_SITEMAP_QUERY = `*[_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc) {
  "slug": slug.current,
  publishedAt,
  _updatedAt
}`
