/**  Module 1 */
{
  const productName = "Droid";
  const pricePerItem = 2000;
}

{
  let productName = "Droid";
  let pricePerItem = 2000;

  pricePerItem = 3500;
  productName = "Repair droid";

  // console.log(productName, ",\n", pricePerItem);
}

{
  const topSpeed = 160;
  const distance = 617.54;
  const login = "mango935";
  const isOnline = true;
  const isAdmin = false;
}

{
  const pricePerItem = 3500;
  const orderedQuantity = 4;

  // Change code below this line
  const totalPrice = pricePerItem * orderedQuantity;
}

{
  const guestName = "Mango";
  const roomNumber = 207;
  const greeting = `Добро пожаловать ${guestName}, вы поселены в номер ${roomNumber}`;

  // console.log(greeting);

  const productName = "Droid";
  const pricePerItem = 3500;

  const message = `You picked ${productName}, price per item is ${pricePerItem} credits`;
  // console.log(message);
}

{
  const pricePerDroid = 800;
  const orderedQuantity = 6;
  const deliveryFee = 50;
  const totalPrice = deliveryFee + pricePerDroid * orderedQuantity;

  const message = `You ordered droids worth ${totalPrice} credits. Delivery (${deliveryFee} credits) is included in total price.`;

  // console.log(message);
}

{
  /** 7: function */
  // 1. Объявление функции multiply
  function multiply() {
    // Тело функции
    console.log("multiply function invocation");
  }
  // 2. Вызовы функции multiply
  // multiply();

  function sayHi() {
    console.log("Hello, this is my function!");
  }
  // sayHi();
}

{
  function add(a, b, c) {
    console.log(`Addition result equals ${a + b + c}`);
  }

  // add(5, 10, 15);
}

{
  function add(a, b, c) {
    return a + b + c;
  }

  // console.log(add(15, 27, 10));
  // console.log(add(10, 20, 30));
  // console.log(add(5, 10, 15));
}

{
  function makeMessage(name, price) {
    const message = `You picked ${name}, price per item is ${price} credits`;
  }
}

{
  function calculateTotalPrice(orderedQuantity, pricePerItem) {
    const totalPrice = orderedQuantity * pricePerItem;

    return totalPrice;
  }
}

{
  function makeOrderMessage(orderedQuantity, pricePerDroid, deliveryFee) {
    const message = `You ordered droids worth ${orderedQuantity * pricePerDroid + deliveryFee} credits. Delivery 
    (${deliveryFee} credits) is included in total price.`;
    return message;
  }
  // console.log(makeOrderMessage(2, 100, 50));
}

{
  function isAdult(age) {
    // const passed = !age < 18;
    const passed = age >= 18;

    return passed;
  }
}

{
  function isValidPassword(password) {
    const SAVED_PASSWORD = "jqueryismyjam";
    const isMatch = password === SAVED_PASSWORD;

    return isMatch;
  }
}

{
  function checkAge(age) {
    let message;

    if (age >= 18) {
      message = "You are an adult";
    } else {
      message = "You are a minor";
    }

    return message;
  }
}

{
  function checkStorage(available, ordered) {
    let message;
    if (ordered > available) {
      message = "Not enough goods in stock!";
    } else {
      message = "Order is processed, our manager will contact you.";
    }
    return message;
  }
}

{
  let a = 5;
  let b = 10;
  let c = 15;
  let d = 20;

  a += 2;
  b -= 4;
  c *= 3;
  d /= 10;
}

{
  function makeTransaction(pricePerDroid, orderedQuantity, customerCredits) {
    let message;
    const totalPrice = pricePerDroid * orderedQuantity;
    if (totalPrice > customerCredits) {
      message = "Insufficient funds!";
    } else {
      message = `You ordered ${orderedQuantity} droids, you have ${customerCredits - totalPrice} credits left`;
    }
    return message;
  }
}

{
  function checkPassword(password) {
    const ADMIN_PASSWORD = "jqueryismyjam";
    let message;

    if (password === null) {
      message = "Canceled by user!";
    } else if (password === ADMIN_PASSWORD) {
      message = "Welcome!";
    } else {
      message = "Access denied, wrong password!";
    }

    return message;
  }
}

{
  function checkStorage(available, ordered) {
    let message;
    if (ordered === 0) {
      message = "There are no products in the order!";
    } else if (ordered > available) {
      message = "Your order is too large, there are not enough items in stock!";
    } else {
      message = "The order is accepted, our manager will contact you";
    }

    return message;
  }

  // console.log(checkStorage(1, 0));
}

{
  function isNumberInRange(start, end, number) {
    const isInRange = number >= start && number <= end;

    return isInRange;
  }
}

{
  function checkIfCanAccessContent(subType) {
    const canAccessContent = subType === "vip" || subType === "pro";

    return canAccessContent;
  }
}

{
  function isNumberNotInRange(start, end, number) {
    const isInRange = number >= start && number <= end;
    const isNotInRange = !isInRange;

    return isNotInRange;
  }
}

{
  // function getDiscount(totalSpent) {
  //   const BASE_DISCOUNT = 0;
  //   const BRONZE_DISCOUNT = 0.02;
  //   const SILVER_DISCOUNT = 0.05;
  //   const GOLD_DISCOUNT = 0.1;
  //   let discount;
  //   if (totalSpent >= 50000) {
  //     discount = GOLD_DISCOUNT;
  //   } else if (totalSpent >= 20000 && totalSpent < 50000) {
  //     discount = SILVER_DISCOUNT;
  //   } else if (totalSpent >= 5000 && totalSpent < 20000) {
  //     discount = BRONZE_DISCOUNT;
  //   } else {
  //     discount = BASE_DISCOUNT;
  //   }
  //   return discount;
  // }

  function getDiscount(totalSpent) {
    const BASE_DISCOUNT = 0;
    const BRONZE_DISCOUNT = 0.02;
    const SILVER_DISCOUNT = 0.05;
    const GOLD_DISCOUNT = 0.1;
    let discount;

    if (totalSpent < 5000) {
      return BASE_DISCOUNT;
    } else if (totalSpent < 20000) {
      return BRONZE_DISCOUNT;
    } else if (totalSpent < 50000) {
      return SILVER_DISCOUNT;
    } else {
      return GOLD_DISCOUNT;
    }
  }

  // console.log(getDiscount(50444));
}

{
  function checkStorage(available, ordered) {
    let message;

    message =
      ordered > available
        ? "Not enough goods in stock!"
        : "The order is accepted, our manager will contact you";

    return message;
  }
}

{
  function checkPassword(password) {
    const ADMIN_PASSWORD = "jqueryismyjam";
    let message;

    message =
      password === ADMIN_PASSWORD
        ? "Access is allowed"
        : "Access denied, wrong password!";
    return message;
  }
}

{
  function getSubscriptionPrice(type) {
    let price;

    switch (
      type // Change this line
    ) {
      case "starter":
        price = 0; // Change this line
        break;

      case "professional":
        price = 20;
        break;

      case "organization":
        price = 50;
        break;
    }

    return price;
  }
}

{
  function checkPassword(password) {
    const ADMIN_PASSWORD = "jqueryismyjam";
    // let message;
    // switch (password) {
    //   case null:
    //     message = "Canceled by user!";
    //     break;
    //   case ADMIN_PASSWORD:
    //     message = "Welcome!";
    //     break;
    //   default:
    //     message = "Access denied, wrong password!";
    // }

    // return message;

    switch (password) {
      case ADMIN_PASSWORD:
        return "Welcome!";
      case null:
        return "Canceled by user!";
      default:
        return "Access denied, wrong password!";
    }
  }

  // console.log(checkPassword("mangohackzor"));
}

{
  // function getShippingCost(country) {
  //   let message;
  //   let price;
  //   switch (country) {
  //     case "China":
  //       price = 100;
  //       message = `Shipping to ${country} will cost ${price} credits`;
  //       break;
  //     case "Chile":
  //       price = 250;
  //       message = `Shipping to ${country} will cost ${price} credits`;
  //       break;
  //     case "Australia":
  //       price = 170;
  //       message = `Shipping to ${country} will cost ${price} credits`;
  //       break;
  //     case "Jamaica":
  //       price = 120;
  //       message = `Shipping to ${country} will cost ${price} credits`;
  //       break;
  //     default:
  //       message = "Sorry, there is no delivery to your country";
  //   }
  //   return message;
  // }

  function getShippingCost(country) {
    let price;
    switch (country) {
      case "China":
        price = 100;

        break;
      case "Chile":
        price = 250;
        break;
      case "Australia":
        price = 170;
        break;
      case "Jamaica":
        price = 120;
        break;
    }

    return price
      ? `Shipping to ${country} will cost ${price} credits`
      : "Sorry, there is no delivery to your country";
  }
}

{
  // function getNameLength(name) {
  //   const message = `Name ${name} is ${name.length} characters long`;

  //   return message;
  // }

  function getNameLength(name) {
    return `Name ${name} is ${name.length} characters long`;
  }
}

{
  const courseTopic = "JavaScript essentials";

  const courseTopicLength = courseTopic.length;
  const firstElement = courseTopic[0];
  const lastElement = courseTopic[courseTopicLength - 1];
}

{
  function getSubstring(string, length) {
    const substring = string.slice(0, length);

    return substring;
  }
}

{
  function formatMessage(message, maxLength) {
    // let result;
    // result =
    //   message.length <= maxLength
    //     ? message
    //     : message.slice(0, maxLength) + "...";
    // return result;

    return message.length <= maxLength
      ? message
      : message.slice(0, maxLength) + "...";
  }
}

{
  /**  #34  **/

  function normalizeInput(input) {
    const normalizedInput = input.toLowerCase();

    return normalizedInput;
  }
}

{
  function checkForName(fullName, name) {
    const result = fullName.includes(name);
    return result;
  }
}

{
  function checkForSpam(message) {
    let result;
    result =
      message.toLowerCase().includes("spam") ||
      message.toLowerCase().includes("sale");
    return result;
  }
}

/**   ==================================     MODULE 2  =====================================   */

{
  function checkAge(age) {
    if (age >= 18) {
      return "You are an adult";
    }

    return "You are a minor";
  }
}

{
  function checkPassword(password) {
    const ADMIN_PASSWORD = "jqueryismyjam";

    if (password === ADMIN_PASSWORD) {
      return "Welcome!";
    }
    return "Access denied, wrong password!";
  }
}

{
  function checkStorage(available, ordered) {
    if (ordered === 0) {
      return "Your order is empty!";
    }
    if (ordered > available) {
      return "Your order is too large, not enough goods in stock!";
    }
    return "The order is accepted, our manager will contact you";
  }
}

/**  ## 4,5 */

{
  const fruits = ["apple", "plum", "pear", "orange"];

  const firstElement = fruits[0];
  const secondElement = fruits[1];
  const lastElement = fruits[fruits.length - 1];
}

{
  /**  ##6, 7, 8    */

  const fruits = ["apple", "plum", "pear", "orange"];

  fruits[1] = "peach";
  fruits[3] = "banana";

  const fruitsArrayLength = fruits.length;

  const lastElementIndex = fruits.length - 1;
  const lastElement = fruits[lastElementIndex];

  // console.log(fruitsArrayLength);

  // console.log(lastElementIndex);
  // console.log(lastElement);
}

{
  function getExtremeElements(array) {
    return [array[0], array.slice(-1)[0]];
  }

  // console.log(getExtremeElements([1, 2, 3, 4]));
}

{
  function splitMessage(message, delimiter) {
    let words;
    words = message.split(delimiter);
    return words;
  }
}

{
  function calculateEngravingPrice(message, pricePerWord) {
    return message.split(" ").length * pricePerWord;
  }
}

{
  function makeStringFromArray(array, delimiter) {
    let string;
    string = array.join(delimiter);

    return string;
  }
}
