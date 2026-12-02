import { computed, Service, signal } from '@angular/core';
import { CartLine } from '../../models/cart-line.model';
import { Product } from '../../models/product.model';

@Service()
export class Cart {
    private readonly _lines = signal<CartLine[]>([]);

    readonly lines = this._lines.asReadonly();

    //Productos distintos en la cesta
    readonly linesCount = computed(() => this._lines().length);

    //Unidades en total
    readonly unitsCount = computed(() => 
        this._lines().reduce((total, line) => total + line.quantity, 0)
    )

    readonly totalPrice = computed(() => 
        this._lines().reduce((total, line) => total + line.product.price * line.quantity, 0)
    )

        add(product: Product) {
        this._lines.update(lines => {
        const exists = lines.some(line => line.product.id === product.id);

        if (!exists) {
            return [...lines, { product, quantity: 1 }];
        }

        return lines.map(line =>
            line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line,
        );
        });
    }

    remove(productId: number) {
        this._lines.update(lines => lines.filter(line => line.product.id !== productId));
    }
}
