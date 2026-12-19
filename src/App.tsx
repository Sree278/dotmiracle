import CanopyStudio from './components/CanopyStudio'
import { marketForRoute, normalisePath } from '../shared/search-pages.js'
import './styles/option-b.css'
import './styles/dotmiracle-brand.css'
import './styles/dotmiracle-fixes.css'
import './styles/cobalt-studio.css'
import './styles/human-studio.css'
import './styles/tech-bento.css'
import './styles/portfolio-studio.css'

function App() {
  const path = normalisePath(window.location.pathname)
  // Cloudflare redirects these aliases (static/_redirects); a local preview shows the same canonical page.
  const aliases: Record<string, string> = { '/locations/trivandrum/': '/locations/thiruvananthapuram/', '/locations/kozhikode/': '/locations/calicut/', '/services/seo-audit/': '/services/seo-audits/', '/industries/hotels-resorts/': '/industries/homestays-resorts/' }
  const canonicalPath = aliases[path] || path
  const selected = canonicalPath === '/contact/' ? new URLSearchParams(window.location.search).get('market') : null
  const enquiryMarket = selected && ['Kerala', 'Chennai', 'Across India', 'International'].includes(selected) ? selected : marketForRoute(canonicalPath)
  return <CanopyStudio initialPath={canonicalPath} enquiryMarket={enquiryMarket} />
}

export default App
