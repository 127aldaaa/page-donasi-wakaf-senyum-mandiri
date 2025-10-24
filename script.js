document.getElementById("donasiForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const bank = document.getElementById("bank").value;
  const hasilDonasi = document.getElementById("hasilDonasi");
  const rekeningTujuan = document.getElementById("rekeningTujuan");

  let rekeningInfo = "";

  switch (bank) {
    case "bsi":
      rekeningInfo = "BSI 7134449297 a.n Yayasan Senyum Mandiri";
      break;
    case "bca":
      rekeningInfo = "BCA 2312678111 a.n Yayasan Senyum Mandiri";
      break;
    case "bri":
      rekeningInfo = "BRI 4348-0101-0965-535 a.n Yayasan Senyum Mandiri";
      break;
    case "mandiri":
      rekeningInfo = "Mandiri 1730-0191-2121-0 a.n Yayasan Senyum Mandiri";
      break;
    default:
      rekeningInfo = "Pilih bank terlebih dahulu.";
  }

  hasilDonasi.style.display = "block";
  rekeningTujuan.innerText = rekeningInfo;

  // Scroll ke hasil donasi
  hasilDonasi.scrollIntoView({ behavior: "smooth" });
});
