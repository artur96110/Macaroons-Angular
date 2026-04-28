import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { AdvantageComponent } from './components/advantage/advantage.component';
import { ProductComponent } from './components/product/product.component';
import { ButtonEffectDirective } from './directives/button-effect.directive';
import { TextCutPipe } from './pipes/text-cut.pipe';
import { PhoneFormatPipe } from './pipes/phone-format.pipe';
import { LOCALE_ID } from '@angular/core';
import localeRu from '@angular/common/locales/ru';
import { registerLocaleData } from '@angular/common';

registerLocaleData(localeRu);

@NgModule({
  declarations: [
    AppComponent,
    AdvantageComponent,
    ProductComponent,
    ButtonEffectDirective,
    TextCutPipe,
    PhoneFormatPipe
  ],
  imports: [
    BrowserModule
  ],
  providers: [
    { provide: LOCALE_ID, useValue: 'ru' }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
