import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue2';
import vueJsx from '@vitejs/plugin-vue2-jsx';
import { defineConfig } from 'vite';
import environmentConfig from './src/common/config/index.js';
import antTheme from './src/common/util/ant-theme.js';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(rootDir, 'dist');

function configureLocalApiProxy(proxy, options) {
    const targetOrigin = new URL(options.target).origin;
    proxy.on('proxyReq', (proxyReq) => {
        // changeOrigin rewrites Host only; align Origin for the local API proxy.
        if (proxyReq.getHeader('origin')) {
            proxyReq.setHeader('origin', targetOrigin);
        }
    });
}

function copyStaticAssets() {
    const targets = [
        ['assets', 'assets'],
        ['favicon.ico', 'favicon.ico'],
        ['src/common/plugin/tinymce', 'tinymce']
    ];

    return {
        name: 'copy-static-assets',
        apply: 'build',
        closeBundle() {
            for (const [source, destination] of targets) {
                fs.cpSync(path.resolve(rootDir, source), path.resolve(distDir, destination), {
                    recursive: true,
                    force: true
                });
            }
        }
    };
}

export default defineConfig(({ mode }) => {
    const rawEnvironment = environmentConfig[mode];
    if (!rawEnvironment) {
        throw new Error(`Unknown build mode: ${mode}`);
    }

    const environment = Object.fromEntries(
        Object.entries(rawEnvironment).map(([key, value]) => [key, JSON.parse(value)])
    );

    return {
        base: '/',
        plugins: [vue(), vueJsx(), copyStaticAssets()],
        resolve: {
            alias: [
                { find: /^vue$/, replacement: path.resolve(rootDir, 'node_modules/vue/dist/vue.esm.js') },
                { find: /^moment$/, replacement: path.resolve(rootDir, 'node_modules/moment/moment.js') },
                { find: '@', replacement: rootDir },
                { find: 'lib', replacement: path.resolve(rootDir, 'src/lib') },
                { find: 'common', replacement: path.resolve(rootDir, 'src/common') },
                { find: 'views', replacement: path.resolve(rootDir, 'src/views') },
                { find: 'assets', replacement: path.resolve(rootDir, 'assets') }
            ],
            extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json', '.vue', '.scss']
        },
        define: {
            'process.env': JSON.stringify(environment)
        },
        server: {
            host: '0.0.0.0',
            port: 8018,
            proxy: {
                '/admin': {
                    target: 'http://192.168.3.15:8083/admin-api',
                    changeOrigin: true,
                    configure: configureLocalApiProxy,
                    rewrite: (requestPath) => requestPath.replace(/^\/admin/, '')
                },
                '/test_admin': {
                    target: 'https://ctest-admin.narwaltech.com/api/narwal-mall-cadmin-applets',
                    changeOrigin: true,
                    rewrite: (requestPath) => requestPath.replace(/^\/test_admin/, '')
                },
                '/base': {
                    target: 'http://192.168.3.15:8083/admin-api',
                    changeOrigin: true,
                    configure: configureLocalApiProxy,
                    rewrite: (requestPath) => requestPath.replace(/^\/base/, '')
                },
                '/api': {
                    target: 'https://ctest-admin.narwaltech.com',
                    changeOrigin: true
                }
            }
        },
        css: {
            preprocessorOptions: {
                scss: {
                    silenceDeprecations: ['import', 'if-function', 'global-builtin', 'slash-div', 'color-functions']
                },
                less: {
                    javascriptEnabled: true,
                    modifyVars: antTheme
                }
            }
        },
        build: {
            outDir: distDir,
            emptyOutDir: true,
            assetsInlineLimit: 8000,
            commonjsOptions: {
                include: [/node_modules/, /src\/common\/plugin/],
                transformMixedEsModules: true
            },
            rollupOptions: {
                output: {
                    entryFileNames: 'js/[name].[hash].js',
                    chunkFileNames: 'js/[name].[hash].js',
                    assetFileNames: (assetInfo) => {
                        const name = assetInfo.names?.[0] || assetInfo.name || '';
                        if (/\.css$/i.test(name)) return 'css/[name].[hash][extname]';
                        if (/\.(png|jpe?g|gif|svg|webp|avif)$/i.test(name)) return 'img/[name].[hash][extname]';
                        if (/\.(eot|ttf|woff2?)$/i.test(name)) return 'font/[name].[hash][extname]';
                        return 'static/[name].[hash][extname]';
                    }
                }
            }
        }
    };
});
