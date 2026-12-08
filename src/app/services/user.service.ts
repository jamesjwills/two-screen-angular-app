import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
/**
 * Service responsible for managing user-related data and behavior.
 * State is held in signals so templates that read it re-render
 * automatically under zoneless change detection.
 */
export class UserService {
  private _isCorrect = signal(false);
  private _answer = signal(0);
  private _userAnswer = signal(NaN);

  /**
   * Whether the user's answer is correct.
   */
  readonly isCorrect = this._isCorrect.asReadonly();

  /**
   * The correct answer.
   */
  readonly answer = this._answer.asReadonly();

  /**
   * The user's answer.
   */
  readonly userAnswer = this._userAnswer.asReadonly();

  private _incorrectAnswers = signal(0);
  readonly incorrectAnswers = this._incorrectAnswers.asReadonly();

  /**
   * Sets the value of `isCorrect`.
   * @param value - The new value for `isCorrect`.
   */
  setIsCorrect(value: boolean) {
    this._isCorrect.set(value);
  }

  /**
   * Records a correct answer, which unlocks the reward screen.
   * @param answer - The number the user entered, which is also the right answer.
   */
  recordCorrectAnswer(answer: number) {
    this._isCorrect.set(true);
    this._answer.set(answer);
    this._userAnswer.set(answer);
  }

  /**
   * Gets the current value of `isCorrect`.
   * @returns The current value of `isCorrect`.
   */
  getIsCorrect(): boolean {
    return this._isCorrect();
  }

  /**
   * Adds one to `incorrectAnswers`.
   */
  recordIncorrectAnswer() {
    this._incorrectAnswers.update((count) => count + 1);
  }
}
