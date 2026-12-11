import Container from '../components/layout/Container'
import useSeo from '../seo/useSeo'
import { legalJsonLd, legalMeta } from '../seo/meta'
import seo from '../seo/seo.json'
import { legalArticleHtml } from '../legal/documents'

// Wording comes from src/legal/documents.js (trusted site copy, not user input)
// so the visible page and the prerendered HTML cannot drift apart.
export default function LegalPage({ id }) {
  const meta = legalMeta(seo, id)

  useSeo(meta, legalJsonLd(seo, id))

  return (
    <Container className="pt-28 pb-24 md:pb-32">
      <article
        className="legal-prose"
        dangerouslySetInnerHTML={{ __html: legalArticleHtml(id) }}
      />
    </Container>
  )
}
