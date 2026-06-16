import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient) {}
  private cards: string[] = []

  async getImages(imageType : string, amount: number) {
    imageType = imageType.toLowerCase()
    switch (imageType) {
      case "dogs"  : await this.getDogImageList(amount)
      .then(values => this.cards = values.map(value => value.message))
        return this.cards;
      case "cats"  : await this.getCatImageList(amount)
      .then(values => this.cards = values.map(value => value.url))
      return this.cards
      case "random": return this.getRandomImageList(amount);
      default : return [];
    }
  }


  private getCatImageList(count: number): Promise<CatResponse[]> {
    const list = Array.from({ length: count }, () => this.getCatImage() )
    return Promise.all(list)
  
  }

  private getDogImageList(count: number): Promise<DogResponse[]> {
    const list = Array.from({ length: count }, () => this.getDogImage())
    return Promise.all(list)
  }

  //we just take a random number from 0-1050 and the link we return will always return the same image

  private getRandomImageList(count: number): string[]{
    return Array.from({ length: count }, () => `https://picsum.photos/id/${Math.floor(Math.random() * 1050)}/200/300`)
  }

  private getCatImage(): Promise<CatResponse> {
    return firstValueFrom(this.http.get<CatResponse>("https://cataas.com/cat?json=true"))
  }

  private getDogImage(): Promise<DogResponse> {
    return firstValueFrom(this.http.get<DogResponse>("https://dog.ceo/api/breeds/image/random"))
  }

}
interface CatResponse {
  id: string;
  tags: string[];
  created_at: string;
  url: string;
  mimetype: string;
}
interface DogResponse {
  message: string;
  status: string;
}