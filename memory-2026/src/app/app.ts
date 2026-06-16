import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MemoryCard } from './memory/memory-card/memory-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MemoryCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('memory-2026');
}
