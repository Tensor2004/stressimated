import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-tools',
  templateUrl: './tools.page.html',
  styleUrls: ['./tools.page.scss'],
  standalone: false,
})
export class ToolsPage {
  tool = '';
  rotation = 0;
  bubbles: boolean[][] = [];

  constructor(private route: ActivatedRoute) {
    this.route.queryParams.subscribe(params => {
      this.tool = params['tool'] || 'spinner';
      if (this.tool === 'bubble') this.initBubbles();
    });
  }

  // Spinner
  spin(event: any) {
    const velocity = event.deltaX + event.deltaY;
    this.rotation += velocity * 2;
    const spinner = document.querySelector('.spinner') as HTMLElement;
    spinner.style.transform = `rotate(${this.rotation}deg)`;
  }

  // Bubble
  initBubbles() {
    this.bubbles = Array(5).fill(0).map(() => Array(5).fill(true));
  }
  popBubble(i: number, j: number) {
    this.bubbles[i][j] = false;
    const audio = new Audio('assets/sounds/pop.mp3');
    audio.play();
    navigator.vibrate(40);
  }

  // Stress Ball
  squeeze() {
    const ball = document.querySelector('.stress-ball') as HTMLElement;
    ball.style.transform = 'scale(0.8)';
    navigator.vibrate(80);
  }
  release() {
    const ball = document.querySelector('.stress-ball') as HTMLElement;
    ball.style.transform = 'scale(1)';
  }

  // Fidget Cube
  clickCube() {
    new Audio('assets/sounds/click.mp3').play();
    navigator.vibrate(60);
  }
  toggleCube(ev: any) {
    navigator.vibrate(60);
  }
}

