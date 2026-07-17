import { formatUsd } from '../store/useCartStore'
import { formatWeight } from '../lib/weight'
import type { CreateOrderInput } from '../types'

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined

export function isOrderEmailConfigured(): boolean {
  return Boolean(accessKey?.trim())
}

function buildOrderMessage(orderId: string, input: CreateOrderInput): string {
  const items = input.items
    .map(
      (item) =>
        `• ${item.name} — ${formatWeight(item.weightKg)} — ${formatUsd(item.lineTotal)}`,
    )
    .join('\n')

  const { shipping } = input
  const address = [
    shipping.fullName,
    shipping.addressLine1,
    shipping.addressLine2,
    `${shipping.city}, ${shipping.state} ${shipping.postalCode}`,
    shipping.country,
  ]
    .filter(Boolean)
    .join('\n')

  return [
    `Order ID: ${orderId}`,
    `Total: ${formatUsd(input.subtotal)}`,
    `Weight: ${formatWeight(input.totalWeight)}`,
    '',
    'Items:',
    items,
    '',
    'Ship to:',
    address,
    '',
    `Phone: ${shipping.phone}`,
    `Customer email: ${shipping.email}`,
  ].join('\n')
}

/** Sends order alert to your inbox via Web3Forms. */
export async function sendOrderNotificationEmail(
  orderId: string,
  input: CreateOrderInput,
): Promise<void> {
  if (!isOrderEmailConfigured()) {
    console.warn('[Orders] VITE_WEB3FORMS_ACCESS_KEY not set — skipping email notification')
    return
  }

  const shortId = orderId.slice(0, 8).toUpperCase()
  const { shipping } = input

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New 234 Farmers Market order #${shortId} — ${formatUsd(input.subtotal)}`,
      from_name: '234 Farmers Market',
      name: shipping.fullName,
      email: shipping.email,
      phone: shipping.phone,
      botcheck: false,
      message: buildOrderMessage(orderId, input),
    }),
  })

  const result = (await response.json()) as { success?: boolean; message?: string }

  if (!response.ok || !result.success) {
    throw new Error(result.message ?? 'Failed to send order notification email')
  }
}
