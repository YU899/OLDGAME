import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    
    // 强制使用绝对路径以避免解析歧义
    const rootPath = path.resolve(__dirname, '.');
    const nodeModulesPath = path.resolve(__dirname, 'node_modules');

    return {
      root: rootPath,
      // 这里的 base 必须为 / 确保资源加载正确
      base: '/',
      server: {
        port: 3000,
        host: '0.0.0.0',
        fs: {
          // 允许访问 node_modules 和 game 目录
          allow: [
            path.resolve(__dirname, '.'),
            nodeModulesPath
          ]
        }
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          // 将 @ 指向 game 目录
          '@': rootPath,
          // 强制将核心依赖重定向到配置文件目录下的 node_modules
          'react': path.join(nodeModulesPath, 'react'),
          'react-dom': path.join(nodeModulesPath, 'react-dom'),
          'lucide-react': path.join(nodeModulesPath, 'lucide-react'),
          'recharts': path.join(nodeModulesPath, 'recharts'),
          'react/jsx-runtime': path.join(nodeModulesPath, 'react/jsx-runtime'),
          'react/jsx-dev-runtime': path.join(nodeModulesPath, 'react/jsx-dev-runtime'),
        }
      },
      // 显式指定优化依赖的路径
      optimizeDeps: {
        include: ['react', 'react-dom', 'lucide-react', 'recharts'],
      }
    };
});
