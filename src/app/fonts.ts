
import localFont from 'next/font/local'

export const fontBody = localFont({
  src: [
    {
      path: '../assets/fonts/Inter-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../assets/fonts/Inter-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../assets/fonts/Inter-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../assets/fonts/Inter-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-body',
  display: 'swap',
});


export const fontHeadline = localFont({
    src: [
        {
          path: '../assets/fonts/SpaceGrotesk-Regular.woff2',
          weight: '400',
          style: 'normal',
        },
        {
          path: '../assets/fonts/SpaceGrotesk-Medium.woff2',
          weight: '500',
          style: 'normal',
        },
        {
          path: '../assets/fonts/SpaceGrotesk-SemiBold.woff2',
          weight: '600',
          style: 'normal',
        },
        {
          path: '../assets/fonts/SpaceGrotesk-Bold.woff2',
          weight: '700',
          style: 'normal',
        },
    ],
    variable: '--font-headline',
    display: 'swap',
});

export const fontCode = localFont({
    src: [
        {
            path: '../assets/fonts/SourceCodePro-Regular.woff2',
            weight: '400',
            style: 'normal',
        },
        {
            path: '../assets/fonts/SourceCodePro-Medium.woff2',
            weight: '500',
            style: 'normal',
        },
    ],
    variable: '--font-code',
    display: 'swap',
});
