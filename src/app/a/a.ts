import { Component,Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-a',
  imports: [],
  templateUrl: './a.html',
  styleUrl: './a.scss',
})
export class A {
   currentLight: 'red' | 'yellow' | 'green' = 'red';
  intervalId: any;
  autoMode = false;

  @Output() lightChanged = new EventEmitter<string>();

  changeLight() {
    if (this.currentLight === 'red') {
      this.currentLight = 'yellow';
    } else if (this.currentLight === 'yellow') {
      this.currentLight = 'green';
    } else {
      this.currentLight = 'red';
    }

    // this.lightChanged.emit(this.currentLight);
  }

  startAuto() {
    if (this.autoMode) return;

    this.autoMode = true;
     this.intervalId = setInterval(() => {
      this.changeLight();
    }, 2000); 
  }

  stopAuto() {
    this.autoMode = false;
    clearInterval(this.intervalId);
  }




}
