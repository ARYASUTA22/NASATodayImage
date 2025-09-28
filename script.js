document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('date-input');
    const viewButton = document.getElementById('view-button');
    const apodContainer = document.getElementById('apod-container');
    const apodTitle = document.getElementById('apod-title');
    const apodDate = document.getElementById('apod-date');
    const mediaContainer = document.getElementById('media-container');
    const apodDescription = document.getElementById('apod-description');
    const apodCopyright = document.getElementById('apod-copyright'); // Elemen baru untuk copyright

    // Set tanggal maksimal ke hari ini
    const today = new Date().toISOString().split('T')[0];
    dateInput.max = today;
    
    // Set tanggal default ke hari ini
    dateInput.value = today;

    viewButton.addEventListener('click', () => {
        const selectedDate = dateInput.value;
        if (selectedDate) {
            fetchApod(selectedDate);
        }
    });

    function fetchApod(date) {
        const apiKey = 'AV5bJx0Zn8Ah4GUxHiEkXj3WrgtIrBGma7GJkyGS';
        const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`;

        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                displayApod(data);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                mediaContainer.innerHTML = '<p>Gagal memuat data. Silakan coba lagi.</p>';
                apodContainer.classList.remove('hidden');
                apodTitle.textContent = '';
                apodDate.textContent = '';
                apodDescription.textContent = '';
                apodCopyright.textContent = '';
            });
    }

    function displayApod(data) {
        apodTitle.textContent = data.title;
        apodDate.textContent = `Tanggal Publikasi: ${data.date}`;
        apodDescription.textContent = data.explanation;
        mediaContainer.innerHTML = ''; // Kosongkan container media sebelum diisi

        // FUNGSI UNTUK MEMILIH TIPE MEDIA (GAMBAR ATAU VIDEO)
        // Kode ini memeriksa properti 'media_type' dari data API
        if (data.media_type === 'image') {
            // Jika tipe media adalah 'image', buat elemen <img>
            const img = document.createElement('img');
            img.src = data.url;
            img.alt = data.title;
            mediaContainer.appendChild(img);
        } else if (data.media_type === 'video') {
            // Jika tipe media adalah 'video', buat elemen <iframe> untuk embed video (biasanya dari YouTube)
            // Tag <video> tidak bisa digunakan untuk link YouTube
            const iframe = document.createElement('iframe');
            iframe.src = data.url;
            iframe.title = data.title;
            iframe.allow = 'encrypted-media';
            iframe.allowFullscreen = true;
            mediaContainer.appendChild(iframe);
        }

        // Menampilkan data copyright jika tersedia
        if (data.copyright) {
            apodCopyright.textContent = `Hak Cipta: ${data.copyright}`;
        } else {
            apodCopyright.textContent = ''; // Kosongkan jika tidak ada data copyright
        }

        apodContainer.classList.remove('hidden');
    }
});