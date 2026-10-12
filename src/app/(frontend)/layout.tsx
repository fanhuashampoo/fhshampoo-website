import React from 'react'
import './styles.css'

export const metadata = {
  description: 'Private-label hair care manufacturing, product development, packaging and supply support from FanHua Chemical.',
  title: { default: 'FanHua Chemical — Hair Care Manufacturing', template: '%s — FanHua Chemical' },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
