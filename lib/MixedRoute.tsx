// The loader helper shares a file with UI imports.
import { ScrollView, Text } from 'react-native'

/** Identical to the helper in loaders.ts. */
export function getPrice() {
  return 12
}

/** Only the UI needs formatted prices. */
export function formatPrice(price: number) {
  return '$' + price.toFixed(2)
}

/** All three routes render this component. */
export function MixedRoute({ price, labels }: { price: number; labels?: string[] }) {
  return (
    <ScrollView>
      <Text>{formatPrice(price)}</Text>
      <Text>{labels?.join(', ')}</Text>
    </ScrollView>
  )
}
