import { Component } from '@angular/core';

@Component({
  selector: 'app-sounds',
  templateUrl: './sounds.page.html',
  styleUrls: ['./sounds.page.scss'],
  standalone: false,
})
export class SoundsPage {
  playSound(type: string) {
    const audio = new Audio(`assets/sounds/${type}.mp3`);
    audio.loop = true;
    audio.play().catch(err => console.error('Audio play failed', err));
  }
}


