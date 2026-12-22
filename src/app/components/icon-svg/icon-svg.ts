import { Component, input } from '@angular/core';

export type IconName = 'applications' | 'board' | 'more-vertical';

@Component({
  imports: [],
  selector: 'app-icon-svg',
  styleUrl: './icon-svg.css',
  templateUrl: './icon-svg.html',
})
export class IconSvg {
  readonly name = input.required<IconName>();
  readonly size = input(20);
}
