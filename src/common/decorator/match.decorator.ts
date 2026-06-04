import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";





@ValidatorConstraint({ name: 'MatchBetweenFileds', async: false })
export class MatchBetweenFileds<T=any> implements ValidatorConstraintInterface {
  validate(value: T, args: ValidationArguments) {
     console.log(args)
    return value === args.object[args.constraints[0]];
  }


  defaultMessage(args?: ValidationArguments): string {
    return `Fail To Match Between ${args?.property} and ${args?.constraints[0]}  😒`;
  }


}



export function IsMatch<T=any>(constraints:string[]=[],validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints,
      validator: MatchBetweenFileds<T>,
    });
  };
}