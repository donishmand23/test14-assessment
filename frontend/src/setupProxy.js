const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  const target = process.env.DOCKER_ENV === 'true' 
    ? 'http://backend:3001' 
    : 'http://localhost:3001';
  
  console.log('Proxy target:', target);
  
  app.use(
    '/api',
    createProxyMiddleware({
      target: target,
      changeOrigin: true,
      onError: (err, req, res) => {
        console.error('Proxy error:', err.message);
      }
    })
  );
};

