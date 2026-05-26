import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import helmet from 'helmet';
import bodyParser from 'body-parser';
import compression from 'compression';
import { VersioningType } from '@nestjs/common';
import { ZodValidationPipe } from 'nestjs-zod';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { OauthScopeModule } from './modules/oauth-scope/oauth-scope.module';
import { AppConfigService } from '@app/config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const config = app.get(AppConfigService);

  app.useGlobalPipes(new ZodValidationPipe());
  app.enableVersioning({
    type: VersioningType.URI,
  });

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", 'https:'],
          styleSrc: ["'self'", 'https:', "'unsafe-inline'"],
          imgSrc: ["'self'", 'data:', 'https:'],
          connectSrc: ["'self'", 'https:'],
          fontSrc: ["'self'", 'https:', 'data:'],
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],
          baseSrc: ["'self'"],
          formAction: ["'self'"],
        },
      },
      hsts: { maxAge: 63072000, includeSubDomains: true, preload: true },
      frameguard: { action: 'deny' },
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
      crossOriginEmbedderPolicy: true,
      crossOriginOpenerPolicy: { policy: 'same-origin' },
      crossOriginResourcePolicy: { policy: 'same-origin' },
      dnsPrefetchControl: { allow: false },
      ieNoOpen: true,
      noSniff: true,
      permittedCrossDomainPolicies: { permittedPolicies: 'none' },
      hidePoweredBy: true,
      xssFilter: true,
    }),
  );

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || config.app.corsOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`Origin '${origin}' not allowed by CORS`));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
    exposedHeaders: [
      'Content-Length',
      'Date',
      'X-Request-ID',
      'X-Response-Time',
    ],
    optionsSuccessStatus: 204,
    maxAge: 86400,
  });

  app.use(bodyParser.json({ limit: '10mb' }));
  app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

  app.use(compression());

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Tally Api')
    .setDescription('API for Tally')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const documentFactory = () =>
    SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('docs', app, documentFactory);

  const adminSwaggerConfig = new DocumentBuilder()
    .setTitle('Tally Internal Api')
    .setDescription('API for Tally internal')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const adminDocumentFactory = () =>
    SwaggerModule.createDocument(app, adminSwaggerConfig, {
      include: [OauthScopeModule],
    });

  SwaggerModule.setup('docs/admin', app, adminDocumentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
