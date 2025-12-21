import React, { useEffect } from 'react'
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Container from '@mui/material/Container'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import AOS from 'aos'
import 'lightgallery/css/lightgallery.css'
import lightGallery from 'lightgallery'
import 'aos/dist/aos.css'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1e2a78' }, // deep indigo/blue
    secondary: { main: '#009688' }, // teal accent (can switch to amber)
  },
  shape: { borderRadius: 10 },
})

const Nav = () => (
  <AppBar position="sticky" color="transparent" elevation={0}>
    <Toolbar sx={{ justifyContent: 'space-between' }}>
      <Typography variant="h6" sx={{ fontWeight: 700 }}>CNity</Typography>
      <Box sx={{ display: 'flex', gap: 3 }}>
        <Button href="/services">Services</Button>
        <Button href="/datasets">Datasets</Button>
        <Button href="/how-it-works">How it works</Button>
        <Button href="/security">Security</Button>
        <Button href="/pricing">Pricing</Button>
        <Button href="/contact">Contact</Button>
      </Box>
      <Button href="/contact" variant="contained">Request dataset</Button>
    </Toolbar>
  </AppBar>
)

const Hero = () => (
  <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
    <Grid container spacing={6} alignItems="center">
      <Grid item xs={12} md={6}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 800 }}>
          Secure, automated data operations for places & businesses.
        </Typography>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          We collect, clean, transform, integrate, reduce, and deliver data tailored to your needs.
        </Typography>
        <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
          <Button href="/contact" variant="contained" size="large">Request dataset</Button>
          <Button href="/contact" variant="outlined" size="large">Book a demo</Button>
        </Box>
        <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
          <Chip label="TLS + encryption at rest"/>
          <Chip label="Least-privilege access"/>
          <Chip label="Audit trails"/>
        </Box>
      </Grid>
      <Grid item xs={12} md={6}>
        <Box data-aos="fade-left" sx={{ height: 300, background: 'linear-gradient(135deg,#e8f0ff,#f6fffb)', borderRadius: 3 }}/>
      </Grid>
    </Grid>
  </Container>
)

const Services = () => (
  <Container maxWidth="lg" sx={{ py: 10 }}>
    <Typography variant="h4" gutterBottom sx={{ fontWeight: 800 }}>Pipeline</Typography>
    <Grid container spacing={3}>
      {["Collection","Cleaning","Transformation","Integration","Reduction","Custom Delivery"].map((title, idx) => (
        <Grid item xs={12} sm={6} md={4} key={title}>
          <Card data-aos="fade-up" data-aos-delay={idx*50}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>{title}</Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                {title === 'Cleaning' && 'Missing values, outliers, duplicates, standardization'}
                {title === 'Transformation' && 'Scaling, normalization, encoding'}
                {title === 'Integration' && 'Merge sources'}
                {title === 'Reduction' && 'Dimensionality reduction'}
                {title === 'Collection' && 'Automated, secure data collection'}
                {title === 'Custom Delivery' && 'Places & business data'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Container>
)

const Gallery = () => {
  useEffect(() => {
    const el = document.getElementById('lg-gallery')
    if (el) {
      lightGallery(el, { selector: 'a' })
    }
  }, [])

  return (
    <Container maxWidth="lg" sx={{ py: 10 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 800 }}>Data previews</Typography>
      <Grid id="lg-gallery" container spacing={2}>
        {[{
          href: 'https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1200&auto=format&fit=crop',
          thumb: 'https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=400&auto=format&fit=crop',
          caption: 'Schema snapshot'
        },{
          href: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?q=80&w=1200&auto=format&fit=crop',
          thumb: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?q=80&w=400&auto=format&fit=crop',
          caption: 'Cleaning before vs. after'
        },{
          href: 'https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1200&auto=format&fit=crop',
          thumb: 'https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=400&auto=format&fit=crop',
          caption: 'Pipeline overview'
        }].map((g) => (
          <Grid item xs={12} sm={4} key={g.href}>
            <a href={g.href} data-sub-html={g.caption}>
              <Box sx={{
                borderRadius: 2, overflow: 'hidden', border: '1px solid #eee',
                backgroundImage: `url(${g.thumb})`, height: 180, backgroundSize: 'cover'
              }}/>
            </a>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

const Footer = () => (
  <Container maxWidth="lg" sx={{ py: 6 }}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', color: 'text.secondary' }}>
      <Typography>© {new Date().getFullYear()} CNity</Typography>
      <Box sx={{ display: 'flex', gap: 3 }}>
        <a href="/security">Security</a>
        <a href="/contact">Contact</a>
      </Box>
    </Box>
  </Container>
)

export default function App() {
  useEffect(() => {
    AOS.init({ duration: 600, once: true })
  }, [])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Nav />
      <Hero />
      <Services />
      <Gallery />
      <Footer />
    </ThemeProvider>
  )
}
