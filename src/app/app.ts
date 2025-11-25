import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { A } from './a/a';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,A],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
 
  protected readonly title = 'traffic-signal-app';

  onLightChanged(light: string) {
    console.log("Parent received:", light);
  }

}
