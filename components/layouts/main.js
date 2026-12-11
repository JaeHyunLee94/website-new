import Head from 'next/head'
import dynamic from 'next/dynamic'
import NavBar from '../navbar'
import { Box, Container } from '@chakra-ui/react'
import Footer from '../footer'
import VoxelDogLoader from '../voxel-dog-loader'

const LazyVoxelDog = dynamic(() => import('../voxel-dog'), {
  ssr: false,
  loading: () => <VoxelDogLoader />
})

const Main = ({ children, router }) => {
  return (
    <Box as="main" pb={8}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="JaeHyun's homepage" />
        <meta name="author" content="JaeHyun Lee" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />

        <meta property="og:site_name" content="JaeHyun Lee" />
        <meta property="og:title" content="JaeHyun Lee" key="og:title" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.leejaehyun179.com/card.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <title>JaeHyun&apos;s Homepage</title>
      </Head>

      <NavBar path={router.asPath} />

      <Container maxW="container.xl" pt={14}>
        {!router.asPath.startsWith('/publications/') && <LazyVoxelDog />}

        {children}

        <Footer />
      </Container>
    </Box>
  )
}

export default Main
