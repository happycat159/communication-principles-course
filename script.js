async function loadSlides() {
  const list = document.querySelector("#slideList");

  try {
    const response = await fetch("data/slides.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error("无法读取课件列表");
    }

    const slides = await response.json();
    if (!slides.length) {
      list.innerHTML = '<p class="muted">暂时还没有上传课件。</p>';
      return;
    }

    list.innerHTML = slides
      .map(
        (slide) => `
          <article class="slide-card">
            <div class="slide-week">${slide.week}</div>
            <div>
              <h3>${slide.title}</h3>
              <p>${slide.date} · ${slide.description}</p>
            </div>
            <a class="download-link" href="${slide.file}" target="_blank" rel="noopener">下载课件</a>
          </article>
        `
      )
      .join("");
  } catch (error) {
    list.innerHTML = '<p class="muted">课件列表加载失败，请稍后刷新。</p>';
  }
}

loadSlides();
