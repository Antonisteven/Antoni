document.getElementById("formPendaftaran").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const nim = document.getElementById("nim").value;
    const prodi = document.getElementById("prodi").value;
    const alamat = document.getElementById("alamat").value;
    const jk = document.querySelector('input[name="jk"]:checked')?.value;

    let hobi = [];
    document.querySelectorAll('input[type="checkbox"]:checked').forEach(el => {
        hobi.push(el.value);
    });

    const previewDiv = document.getElementById("preview");
    const content = document.getElementById("previewContent");

    // Menghilangkan class hidden agar preview muncul
    previewDiv.classList.remove("hidden");

    content.innerHTML = `
        <div style="display: grid; gap: 8px; font-size: 14px;">
            <p><strong>Nama:</strong> ${nama}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>NIM/Prodi:</strong> ${nim} - ${prodi}</p>
            <p><strong>Gender:</strong> ${jk}</p>
            <p><strong>Hobi:</strong> ${hobi.length > 0 ? hobi.join(", ") : "-"}</p>
            <p><strong>Alamat:</strong> ${alamat}</p>
        </div>
    `;

    // Efek scroll ke arah preview
    previewDiv.scrollIntoView({ behavior: 'smooth' });
});