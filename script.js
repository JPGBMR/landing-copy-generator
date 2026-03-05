(() => {
  const generateBtn = document.getElementById('generateBtn');
  const outputArea  = document.getElementById('outputArea');

  const TONE_PHRASES = {
    bold: {
      headline: (p, v) => [`Stop wasting time. ${p} ${v}.`, `${p}: The last tool you'll ever need.`, `${v} — finally.`],
      sub: (icp, v) => `Built for ${icp} who are done with half-measures. ${v} — no fluff, just results.`,
      cta: (a) => a.toUpperCase(),
      proof: () => 'Join 10,000+ teams who switched and never looked back.',
    },
    friendly: {
      headline: (p, v) => [`Hey ${p === p ? p : 'there'}, we built something for you.`, `${p} makes it easy to ${v.toLowerCase()}.`, `You deserve better. That's why we built ${p}.`],
      sub: (icp, v) => `We know ${icp} are busy. That's why ${v.toLowerCase()} — so you can focus on what matters.`,
      cta: (a) => `Let's do this — ${a}`,
      proof: () => '★★★★★ "Exactly what I needed" — used by teams everywhere.',
    },
    professional: {
      headline: (p, v) => [`${p}: Trusted by industry leaders.`, `Enterprise-grade performance. ${v}.`, `Achieve ${v.toLowerCase()} with ${p}.`],
      sub: (icp, v) => `Designed for ${icp}, ${p} delivers ${v.toLowerCase()} with enterprise reliability and compliance.`,
      cta: (a) => a,
      proof: () => 'Trusted by Fortune 500 companies. SOC 2 Type II certified.',
    },
    playful: {
      headline: (p, v) => [`✨ ${v}? Yes please!`, `${p} is the productivity secret nobody told you about.`, `Work smarter. Ship faster. Try ${p}.`],
      sub: (icp, v) => `For ${icp} who want to ${v.toLowerCase()} — without the boring spreadsheets 🎉`,
      cta: (a) => `${a} ✨`,
      proof: () => '🚀 10,000+ happy users and growing. No credit card required.',
    },
  };

  generateBtn.addEventListener('click', () => {
    const name      = document.getElementById('productName').value.trim() || 'Your Product';
    const icp       = document.getElementById('icp').value.trim()         || 'professionals';
    const valueProp = document.getElementById('valueProp').value.trim()   || 'saves you time';
    const feats     = document.getElementById('features').value.split(',').map(s => s.trim()).filter(Boolean);
    const tone      = document.getElementById('tone').value;
    const ctaAct    = document.getElementById('ctaAction').value.trim()   || 'Get started';

    const phrases = TONE_PHRASES[tone] || TONE_PHRASES.professional;
    const headlines = phrases.headline(name, valueProp);
    const headline  = headlines[Math.floor(Math.random() * headlines.length)];
    const sub       = phrases.sub(icp, valueProp);
    const ctaText   = phrases.cta(ctaAct);
    const proof     = phrases.proof();

    const featList = feats.length
      ? feats.map(f => `<li>${f}</li>`).join('')
      : ['Auto-saves time', 'Easy to set up', 'Works with your stack'].map(f => `<li>${f}</li>`).join('');

    outputArea.innerHTML = `
      <div class="section-block">
        <h3>Headline <button class="copy-btn" data-copy="${encodeURIComponent(headline)}">Copy</button></h3>
        <div class="headline-text">${headline}</div>
      </div>
      <div class="section-block">
        <h3>Subheadline <button class="copy-btn" data-copy="${encodeURIComponent(sub)}">Copy</button></h3>
        <div class="sub-text">${sub}</div>
      </div>
      <div class="section-block">
        <h3>Primary CTA <button class="copy-btn" data-copy="${encodeURIComponent(ctaText)}">Copy</button></h3>
        <span class="cta-text">${ctaText}</span>
      </div>
      <div class="section-block">
        <h3>Feature Bullets <button class="copy-btn" data-copy="${encodeURIComponent(feats.join('\n'))}">Copy</button></h3>
        <ul class="features-list">${featList}</ul>
      </div>
      <div class="section-block">
        <h3>Social Proof / Trust Line <button class="copy-btn" data-copy="${encodeURIComponent(proof)}">Copy</button></h3>
        <div class="proof-text">${proof}</div>
      </div>`;

    outputArea.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        navigator.clipboard.writeText(decodeURIComponent(btn.dataset.copy)).catch(() => {});
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1500);
      });
    });
  });
})();
