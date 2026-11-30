import { PLANTS_BY_ID, PLANTS_CATALOG } from '../data/plants';
import { SolaterraStore } from './storage';

export async function generateSolalyReply(
  question: string,
  store: SolaterraStore
): Promise<{ text: string; mode: 'Gemini AI' | 'Asisten Lokal SOLALY' }> {
  const apiKey = store.settings.geminiApiKey.trim();

  // Ringkasan fakta nyata dari data pengguna (FR-104: jangan mengklaim data yang tidak ada)
  const totalCultivations = store.cultivations.length;
  const totalGrowth = store.growthRecords.length;
  const totalHarvestKg = store.harvestRecords.reduce((s, r) => s + r.harvest_weight, 0);
  const latestSeed = store.seedAnalyses[0];
  const latestSoil = store.soilAnalyses[0];
  const latestCare = store.healthRecords[0];

  if (apiKey && typeof navigator !== 'undefined' && navigator.onLine) {
    try {
      const contextSummary = {
        tanaman_tersedia: PLANTS_CATALOG.map((p) => `${p.plant_name} (${p.scientific_name})`),
        jumlah_budidaya: totalCultivations,
        jumlah_catatan_pertumbuhan: totalGrowth,
        total_panen_kg: totalHarvestKg,
        analisis_bibit_terbaru: latestSeed
          ? {
              tanaman: PLANTS_BY_ID[latestSeed.plant_id].plant_name,
              grade: latestSeed.seed_grade,
              hasil: latestSeed.analysis_result,
            }
          : 'Belum ada data',
        analisis_tanah_terbaru: latestSoil
          ? {
              tanaman: PLANTS_BY_ID[latestSoil.plant_id].plant_name,
              ph: latestSoil.soil_ph ?? 'Tidak diisi',
              kelembapan: latestSoil.soil_moisture ?? 'Tidak diisi',
              tekstur: latestSoil.soil_texture || 'Tidak diisi',
              kesesuaian: latestSoil.suitability_level,
            }
          : 'Belum ada data',
        analisis_kesehatan_terbaru: latestCare
          ? {
              tanaman: PLANTS_BY_ID[latestCare.plant_id].plant_name,
              dugaan: latestCare.possible_disease,
              keyakinan: `${latestCare.confidence_score}%`,
            }
          : 'Belum ada data',
      };

      const systemInstruction = `Kamu adalah SOLALY, asisten pertanian AI dalam aplikasi SOLATERRA untuk budidaya tanaman Solanaceae (Cabai, Tomat, Terong, Kentang, Paprika).
Aturan wajib:
1. Jawab selalu dalam Bahasa Indonesia yang jelas, ramah, dan praktis.
2. Jangan pernah mengklaim mengetahui data pengguna yang belum diberikan. Jika data analisis/panen/pertumbuhan pengguna bertuliskan "Belum ada data", sampaikan secara jujur bahwa data tersebut belum tersedia di sistem.
3. Untuk SOLASEED, ingatkan bahwa analisis foto tidak memastikan daya kecambah pasti. Untuk SOLACARE, ingatkan bahwa hasil adalah kemungkinan identifikasi, bukan diagnosis definitif.
Data pengguna saat ini: ${JSON.stringify(contextSummary)}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemInstruction }] },
            contents: [{ role: 'user', parts: [{ text: question }] }],
          }),
        }
      );

      if (res.ok) {
        const json = await res.json();
        const candidateText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (candidateText && typeof candidateText === 'string') {
          return { text: candidateText.trim(), mode: 'Gemini AI' };
        }
      }
    } catch {
      // Fallback ke asisten lokal SOLALY
    }
  }

  // Mesin respons lokal berbasis pengetahuan Solanaceae & data nyata pengguna
  const q = question.toLowerCase();

  // Cek apakah menanyakan hasil SOLASEED
  if (q.includes('solaseed') || q.includes('bibit') || q.includes('grade')) {
    if (!latestSeed) {
      return {
        mode: 'Asisten Lokal SOLALY',
        text: 'Belum ada riwayat analisis **SOLASEED** yang tersimpan di akun Anda. Silakan buka menu **Budidaya → SOLASEED**, pilih jenis tanaman, dan unggah foto bibit untuk dievaluasi. (Catatan: analisis visual foto tidak dapat memastikan daya kecambah secara pasti.)',
      };
    }
    const pName = PLANTS_BY_ID[latestSeed.plant_id].plant_name;
    return {
      mode: 'Asisten Lokal SOLALY',
      text: `Berdasarkan hasil **SOLASEED** terbaru Anda untuk **${pName}**:\n• Estimasi Kualitas: **${latestSeed.seed_grade}**\n• Ringkasan: ${latestSeed.analysis_result}\n• Rekomendasi: ${latestSeed.recommendation}\n\nCatatan: Penilaian ini berdasarkan karakteristik fisik visual dan belum mengukur daya kecambah secara laboratoris.`,
    };
  }

  // Cek apakah menanyakan hasil SOLASOIL
  if (q.includes('solasoil') || q.includes('tanah') || q.includes('ph')) {
    if (!latestSoil) {
      return {
        mode: 'Asisten Lokal SOLALY',
        text: 'Saya belum menemukan data analisis **SOLASOIL** Anda. Untuk mengetahui kesesuaian tanah, buka **Budidaya → SOLASOIL**, pilih komoditas, lalu masukkan parameter tanah yang Anda miliki (seperti pH, kelembapan, atau tekstur tanah).',
      };
    }
    const pName = PLANTS_BY_ID[latestSoil.plant_id].plant_name;
    return {
      mode: 'Asisten Lokal SOLALY',
      text: `Hasil **SOLASOIL** terbaru untuk **${pName}** menunjukkan tingkat kesesuaian **${latestSoil.suitability_level}** (skor ${latestSoil.suitability_score}/100).\n• pH tercatat: ${latestSoil.soil_ph ?? 'Belum diisi'}\n• Kelembapan tercatat: ${latestSoil.soil_moisture !== undefined ? `${latestSoil.soil_moisture}%` : 'Belum diisi'}\n• Tekstur: ${latestSoil.soil_texture || 'Belum diisi'}\n• Rekomendasi: ${latestSoil.recommendation}`,
    };
  }

  // Cek apakah menanyakan hasil SOLACARE / penyakit
  if (q.includes('solacare') || q.includes('penyakit') || q.includes('hama') || q.includes('layu') || q.includes('bercak') || q.includes('keriting')) {
    if (latestCare && (q.includes('solacare') || q.includes('hasil') || q.includes('saya'))) {
      const pName = PLANTS_BY_ID[latestCare.plant_id].plant_name;
      return {
        mode: 'Asisten Lokal SOLALY',
        text: `Pada catatan **SOLACARE** terbaru untuk **${pName}**, teridentifikasi kemungkinan **${latestCare.possible_disease}** (tingkat keyakinan ${latestCare.confidence_score}%).\n\nPenanganan awal yang disarankan:\n${latestCare.treatment_recommendation.map((t) => `• ${t}`).join('\n')}\n\n*Catatan: Ini merupakan kemungkinan identifikasi awal, bukan diagnosis definitif.*`,
      };
    }
    return {
      mode: 'Asisten Lokal SOLALY',
      text: 'Untuk gangguan pada tanaman Solanaceae (seperti layu bakteri, bercak daun, antraknosa, atau keriting daun akibat thrips), pastikan drainase bedengan lancar, buang bagian tanaman yang terinfeksi, dan periksa bagian bawah daun.\n\nAnda juga dapat menggunakan fitur **Budidaya → SOLACARE** untuk mencatat gejala spesifik dan mendapatkan perkiraan gangguan beserta saran penanganan awal.',
    };
  }

  // Cek apakah menanyakan panen / pertumbuhan / ringkasan data pribadi
  if (q.includes('panen') || q.includes('pertumbuhan') || q.includes('data saya') || q.includes('laporan')) {
    if (totalCultivations === 0 && totalGrowth === 0 && store.harvestRecords.length === 0) {
      return {
        mode: 'Asisten Lokal SOLALY',
        text: 'Saat ini belum ada data budidaya, pertumbuhan (**SOLAGROW**), maupun panen (**SOLAHARVEST**) yang tersimpan pada akun Anda. Mulailah mencatat melalui menu **Budidaya** agar saya dapat membantu mengevaluasi perkembangan tanaman Anda.',
      };
    }
    return {
      mode: 'Asisten Lokal SOLALY',
      text: `Berikut ringkasan data budidaya Anda yang tercatat di SOLATERRA:\n• Kegiatan budidaya: **${totalCultivations}** plot\n• Catatan pertumbuhan (SOLAGROW): **${totalGrowth}** entri\n• Total hasil panen (SOLAHARVEST): **${totalHarvestKg.toFixed(1)} kg** (${store.harvestRecords.length} kali panen)\n\nAnda dapat melihat grafik lengkapnya pada tab **SOLAINSIGHT**.`,
    };
  }

  // Cek apakah menanyakan iklim / cuaca
  if (q.includes('cuaca') || q.includes('iklim') || q.includes('suhu') || q.includes('hujan')) {
    if (!store.weatherRecord) {
      return {
        mode: 'Asisten Lokal SOLALY',
        text: 'Data cuaca belum dimuat di sesi ini. Buka menu **Budidaya → SOLACLIMATE** untuk melihat suhu, kelembapan, sumber data (aktual/simulasi), serta rekomendasi aktivitas budidaya sesuai kondisi cuaca.',
      };
    }
    return {
      mode: 'Asisten Lokal SOLALY',
      text: `Informasi cuaca terkini untuk **${store.weatherRecord.location}** (sumber: *${store.weatherRecord.data_source}*):\n• Suhu: **${store.weatherRecord.temperature}°C**\n• Kelembapan: **${store.weatherRecord.humidity}%**\n• Kondisi: **${store.weatherRecord.weather_condition}**\n\nJika kelembapan tinggi, hindari penyiraman daun pada sore hari untuk menekan risiko penyakit jamur.`,
    };
  }

  // Cek apakah menyebut salah satu dari 5 komoditas Solanaceae
  const matchedPlant = PLANTS_CATALOG.find(
    (p) => q.includes(p.plant_name.toLowerCase()) || q.includes(p.scientific_name.toLowerCase())
  );
  if (matchedPlant) {
    return {
      mode: 'Asisten Lokal SOLALY',
      text: `**${matchedPlant.plant_name}** (*${matchedPlant.scientific_name}*)\n${matchedPlant.description}\n\n• **Cahaya**: ${matchedPlant.light_needs}\n• **Suhu & pH ideal**: ${matchedPlant.environment_conditions.temp_min}–${matchedPlant.environment_conditions.temp_max}°C, pH ${matchedPlant.environment_conditions.ph_min}–${matchedPlant.environment_conditions.ph_max}\n• **Jarak tanam standar**: ${matchedPlant.default_spacing.between_rows_cm} × ${matchedPlant.default_spacing.within_row_cm} cm\n• **Estimasi panen**: ${matchedPlant.harvest_days}\n\nIngin tahu detail pemupukan atau potensi penyakitnya? Tanyakan saja atau buka tab **Tanaman**.`,
    };
  }

  return {
    mode: 'Asisten Lokal SOLALY',
    text: 'Halo! Saya **SOLALY**, asisten pertanian SOLATERRA untuk tanaman famili **Solanaceae** (*Cabai, Tomat, Terong, Kentang, dan Paprika*).\n\nSaya dapat membantu Anda:\n• Menjelaskan panduan perawatan & pemupukan 5 komoditas Solanaceae\n• Membaca hasil analisis **SOLASEED**, **SOLASOIL**, dan **SOLACARE** Anda\n• Mengecek ringkasan pertumbuhan & panen yang sudah Anda catat\n\nSilakan ketik pertanyaan spesifik Anda (misalnya: *"Bagaimana perawatan cabai?"* atau *"Jelaskan hasil SOLASOIL saya"*).',
  };
}
