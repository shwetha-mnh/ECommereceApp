import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];

  constructor(private cart: CartService) {}

  ngOnInit(): void {
    this.cart.items$.subscribe(items => this.items = items);
  }

  updateQuantity(item: CartItem, qty: number) {
    if (qty <= 0) this.remove(item);
    else this.cart.updateQuantity(item.product.id, qty);
  }

  remove(item: CartItem) {
    this.cart.remove(item.product.id);
  }

  get total() {
    return this.items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  }

  checkout() {
    window.alert('Checkout flow not implemented in this demo');
  }
}
