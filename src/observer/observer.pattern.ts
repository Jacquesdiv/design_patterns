import crypto from 'crypto';

/**
 * Subject
 *
 * This class is used to create a subject that can be used to emit events to listeners.
 */
type Listener<T> = (event: T) => void;

class Subject<T> {
  private listeners = new Set<Listener<T>>();

  subscribe(listener: Listener<T>): () => void {
    this.listeners.add(listener);
    // return an unsubscribe for safety
    return () => this.listeners.delete(listener);
  }

  next(event: T): void {
    // copy to avoid mutation during emit
    for (const listener of Array.from(this.listeners)) listener(event);
  }

  get subscriberCount() {
    return this.listeners.size;
  }
}

/**
 * Events
 *
 * This interface is used to define the events that can be emitted by the subject.
 */
interface OrderCreated { id: string; totalCents: number; userId: string; }
const orderCreated$ = new Subject<OrderCreated>();


/*
* Producer
*
* This function is used to produce a domain event.
*/
async function createOrder(userId: string, totalCents: number) {
  const id = crypto.randomUUID();
  
  // ... write to DB, etc.

  orderCreated$.next({ id, totalCents, userId });
  return id;
}


/**
 * Consumers
 *
 * This function is used to consume a domain event by subscribing to the subject.
 */

const stopAnalytics = orderCreated$.subscribe((e) => {
  console.log(`[Analytics] order=${e.id} total=${e.totalCents}`);
});

const stopEmail = orderCreated$.subscribe((e) => {
  console.log(`[Email] sending receipt to user=${e.userId} for order=${e.id}`);
});

// Clean up later:
// stopAnalytics(); stopEmail();


(async () => {
  await createOrder('user_123', 50000);
})();
