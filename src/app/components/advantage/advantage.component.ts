import { Component, Input } from '@angular/core';

export interface AdvantageType {
  title: string;
  description: string;
}

@Component({
  selector: 'app-advantage',
  templateUrl: './advantage.component.html',
  styleUrls: ['./advantage.component.css']
})
export class AdvantageComponent {
  @Input() advantage!: AdvantageType;
  @Input() index!: number;
}
