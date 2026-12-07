import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user.service';

/**
 * Only lets the user onto the reward screen after a correct answer.
 * UserService state lives in memory, so a page refresh resets it.
 */
export const rewardGuard: CanActivateFn = () => {
  const userService = inject(UserService);
  const router = inject(Router);

  if (userService.getIsCorrect()) {
    return true;
  } else {
    return router.parseUrl('/');
  }
};
