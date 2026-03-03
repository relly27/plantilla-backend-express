export const checkHealth = async () => {
  return {
    status: 'UP',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  };
};
