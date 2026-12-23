import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Happy Birthday yoyoo! 🎂',
  description: 'A special birthday message for yoyoo',
  openGraph: {
    title: 'Happy Birthday yoyoo! 🎂',
    description: 'A special birthday message for yoyoo',
    images: [
      {
        url: '/images/back.jpg',
        alt: 'Happy Birthday yoyoo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Happy Birthday yoyoo! 🎂',
    description: 'A special birthday message for yoyoo',
    images: ['/images/back.jpg'],
  },
}

export default function Home() {
  const data = giftData.ahmed || giftData.aya
  return <GiftClient data={data} />
}
