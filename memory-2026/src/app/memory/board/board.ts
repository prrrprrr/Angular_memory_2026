import { Component, input, computed } from '@angular/core';
import { MemoryCard, CardConfig } from '../memory-card/memory-card';

@Component({
  selector: 'app-board',
  imports: [MemoryCard],
  templateUrl: './board.html',
  styleUrl: './board.css',
})
export class Board {

  isImage          = input<boolean>(false)
  openColor        = input<string>("lightpink")
  closedColor      = input<string>("lightgreen")
  foundColor       = input<string>("lightblue")
  gridSize         = input<number>(6)
  cards            = input<string[]>([])

  boardStyle = computed(() => ({
    'grid-template-columns': `repeat(${this.gridSize()}, 1fr)`
}));
}
