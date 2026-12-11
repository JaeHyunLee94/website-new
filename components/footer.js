import { Box, Link } from '@chakra-ui/react'

const Footer = () => {
  return (
    <Box align="center" opacity={0.4} fontSize="sm">
      &copy; {new Date().getFullYear()} This website is built based on the{' '}
      <Link href="https://www.craftz.dog/" target="_blank" textDecoration="underline">
        Takuya Matsuyama&apos;s website
      </Link>
    </Box>
  )
}

export default Footer
