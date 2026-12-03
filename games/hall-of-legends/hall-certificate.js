(() => {
  const $ = id => document.getElementById(id);
  const form = $('hv-certificate-form');
  const artwork = $('hv-certificate-art');
  const input = $('hv-certificate-name');
  const date = $('hv-certificate-date');
  const download = $('hv-certificate-download');
  const status = $('hv-certificate-status');
  const message = $('hv-certificate-message');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const ink = '#173925';
  const nameKey = 'etp.hall.certificate-name.v1';
  const celebrationKey = 'etp.hall.certificate-celebration.v1';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let unlocked = false;
  let celebrated = false;
  let exporting = false;
  let audio;
  try { celebrated = localStorage.getItem(celebrationKey) === '1'; } catch {}
  try { input.value = localStorage.getItem(nameKey) || ""; } catch {}
  function refreshDate() {
    const now = new Date();
    const parts = [now.getMonth()+1, now.getDate(), now.getFullYear()%100];
    date.textContent = parts.map(value => String(value).padStart(2,'0')).join(' · ');
    date.dateTime = now.getFullYear() + '-' + String(parts[0]).padStart(2,'0') + '-' + String(parts[1]).padStart(2,'0');
  }
  function fittedNameSize(text, artworkWidth, lineWidth) {
    const max = artworkWidth * .042;
    ctx.font = max + 'px Rye, Georgia, serif';
    const scale = Math.min(1,lineWidth / Math.max(1,ctx.measureText(text).width));
    return Math.max(1,max * scale);
  }
  function sizeName() {
    const text = input.value || input.placeholder;
    input.style.fontSize = fittedNameSize(text,artwork.clientWidth,input.clientWidth - 10) + 'px';
  }
  function updateDownload() {
    download.disabled = !unlocked || !input.value.trim() || exporting;
  }
  input.addEventListener('input', () => {
    try { localStorage.setItem(nameKey,input.value); } catch {}
    sizeName();
    updateDownload();
  });
  document.addEventListener('etp-hall-progress', event => {
    const {alliances,credits,seals} = event.detail;
    const earned = alliances === 141 && credits === 100 && seals === 8;
    if (earned === unlocked) return;
    unlocked = earned;
    download.classList.toggle("hv-certificate-earned",earned);
    message.textContent = earned ? 'Certificate unlocked. You can now download it with your name.' :
      'Complete all 141 Alliances, 100 Legacy Credits, and 8 Era Seals to unlock your certificate.';
    sizeName();
    updateDownload();
    celebrateAtSummit();
  });
  function celebrateAtSummit() {
    if (!unlocked || celebrated) return;
    const top = artwork.getBoundingClientRect().top;
    if (top < -artwork.clientHeight / 2 || top > innerHeight * .8) return;
    celebrated = true;
    try { localStorage.setItem(celebrationKey,'1'); } catch {}
    if (reducedMotion.matches) return;
    const layer = $('hv-celebration');
    const colors = ['#d7a72b','#eed59f','#fffaf0'];
    for (let burst=0; burst<4; burst++) {
      setTimeout(() => {
        for (let i=0; i<27; i++) {
          const piece=document.createElement('i');
          piece.style.setProperty('--x',Math.random()*110-55+'vw');
          piece.style.setProperty('--rise',Math.random()*45+20+'vh');
          piece.style.setProperty('--spin',Math.random()*900-450+'deg');
          piece.style.background=colors[i%colors.length];
          piece.style.left=(34+10*burst)+'%';
          piece.addEventListener('animationend',()=>piece.remove(),{once:true});
          layer.append(piece);
        }
        if (audio?.state === 'running') [523.25,659.25,783.99].forEach((frequency,i) => {
          const oscillator=audio.createOscillator(), gain=audio.createGain();
          const time=audio.currentTime+i*.065;
          oscillator.type='triangle'; oscillator.frequency.value=frequency;
          gain.gain.setValueAtTime(.035,time);
          gain.gain.exponentialRampToValueAtTime(.0001,time+.32);
          oscillator.connect(gain).connect(audio.destination);
          oscillator.start(time); oscillator.stop(time+.33);
        });
      },burst*720);
    }
  }
  function startCelebrationAudio() {
    if (reducedMotion.matches) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (Audio) {
      audio ??= new Audio();
      audio.resume().then(celebrateAtSummit).catch(()=>{});
    }
  }
  window.addEventListener('pointerdown',startCelebrationAudio,{once:true});
  window.addEventListener('keydown',startCelebrationAudio,{once:true});
  new IntersectionObserver(celebrateAtSummit,{threshold:[.25,.55]}).observe(artwork);

  // Embed the personalized artwork as one image on a landscape US Letter PDF page.
  function imagePdf(jpeg,width,height) {
    const encoder = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let offset = 0;
    function append(data) {
      const bytes = typeof data === 'string' ? encoder.encode(data) : data;
      chunks.push(bytes);
      offset += bytes.length;
    }
    function object(number, content, stream) {
      offsets[number] = offset;
      append(number + ' 0 obj\n' + content);
      if (stream) {
        append('\nstream\n');
        append(stream);
        append('\nendstream');
      }
      append('\nendobj\n');
    }
    const scale = Math.min(756/width,576/height);
    const w=(width*scale).toFixed(3), h=(height*scale).toFixed(3);
    const draw='q '+w+' 0 0 '+h+' '+((792-w)/2).toFixed(3)+' '+((612-h)/2).toFixed(3)+' cm /Art Do Q\n';
    append('%PDF-1.4\n');
    object(1,'<< /Type /Catalog /Pages 2 0 R >>');
    object(2,'<< /Type /Pages /Count 1 /Kids [3 0 R] >>');
    object(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Resources << /XObject << /Art 4 0 R >> >> /Contents 5 0 R >>');
    object(4,'<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>',jpeg);
    object(5,'<< /Length '+draw.length+' >>',encoder.encode(draw));
    const xref=offset;
    append('xref\n0 6\n0000000000 65535 f \n');
    offsets.slice(1).forEach(n=>append(String(n).padStart(10,'0')+' 00000 n \n'));
    append('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
    return new Blob(chunks,{type:'application/pdf'});
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const name = input.value.trim();
    if (!unlocked || !name || exporting) return;
    exporting = true;
    updateDownload();
    status.textContent = '';
    try {
      refreshDate();
      let printArt = artwork;
      if (artwork.currentSrc && artwork.currentSrc !== artwork.src) {
        printArt = new Image();
        printArt.src = artwork.src;
      }
      await Promise.all([printArt.decode(),document.fonts.load('31px Rye',name),document.fonts.load('41px Rye',date.textContent)]);
      const width = canvas.width = printArt.naturalWidth;
      const height = canvas.height = printArt.naturalHeight;
      ctx.fillStyle='#fff';
      ctx.fillRect(0,0,width,height);
      ctx.drawImage(printArt,0,0);
      ctx.fillStyle=ink;
      ctx.textAlign='center';
      ctx.textBaseline='middle';
      ctx.font=fittedNameSize(name,width,width*.53)+'px Rye, Georgia, serif';
      ctx.fillText(name,width*.5,height*.295);
      ctx.font=width*.025+'px Rye, Georgia, serif';
      ctx.fillText(date.textContent,width*.392,height*.633,width*.155);
      const image = await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.98));
      if (!image) throw Error('Certificate could not be rendered');
      const url = URL.createObjectURL(imagePdf(new Uint8Array(await image.arrayBuffer()),width,height));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Hall_of_Legends_Certificate.pdf';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
    } catch {
      status.textContent = 'The certificate could not be downloaded. Please try again.';
    } finally {
      exporting = false;
      sizeName();
      updateDownload();
    }
  });
  new ResizeObserver(sizeName).observe(artwork);
  document.fonts.ready.then(sizeName);
  new ResizeObserver(() => {
    const ledger = $('hv-scorebar');
    document.body.style.setProperty('--hv-ledger-height',ledger.getBoundingClientRect().height+'px');
  }).observe($('hv-scorebar'));
  refreshDate();
  window.addEventListener('focus',refreshDate);
  setInterval(refreshDate,15000);
})();
