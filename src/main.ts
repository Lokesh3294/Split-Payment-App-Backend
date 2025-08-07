import * as os from 'os';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { getConnectionToken } from '@nestjs/mongoose';
import { removeBadEmail, removeBadExpenses } from './utils/badIndexes.filter';
import { Connection } from 'mongoose';
import { METHODS } from 'http';

function getLocalExternalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

const localIP = getLocalExternalIP();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true
  }))
  app.enableCors({
    origin: '*',
    METHODS: 'GET,POST,PUT,PATCH,DELETE',
    credentials: true
  });
  const connection = app.get<Connection>(getConnectionToken()); // Default connection
  await removeBadExpenses(connection)
  await removeBadEmail(connection)

  await app.listen(process.env.PORT ?? 3030, '0.0.0.0');
  console.log(`Server running on http://${getLocalExternalIP()}:${process.env.PORT ?? 3030}`);

}

bootstrap();
