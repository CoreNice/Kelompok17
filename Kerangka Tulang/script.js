const tengkorak=[
    {nama:"Tulang Ubun-Ubun", latin:"" ,Penjelasan:"Membentuk atap dan sisi atas tengkorak, melindungi otak", jumlah:2},
    {nama:"Tulang Dahi", latin:"",Penjelasan:"	Melindungi otak bagian depan, membentuk dahi dan atap rongga mata", jumlah:1},
    {nama:"Tulang Kepala Belakang",latin:"",Penjelasan:"Membentuk bagian belakang tengkorak, melindungi otak kecil", jumlah:1},
    {nama:"Tulang Hidung", latin:"" ,Penjelasan:"Membentuk batang hidung", jumlah:2},
    {nama:"Tulang Rahang Atas", Penjelasan:"Membentuk rahang bagian atas, menyangga gigi atas, bagian rongga hidung dan mulut", jumlah:2},
    {nama:"Tulang Rahang Bawah", Penjelasan:"Satu-satunya tulang wajah yang dapat bergerak, menyangga gigi bawah", jumlah:1},
    {nama:"Tulang Pipi", Penjelasan:"Satu-satunya tulang wajah yang dapat bergerak, menyangga gigi bawah", jumlah:2},
    {nama:"Tulang Pelipis", Penjelasan:"Membentuk sisi tengkorak, melindungi otak, tempat melekat otot rahang	", jumlah:2},
    {nama:"Tulang Baji", Penjelasan:"Menghubungkan hampir seluruh tulang tengkorak, menopang dasar tengkorak	", jumlah:1},
    {nama:"Tulang Air Mata", Penjelasan:"Membentuk bagian rongga mata dan saluran air mata", jumlah:2},
];

const dada=[
    {nama:"Tulang Rusuk Sejati", Penjelasan:"Melindungi jantung dan paru-paru, terhubung langsung ke sternum", jumlah:14},
    {nama:"Tulang Rusuk Palsu", Penjelasan:"Melindungi organ dalam, tidak langsung terhubung ke sternum", jumlah:6},
    {nama:"Tulang Rusuk Melayang", Penjelasan:"Memberi perlindungan sebagian organ, tidak terhubung ke sternum", jumlah:4},
    {nama:"Tulang Sternum", Penjelasan:"Tulang yang melekat pada tulang rusuk sejati", jumlah:1},
    {nama:"Tulang Selangka", Penjelasan:"Menghubungkan lengan dengan tubuh, menjaga kestabilan bahu", jumlah:2},
    {nama:"Tulang Belikat", Penjelasan:"Tempat melekatnya otot bahu dan lengan, memungkinkan gerakan bahu", jumlah:2}  
];

const punggung=[
    {nama:"Tulang Vertebra Servikal", Penjelasan:"Menyangga kepala dan memungkinkan pergerakan leher", jumlah:7},
    {nama:"Tulang Vertebra Torakal", Penjelasan:"Menopang tulang rusuk, melindungi sumsum tulang belakang	", jumlah:12},
    {nama:"Tulang Vertebra Lumbal", Penjelasan:"Menopang berat tubuh bagian atas, memberi fleksibilitas pinggang	", jumlah:5},
    {nama:"Tulang Sakrum", Penjelasan:"Menghubungkan tulang belakang dengan panggul", jumlah:1},
    {nama:"Tulang Ekor", Penjelasan:"Sisa evolusi ekor, tempat melekatnya otot dan ligamen", jumlah:1}
];

const lengan=[
    {nama:"Tulang Lengan Atas", Penjelasan:"Membentuk lengan atas, tempat melekatnya otot-otot utama", jumlah:2},
    {nama:"Tulang Pengumpil", Penjelasan:"Membentuk lengan bawah, penting untuk pergerakan pergelangan tangan", jumlah:2},
    {nama:"Tulang Hasta", Penjelasan:"Membentuk lengan bawah, bekerja dengan radius untuk gerakan tangan", jumlah:2},
    {nama:"Tulang Karpal", Penjelasan:"Membentuk pergelangan tangan, memungkinkan fleksibilitas", jumlah:16},
    {nama:"Tulang Metakarpal", Penjelasan:"Membentuk telapak tangan", jumlah:10},
    {nama:"Tulang Falangs Tangan", Penjelasan:"Membentuk jari-jari tangan, memungkinkan gerakan halus", jumlah:28}
];

const kaki=[
    {nama:"Tulang Panggul", Penjelasan:"Menyokong berat badan, melindungi organ reproduksi dan urinaria", jumlah:4},
    {nama:"Tulang Paha", Penjelasan:"Tulang terpanjang, menopang berat tubuh, memungkinkan berjalan", jumlah:2},
    {nama:"Tulang Tempurung Lutut", Penjelasan:"Melindungi sendi lutut, meningkatkan efisiensi gerakan otot paha", jumlah:2},
    {nama:"Tulang Kering", Penjelasan:"Menopang sebagian besar berat tubuh bagian bawah", jumlah:2},
    {nama:"Tulang Betis", Penjelasan:"Mendukung tibia, tempat melekat otot betis", jumlah:2},
    {nama:"Tulang Tarsal", Penjelasan:"Membentuk pergelangan kaki, mendukung gerakan berjalan", jumlah:14},
    {nama:"Tulang Metatarsal", Penjelasan:"Membentuk lengkung kaki, membantu distribusi berat tubuh	", jumlah:10},
    {nama:"Tulang Falangs Kaki", Penjelasan:"Membentuk jari-jari kaki, membantu keseimbangan saat berdiri/berjalan	", jumlah:28},
];

let tabel1=document.querySelector("#table1 tbody");
let tabel2=document.querySelector("#table2 tbody");
let tabel3=document.querySelector("#table3 tbody");
let tabel4=document.querySelector("#table4 tbody");
let tabel5=document.querySelector("#table5 tbody");

function tableTulang(kerangka,tabel){
    kerangka.forEach((tulang,i)=>{
        let baris=document.createElement("tr");
        baris.innerHTML=
            `<td>${i+1}</td>
            <td>${tulang.nama}</td>
            <td>${tulang.Penjelasan}</td>
            <td>${tulang.jumlah}</td>`;
            tabel.appendChild(baris);
    });
}

tableTulang(tengkorak,tabel1);
tableTulang(dada,tabel2);
tableTulang(punggung,tabel3);
tableTulang(lengan,tabel4);
tableTulang(kaki,tabel5);


