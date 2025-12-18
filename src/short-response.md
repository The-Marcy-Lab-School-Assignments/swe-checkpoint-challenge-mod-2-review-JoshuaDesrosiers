# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. A house has a room(s) so composition.
2. A bicycle is a Vehicle so inheritance.
3. A school has a teacher(s) so composition.
4. A penguin is a bird so inheritance.
5. An order has an OrderItem(s) so composition.
6. A checking account is a bank account so Inheritance.

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) Private properties prevent unexpected happenings when coding. Especially when working in a group where you may not fully know how a system works, private properties can act as developer guard rails that prevent things from mutating outside of where it's intended to. It's essentially a part of coding with purpose: building secure systems and minimizing user edge cases, and developer kinks.

b) Well think of it like a watch, the parts exposed (the watch face) are the parts we can use to identify it, whereas the gears stay hidden away inside to prevent ruining the intricate gears that make up its system. Similarly, it's effective to have our public properties be for things like identification or read operations whereas internal or properties that we write to in our system stay inside to protect it and keep it going.

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: 'withdrawal', amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000;  // Uh oh! Anyone can modify the balance directly
account.transactions = [];   // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:
   - Private properties where appropriate
   - Getter methods to access private data
   - Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) `Balance` and `transactions` are written to in our system and are major players in the game, that being said those properties should be private. Whereas ownerName is read only, and just for identification so we can leave it out.

b) 
```js
class BankAccount {
  #balance;
  #transactions;
  
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }

  deposit(amount) {
    this.#balance += amount;
    this.#transactions.push({ type: 'deposit', amount });
    console.log(`you gave us ${amount} dollars`)
  }

  withdraw(amount) {
    if(amount<=this.#balance){
    this.#balance -= amount;
    this.#transactions.push({ type: 'withdrawal', amount });
      console.log(`you stole ${amount} from your account.`)
    }
    else{
      console.log('we are pleased to inform you that you are broke.')
    }
  }
}
```

c) Your response...

If the bank wants users to be able to withdraw without having enough money there is no logical error, however if they don't, they are missing some way to guard against this, like a simple condition checking if amount is less or equal to the balance before withdrawing.