/**
 * Simple Factory Pattern
 *
 * Please note: this is a convenience pattern, not an official GoF design pattern
 */

// product interface
interface Product {
  build(): Promise<void>;
  assemble(): Promise<void>;
}

// phone concrete product
class PhoneProduct implements Product {
  async build(): Promise<void> {
    console.log("Built phone");
  }
  async assemble(): Promise<void> {
    console.log("Assembled phone");
  }
}

// fan concrete product
class FanProduct implements Product {
  async build(): Promise<void> {
    console.log("Built fan");
  }
  async assemble(): Promise<void> {
    console.log("Assembled fan");
  }
}

// lamp concrete product
class LampProduct implements Product {
  async build(): Promise<void> {
    console.log("Built lamp");
  }
  async assemble(): Promise<void> {
    console.log("Assembled lamp");
  }
}

// simple factory
class ElectronicsFactory {
  private createProduct(type: string): Product {
    switch (type) {
      case "phone":
        return new PhoneProduct();
      case "fan":
        return new FanProduct();
      case "lamp":
        return new LampProduct();
      default:
        throw new Error(`Unknown product type: ${type}`);
    }
  }

  public async getProduct(type: string): Promise<Product> {
    const product = this.createProduct(type);
    await product.build();
    await product.assemble();
    return product;
  }
}

class Clerk {
  constructor(private electronicsFactory: ElectronicsFactory) {} // would use dependency injection here

  /** -- code smell version --
   *
   * Violations:
   *  - Single Responsibility Principle (clerk responsibility is to sell, not to create products)
   *  - Open/Closed Principle (clerk would need to be modified to sell new products)
   */
  // async sellToCustomer(type: string, customer: Customer): Promise<void> {
  //   let product: Product;
  //   if (type === "phone") {
  //     product = new PhoneProduct();
  //   } else if (type === "fan") {
  //     product = new FanProduct();
  //   } else if (type === "lamp") {
  //     product = new LampProduct();
  //   } else {
  //     throw new Error(`Unknown product type: ${type}`);
  //   }
  //   await product.build();
  //   await product.assemble();
  //   customer.add(product);
  // }

  /**
   * -- refactored version --
   */
  async sellToCustomer(type: string, customer: Customer): Promise<void> {
    // clerk uses the factory to get the product
    const product = await this.electronicsFactory.getProduct(type);

    // only real responsibility is to sell
    customer.add(product);
  }
}

class Customer {
  private products: Product[] = [];

  add(product: Product) {
    this.products.push(product);
    console.log(`Added to cart`);
  }
}

export async function main() {
  const electronicsFactory = new ElectronicsFactory();
  const clerk = new Clerk(electronicsFactory);

  const customer = new Customer();

  await clerk.sellToCustomer("phone", customer);
}

main().catch(console.error);
