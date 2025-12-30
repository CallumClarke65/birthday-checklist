---
layout: none
---

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Happy Birthday Vit! 🎉🎂💖</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <!-- Favicon -->
  <link rel="icon" href="/assets/img/favicon.png">

  <!-- Bootstrap -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

  <!-- Twemoji -->
  <script src="{{ '/assets/js/twemoji.min.js' | relative_url }}"></script>

  <style>
    body {
      background: white;
      overflow-x: hidden;
      animation: fadeIn 0.8s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .photo-wrapper {
      max-width: 420px;
      margin: 0 auto 2.5rem;
    }

    .photo-wrapper img {
      width: 100%;
      border-radius: 18px;
      box-shadow: 0 12px 30px rgba(0,0,0,0.12);
      animation: photoFloat 6s ease-in-out infinite;
    }

    @keyframes photoFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }

    .list-group-item {
      border-top: 1px solid var(--bs-list-group-border-color) !important;
      overflow: hidden;
    }

    .list-group-item.hiding {
      animation: slideAway 0.6s ease forwards;
    }

    @keyframes slideAway {
      to {
        opacity: 0;
        transform: translateX(40px);
        height: 0;
        margin: 0;
        padding-top: 0;
        padding-bottom: 0;
      }
    }

    .word-card {
      width: 100%;
      text-align: center;
      border-radius: 14px;
      background: #f8f9fa;
      box-shadow: 0 6px 16px rgba(0,0,0,0.08);
      padding: 0.75rem 0.5rem;
      font-weight: 600;
    }

    .word-card.revealed {
      background: linear-gradient(135deg, #ffe3ec, #fff0f6);
      animation: pop 0.5s ease;
    }

    @keyframes pop {
      0% { transform: scale(0.7); opacity: 0; }
      70% { transform: scale(1.08); }
      100% { transform: scale(1); opacity: 1; }
    }

    #phrase {
      animation: breathe 4s ease-in-out infinite;
    }

    @keyframes breathe {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.015); }
    }

    #final-reveal {
      position: fixed;
      inset: 0;
      background: linear-gradient(135deg, #fff0f6, #ffffff);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 9999;
    }

    #final-reveal.show {
      display: flex;
      animation: fadeIn 0.6s ease;
    }

    .reveal-box {
      text-align: center;
      animation: bigPop 0.8s ease;
    }

    @keyframes bigPop {
      0% { transform: scale(0.6); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }

    /* Make Twemoji nicely sized inline */
    img.emoji {
      height: 1.2em;
      width: 1.2em;
      vertical-align: -0.2em;
    }
  </style>
</head>

<body class="py-5">

  <!-- Final Reveal -->
  <div id="final-reveal">
    <button
      id="close-reveal"
      class="btn btn-outline-secondary position-absolute top-0 end-0 m-4"
      aria-label="Close"
    >
      ✕
    </button>

    <div class="reveal-box">
      <h1 class="display-4 fw-bold mb-3">Surprise! 🎉💖</h1>
      <p class="lead fs-3">
        We’re going on an unforgettable adventure together ✨
      </p>
    </div>
  </div>

  <div class="container">

    <div class="text-center mb-4">
      <h1 class="display-5 fw-bold">Happy Birthday Vit! 🎉🎂💖</h1>
      <p class="lead">Tick off birthday traditions from around the world 🌍</p>
    </div>

    <!-- Photo -->
    <div class="photo-wrapper">
      <img src="{{ '/assets/img/us.jpg' | relative_url }}" />
    </div>

    <!-- Checklist -->
    <div class="row justify-content-center mb-4">
      <div class="col-md-8">
        <ul class="list-group" id="checklist">

          <li class="list-group-item">
            <input class="form-check-input me-2 task" type="checkbox" data-index="0">
            🇸🇪 I enjoyed a special breakfast in bed
          </li>

          <li class="list-group-item">
            <input class="form-check-input me-2 task" type="checkbox" data-index="1">
            🇨🇳 I slurped long noodles for good luck
          </li>

          <li class="list-group-item">
            <input class="form-check-input me-2 task" type="checkbox" data-index="2">
            🇧🇷 I shared the first slice of cake with someone I love
          </li>

          <li class="list-group-item">
            <input class="form-check-input me-2 task" type="checkbox" data-index="3">
            🇯🇲 I got covered in flour by my friends
          </li>

          <li class="list-group-item">
            <input class="form-check-input me-2 task" type="checkbox" data-index="4">
            🇨🇦 Someone put butter on my nose
          </li>

          <li class="list-group-item">
            <input class="form-check-input me-2 task" type="checkbox" data-index="5">
            🇺🇸 I blew out my birthday candles
          </li>

          <li class="list-group-item">
            <input class="form-check-input me-2 task" type="checkbox" data-index="6">
            🇮🇹 My ears were tugged gently
          </li>

          <li class="list-group-item">
            <input class="form-check-input me-2 task" type="checkbox" data-index="7">
            🇦🇺 I enjoyed fairy bread
          </li>

          <li class="list-group-item">
            <input class="form-check-input me-2 task" type="checkbox" data-index="8">
            🇮🇪 I received birthday bumps
          </li>

          <li class="list-group-item">
            <input class="form-check-input me-2 task" type="checkbox" data-index="9">
            🇬🇧 Somebody sang me Happy Birthday
          </li>

          <li class="list-group-item">
            <input class="form-check-input me-2 task" type="checkbox" data-index="10">
            🇺🇦 I received an odd number of flowers
          </li>

        </ul>
      </div>
    </div>

    <!-- Phrase -->
    <div class="text-center">
      <h5 class="mb-3">Your secret message:</h5>
      <div
        id="phrase"
        class="row row-cols-3 row-cols-md-auto g-3 justify-content-center"
      ></div>
    </div>

  </div>

  <script src="{{ '/assets/js/checklist.js' | relative_url }}"></script>

  <!-- Activate Twemoji -->
  <script>
    twemoji.parse(document.body, {
      folder: 'svg',
      ext: '.svg'
    });
  </script>
</body>
</html>
