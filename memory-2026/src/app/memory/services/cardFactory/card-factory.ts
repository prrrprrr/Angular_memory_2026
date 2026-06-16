import { Injectable, inject } from '@angular/core';
import { CardConfig } from '../../memory-card/memory-card';
import { ApiService } from '../apiService/api-service';

@Injectable({
  providedIn: 'root',
})
export class CardFactory {
  private apiClient = inject(ApiService);

  getCards(cardType: string, amount: number): Promise<string[]> {
    //get certain amounts of cardValues according to cardType
    let cardValues = this.apiClient.getImages(cardType, amount)
    //the apiService works asynchronically so 
    return cardValues
  }
}
