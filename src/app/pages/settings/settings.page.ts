import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: false,
})
export class SettingsPage {
  darkMode = false;
  vibration = true;

  constructor() {}

  toggleDarkMode() {
    document.body.classList.toggle('dark-theme', this.darkMode);
  }
}
