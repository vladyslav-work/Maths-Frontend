const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.use('/api', createProxyMiddleware({
  target: 'https://api.postcodes.io',
  changeOrigin: true,
  pathRewrite: {
    '^/api': '', // rewrite path
  },
}));

const port = 5000;
app.listen(port, () => console.log(`Proxy server running on port ${port}`));