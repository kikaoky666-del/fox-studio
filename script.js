const audioFile = document.getElementById("audioFile");
const audioPreview = document.getElementById("audioPreview");
const fileName = document.getElementById("fileName");
const sendBtn = document.getElementById("sendBtn");

audioFile.addEventListener("change", () => {
  const file = audioFile.files[0];

  if (!file) {
    fileName.textContent = "Belum ada file dipilih";
    sendBtn.disabled = true;
    return;
  }

  fileName.textContent = "Memuat: " + file.name;

  audioPreview.src = URL.createObjectURL(file);
  audioPreview.load();

  audioPreview.addEventListener("loadedmetadata", () => {
    fileName.textContent = "Berhasil: " + file.name;
    sendBtn.disabled = false;
  });

  audioPreview.addEventListener("error", () => {
    let kode = "tidak diketahui";

    if (audioPreview.error) {
      kode = audioPreview.error.code;
    }

    fileName.textContent = "Gagal memutar. Kode error: " + kode;
    sendBtn.disabled = true;
  });
});
