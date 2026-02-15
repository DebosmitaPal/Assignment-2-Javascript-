//level 1- Single Account Banking
// const account = {
//   accountNumber: "ACC2004",
//   name: "Debosmita",
//   balance: 0,
//   transactions: []
// };
// function deposit(acc, amount) {
//   if (amount > 0) {
//     acc.balance += amount;
//     acc.transactions.push(`Deposited: Rs. ${amount}`);
//     console.log(`Deposited Rs. ${amount}`);
//   } else {
//     console.log("Deposit amount must be greater than 0");
//   }
// }
// function withdraw(acc, amount) {
//   if (amount <= 0) {
//     console.log("Withdrawal amount must be greater than 0");
//   } else if (amount > acc.balance) {
//     console.log("Insufficient balance");
//   } else {
//     acc.balance -= amount;
//     acc.transactions.push(`Withdrawn: Rs. ${amount}`);
//     console.log(`Withdrawn Rs. ${amount}`);
//   }
// }
// function checkBalance(acc) {
//   console.log(`Current Balance: Rs. ${acc.balance}`);
// }
// console.log("Banking Application Started");
// console.log("------------------------------")
// deposit(account, 5000);
// withdraw(account, 2000);
// withdraw(account, 4000); 
// deposit(account, -100);  
// checkBalance(account);
// console.log("Transaction History:");
// console.log(account.transactions);





//level 2- Multi Account Banking
// const bank = {
//   bankName: "ABC Bank",
//   accounts: [],
//   nextAccountNumber: 1001
// };
// function createAccount(name, initialBalance = 0) {
//   const account = {
//     accountNumber: bank.nextAccountNumber++,
//     name: name,
//     balance: initialBalance,
//     transactions: []
//   };

//   bank.accounts.push(account);
//   console.log(` Account created for ${name} | Acc No: ${account.accountNumber}`);
//   return account.accountNumber;
// }
// function findAccount(accountNumber) {
//   return bank.accounts.find(acc => acc.accountNumber === accountNumber);
// }
// function deposit(accountNumber, amount) {
//   const account = findAccount(accountNumber);
//   if (!account) {
//     console.log(" Account not found");
//     return;
//   }
//   if (amount <= 0) {
//     console.log(" Deposit amount must be greater than 0");
//     return;
//   }
//   account.balance += amount;
//   account.transactions.push(`Deposited ₹${amount}`);
//   console.log(`Deposited Rs. ${amount} to Acc No: ${accountNumber}`);
// }
// function withdraw(accountNumber, amount) {
//   const account = findAccount(accountNumber);
//   if (!account) {
//     console.log(" Account not found");
//     return;
//   }
//   if (amount <= 0) {
//     console.log(" Withdrawal amount must be greater than 0");
//     return;
//   }
//   if (amount > account.balance) {
//     console.log(" Insufficient balance");
//     return;
//   }
//   account.balance -= amount;
//   account.transactions.push(`Withdrawn Rs. ${amount}`);
//   console.log(` Withdrawn Rs. ${amount} from Acc No: ${accountNumber}`);
// }
// function transfer(fromAccNo, toAccNo, amount) {
//   const fromAccount = findAccount(fromAccNo);
//   const toAccount = findAccount(toAccNo);
//   if (!fromAccount || !toAccount) {
//     console.log(" One or both accounts do not exist");
//     return;
//   }
//   if (amount <= 0) {
//     console.log(" Transfer amount must be greater than 0");
//     return;
//   }
//   if (amount > fromAccount.balance) {
//     console.log(" Insufficient balance for transfer");
//     return;
//   }
//   fromAccount.balance -= amount;
//   toAccount.balance += amount;
//   fromAccount.transactions.push(`Transferred Rs. ${amount} to Acc No: ${toAccNo}`);
//   toAccount.transactions.push(`Received Rs. ${amount} from Acc No: ${fromAccNo}`);
//   console.log(` Rs. ${amount} transferred from ${fromAccNo} to ${toAccNo}`);
// }
// function showAllAccounts() {
//   console.log("\n All Bank Accounts:");
//   bank.accounts.forEach(acc => {
//     console.log(
//       `Acc No: ${acc.accountNumber} | Name: ${acc.name} | Balance: Rs. ${acc.balance}`
//     );
//   });
// }
// console.log(`Welcome to ${bank.bankName}`);
// console.log("-----------------------------")
// const acc1 = createAccount("Debosmita", 5000);
// const acc2 = createAccount("Soumyosish", 3000);
// deposit(acc1, 2000);
// withdraw(acc2, 1000);
// transfer(acc1, acc2, 2500);
// transfer(acc2, 9999, 500); 
// showAllAccounts();





//level 3
const bank = {
  bankName: "ABC Bank",
  accounts: [],
  totalLoans: 0,
  nextAccountNumber: 1001
};
function createAccount(name, type, initialBalance = 0) {

  if (type === "savings" && initialBalance < 1000) {
    console.log(" Savings account requires minimum balance of Rs.1000");
    return null;
  }

  const account = {
    accountNumber: bank.nextAccountNumber++,
    name,
    type, 
    balance: initialBalance,
    loan: 0,
    transactions: [`Account created with Rs.${initialBalance}`]
  };

  bank.accounts.push(account);
  console.log(` ${type} account created for ${name} | Acc No: ${account.accountNumber}`);
  return account.accountNumber;
}
function findAccount(accNo) {
  return bank.accounts.find(acc => acc.accountNumber === accNo);
}
function deposit(accNo, amount) {
  const acc = findAccount(accNo);
  if (!acc || amount <= 0) {
    console.log("Invalid deposit");
    return;
  }

  acc.balance += amount;
  acc.transactions.push(`Deposited Rs.${amount}`);
  console.log(`Deposited Rs.${amount}`);
}
function withdraw(accNo, amount) {
  const acc = findAccount(accNo);
  if (!acc || amount <= 0) {
    console.log("Invalid withdrawal");
    return;
  }

  if (acc.type === "savings" && (acc.balance - amount) < 1000) {
    console.log(" Savings account must maintain Rs.1000 minimum balance");
    return;
  }

  if (amount > acc.balance) {
    console.log(" Insufficient balance");
    return;
  }

  acc.balance -= amount;
  acc.transactions.push(`Withdrawn Rs.${amount}`);
  console.log(`Withdrawn Rs.${amount}`);
}
function applyInterest(accNo) {
  const acc = findAccount(accNo);
  if (!acc || acc.type !== "savings") return;

  const interest = acc.balance * 0.04;
  acc.balance += interest;
  acc.transactions.push(`Interest added Rs.${interest}`);
  console.log(`4% interest added: Rs.${interest}`);
}
function takeLoan(accNo, amount) {
  const acc = findAccount(accNo);
  if (!acc || amount <= 0) {
    console.log("Invalid loan request");
    return;
  }

  const maxLoan = acc.balance * 5;
 if (amount > maxLoan) {
    console.log(` Loan exceeds maximum limit (Rs.${maxLoan})`);
    return;
  }
  acc.loan += amount;
  bank.totalLoans += amount;
  acc.transactions.push(`Loan taken Rs.${amount}`);
  console.log(` Loan approved Rs.${amount}`);
}
function showAccount(accNo) {
  const acc = findAccount(accNo);
  if (!acc) return;
  console.log(`\nAccount: ${acc.accountNumber}`);
  console.log(`Name: ${acc.name}`);
  console.log(`Type: ${acc.type}`);
  console.log(`Balance: Rs.${acc.balance}`);
  console.log(`Loan: Rs.${acc.loan}`);
  console.log("Transactions:", acc.transactions);
}
function bankSummary() {
  const totalBalance = bank.accounts.reduce((sum, acc) => sum + acc.balance, 0);

  console.log("\nBank Summary");
  console.log("Total Accounts:", bank.accounts.length);
  console.log("Total Balance in Bank: Rs." + totalBalance);
  console.log("Total Loans Given: Rs." + bank.totalLoans);
}
console.log(`Welcome to ${bank.bankName}\n`);
const acc1 = createAccount("Debosmita", "savings", 5000);
const acc2 = createAccount("Soumyosish", "current", 2000);
deposit(acc1, 1000);
withdraw(acc1, 4500); 
applyInterest(acc1);
takeLoan(acc1, 20000); 
takeLoan(acc2, 50000); 
showAccount(acc1);
showAccount(acc2);
bankSummary();
