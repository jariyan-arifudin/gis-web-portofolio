/*
  DATA & KONFIGURASI KONTEN (ID / EN)
  Edit file ini untuk menambah/mengubah proyek, profil, atau riwayat pengalaman.
*/
window.UI = {
  id: {
    pageTitle: "Jariyan Arifudin | Portofolio GIS, Penginderaan Jauh & Pemetaan UAV",
    navProjects: "Proyek",
    navAbout: "Tentang",
    navContact: "Kontak",
    navCv: "Unduh CV ↓",
    themeDark: "Gelap",
    themeLight: "Terang",
    specFieldDt: "Bidang Keahlian",
    specFieldDd: "GIS, Penginderaan Jauh, Pemetaan UAV",
    specBgDt: "Pendidikan",
    specBgDd: "Geografi Lingkungan, UGM",
    specCountDt: "Total Proyek",
    secProjects: "Proyek Pilihan",
    secAbout: "Tentang",
    secContact: "Kontak",
    thNo: "No",
    thProj: "Proyek",
    thLoc: "Lokasi",
    thYr: "Tahun",
    allFilter: "Semua",
    projUnit: "proyek",
    ofWord: "dari",
    bmMinimal: "Minimal",
    bmTopo: "Topografi",
    bmSat: "Satelit",
    resetMap: "Reset",
    zoomIn: "Perbesar",
    zoomOut: "Perkecil",
    figSpread: "Gbr. 1 · Sebaran lokasi proyek",
    ptsUnit: "lokasi",
    projPrefix: "Proyek",
    openPopup: "Lihat Detail →",
    hemiN: "LU", hemiS: "LS", hemiE: "BT", hemiW: "BB",
    hdrRole: "GIS · Penginderaan Jauh · Pemetaan UAV",
    hdrOpen: "Terbuka untuk peluang kerja",
    aboutRole: "GIS · Penginderaan Jauh · Pemetaan UAV",
    aboutStatus: "Lulusan Geografi Lingkungan UGM (2026)",
    aboutLoc: "Sleman, Yogyakarta, Indonesia",
    aboutBio: "Lulusan S1 Geografi Lingkungan Universitas Gadjah Mada dengan fokus pada analisis GIS, penginderaan jauh, dan fotogrametri UAV untuk proyek instansi pemerintah (KLH/BPLH, Kementerian Pertanian) maupun swasta. Berpengalaman penuh mulai dari survei lapangan GNSS, drone UAV, dan pemetaan gua karst hingga kontrol kualitas data spasial, pemodelan permukaan LiDAR, serta otomasi analisis menggunakan ArcGIS Pro, QGIS, Python, dan Google Earth Engine. Terbuka untuk peluang kerja penuh waktu dan kolaborasi proyek.",
    stats: [
      { val: "10", label: "Proyek GIS & Survei" },
      { val: "15+", label: "Gua Karst Disurvei" },
      { val: "66", label: "Mahasiswa Dibimbing" }
    ],
    groups: [
      {
        title: "Pendidikan & Pelatihan",
        rows: [
          ["S1 Geografi Lingkungan", "Universitas Gadjah Mada (UGM)", "2022–2026 · Skripsi: Hotspot Kebakaran & Kekeringan SPI Jambi (2010–2020)"],
          ["Pelatihan Khusus", "Batimetri, GNSS & LiDAR", "Pengolahan data batimetri, pemosisian GNSS, dan pemodelan permukaan LiDAR"]
        ]
      },
      {
        title: "Pengalaman",
        rows: [
          ["GIS Digitization Specialist", "PT Geo Survey Persada Indonesia", "Nov 2025 · Digitasi tapak bangunan 216 ha (pemodelan 3D Kota Cirebon)"],
          ["GIS Mapping Assistant", "CV Hycon Andrameda", "Okt–Nov 2025 · Konversi DWG ke SHP & layout peta proyek Kementerian Pertanian"],
          ["Remote Sensing Analyst", "Kementerian Lingkungan Hidup (KLH/BPLH)", "Sep–Okt 2025 · Interpretasi Sentinel & klasifikasi mangrove Maluku (Peta Mangrove Nasional 2025)"],
          ["GIS Training Assistant", "Geoaccess Indonesia", "Nov 2025 · Pelatihan ArcGIS Pro bagi Dinas Kelautan & Perikanan Prov. Kaltim"],
          ["Cave Surveyor", "CV Dipantara", "Agu 2025 · Inventarisasi fisik, hidrologi & biospeleologi gua Karst Gunungkidul"],
          ["Data Entry Customer Expert", "Teleperformance Indonesia", "Nov–Des 2025 · Verifikasi & entri data lokasi pelanggan skala nasional"],
          ["Asisten Praktikum", "Fakultas Geografi UGM", "Agu 2025–Jul 2026 · Geohidrologi, Geomorfologi & Hidrometeorologi (66 mahasiswa)"]
        ]
      },
      {
        title: "Keahlian",
        rows: [
          ["GIS & Spasial", "ArcGIS Pro, ArcGIS Desktop, QGIS, Survex (Aven), MVPStudio"],
          ["Penginderaan Jauh", "Google Earth Engine, Interpretasi Sentinel, Agisoft Metashape"],
          ["Pemrograman", "Python (Google Colab, Jupyter), RStudio"],
          ["Instrumen Lapangan", "UAV/Drone, GNSS Geodetik (NTRIP), SLAM LiDAR, Total Station, Waterpass"]
        ]
      }
    ],
    ctEmail: "Email",
    ctCv: "Unduh CV",
    footer: "© {yr} Jariyan Arifudin · Datum WGS 84 · Peta dasar: MapTiler & OpenStreetMap contributors. Koordinat bertanda ≈ merupakan perkiraan.",
    backAll: "← Kembali ke Proyek",
    notFound: "Proyek tidak ditemukan",
    cellYear: "Tahun",
    cellCat: "Kategori",
    cellCtx: "Konteks",
    cellLoc: "Lokasi",
    cellCoord: "Koordinat",
    cellTools: "Perangkat",
    cellRole: "Peran",
    figLoc: "Gbr. 1 · Lokasi proyek, {place}{approx}.",
    approxSuffix: " (perkiraan)",
    secProblem: "Latar Belakang",
    secData: "Sumber Data",
    secMethod: "Metodologi",
    secResult: "Hasil & Keluaran",
    secPhotos: "Dokumentasi Lapangan",
    docSlots: [
      { label: "Layout peta (jika ada)\n(isi di field photos)", caption: "Keterangan: layout peta proyek." },
      { label: "Foto lapangan 1\n(isi di field photos)", caption: "Keterangan: dokumentasi kegiatan lapangan." },
      { label: "Foto lapangan 2\n(isi di field photos)", caption: "Keterangan: dokumentasi kondisi lokasi." }
    ]
  },
  en: {
    pageTitle: "Jariyan Arifudin | GIS, Remote Sensing & UAV Mapping Portfolio",
    navProjects: "Projects",
    navAbout: "About",
    navContact: "Contact",
    navCv: "Download CV ↓",
    themeDark: "Dark",
    themeLight: "Light",
    specFieldDt: "Specialties",
    specFieldDd: "GIS, Remote Sensing, UAV Photogrammetry",
    specBgDt: "Education",
    specBgDd: "Environmental Geography, UGM",
    specCountDt: "Projects",
    secProjects: "Selected Projects",
    secAbout: "About",
    secContact: "Contact",
    thNo: "No",
    thProj: "Project",
    thLoc: "Location",
    thYr: "Year",
    allFilter: "All",
    projUnit: "projects",
    ofWord: "of",
    bmMinimal: "Minimal",
    bmTopo: "Topographic",
    bmSat: "Satellite",
    resetMap: "Reset",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    figSpread: "Fig. 1 · Project site distribution",
    ptsUnit: "sites",
    projPrefix: "Project",
    openPopup: "View Case Study →",
    hemiN: "N", hemiS: "S", hemiE: "E", hemiW: "W",
    hdrRole: "GIS · Remote Sensing · UAV Photogrammetry",
    hdrOpen: "Open to work",
    aboutRole: "GIS · Remote Sensing · UAV Photogrammetry",
    aboutStatus: "Environmental Geography Graduate, UGM (2026)",
    aboutLoc: "Sleman, Yogyakarta, Indonesia",
    aboutBio: "Environmental Geography graduate from Universitas Gadjah Mada specializing in GIS analysis, remote sensing, and UAV photogrammetry across government (Ministry of Environment and Forestry, Ministry of Agriculture) and private-sector mapping projects. Experienced across the end-to-end geospatial workflow—from GNSS, UAV, and karst cave fieldwork to spatial QC, LiDAR surface modeling, and automated analysis in ArcGIS Pro, QGIS, Python, and Google Earth Engine. Open to full-time roles and collaborations.",
    stats: [
      { val: "10", label: "GIS & Survey Projects" },
      { val: "15+", label: "Karst Caves Surveyed" },
      { val: "66", label: "Students Mentored" }
    ],
    groups: [
      {
        title: "Education & Training",
        rows: [
          ["B.Sc. Environmental Geography", "Universitas Gadjah Mada (UGM)", "2022–2026 · Thesis: Forest Fire Hotspots & SPI Drought in Jambi (2010–2020)"],
          ["Specialized Training", "Bathymetry, GNSS & LiDAR", "Bathymetric data processing, GNSS positioning & LiDAR surface modeling"]
        ]
      },
      {
        title: "Experience",
        rows: [
          ["GIS Digitization Specialist", "PT Geo Survey Persada Indonesia", "Nov 2025 · Digitized 216 ha of building footprints for Cirebon 3D city modeling"],
          ["GIS Mapping Assistant", "CV Hycon Andrameda", "Oct–Nov 2025 · Converted DWG to SHP & cartographic layouts for Ministry of Agriculture"],
          ["Remote Sensing Analyst", "Ministry of Environment (KLH/BPLH)", "Sep–Oct 2025 · Sentinel mangrove classification in Maluku (2025 National Mangrove Map)"],
          ["GIS Training Assistant", "Geoaccess Indonesia", "Nov 2025 · ArcGIS Pro training for East Kalimantan Marine & Fisheries Office"],
          ["Cave Surveyor", "CV Dipantara", "Aug 2025 · Physical, hydrological & biospeleological survey across Gunungkidul caves"],
          ["Data Entry Customer Expert", "Teleperformance Indonesia", "Nov–Dec 2025 · High-accuracy customer location verification in national database"],
          ["Practicum Teaching Assistant", "Faculty of Geography, UGM", "Aug 2025–Jul 2026 · Geohydrology, Geomorphology & Hydrometeorology (66 students)"]
        ]
      },
      {
        title: "Skills",
        rows: [
          ["GIS & Spatial", "ArcGIS Pro, ArcGIS Desktop, QGIS, Survex (Aven), MVPStudio"],
          ["Remote Sensing", "Google Earth Engine, Sentinel Interpretation, Agisoft Metashape"],
          ["Programming", "Python (Google Colab, Jupyter), RStudio"],
          ["Field Equipment", "UAV/Drone, Geodetic GNSS (NTRIP), SLAM LiDAR, Total Station, Leveling"]
        ]
      }
    ],
    ctEmail: "Email",
    ctCv: "Download CV",
    footer: "© {yr} Jariyan Arifudin · WGS 84 Datum · Basemaps: MapTiler & OpenStreetMap contributors. Coordinates marked ≈ are approximate.",
    backAll: "← Back to Projects",
    notFound: "Project not found",
    cellYear: "Year",
    cellCat: "Category",
    cellCtx: "Context",
    cellLoc: "Location",
    cellCoord: "Coordinates",
    cellTools: "Tools",
    cellRole: "Role",
    figLoc: "Fig. 1 · Project site, {place}{approx}.",
    approxSuffix: " (approximate)",
    secProblem: "Background",
    secData: "Data Sources",
    secMethod: "Methodology",
    secResult: "Key Results",
    secPhotos: "Field Documentation",
    docSlots: [
      { label: "Map layout (optional)\n(add in photos field)", caption: "Caption: project map layout." },
      { label: "Field photo 1\n(add in photos field)", caption: "Caption: field survey activity." },
      { label: "Field photo 2\n(add in photos field)", caption: "Caption: site condition documentation." }
    ]
  }
};

window.PROJECTS = [
  {
    slug: "tirta-pulejajar-topografi",
    catKey: "uav",
    year: "2025",
    lat: -8.17, lng: 110.70, approx: true,
    cover: "",
    photos: [
      {
        src: "assets/img/jepitu_1_11zon.png",
        caption: {
          id: "Visualisasi orthomosaic dan DEM pada kawasan Sistem Irigasi Tirta Pulejajar.",
          en: "Orthomosaic and DEM visualization of the Tirta Pulejajar Irrigation System."
        }
      },
      {
        src: "assets/img/jepitu_2_11zon.jpg",
        caption: {
          id: "Pelaksanaan akuisisi data menggunakan UAV di Jepitu, Gunungkidul.",
          en: "UAV-based data acquisition in Jepitu, Gunungkidul."
        }
      },
      {
        src: "assets/img/jepitu_3_11zon.jpg",
        caption: {
          id: "Penyerahan peta elevasi kepada Komunitas KOMBI.",
          en: "Presentation of the elevation map to the KOMBI Community."
        }
      }
    ],
    tools: ["DJI Mini 3 Pro", "Agisoft Metashape", "ArcGIS Pro"],
    links: [{ label: { id: "Lihat di LinkedIn", en: "View on LinkedIn" }, url: "https://lnkd.in/p/g9Sbcd7w" }],
    id: {
      title: "Pemetaan Topografi untuk Desain Irigasi Tirta Pulejajar",
      category: "UAV & Fotogrametri",
      context: "Proyek Mandiri",
      place: "Jepitu, Girisubo, Gunungkidul, DI Yogyakarta",
      summary: "Pemetaan fotogrametri UAV seluas 11,9 km² untuk peta dasar topografi dan analisis profil medan sistem irigasi gravitasi Tirta Pulejajar.",
      role: "Memimpin pemetaan fotogrametri berbasis UAV seluas 11,9 km² untuk menghasilkan peta dasar topografi beresolusi tinggi. Mengolah 3.264 foto udara menjadi ortofoto 11 cm dan DEM 44 cm di Agisoft Metashape, lalu menganalisis profil medan untuk mendukung desain sistem irigasi berbasis gravitasi.",
      problem: "Menyediakan data topografi yang akurat untuk perencanaan sistem irigasi gravitasi Tirta Pulejajar, mengingat elevasi medan menentukan kelayakan aliran air serta operasional distribusi di lapangan.",
      data: "Primer: foto udara hasil pemetaan fotogrametri drone. Sekunder: file KML jalur pipa sistem irigasi Tirta Pulejajar.",
      table: { caption: "Parameter pengolahan", head: ["Parameter", "Nilai"], rows: [["Cakupan area", "11,9 km²"], ["Jumlah foto udara", "3.264 foto"], ["Resolusi ortofoto", "11 cm"], ["Resolusi DEM", "44 cm"]] },
      method: "Pengolahan fotogrametri untuk menghasilkan ortofoto dan DEM, tumpang susun (overlay) dengan data KML jalur pipa, kemudian layout kartografis menjadi peta kontur dan peta administrasi.",
      result: "Menghasilkan ortofoto dan DEM beresolusi tinggi sebagai dasar analisis profil medan dan acuan teknis perencanaan distribusi air berbasis gravitasi."
    },
    en: {
      title: "Topographic Mapping for Irrigation Design (Tirta Pulejajar System)",
      category: "UAV & Photogrammetry",
      context: "Independent Project",
      place: "Jepitu, Girisubo, Gunungkidul Regency, Yogyakarta",
      summary: "UAV photogrammetry survey over 11.9 km² producing an 11 cm orthophoto and 44 cm DEM for gravity-fed irrigation planning.",
      role: "Led UAV-based photogrammetric mapping covering 11.9 km² to produce a high-resolution topographic base map. Processed 3,264 aerial images into an 11 cm orthophoto and 44 cm DEM in Agisoft Metashape, then analyzed terrain profiles to support gravity-based irrigation design.",
      problem: "Deliver accurate topographic elevation data for planning the Tirta Pulejajar gravity-fed irrigation system, where terrain relief governs water flow feasibility and operational basemapping.",
      data: "Primary: UAV photogrammetric aerial imagery. Secondary: KML pipeline alignments of the Tirta Pulejajar irrigation network.",
      table: { caption: "Processing parameters", head: ["Parameter", "Value"], rows: [["Coverage area", "11.9 km²"], ["Aerial images", "3,264"], ["Orthophoto resolution", "11 cm"], ["DEM resolution", "44 cm"]] },
      method: "Photogrammetric generation of orthophoto and DEM, overlay with pipeline KML vectors, and cartographic layout into contour and administrative maps.",
      result: "Delivered high-resolution orthophoto and DEM datasets enabling terrain profile analysis and providing the technical foundation for gravity-based water distribution planning."
    }
  },
  {
    slug: "mangrove-pasar-banggi",
    catKey: "uav",
    year: "2025",
    lat: -6.70, lng: 111.36, approx: true,
    cover: "",
    photos: [
      {
        src: "assets/img/rembang_1_11zon.png",
        caption: {
          id: "Hasil orthomosaic kawasan Mangrove Pasar Banggi, Rembang.",
          en: "Orthomosaic of the Pasar Banggi Mangrove Area, Rembang."
        }
      },
      {
        src: "assets/img/rembang_2_11zon.jpg",
        caption: {
          id: "Pelaksanaan akuisisi data menggunakan UAV di kawasan Mangrove Pasar Banggi, Rembang.",
          en: "UAV-based data acquisition in the Pasar Banggi Mangrove Area, Rembang."
        }
      },
      {
        src: "assets/img/rembang_3_11zon.jpg",
        caption: {
          id: "Detail vegetasi mangrove dari perspektif udara (aerial view).",
          en: "Detailed aerial view of mangrove vegetation."
        }
      }
    ],
    tools: ["DJI Mini 3 Pro", "Agisoft Metashape"],
    links: [{ label: { id: "Lihat di LinkedIn", en: "View on LinkedIn" }, url: "https://lnkd.in/p/gX9cBqgS" }],
    id: {
      title: "Pemetaan Drone Ekosistem Mangrove Pasar Banggi, Rembang",
      category: "UAV & Fotogrametri",
      context: "Penelitian Skripsi",
      place: "Pasar Banggi, Rembang, Jawa Tengah",
      summary: "Survei UAV pada 0,666 km² ekosistem mangrove menghasilkan ortofoto 2,56 cm/piksel dan DEM 5,11 cm/piksel.",
      role: "Melaksanakan survei udara UAV di kawasan mangrove seluas 0,666 km² menggunakan DJI Mini 3 Pro dengan 2.001 foto pada ketinggian rata-rata 66,8 m AGL. Mengolah citra melalui alur fotogrametri penuh di Agisoft Metashape hingga menghasilkan ortofoto 2,56 cm/piksel dan DEM 5,11 cm/piksel di tengah kondisi angin pesisir.",
      problem: "Menyediakan peta dasar beresolusi sangat tinggi untuk identifikasi jenis mangrove serta analisis variasi kerapatan tajuk di seluruh lokasi kajian.",
      data: "Primer: foto udara hasil survei fotogrametri drone.",
      table: { caption: "Parameter akuisisi & keluaran", head: ["Parameter", "Nilai"], rows: [["Luas area", "0,666 km²"], ["Jumlah foto", "2.001 foto"], ["Ketinggian terbang rata-rata", "66,8 m AGL"], ["Resolusi ortofoto", "2,56 cm/piksel"], ["Resolusi DEM", "5,11 cm/piksel"]] },
      method: "Alur pengolahan fotogrametri penuh untuk menghasilkan ortofoto dan Digital Elevation Model (DEM).",
      result: "Menghasilkan ortofoto dan DEM berketelitian sentimeter yang menggambarkan sebaran mangrove dari barat daya ke timur laut—tegakan lebih rapat di sisi selatan dan makin jarang mendekati laut terbuka—sebagai masukan utama klasifikasi jenis dan kerapatan."
    },
    en: {
      title: "Drone Mapping of Mangrove Ecosystem at Pasar Banggi, Rembang",
      category: "UAV & Photogrammetry",
      context: "Undergraduate Thesis Research",
      place: "Pasar Banggi, Rembang Regency, Central Java",
      summary: "UAV aerial survey over 0.666 km² of coastal mangrove yielding a 2.56 cm/pixel orthophoto and 5.11 cm/pixel DEM.",
      role: "Conducted a UAV aerial survey over 0.666 km² of mangrove forest using a DJI Mini 3 Pro, capturing 2,001 images at a mean altitude of 66.8 m AGL. Completed the full photogrammetric workflow in Agisoft Metashape to generate a 2.56 cm/pixel orthophoto and 5.11 cm/pixel DEM despite coastal wind conditions.",
      problem: "Produce a centimeter-resolution basemap to support mangrove species identification and canopy density variation analysis across the site.",
      data: "Primary: UAV photogrammetric aerial imagery.",
      table: { caption: "Acquisition & output parameters", head: ["Parameter", "Value"], rows: [["Survey area", "0.666 km²"], ["Images captured", "2,001"], ["Mean flight altitude", "66.8 m AGL"], ["Orthophoto resolution", "2.56 cm/pixel"], ["DEM resolution", "5.11 cm/pixel"]] },
      method: "End-to-end photogrammetric processing to produce orthophoto and Digital Elevation Model (DEM) outputs.",
      result: "Delivered centimeter-accurate orthophoto and DEM data revealing mangrove zonation from southwest to northeast—denser stands southward and sparser canopies near open water—serving as core inputs for classification and density mapping."
    }
  },
  {
    slug: "spi-hotspot-jambi",
    catKey: "spatial",
    year: "2026",
    lat: -1.60, lng: 103.60, approx: true,
    cover: "",
    photos: [
      {
        src: "assets/img/jambi_1.png",
        caption: {
          id: "Korelasi antara tingkat kekeringan berdasarkan berbagai skala waktu SPI dan kepadatan titik panas di Provinsi Jambi.",
          en: "Correlation between drought severity across different SPI timescales and hotspot density in Jambi Province."
        }
      },
      {
        src: "assets/img/jambi_2.png",
        caption: {
          id: "Hubungan antara kelas SPI-3 dan kepadatan titik panas per satuan luas di Provinsi Jambi.",
          en: "Relationship between SPI-3 classes and hotspot density per unit area in Jambi Province."
        }
      },
      {
        src: "assets/img/jambi_3.png",
        caption: {
          id: "Hubungan antara kelas SPI-12 dan kepadatan titik panas per satuan luas di Provinsi Jambi.",
          en: "Relationship between SPI-12 classes and hotspot density per unit area in Jambi Province."
        }
      }
    ],
    tools: ["Python", "Google Colab"],
    links: [{ label: { id: "Repositori GitHub", en: "GitHub Repository" }, url: "https://github.com/jariyan-arifudin/Analisis-SPI-Hotspot-Jambi" }],
    id: {
      title: "Hubungan Kekeringan Meteorologis (SPI) dan Hotspot Kebakaran di Jambi (2010–2020)",
      category: "Analisis Spasial",
      context: "Penelitian Skripsi",
      place: "Provinsi Jambi, Indonesia",
      summary: "Pipeline Python dan korelasi Spearman antara kelas kekeringan SPI-1/3/6/12 dan kepadatan hotspot kebakaran berkepercayaan tinggi.",
      role: "Membangun pipeline Python di Google Colab yang memadukan titik hotspot NASA FIRMS dengan poligon kekeringan SPI-1/3/6/12 melalui spatial join dan normalisasi kepadatan, lalu menjalankan uji korelasi Spearman lintas varian SPI.",
      problem: "Menguji apakah tingkat keparahan kekeringan berkorelasi dengan kemunculan hotspot kebakaran di Jambi menggunakan metrik kepadatan ternormalisasi untuk mengoreksi bias luas area.",
      data: "Titik hotspot NASA FIRMS MODIS (SHP, 2010–2020); data curah hujan satelit CHIRPS; serta data hujan stasiun BWS Sumatera VI (2009–2020) untuk koreksi dan validasi CHIRPS.",
      table: { caption: "Cakupan analisis", head: ["Komponen", "Detail"], rows: [["Periode hotspot", "2010–2020 (kepercayaan tinggi)"], ["Data hujan stasiun", "2009–2020 (BWS Sumatera VI)"], ["Varian indeks", "SPI-1, SPI-3, SPI-6, SPI-12"], ["Uji statistik", "Korelasi Spearman (Google Colab)"]] },
      method: "Koreksi bias CHIRPS dengan data stasiun hujan lengkap 100% melalui beberapa metode lalu divalidasi dengan stasiun parsial untuk memilih metode terbaik. CHIRPS terkoreksi di-downscale dengan interpolasi IDW, diklasifikasikan ke kelas SPI, dihitung kepadatan hotspot per luas raster tiap kelas per bulan, lalu diuji korelasi Spearman.",
      result: "Menghasilkan matriks korelasi SPI-1 hingga SPI-12 beserta dataset spasial dan visualisasi ekspor yang menopang temuan utama skripsi mengenai hubungan kekeringan dan kebakaran."
    },
    en: {
      title: "Meteorological Drought (SPI) & Fire Hotspots in Jambi Province (2010–2020)",
      category: "Spatial Analysis",
      context: "Undergraduate Thesis Research",
      place: "Jambi Province, Indonesia",
      summary: "Python spatial pipeline correlating SPI-1/3/6/12 drought classes with area-normalized NASA FIRMS fire hotspot density.",
      role: "Built a Python pipeline in Google Colab integrating NASA FIRMS hotspot points with SPI-1/3/6/12 drought polygons via spatial join and density normalization, followed by Spearman correlation across all SPI timescales.",
      problem: "Evaluate whether meteorological drought severity correlates with fire hotspot occurrence in Jambi using an area-normalized density metric to remove polygon-size bias.",
      data: "NASA FIRMS MODIS point shapefiles (2010–2020); CHIRPS rainfall grids; gauge rainfall records from BWS Sumatra VI (2009–2020) for CHIRPS bias correction and validation.",
      table: { caption: "Analysis scope", head: ["Component", "Details"], rows: [["Hotspot record", "2010–2020 (high confidence)"], ["Gauge rainfall", "2009–2020 (BWS Sumatra VI)"], ["Drought indices", "SPI-1, SPI-3, SPI-6, SPI-12"], ["Statistical test", "Spearman correlation (Google Colab)"]] },
      method: "Bias-corrected CHIRPS against 100%-complete gauge stations across candidate methods and validated on partial stations to select the best fit. Downscaled corrected CHIRPS via IDW interpolation, classified SPI zones, computed monthly hotspot density per class area, and ran Spearman correlation.",
      result: "Produced Spearman correlation results across SPI-1 through SPI-12 along with exported spatial datasets and charts supporting the thesis's core drought–fire findings."
    }
  },
  {
    slug: "gua-cerme-imogiri",
    catKey: "speleo",
    year: "2024",
    lat: -7.98, lng: 110.43, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/cerme_1_11zon.png",
    caption: {
      id: "Peta Gua Cerme dalam tampilan denah (plan view).",
      en: "Plan-view map of Cerme Cave."
    }
  },
  {
    src: "assets/img/cerme_2_11zon.jpg",
    caption: {
      id: "Gerbang masuk kawasan Gua Cerme (Google Maps).",
      en: "Entrance gate to the Cerme Cave area (Google Maps)."
    }
  },
  {
    src: "assets/img/cerme_3_11zon.jpg",
    caption: {
      id: "Kondisi lorong di dalam Gua Cerme (Google Maps).",
      en: "Interior passage of Cerme Cave (Google Maps)."
    }
  }
],
    tools: ["Microsoft Excel", "Survex (Aven)", "ArcGIS Pro"],
    links: [{ label: { id: "Lihat di LinkedIn", en: "View on LinkedIn" }, url: "https://lnkd.in/p/gBknKmbq" }],
    id: {
      title: "Pemetaan Survei Gua Cerme, Imogiri",
      category: "Speleologi",
      context: "Survei Speleologi",
      place: "Selopamioro, Imogiri, Bantul, DI Yogyakarta",
      summary: "Peta tampak atas (plan) Gua Cerme sepanjang 597,32 m melintasi 42 stasiun survei berstandar BCRA Grade 5C (skala 1:1.500).",
      role: "Bertugas sebagai kartografer: memetakan lorong gua sepanjang 597,32 m melintasi 42 stasiun menggunakan kompas Suunto Tandem dan laser distance meter. Tim bekerja dua arah (stasiun 0 ke 42, bertemu di stasiun 28) serta menerapkan metode radial pada ruang besar di stasiun 30.",
      problem: "Menghasilkan peta tampak atas (plan) Gua Cerme berstandar BCRA Grade 5C dengan ketelitian sudut horizontal/vertikal ≤ 1° dan galat posisi stasiun di bawah 10 cm.",
      data: "Primer: hasil pengukuran manual langsung di dalam gua.",
      table: { caption: "Ringkasan survei", head: ["Parameter", "Nilai"], rows: [["Panjang lorong terpetakan", "597,32 m"], ["Jumlah stasiun", "42 (bertemu di stasiun 28)"], ["Instrumen", "Suunto Tandem Compass, Laser Distance Meter"], ["Standar survei", "BCRA Grade 5C (<1°, <10 cm)"], ["Skala peta", "1:1.500"]] },
      method: "Pengukuran azimuth dan kemiringan (inklinasi/deklinasi) memakai Suunto Tandem Compass serta jarak menggunakan laser distance meter dari mulut hingga lorong gua.",
      result: "Menghasilkan peta gua berstandar BCRA Grade 5C berskala 1:1.500 sepanjang 597,32 m dengan koordinasi presisi antarperan shooter, stationer, dan descriptor."
    },
    en: {
      title: "Cave Survey Mapping at Cerme Cave",
      category: "Speleology",
      context: "Speleological Survey",
      place: "Selopamioro, Imogiri, Bantul Regency, Yogyakarta",
      summary: "BCRA Grade 5C plan map (1:1,500) documenting 597.32 m of cave passage across 42 bidirectional survey stations.",
      role: "Served as cartographer, mapping 597.32 m of passage across 42 survey stations using a Suunto Tandem compass and laser distance meter. The team surveyed bidirectionally (stations 0 to 42, closing at station 28) and used a radial layout to capture a large chamber at station 30.",
      problem: "Produce a top-view (plan) map of Cerme Cave meeting BCRA Grade 5C tolerances—horizontal/vertical angle accuracy within 1° and station position error under 10 cm.",
      data: "Primary: direct underground field survey measurements.",
      table: { caption: "Survey summary", head: ["Parameter", "Value"], rows: [["Mapped passage", "597.32 m"], ["Survey stations", "42 (closed at station 28)"], ["Instruments", "Suunto Tandem Compass, Laser Distance Meter"], ["Survey standard", "BCRA Grade 5C (<1°, <10 cm)"], ["Map scale", "1:1,500"]] },
      method: "Measured azimuth and inclination/declination angles with a Suunto Tandem Compass and distances with a laser distance meter throughout the entrance and main passages.",
      result: "Delivered a Grade 5C BCRA-standard cave map (1:1,500) covering 597.32 m of passage, showcasing precision surveying and tight team coordination across shooter, stationer, and descriptor roles."
    }
  },
  {
    slug: "hidrologi-gua-nguwik",
    catKey: "speleo",
    year: "2026",
    lat: -7.76, lng: 110.00, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/nguwik_1_11zon.jpg",
    caption: {
      id: "Tim survei saat melakukan penelusuran di dalam Gua Nguwik.",
      en: "Survey team conducting cave exploration inside Nguwik Cave."
    }
  },
  {
    src: "assets/img/nguwik_2_11zon.jpg",
    caption: {
      id: "Pengukuran kedalaman air dari permukaan air hingga lantai gua.",
      en: "Measurement of water depth from the water surface to the cave floor."
    }
  },
  {
    src: "assets/img/nguwik_3_11zon.jpg",
    caption: {
      id: "Pengukuran kecepatan aliran air di sepanjang lantai gua.",
      en: "Measurement of water flow velocity along the cave floor."
    }
  }
],
    tools: ["Meteran (Tape Measure)", "Microsoft Excel", "Peta Gua Sebelumnya"],
    links: [{ label: { id: "Lihat di LinkedIn", en: "View on LinkedIn" }, url: "https://lnkd.in/p/gqzAM6xf" }],
    id: {
      title: "Survei Hidrologi dan Pengukuran Debit Gua Nguwik",
      category: "Speleologi",
      context: "Survei Speleologi",
      place: "Donorejo, Kaligesing, Purworejo, Jawa Tengah",
      summary: "Pengukuran kedalaman lorong tergenang 19,3 m dan debit air di 3 stasiun Gua Nguwik untuk cadangan air musim kemarau.",
      role: "Anggota tim 10 orang (ASC, Burung Indonesia, dan warga lokal) pada survei Gua Nguwik. Mengukur kedalaman lorong tergenang sepanjang 19,3 m serta membantu pemindahan peralatan di stasiun 3. Pengukuran debit dilakukan di 3 stasiun memakai metode volumetrik (ST-1 & ST-2) serta pelampung–luas penampang dengan 7 ulangan waktu (ST-3).",
      problem: "Mengidentifikasi sumber air di dalam Gua Nguwik dan mengukur debitnya guna menilai potensi gua sebagai cadangan air alternatif Desa Donorejo saat musim kemarau.",
      data: "Primer: pengukuran lapangan langsung, didukung data sekunder peta Gua Nguwik dari survei sebelumnya untuk perencanaan survei.",
      table: { caption: "Metode pengukuran debit per stasiun", head: ["Stasiun", "Metode"], rows: [["ST-1", "Volumetrik (waktu pengisian wadah)"], ["ST-2", "Volumetrik (waktu pengisian wadah)"], ["ST-3", "Pelampung–luas penampang (bola pingpong, 7 ulangan)"]] },
      method: "Pengukuran detail panjang lorong dan kedalaman air ke lantai gua dengan meteran untuk estimasi volume air, disertai pengukuran debit volumetrik dan pelampung.",
      result: "Debit yang terukur potensial sebagai cadangan sumber air musim kemarau. Seluruh data diserahkan kepada Burung Indonesia sebagai dasar perencanaan pengelolaan dan perlindungan sumber air masyarakat."
    },
    en: {
      title: "Hydrological Survey & Discharge Measurement at Nguwik Cave",
      category: "Speleology",
      context: "Speleological Survey",
      place: "Donorejo, Kaligesing, Purworejo Regency, Central Java",
      summary: "Depth profiling of a 19.3 m flooded passage and 3-station discharge measurements assessing dry-season water supply potential.",
      role: "Member of a 10-person team (ASC, Burung Indonesia, and local residents) surveying Gua Nguwik. Measured the depth of a 19.3 m flooded passage and assisted gear transfer at station 3. Discharge was gauged at 3 stations via volumetric timing (ST-1 & ST-2) and the float-area method with 7 timed runs (ST-3).",
      problem: "Locate subterranean water sources inside Gua Nguwik and measure discharge to evaluate the cave as a dry-season water reserve for Donorejo Village.",
      data: "Primary field measurements supported by a secondary cave map from a prior survey for logistics and planning.",
      table: { caption: "Discharge measurement methods", head: ["Station", "Method"], rows: [["ST-1", "Volumetric (container fill timing)"], ["ST-2", "Volumetric (container fill timing)"], ["ST-3", "Float-area method (ping-pong ball, 7 timed runs)"]] },
      method: "Detailed tape-measure profiling of passage length and water depth to cave floor for volume estimation, combined with volumetric and float-area discharge timing.",
      result: "Measured discharge proved promising as a dry-season water reserve. All datasets were delivered to Burung Indonesia to inform community water management and catchment protection."
    }
  },
  {
    slug: "slam-lidar-gua-seropan",
    catKey: "speleo",
    year: "2026",
    lat: -8.00, lng: 110.65, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/seropan_1_11zon.jpg",
    caption: {
      id: "Tim survei sebelum melaksanakan pemetaan 3D Gua Seropan menggunakan teknologi SLAM LiDAR.",
      en: "Survey team preparing for 3D cave mapping of Seropan Cave using SLAM LiDAR technology."
    }
  },
  {
    src: "assets/img/seropan_2_11zon.jpg",
    caption: {
      id: "Proses pemetaan 3D saat memasuki mulut Gua Seropan.",
      en: "3D mapping process near the entrance of Seropan Cave."
    }
  },
  {
    src: "assets/img/seropan_3_11zon.jpg",
    caption: {
      id: "Tahap akhir pemetaan di area instalasi bendungan bawah air Gua Seropan.",
      en: "Final stage of mapping at the underwater dam installation area inside Seropan Cave."
    }
  }
],
    tools: ["SLAM LiDAR (TERSUS MVP S1)", "MVPStudio Desktop"],
    links: [
      { label: { id: "Postingan LinkedIn 1", en: "LinkedIn Post 1" }, url: "https://lnkd.in/p/g2d7hHAD" },
      { label: { id: "Postingan LinkedIn 2", en: "LinkedIn Post 2" }, url: "https://lnkd.in/p/gtji-drp" }
    ],
    id: {
      title: "Pemetaan Gua dengan Handheld SLAM LiDAR di Gua Seropan",
      category: "Speleologi",
      context: "Survei Speleologi",
      place: "Ngeposari, Semanu, Gunungkidul, DI Yogyakarta",
      summary: "Uji coba bawah tanah pertama TERSUS SLAM LiDAR menghasilkan point cloud 3D 147,46 juta titik dibanding metode konvensional.",
      role: "Anggota tim ASC beranggotakan 5 orang yang menangani dokumentasi foto dan video selama survei. Mengolah point cloud di MVPStudio Desktop melalui pewarnaan RGB, elevasi, dan intensitas, inspeksi multi-view dan x-ray, serta pengukuran jarak, tinggi, dan profil.",
      problem: "Menguji TERSUS LiDAR SLAM MVP S1 di bawah tanah untuk pertama kalinya dan membandingkannya dengan metode survei gua konvensional (Laser Distometer dan Total Station) untuk lorong karst penyuplai air regional.",
      data: "Primer: akuisisi point cloud langsung di lapangan menggunakan SLAM LiDAR.",
      table: { caption: "Keluaran akuisisi LiDAR", head: ["Parameter", "Nilai"], rows: [["Jumlah titik point cloud", "147.465.157 titik"], ["Durasi survei", "> 30 menit (loop tertutup)"], ["Perangkat", "TERSUS LiDAR SLAM MVP S1"]] },
      method: "Perekaman point cloud sambil berjalan stabil dari luar gua, menyusuri lorong, mengelilingi chamber utama, lalu kembali keluar membentuk loop tertutup.",
      result: "Menghasilkan point cloud 3D berisi 147.465.157 titik untuk dokumentasi internal ASC, dilengkapi presentasi perbandingan metode konvensional vs SLAM LiDAR serta usulan pendekatan hibrida."
    },
    en: {
      title: "Handheld SLAM LiDAR Cave Mapping at Seropan Cave",
      category: "Speleology",
      context: "Speleological Survey",
      place: "Ngeposari, Semanu, Gunungkidul Regency, Yogyakarta",
      summary: "First underground test of handheld SLAM LiDAR generating a 147.46M-point 3D cloud benchmarked against conventional methods.",
      role: "Member of a 5-person ASC team handling photo and video documentation during fieldwork. Processed the resulting point cloud in MVPStudio Desktop using RGB, elevation, and intensity rendering, multi-view/x-ray inspection, plus distance, height, and cross-section profiling.",
      problem: "Field-test the TERSUS LiDAR SLAM MVP S1 underground for the first time and benchmark it against conventional cave surveying (Laser Distometer and Total Station) in a karst passage supplying regional water.",
      data: "Primary: direct underground LiDAR point cloud acquisition.",
      table: { caption: "LiDAR acquisition output", head: ["Parameter", "Value"], rows: [["3D point cloud size", "147,465,157 points"], ["Survey duration", "30+ minutes (closed loop)"], ["Instrument", "TERSUS LiDAR SLAM MVP S1"]] },
      method: "Continuous walking scan starting outside the cave entrance, traversing the passage, looping around the main chamber, and exiting to close the trajectory.",
      result: "Delivered a 147,465,157-point 3D cloud for ASC internal documentation alongside a comparative review of conventional vs. SLAM LiDAR workflows proposing a hybrid survey strategy."
    }
  },
  {
    slug: "banjir-padebuolo-gorontalo",
    catKey: "spatial",
    year: "2025",
    lat: 0.545, lng: 123.07, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/padebuolo_1_11zon.png",
    caption: {
      id: "Peta elevasi sebagai dasar identifikasi kerentanan banjir di Kelurahan Padebuolo, Kota Gorontalo.",
      en: "Elevation map supporting flood vulnerability assessment in Padebuolo Subdistrict, Gorontalo City."
    }
  },
  {
    src: "assets/img/padebuolo_2_11zon.jpg",
    caption: {
      id: "Pengukuran elevasi di kawasan Kelurahan Padebuolo, Kota Gorontalo.",
      en: "Elevation measurements in Padebuolo Subdistrict, Gorontalo City."
    }
  },
  {
    src: "assets/img/padebuolo_3_11zon.jpg",
    caption: {
      id: "Pemasangan papan penanda titik kumpul bersama tim di lokasi dengan elevasi tertinggi di Kelurahan Padebuolo.",
      en: "Installation of an assembly point sign with the team at the highest-elevation location in Padebuolo Subdistrict."
    }
  }
],
    tools: ["GNSS Geodetik (NTRIP)", "Microsoft Excel", "ArcGIS Pro"],
    links: [],
    id: {
      title: "Pemetaan Bahaya Banjir & Titik Evakuasi Kelurahan Padebuolo",
      category: "Analisis Spasial",
      context: "KKN (Kuliah Kerja Nyata)",
      place: "Padebuolo, Kota Timur, Kota Gorontalo, Gorontalo",
      summary: "Peta bahaya banjir dan titik evakuasi berbasis elevasi dari 322 titik GNSS terolah (IDW), diterima resmi oleh Kelurahan Padebuolo.",
      role: "Memimpin survei GNSS dan pengumpulan data spasial, lalu mengolah 358 titik GNSS mentah (dibersihkan menjadi 322 titik) di ArcGIS Pro dengan interpolasi IDW untuk membentuk kontur elevasi dan menentukan titik evakuasi di dataran tinggi.",
      problem: "Menghasilkan peta bahaya banjir yang akurat serta menetapkan titik evakuasi strategis untuk mendukung kesiapsiagaan bencana masyarakat kelurahan.",
      data: "Primer: akuisisi koordinat XYZ langsung di lapangan dengan GNSS Geodetik. Sekunder: peta tentatif batas Kelurahan Padebuolo.",
      table: { caption: "Pengolahan titik GNSS", head: ["Tahap", "Jumlah / Metode"], rows: [["Titik GNSS mentah", "358 titik"], ["Setelah kontrol kualitas", "322 titik"], ["Interpolasi permukaan", "IDW (ArcGIS Pro)"]] },
      method: "Pengukuran GNSS metode NTRIP mengelilingi satu kelurahan untuk merekam koordinat XYZ, diikuti pembersihan data dan interpolasi IDW di ArcGIS Pro untuk menghasilkan garis kontur.",
      result: "Menghasilkan peta bahaya banjir dan rekomendasi titik evakuasi yang diterima Kelurahan Padebuolo; rambu evakuasi telah dibuat dan dipasang pada lokasi dataran tinggi terpilih."
    },
    en: {
      title: "Flood Hazard Mapping & Evacuation Point Planning at Padebuolo Village",
      category: "Spatial Analysis",
      context: "Community Service Program (KKN)",
      place: "Padebuolo, Kota Timur, Gorontalo City, Gorontalo",
      summary: "Elevation-based flood hazard map and evacuation points derived from 322 QC-cleaned GNSS points via IDW interpolation.",
      role: "Led the GNSS survey and spatial data collection, then processed 358 raw GNSS points (cleaned to 322) in ArcGIS Pro using IDW interpolation to derive contour lines and site high-elevation evacuation points.",
      problem: "Produce an accurate flood hazard map and designate strategic high-ground evacuation points to strengthen village disaster preparedness.",
      data: "Primary: field XYZ survey points via Geodetic GNSS. Secondary: tentative administrative boundary map of Padebuolo Urban Village.",
      table: { caption: "GNSS point processing", head: ["Stage", "Count / Method"], rows: [["Raw GNSS points", "358 points"], ["Post-QC clean points", "322 points"], ["Surface interpolation", "IDW (ArcGIS Pro)"]] },
      method: "NTRIP Geodetic GNSS roving across the entire urban village to log XYZ elevations, followed by data cleaning and IDW interpolation in ArcGIS Pro.",
      result: "Delivered flood hazard maps and elevation-optimized evacuation points accepted by Padebuolo Urban Village, with physical evacuation signage built and installed on site."
    }
  },
  {
    slug: "gua-jati-rambat-pacitan",
    catKey: "speleo",
    year: "2025",
    lat: -8.17, lng: 111.05, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/jatirambat_1_11zon.jpg",
    caption: {
      id: "Tim survei sebelum melaksanakan instalasi sistem perpipaan di Gua Jati Rambat, Pacitan.",
      en: "Survey team preparing for the installation of a piping system in Jati Rambat Cave, Pacitan."
    }
  },
  {
    src: "assets/img/jatirambat_2_11zon.jpg",
    caption: {
      id: "Proses penurunan pompa submersible melalui lubang vertikal di Gua Jati Rambat.",
      en: "Lowering a submersible pump through a vertical shaft in Jati Rambat Cave."
    }
  },
  {
    src: "assets/img/jatirambat_3_11zon.jpg",
    caption: {
      id: "Pengambilan data parameter kualitas air meliputi pH, TDS, EC, salinitas, dan suhu.",
      en: "Water quality data collection, including pH, TDS, EC, salinity, and temperature measurements."
    }
  }
],
    tools: ["Alat Uji Kualitas Air (TDS, EC, pH, Salinitas, Suhu)", "Microsoft Excel", "Meteran"],
    links: [{ label: { id: "Lihat di LinkedIn", en: "View on LinkedIn" }, url: "https://lnkd.in/p/gywqqyTJ" }],
    id: {
      title: "Perawatan & Pemantauan Sistem Air Gua Jati Rambat",
      category: "Speleologi",
      context: "Survei Speleologi",
      place: "Klepu, Donorejo, Pacitan, Jawa Timur",
      summary: "Penggantian pompa submersible 3 HP, uji kualitas air 4 titik, dan pengukuran bendungan dalam gua (1,62 m³) melintasi 6 pitch SRT.",
      role: "Anggota tim 3 orang (PSS, Mapala Silvagama UGM, dan ASC/Mapala Gegama UGM) selama dua hari lapangan (19 September & 20 Oktober 2025). Berkontribusi pada pemasangan pipa, penggantian pompa submersible 2 HP ke 3 HP, uji kualitas air di 4 titik (TDS, EC, salinitas, suhu), pengukuran kedalaman bendungan, serta mobilisasi alat melewati enam pitch vertikal dengan Single Rope Technique (SRT).",
      problem: "Merawat infrastruktur air di dalam Gua Jati Rambat, mengevaluasi kualitas air, serta mengukur kapasitas bendungan dalam gua yang menopang pertanian warga Kecamatan Donorejo.",
      data: "Primer: pembacaan kualitas air dan dimensi bendungan langsung di dalam gua.",
      table: { caption: "Hasil pengukuran bendungan & kualitas air", head: ["Parameter", "Nilai"], rows: [["Volume bendungan", "1,62 m³"], ["Debit pengisian", "0,6 L/s"], ["Waktu pengisian ulang", "± 45 menit"], ["Titik uji kualitas air", "4 stasiun (TDS, EC, salinitas, suhu)"]] },
      method: "Pengujian kualitas air pada stasiun-stasiun unik di dalam gua dan pengukuran volume bendungan intake pompa untuk menghitung durasi pemompaan optimal guna menghemat listrik.",
      result: "Terukur volume bendungan 1,62 m³ dengan waktu isi ulang ±45 menit pada debit 0,6 L/s. Tren kualitas air didokumentasikan sebagai acuan pemanfaatan air berkelanjutan dan pengembangan pengolahan air."
    },
    en: {
      title: "Cave Water System Maintenance & Monitoring at Jati Rambat Cave",
      category: "Speleology",
      context: "Speleological Survey",
      place: "Klepu, Donorejo, Pacitan Regency, East Java",
      summary: "Submersible pump upgrade (2 HP to 3 HP), 4-station water quality testing, and 1.62 m³ inner dam profiling across six SRT pitches.",
      role: "Member of a 3-person team (PSS, Mapala Silvagama UGM, and ASC/Mapala Gegama UGM) across two field days (19 Sep & 20 Oct 2025). Contributed to pipe installation, replacing the 2 HP pump with a 3 HP unit, water quality testing at 4 points (TDS, EC, salinity, temperature), dam depth measurement, and hauling gear through six vertical pitches via Single Rope Technique (SRT).",
      problem: "Maintain subterranean water infrastructure in Jati Rambat Cave, assess water quality, and quantify inner dam capacity serving local agriculture in Donorejo District.",
      data: "Primary: in-cave water quality readings and inner dam measurements.",
      table: { caption: "Dam & water quality metrics", head: ["Parameter", "Value"], rows: [["Dam storage volume", "1.62 m³"], ["Refill discharge", "0.6 L/s"], ["Refill duration", "~45 minutes"], ["Water quality stations", "4 points (TDS, EC, salinity, temp)"]] },
      method: "Sampled water quality across distinct in-cave stations and measured the intake dam volume to determine optimal pump runtime for electricity savings.",
      result: "Quantified a 1.62 m³ dam volume refilling in ~45 minutes at 0.6 L/s and documented water quality trends to guide sustainable water use and future treatment."
    }
  },
  {
    slug: "geopark-kebumen-storymaps",
    catKey: "expedition",
    year: "2026",
    lat: -7.70, lng: 109.45, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/kebumen_1_11zon.jpg",
    caption: {
      id: "Partisipasi dalam Ekspedisi GEGAMA di kawasan Karst Gombong Selatan, Kabupaten Kebumen.",
      en: "Participation in the GEGAMA Expedition in the South Gombong Karst Area, Kebumen Regency."
    }
  },
  {
    src: "assets/img/kebumen_2_11zon.jpg",
    caption: {
      id: "Pemandangan kawasan pesisir dari salah satu titik pengamatan di perbukitan sekitar Pantai Karangbolong.",
      en: "Coastal landscape viewed from an observation point in the hills near Karangbolong Beach."
    }
  },
  {
    src: "assets/img/kebumen_3_11zon.jpg",
    caption: {
      id: "Tim ekspedisi saat melakukan penelusuran di Gua Barat, salah satu titik pengamatan dalam ekspedisi.",
      en: "Expedition team conducting cave exploration in Gua Barat, one of the expedition's observation sites."
    }
  }
],
    tools: ["ArcGIS StoryMaps", "Checklist Lapangan"],
    links: [
      { label: { id: "Buka ArcGIS StoryMap", en: "Open ArcGIS StoryMap" }, url: "https://arcg.is/1iXmnm4" },
      { label: { id: "Tonton Video YouTube", en: "Watch YouTube Video" }, url: "https://youtu.be/1PYT2YGJcLM" }
    ],
    id: {
      title: "Jejak Empat Lanskap di Geopark Kebumen",
      category: "Ekspedisi",
      context: "Ekspedisi GEGAMA New Chapter 2026",
      place: "Kecamatan Ayah & Buayan, Kebumen, Jawa Tengah",
      summary: "ArcGIS StoryMap interaktif mengenai empat lanskap UNESCO Global Geopark Kebumen dan adaptasi mata pencaharian masyarakat.",
      role: "Anggota tim ekspedisi 11 orang; menyusun checklist lapangan dan mengompilasi temuan ekspedisi ke dalam ArcGIS StoryMap interaktif.",
      problem: "Mendokumentasikan empat lanskap utama di Kebumen UNESCO Global Geopark: Gua Barat, Mangrove Muara Kali Ijo, Pantai Menganti, dan Pantai Karangbolong.",
      data: "Observasi lapangan meliputi lingkungan fisik, kartografi dan toponimi, serta sosial-ekonomi masyarakat.",
      table: { caption: "Empat lanskap pengamatan", head: ["Lanskap", "Fokus pengamatan"], rows: [["Gua Barat", "Lingkungan fisik karst, toponimi, sosial-ekonomi"], ["Mangrove Muara Kali Ijo", "Ekosistem estuari & pemanfaatan warga"], ["Pantai Menganti", "Geomorfologi pesisir & mata pencaharian"], ["Pantai Karangbolong", "Karst pesisir & adaptasi lokal"]] },
      method: "Penerapan checklist lapangan per lanskap (lingkungan fisik, kartografi & toponimi, sosial-ekonomi), lalu seluruh temuan disintesis dalam StoryMap interaktif.",
      result: "Menghasilkan ArcGIS StoryMap interaktif yang memaparkan keterkaitan bentang alam dengan mata pencaharian dan adaptasi masyarakat setempat."
    },
    en: {
      title: "Jejak Empat Lanskap di Geopark Kebumen (Four Landscapes)",
      category: "Expedition",
      context: "GEGAMA New Chapter Expedition 2026",
      place: "Ayah & Buayan Districts, Kebumen Regency, Central Java",
      summary: "Interactive ArcGIS StoryMap exploring four UNESCO Global Geopark landscapes and how terrain shapes local livelihoods.",
      role: "Member of an 11-person expedition team; developed structured field checklists and compiled expedition findings into an interactive ArcGIS StoryMap.",
      problem: "Document four contrasting landscapes within Kebumen UNESCO Global Geopark: Barat Cave, Muara Kali Ijo Mangrove, Menganti Beach, and Karangbolong Beach.",
      data: "Field observations spanning physical environment, cartography and toponymy, and local socio-economy.",
      table: { caption: "Four surveyed landscapes", head: ["Landscape", "Observation themes"], rows: [["Barat Cave", "Karst physical environment, toponymy, socio-economy"], ["Muara Kali Ijo Mangrove", "Estuarine ecology & community use"], ["Menganti Beach", "Coastal geomorphology & livelihoods"], ["Karangbolong Beach", "Coastal karst & community adaptation"]] },
      method: "Applied structured field checklists across each landscape (physical environment, cartography & toponymy, socio-economy), synthesized into an interactive StoryMap.",
      result: "Delivered an interactive ArcGIS StoryMap illustrating how distinct landscapes shape local livelihoods and community adaptation."
    }
  },
  {
    slug: "ekspedisi-bawean-ure-vi",
    catKey: "expedition",
    year: "2026",
    lat: -5.80, lng: 112.65, approx: true,
    cover: "",
    photos: [],
    tools: ["Survex (Aven)", "ArcGIS Pro", "RStudio", "Microsoft Excel", "Microsoft Word"],
    links: [],
    id: {
      title: "UGM Research Expedition VI “Seek The Unseen”, Pulau Bawean",
      category: "Ekspedisi",
      context: "Ekspedisi (Mapagama x Gegama)",
      place: "13 Desa di Kec. Sangkapura, Pulau Bawean, Gresik, Jawa Timur",
      summary: "Survei biodiversitas 100 titik pada kawasan batugamping di luar Suaka Margasatwa Pulau Bawean disertai pemetaan Gua Kopok-Kopok.",
      role: "Anggota tim 6 orang mewakili Gegama dalam kolaborasi Mapagama x Gegama. Bertugas sebagai asisten biodiversitas (menghitung pohon & tiang serta mengamati satwa di titik pengamatan) sekaligus membuat sketsa dan peta Gua Kopok-Kopok.",
      problem: "Menginventarisasi keanekaragaman hayati kawasan batugamping (karst) di luar batas Suaka Margasatwa Pulau Bawean.",
      data: "Catatan satwa (herpetofauna, burung, mamalia); struktur vegetasi & penggunaan lahan; Peta Geologi Lembar Bawean & Masalembo (1:100.000, 1993); kemiringan lereng, NDVI, suhu permukaan lahan (LST), kelembapan permukaan, dan curah hujan.",
      table: { caption: "Desain survei & temuan utama", head: ["Parameter", "Detail"], rows: [["Desain plot", "20 grid × 5 titik pengamatan (100 titik)"], ["Litologi target", "Batugamping (13 desa, Kec. Sangkapura)"], ["Temuan satwa", "Elang-ular Bawean (juvenil & dewasa), 4 spesies ular, 2 spesies kelelawar"], ["Pemetaan gua", "Gua Kopok-Kopok terpetakan"]] },
      method: "Penempatan 20 grid × 5 titik pengamatan (100 titik) pada litologi batugamping; pengamatan satwa, vegetasi, dan penggunaan lahan; survei kelelawar dan pemetaan Gua Kopok-Kopok; serta analisis spasial.",
      result: "Tercatat Elang-ular Bawean (juvenil & dewasa), empat spesies ular, dan dua spesies kelelawar (Hipposideros larvatus, H. diadema); Gua Kopok-Kopok berhasil dipetakan sebagai studi pertama di luar suaka margasatwa."
    },
    en: {
      title: "UGM Research Expedition (URE) VI “Seek The Unseen”, Bawean Island",
      category: "Expedition",
      context: "Expedition (Mapagama x Gegama)",
      place: "13 Villages, Sangkapura District, Bawean Island, Gresik, East Java",
      summary: "100-point limestone karst biodiversity survey outside Bawean Wildlife Reserve paired with Kopok-Kopok Cave mapping.",
      role: "Member of a 6-person team representing Gegama in a Mapagama x Gegama collaboration. Served as biodiversity assistant counting trees/poles and recording wildlife at observation plots, while sketching and mapping Kopok-Kopok Cave.",
      problem: "Assess biodiversity across limestone (karst) landscapes located outside the Bawean Island Wildlife Reserve.",
      data: "Wildlife records (herpetofauna, birds, mammals); vegetation structure & land use; Geological Map of Bawean & Masalembo Sheet (1:100,000, 1993); slope, NDVI, land surface temperature, surface moisture, and rainfall.",
      table: { caption: "Survey design & key records", head: ["Parameter", "Details"], rows: [["Sampling design", "20 grids × 5 observation points (100 points)"], ["Target lithology", "Limestone across 13 villages (Sangkapura)"], ["Wildlife records", "Bawean Serpent Eagle (juvenile & adult), 4 snake species, 2 bat species"], ["Cave mapping", "Kopok-Kopok Cave mapped"]] },
      method: "20 grids × 5 observation points (100 plots) positioned on limestone lithology; wildlife, vegetation, and land-use observation; bat survey and mapping at Kopok-Kopok Cave; spatial analysis.",
      result: "Recorded Bawean Serpent Eagle (juvenile and adult), four snake species, and two bat species (Hipposideros larvatus, H. diadema); mapped Kopok-Kopok Cave in the first biodiversity study outside the wildlife reserve."
    }
  }
];
