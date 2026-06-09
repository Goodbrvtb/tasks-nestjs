import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Length,
} from 'class-validator';
import { StartsWith } from '../decorators/starts-with.decorator';

export enum TaskTag {
  WORK = 'work',
  STUDY = 'study',
  HOME = 'home',
}

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @StartsWith('Task:', { message: 'Не валидное название' })
  @Length(2, 40)
  title: string = '';
  @IsString({ message: 'Описание должно быть строкой' })
  @IsOptional()
  description: string = '';

  @IsInt({ message: 'Приоритет должен быть целым числом' })
  @IsOptional()
  @IsPositive({ message: 'Приоритет должен быть положительным числом' })
  priority: number = 1;

  @IsOptional()
  @IsEnum(TaskTag, { each: true, message: 'Недопустимое значение тега' })
  @IsArray({ message: 'Теги должны быть массивом' })
  tags: TaskTag[] = [];

  // @IsString({ message: 'Пароль должен быть строкой' })
  // @MinLength(6, { message: 'Пароль должен быть не менее 6 символов' })
  // @Matches(/^(?=.*\d)(?=.*[A-Z])[A-Za-z\d]{6,}$/, {
  //   message: 'Пароль должен содержать хотя бы один символ верхнего регистра',
  // })
  // password: string = '';

  // @IsUrl({ protocols: ['https'] }, { message: 'Некорректный формат url' })
  // websiteUrl: string = '';

  // @IsUUID('4', { message: 'Некорректный формат UUID' })
  // userId: string = '';
}
