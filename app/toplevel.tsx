// Only the component uses these labels, but the call runs at module scope.
import { useLoaderData } from 'expo-router'
import { getPrice } from '../lib/loaders'
import { formatPrice, MixedRoute } from '../lib/MixedRoute'

const labels = [5, 10].map(formatPrice)

export async function loader() {
  return getPrice()
}

export default function TopLevel() {
  const price = useLoaderData<typeof loader>()
  return <MixedRoute price={price} labels={labels} />
}
