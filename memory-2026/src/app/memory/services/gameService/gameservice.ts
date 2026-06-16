import { inject, Injectable } from '@angular/core';
import { Board } from '../../board/board';
import { ApiService } from '../apiService/api-service';
import { CardFactory } from '../cardFactory/card-factory';

@Injectable({
  providedIn: 'root',
})
export class Gameservice {
  cardFactory = inject(CardFactory)

  async buildGameFromConfig(config: GameConfig){
    let cardValues = await this.cardFactory.getCards(config.cardType, Math.floor((config.size*config.size)/2))
  }
}
export interface GameConfig {
  size         :   number
  openColor    :   string
  closedColor  :   string
  foundColor   :   string
  cardType     :   string
}
