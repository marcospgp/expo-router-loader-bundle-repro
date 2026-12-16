// The loader imports its helper directly.
import { useLoaderData } from 'expo-router'
import { getPrice } from '../lib/loaders'
import { MixedRoute } from '../lib/MixedRoute'

export async function loader() {
  return getPrice()
}

export default function Fine() {
  const price = useLoaderData<typeof loader>()
  return <MixedRoute price={price} />
}
