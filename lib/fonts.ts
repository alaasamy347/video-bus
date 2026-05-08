import localFont from 'next/font/local'


export const poppins_regular = localFont({
  src: '../public/fonts/Poppins-Regular.ttf',
  display: 'swap',
  variable: '--font-regular'
})
export const poppins_medium = localFont({
  src: '../public/fonts/Poppins-Medium.ttf',
  display: 'swap',
  variable: '--font-medium'
})
export const poppins_semibold = localFont({
  src: '../public/fonts/Poppins-SemiBold.ttf',
  display: 'swap',
  variable: '--font-semibold'
})
 
export const poppins_bold = localFont({
  src: '../public/fonts/Poppins-Bold.ttf',
  display: 'swap',
  variable: '--font-bold'
})
 
export const poppins_extrabold = localFont({
  src: '../public/fonts/Poppins-ExtraBold.ttf',
  display: 'swap',
  variable: '--font-extrabold',
})