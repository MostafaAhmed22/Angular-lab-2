import { NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [NgSwitch, NgSwitchCase, NgSwitchDefault],
  templateUrl: './notification.html',
  styleUrls: ['./notification.css'],
})
export class Notification {
  selectedButton: string = '';

  showMessage(value: string) {
    this.selectedButton = value;
  }
}
