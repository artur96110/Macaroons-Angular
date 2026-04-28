import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'textCut'
})
export class TextCutPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return '';

    if (value.length <= 95) {
      return value;
    }

    return value.slice(0, 95) + '...';
  }
}
