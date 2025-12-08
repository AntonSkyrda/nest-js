import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'user',
      password: 'user',
      database: 'my-nestjs-test',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
  ],
})
export class TypeormModule {}

// {
//     "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIsInVzZXJuYW1lIjoiYWRtaW4iLCJqdGkiOiJweDd0dWoiLCJpYXQiOjE3NjUxNTY3NzUsImV4cCI6MTc2NTE1Njc3NX0.Tb1mYHgZHmYTfH9lDb0rV4AwUXXaoo7SKW-seZRAOcE",
//     "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIsInVzZXJuYW1lIjoiYWRtaW4iLCJqdGkiOiJweDd0dWoiLCJpYXQiOjE3NjUxNTY3NzUsImV4cCI6MTc2NTE1Njc3NX0.Tb1mYHgZHmYTfH9lDb0rV4AwUXXaoo7SKW-seZRAOcE"
// }
