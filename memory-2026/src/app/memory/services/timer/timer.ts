import { Injectable, signal } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Timer {

  seconds = signal(0);
  private subscription: Subscription | null = null

  startTimer(){
    if (this.isRunning) return
    this.subscription = interval(1000).subscribe(() => {
      this.seconds.update((value) => value+1);
    });
  }
  resetTimer(){
    this.stopTimer()
    this.seconds.set(0)
  }
  stopTimer(){
    this.subscription = null
  }
  get isRunning(){
    return this.subscription !== null
  }
}
