function withdraw() {
      var amount = document.getElementById("amount").value;
      var out = document.getElementById("output");

      if (amount == "" || amount < 10 || amount % 10 != 0) {
        out.innerHTML = "Cannot dispense this amount with available notes.";
      } 
      else {
        var text = "<h3>Transaction Summary</h3>";
        text += "Withdrawn Amount: " + amount + "<br><br>";

        var fiveThousand = 0, thousand = 0, fiveHundred = 0;
        var hundred = 0, fifty = 0, twenty = 0, ten = 0;

        if (amount >= 5000) { fiveThousand = 1; amount -= 5000; }
        if (amount >= 1000) { thousand = 1; amount -= 1000; }
        if (amount >= 500) { fiveHundred = 1; amount -= 500; }

        hundred = Math.floor(amount / 100);
        amount %= 100;
        fifty = Math.floor(amount / 50);
        amount %= 50;
        twenty = Math.floor(amount / 20);
        amount %= 20;
        ten = Math.floor(amount / 10);
        amount %= 10;

        var totalNotes = fiveThousand + thousand + fiveHundred + hundred + fifty + twenty + ten;

        text += "5000 : " + fiveThousand + "<br>";
        text += "1000 : " + thousand + "<br>";
        text += "500 : " + fiveHundred + "<br>";
        text += "100 : " + hundred + "<br>";
        text += "50 : " + fifty + "<br>";
        text += "20 : " + twenty + "<br>";
        text += "10 : " + ten + "<br>";
        text += "<br><b>Total Notes: " + totalNotes + "</b>";

        out.innerHTML = text;
      }
    }