import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'
import proxyOptions from './proxyOptions';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';


// https://vitejs.dev/config/
export default defineConfig({
	plugins: [react()],
	server: {
		port: 8080,
		proxy: proxyOptions
	},
	resolve: {
		alias: {
			'@': path.resolve(__dirname, 'src')
		}
	},
	build: {
		outDir: '../esign_app/public/esignDash',
		emptyOutDir: true,
		target: 'es2015',
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (id.includes('node_modules')) {
						if (id.includes('pdfjs-dist') || id.includes('@pdfme') || id.includes('pdf-lib') || id.includes('fontkit') || id.includes('asn1js') || id.includes('pkijs')) {
							return 'pdf-vendor';
						}
						if (id.includes('antd') || id.includes('@ant-design') || id.includes('react-toastify')) {
							return 'ui-vendor';
						}
						if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom') || id.includes('react-redux') || id.includes('@reduxjs/toolkit')) {
							return 'react-vendor';
						}
					}
				}
			}
		}
	},
	css: {
		postcss: {
		  plugins: [
			tailwindcss,
			autoprefixer
		  ],
		},
	  },
});
