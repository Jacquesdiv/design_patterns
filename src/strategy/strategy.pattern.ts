/**
 * Strategy Pattern
 *
 * The Strategy Pattern is a behavioral design pattern that allows you to define a family of algorithms, encapsulate each one, and make them interchangeable.
 * It lets the algorithm vary independently from clients that use it.
 *
 * Example:
 * - Payment strategies (card, bank transfer, etc.)
 * - Sorting algorithms (bubble sort, quick sort, etc.)
 * - Logging strategies (console, file, etc.)
 */

/**
 * Payment Strategy
 *
 * This interface is used to define the contract for payment strategies.
 */
interface PaymentStrategy {
  pay(amountCents: number): Promise<void>;
}

/**
 * Card Strategy
 *
 * This strategy is used to pay with a card.
 * It requires a token to be passed in the constructor.
 */
class CardStrategy implements PaymentStrategy {
  constructor(private token: string) {}

  async pay(amountCents: number) {
    console.log(`Card charged ${amountCents} using token ${this.token}`);
  }
}

/**
 * Bank Transfer Strategy
 *
 * This strategy is used to pay with a bank transfer.
 * It requires an IBAN to be passed in the constructor.
 */

class BankTransferStrategy implements PaymentStrategy {
  constructor(private iban: string) {}

  async pay(amountCents: number) {
    console.log(`Initiated bank transfer of ${amountCents} to ${this.iban}`);
  }
}

/**
 * Checkout
 *
 * This class is used to checkout a product.
 * It requires a strategy to be passed in the constructor.
 */
class Checkout {
  constructor(private strategy: PaymentStrategy) {}

  setStrategy(strategy: PaymentStrategy) {
    this.strategy = strategy;
  }

  async pay(amountCents: number) {
    await this.strategy.pay(amountCents);
  }
}

async function runStrategyPattern() {
  // Use card strategy
  const checkout = new Checkout(new CardStrategy('tok_123'));
  await checkout.pay(4999);
  // Use bank transfer strategy
  checkout.setStrategy(new BankTransferStrategy('DE89 3704 0044 0532 0130 00'));
  await checkout.pay(1299);
}

runStrategyPattern();
