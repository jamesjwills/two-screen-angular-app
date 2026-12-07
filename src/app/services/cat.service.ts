import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

/** Shape of the response from our server's /api/cat route. */
interface CatResponse {
  url: string;
}

@Injectable({
  providedIn: 'root',
})
/**
 * Data-access service for cat images.
 * Talks to our own server's /api/cat route, which holds the API key.
 */
export class CatService {
  private readonly httpClient = inject(HttpClient);

  /**
   * Fetches a random cat image.
   * @returns An Observable that emits the image URL.
   */
  getRandomCat(): Observable<string> {
    return this.httpClient
      .get<CatResponse>('/api/cat')
      .pipe(map((response) => response.url));
  }
}
