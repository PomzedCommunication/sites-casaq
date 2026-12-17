import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'app.casaq.ch',
                pathname: '/uploads/**',
            },
        ],
    },

    async redirects() {
        return [
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'novimmob.ch',
                    },
                ],
                destination: 'https://novimmobgerance.ch/:path*',
                permanent: true,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'www.novimmob.ch',
                    },
                ],
                destination: 'https://novimmobgerance.ch/:path*',
                permanent: true,
            },


            // Redirections Services Immobiliers

            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'services-immobiliers.ch',
                    },
                ],
                destination: 'https://www.services-immobiliers.ch/:path*',
                permanent: true,
            },

            {
                source: '/vendre-acheter-louer-estimer',
                has: [
                    {
                        type: 'host',
                        value: 'www.services-immobiliers.ch',
                    },
                ],
                destination: 'https://www.services-immobiliers.ch/services',
                permanent: true,
            },
            {
                source: '/a-vendre',
                has: [
                    {
                        type: 'host',
                        value: 'www.services-immobiliers.ch',
                    },
                ],
                destination: 'https://www.services-immobiliers.ch/acheter',
                permanent: true,
            },
            {
                source: '/a-louer',
                has: [
                    {
                        type: 'host',
                        value: 'www.services-immobiliers.ch',
                    },
                ],
                destination: 'https://www.services-immobiliers.ch/louer',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;