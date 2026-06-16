import { Injectable, inject } from '@angular/core';
import { CardConfig } from '../../memory-card/memory-card';
import { ApiService } from '../apiService/api-service';

@Injectable({
  providedIn: 'root',
})
export class CardFactory {
  private apiClient = inject(ApiService);

  generateBoard(cardType: string, size: number): Array<CardConfig>{
    //generate cards according to cardType and size
    //use api-service to get values for the cards
    //return full list of card
    cardValues : Array<string> = this.apiClient.getImages(cardType, Math.floor((size*size)/2)).then
    //rows
    for(let i=0;i>size;i++){
      //collumns
      for(let i=0;i>size;i++){
        cards.push(new CardConfig)
    }
        cards.push
    }
    return cards
  }

  
}
