interface IConfig {
  port: number
  nodeEnv: string
  saltRounds: number
  jwtSecret: string
  jwtExpiry: string
  corsOrigin: string
}

const config: IConfig = {
  port: Number(process.env['PORT']) || 3000,
  nodeEnv: process.env['NODE_ENV'] || 'development',
  saltRounds: +(process.env['SALT_ROUNDS'] || 10),
  jwtSecret: process.env['JWT_SECRET'] || 'asdfkjhasgdjfhk23094u1',
  jwtExpiry: process.env['JWT_EXPIRY'] || '1Day',
  corsOrigin: process.env['CORS_ORIGIN'] || 'http://localhost:8081',
};

export default config;
