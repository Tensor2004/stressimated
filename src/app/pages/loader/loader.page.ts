import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.page.html',
  styleUrls: ['./loader.page.scss'],
  standalone: false,
})
export class LoaderPage implements OnInit {
  [x: string]: any;

   constructor(private router: Router) {}

  ngOnInit() {
    setTimeout(() => {
      
      this.router.navigateByUrl('tabs', { replaceUrl: true });
    }, 3000); // 3 seconds splash
  }

}
