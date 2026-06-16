import { inject, Injectable } from '@angular/core';
import { Board } from '../../board/board';
import { ApiService } from '../apiService/api-service';
import { CardFactory } from '../cardFactory/card-factory';

@Injectable({
  providedIn: 'root',
})
export class Gameservice {
  cardFactory = inject(CardFactory)

  buildGameFromConfig(config: GameConfig){
    cardValues = this.cardFactory.generateBoard(config.cardType, config.size)
    gameBoard = new Board()
  }
}
export interface GameConfig {
  size         :   number
  openColor    :   string
  closedColor  :   string
  foundColor   :   string
  cardType     :   string
}
