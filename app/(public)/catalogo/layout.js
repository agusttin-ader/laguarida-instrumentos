import '../../../styles/catalog.css'
import '../../../styles/home.css'
import '../../../styles/store-shell.css'
import StoreInteractionProviders from '../../../components/StoreInteractionProviders'

export default function CatalogoLayout({ children }) {
  return <StoreInteractionProviders>{children}</StoreInteractionProviders>
}