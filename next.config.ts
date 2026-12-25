import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 90] },
  async redirects() {
    const retired = ['nextjs-app-router-seo', 'css-3d-without-a-library', 'typescript-patterns-react', 'leafguard-ai-agriculture', 'fastapi-react-converters', 'openai-playground-integration', 'ai-powered-mern-stack', 'computer-vision-crop-management', 'mern-stack-scale', 'google-cloud-skills-boost', 'ai-agents-autonomous-future', 'ui-ux-microinteractions', 'crop-yield-prediction-ai'];
    return retired.map(id => ({ source: `/blogs/${id}`, destination: '/blogs', permanent: true }));
  },
  // Images, icons and the CV: reuse for a day, then refresh quietly. Built JS and CSS are already cached by Next.
  async headers() {
    return [{
      source: '/:file*.(png|jpg|jpeg|webp|svg|ico|pdf)',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    }];
  },
  // The VITE_* fallbacks keep the contact form working with existing hosting settings.
  env: {
    NEXT_PUBLIC_CONTACT_API: process.env.NEXT_PUBLIC_CONTACT_API ?? process.env.VITE_CONTACT_API ?? 'https://api.web3forms.com/submit',
    NEXT_PUBLIC_CONTACT_KEY: process.env.NEXT_PUBLIC_CONTACT_KEY ?? process.env.VITE_CONTACT_KEY ?? '',
  },
};

export default nextConfig;
