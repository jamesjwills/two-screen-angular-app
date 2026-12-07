import { Component, Inject, OnInit, PLATFORM_ID, signal, ChangeDetectionStrategy } from '@angular/core';
import { UserService } from '../services/user.service';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
    selector: 'app-cat-image',
    imports: [RouterModule],
    templateUrl: './cat-image.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './cat-image.component.css'
})
/**
 * Represents the CatImageComponent class.
 * This component is responsible for displaying a cat image and managing user interactions.
 */
export class CatImageComponent implements OnInit {
  title: string = `Here's a cat!`;

  /** Read-only signals from UserService: no subscriptions to manage. */
  readonly isCorrect;
  readonly answer;
  readonly userAnswer;

  readonly image_url = signal('');

  /**
   * Fetches a cat image via our own server's /api/cat route,
   * which holds the API key. Updates `image_url` with the result.
   */
  fetchCatImage() {
    this.httpClient.get<{ url: string }>('/api/cat').subscribe({
      next: (data) => {
        this.image_url.set(data.url);
      },
      error: (err) => {
        console.error('Error fetching cat image:', err);
        this.image_url.set('');
      }
    });    
  }

  /**
   * Creates an instance of CatImageComponent.
   * @param userService - The user service for managing user data.
   * @param httpClient - The HTTP client for making API requests.
   */
  constructor(
    private userService: UserService,
    private httpClient: HttpClient,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    this.isCorrect = this.userService.isCorrect;
    this.answer = this.userService.answer;
    this.userAnswer = this.userService.userAnswer;
  }

  /**
   * Lifecycle hook that is called after the component is initialized.
   * Fetches a cat image in the browser.
   */
  ngOnInit(): void {
    // Browser only: during SSR/prerender there is no /api/cat to call.
    if (isPlatformBrowser(this.platformId)) {
      this.fetchCatImage();
    }
  }
}
