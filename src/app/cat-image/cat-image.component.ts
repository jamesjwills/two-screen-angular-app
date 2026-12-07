import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { UserService } from '../services/user.service';
import { Subscription } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { NgIf, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-cat-image',
  standalone: true,
  imports: [RouterModule, NgIf],
  templateUrl: './cat-image.component.html',
  styleUrl: './cat-image.component.css',
})
/**
 * Represents the CatImageComponent class.
 * This component is responsible for displaying a cat image and managing user interactions.
 */
export class CatImageComponent implements OnInit, OnDestroy {
  title: string = `Here's a cat!`;
  isCorrect: boolean = false;
  answer: number = 0;
  userAnswer: number = NaN;
  private subscription: Subscription = new Subscription();

  image_url: string = '';

  /**
   * Fetches a cat image via our own server's /api/cat route,
   * which holds the API key. Updates `image_url` with the result.
   */
  fetchCatImage() {
    this.httpClient
      .get<{ url: string }>('/api/cat')
      .subscribe((response) => {
        this.image_url = response.url;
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
  ) {}

  /**
   * Lifecycle hook that is called after the component is initialized.
   * Subscribes to user service observables and fetches a cat image.
   */
  ngOnInit(): void {
    // Subscribe to the isCorrect$ observable to get the latest value of isCorrect
    this.subscription.add(
      this.userService.isCorrect$.subscribe((value) => {
        this.isCorrect = value;
      })
    );

    // Subscribe to the answer$ observable to get the latest value of answer
    this.subscription.add(
      this.userService.answer$.subscribe((value) => {
        this.answer = value;
      })
    );

    // Subscribe to the userAnswer$ observable to get the latest value of userAnswer
    this.subscription.add(
      this.userService.userAnswer$.subscribe((value) => {
        this.userAnswer = value;
      })
    );

    // Browser only: during SSR/prerender there is no /api/cat to call.
    if (isPlatformBrowser(this.platformId)) {
      this.fetchCatImage();
    }
  }

  /**
   * Lifecycle hook that is called when the component is about to be destroyed.
   * Unsubscribes from observables to prevent memory leaks.
   */
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
