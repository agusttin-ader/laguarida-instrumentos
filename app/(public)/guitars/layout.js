import '../../../styles/home.css'
import '../../../styles/pdp.css'
import '../../../styles/store-shell.css'
import StoreInteractionProviders from '../../../components/StoreInteractionProviders'

export default function GuitarsLayout({ children }) {
  return <StoreInteractionProviders>{children}</StoreInteractionProviders>
}