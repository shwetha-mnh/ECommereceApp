import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, AsyncPipe, NgIf } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule, AsyncPipe, NgIf],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  // inject() runs at field init time, so it's safe to use below
  private cart = inject(CartService);
  auth = inject(AuthService);

  cartCount$: Observable<number> = this.cart.items$.pipe(
    map(items => items.reduce((s, i) => s + i.quantity, 0))
  );

  logout() {
    this.auth.logout();
  }
}
