import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AllExceptionsFilter } from './utils/globalExceptionHandelar';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.set('trust proxy', 'loopback'); // Trust requests from the loopback address
  const config = new DocumentBuilder()
    .setTitle('Nest Js TODO Apis')
    .setDescription('REST Api of TODO App')
    .setVersion('1.0')
    .addBearerAuth(
    {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      name: 'Authorization',
      description: 'Enter JWT token',
      in: 'header',
    },
    'access-token',
  )
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory); // generate swagger documentation of REST API's
  app.useGlobalPipes( // To add global pipes in app
    new ValidationPipe({ // Validation pipes
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true, // default behaviour returns 400
    }),
  );
  app.useGlobalFilters(new AllExceptionsFilter); // Use global exception hanlder
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();


