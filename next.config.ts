import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "10.0.0.37", 
    "localhost:3000",
    "*.loca.lt" // Разрешаем доступ для твоего localtunnel
  ],
};

export default nextConfig;
