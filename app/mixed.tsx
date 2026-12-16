// Only the source of getPrice changes from the baseline.
import { useLoaderData } from 'expo-router'
import { getPrice, MixedRoute } from '../lib/MixedRoute'

export async function loader() {
  return getPrice()
}

export default function Mixed() {
  const price = useLoaderData<typeof loader>()
  return <MixedRoute price={price} />
}
