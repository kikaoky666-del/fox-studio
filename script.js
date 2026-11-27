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

  audioPreview.addEventListener("loadedmetadata", () => {
    fileName.textContent = "Siap diputar: " + file.name;
    sendBtn.disabled = false;
  });

  audioPreview.addEventListener("error", () => {
    fileName.textContent = "Format audio tidak didukung atau file rusak";
    sendBtn.disabled = true;
  });
});