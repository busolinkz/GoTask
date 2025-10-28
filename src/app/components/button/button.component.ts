import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.component.html',
  styles: ``,
})
export class ButtonComponent {
  hasIcon = input<boolean>();
  buttonText = input.required<string>();

  buttonClicked = output<void>();

  onClick() {
    this.buttonClicked.emit();
  }
}
