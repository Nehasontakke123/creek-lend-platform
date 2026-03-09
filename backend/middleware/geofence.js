import geoip from 'geoip-lite';

export const geofenceMiddleware = (req, res, next) => {
  // Use x-forwarded-for if behind a proxy
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  // Localhost IPs (for development testing)
  if (['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(ip)) {
    return next();
  }

  const geo = geoip.lookup(ip);

  // Allowed countries: US, CA, IN
  const allowedCountries = ['US', 'CA', 'IN'];

  if (!geo || !allowedCountries.includes(geo.country)) {
    return res.status(403).json({ error: 'Service not available in your region.' });
  }

  next();
};
