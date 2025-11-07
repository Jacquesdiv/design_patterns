/**
 * Strategy Pattern Example
 */

/**
 * Payment Strategy
 *
 * This interface is used as the strategy interface. It defines the contract for payment strategies.
 */
interface PaymentStrategy {
  pay(amountCents: number): Promise<void>;
}

/**
 * Card Strategy
 *
 * This a concrete implementation of the PaymentStrategy interface. It is used to pay with a card.
 */
class CardStrategy implements PaymentStrategy {
  async pay(amountCents: number) {
    console.log(`Card charged ${amountCents}`);
  }
}

/**
 * Bank Transfer Strategy
 *
 * This a concrete implementation of the PaymentStrategy interface. It is used to pay with a bank transfer.
 */
class BankTransferStrategy implements PaymentStrategy {
  async pay(amountCents: number) {
    console.log(`Initiated bank transfer of ${amountCents}`);
  }
}

enum PaymentMethod {
  CARD = 'card',
  BANK_TRANSFER = 'bank_transfer',
}

interface PaymentInput {
  amountCents: number;
  paymentMethod: PaymentMethod;
}

/**
 * Checkout
 *
 * This class is used as the context for the strategy pattern.
 */
class Checkout {
  private getPaymentStrategy(input: PaymentInput): PaymentStrategy {
    switch (input.paymentMethod) {
      case PaymentMethod.CARD:
        return new CardStrategy();
      case PaymentMethod.BANK_TRANSFER:
        return new BankTransferStrategy();
      default:
        throw new Error('Invalid payment method');
    }
  }

  async pay(input: PaymentInput) {
    await this.getPaymentStrategy(input).pay(input.amountCents);
  }
}

async function runStrategyPattern() {
  const checkout = new Checkout();

  // Use card strategy
  await checkout.pay({ amountCents: 4999, paymentMethod: PaymentMethod.CARD });
  // Use bank transfer strategy
  await checkout.pay({
    amountCents: 1299,
    paymentMethod: PaymentMethod.BANK_TRANSFER,
  });
}

runStrategyPattern();
