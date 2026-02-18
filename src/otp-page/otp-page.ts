import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-otp-page',
  imports: [],
  templateUrl: './otp-page.html',
  styleUrl: './otp-page.css',
})
export class OtpPage {
  @Input() username: string = '';

  @Output() getOtp = new EventEmitter<string>();

  resetForm() {
    this.getOtp.emit("<>");
  }
}
