import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const siteUrl = 'https://shriharilodge.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Shri Hari Lodge | Premium Budget Hotel in Ayodhya Near Ram Mandir',
    template: '%s | Shri Hari Lodge',
  },
  description: 'Experience comfortable and affordable stay at Shri Hari Lodge in Ayodhya. Premium rooms, modern amenities, prime location near Shri Ram Janmabhoomi Temple. Best hotel for pilgrims and tourists visiting Ayodhya.',
  keywords: [
    'Shri Hari Lodge Ayodhya',
    'Hotel in Ayodhya',
    'Budget hotel Ayodhya',
    'Rooms near Ram Mandir',
    'Ayodhya accommodation',
    'Best hotel in Ayodhya',
    'Affordable stay Ayodhya',
    'Pilgrim accommodation Ayodhya',
    'Hotel near Ram Janmabhoomi',
    'Family hotel Ayodhya',
    'Tourist hotel Ayodhya',
    'Clean hotel Ayodhya',
    'AC rooms Ayodhya',
  ],
  authors: [{ name: 'Shri Hari Lodge' }],
  creator: 'Shri Hari Lodge',
  publisher: 'Shri Hari Lodge',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Shri Hari Lodge',
    title: 'Shri Hari Lodge | Premium Budget Hotel in Ayodhya Near Ram Mandir',
    description: 'Experience comfortable and affordable stay at Shri Hari Lodge in Ayodhya. Premium rooms, modern amenities, prime location near Shri Ram Janmabhoomi Temple.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shri Hari Lodge - Premium Hotel in Ayodhya',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shri Hari Lodge | Premium Budget Hotel in Ayodhya',
    description: 'Experience comfortable and affordable stay at Shri Hari Lodge in Ayodhya. Premium rooms near Ram Mandir.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Hotel',
        '@id': `${siteUrl}/#hotel`,
        name: 'Shri Hari Lodge',
        description: 'Premium budget hotel in Ayodhya offering comfortable accommodation near Shri Ram Janmabhoomi Temple.',
        url: siteUrl,
        telephone: '+91-9140504671',
        email: 'shriharilodgeayodhya@gmail.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Vishal Nursing Home, 18/2/23, Tulsi Nagar',
          addressLocality: 'Ayodhya',
          addressRegion: 'Uttar Pradesh',
          postalCode: '224123',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 26.804465346292492,
          longitude: 82.20519841335108,
        },
        priceRange: '₹1499 - ₹3199',
        starRating: {
          '@type': 'Rating',
          ratingValue: '4',
        },
        amenityFeature: [
          { '@type': 'LocationFeatureSpecification', name: 'Free WiFi', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Air Conditioning', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Room Service', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Parking', value: true },
        ],
        checkInTime: '12:00',
        checkOutTime: '11:00',
        availableLanguage: ['Hindi', 'English'],
        image: `${siteUrl}/og-image.jpg`,
        sameAs: [
          'https://www.instagram.com/shri_harilodge',
          'https://www.google.com/search?q=shri+hari+lodge+ayodhya',
        ],
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${siteUrl}/#localbusiness`,
        name: 'Shri Hari Lodge',
        description: 'Comfortable and affordable hotel accommodation in Ayodhya, Uttar Pradesh.',
        url: siteUrl,
        telephone: '+91-9140504671',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Vishal Nursing Home, 18/2/23, Tulsi Nagar',
          addressLocality: 'Ayodhya',
          addressRegion: 'Uttar Pradesh',
          postalCode: '224123',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 26.804465346292492,
          longitude: 82.20519841335108,
        },
        openingHours: 'Mo-Su 00:00-23:59',
        priceRange: '₹1499 - ₹3199',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${siteUrl}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#d4a847" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} font-sans`}>{children}</body>
    </html>
  );
}
