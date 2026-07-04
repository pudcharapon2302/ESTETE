export default defineNuxtConfig({
  modules: [
    '@nuxtjs/supabase',
    '@nuxtjs/tailwindcss'
  ],
  // ย้ายการตั้งค่าสีและฟอนต์มาไว้ตรงนี้!
  tailwindcss: {
    config: {
      theme: {
        extend: {
          colors: {
            primary: '#0A2A43',   // Deep Blue
            secondary: '#1DBF73', // Emerald Green
            accent: '#F2C94C',    // Gold
          },
          fontFamily: {
            body: ['Inter', 'sans-serif'],
            heading: ['Montserrat', 'sans-serif'],
          }
        }
      }
    }
  },
  supabase: {
    redirect: false
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Montserrat:wght@600;700&display=swap' }
      ]
    }
  }
})