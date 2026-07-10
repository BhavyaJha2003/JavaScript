function createAccount(ownerName, initialBalance){
    let balance = initialBalance; //Learning closure concept, balance is private variable and can be accessed only through the methods defined in the return object 
    let owner = ownerName
    return {
        deposit:function(amount){
            if(amount<0){
                console.log("Invalid amount");
            }else{
            balance += amount;             
            return balance;
            }

        },
        withdraw:function(amount){
            
            if (balance-amount<0){ 
                console.log("Insufficient balance");
            }
            else{
                balance -= amount;
            }
            return balance;
        },
        checkBalance:function(){
            return balance;
        },
        getOwner:function(){
          return owner;
        }
    }}
    let myAccount = createAccount("Bhavya", 1000);
   console.log(myAccount.checkBalance()); // 1000
   let account1 = createAccount("Srija", 500);
   let account2 = createAccount("Viraj", 300);
   account1.deposit(100);
   console.log(account1.checkBalance()); // 600
   console.log(account2.checkBalance()); // 300